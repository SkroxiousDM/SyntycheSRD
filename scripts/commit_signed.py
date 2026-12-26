#!/usr/bin/env python3
"""Add staged files to a GitHub branch as one commit that GitHub signs.

The PDF workflows run this instead of git commit and git push, because commits
pushed with git from a workflow aren't signed. GitHub signs commits a workflow
makes through its API, as long as no author or committer is named.

Files are uploaded one at a time through the Git database API, which accepts
larger files than the request web/push_signed.py uses. That API still refuses
files of about 48 MB, so files over API_LIMIT go up with git push instead, on a
temporary branch that is deleted at the end. GitHub blocks files over 100 MB
either way.

The branch moves only after the uploads match the staged files and the commit
is signed. If someone else updates the branch first, the commit is made again
on top of their work.

Usage: commit_signed.py --repo OWNER/NAME --branch NAME --message TEXT
Run it in a checkout with the files staged and GH_TOKEN set.
"""
import argparse
import base64
import json
import os
import subprocess

ATTEMPTS = 5
API_LIMIT = 30_000_000  # Bytes. 32 MB has worked and 48 MB has failed.


def git(*args, text=True):
    out = subprocess.run(['git', *args], check=True, stdout=subprocess.PIPE).stdout
    return out.decode().strip() if text else out


def gh(*args, body=None):
    command = ['gh', 'api', *args]
    if body is not None:
        command += ['--input', '-']
    out = subprocess.run(command, check=True, stdout=subprocess.PIPE,
                         input=None if body is None else json.dumps(body).encode()).stdout
    return json.loads(out)


def staged_changes():
    """Yield (path, mode, blob) for each staged change; blob is None for a deletion."""
    fields = git('diff', '--cached', '--no-renames', '--no-abbrev', '--raw', '-z').split('\0')
    for info, path in zip(fields[::2], fields[1::2]):
        old_mode, new_mode, _, blob, status = info.lstrip(':').split()
        yield (path, old_mode, None) if status == 'D' else (path, new_mode, blob)


def push_blob(blob):
    """Upload one file with git push and return the temporary branch that holds it."""
    ref = 'refs/heads/upload/' + blob[:12]
    tree = subprocess.run(['git', 'mktree'], input=('100644 blob %s\tfile\n' % blob).encode(),
                          check=True, stdout=subprocess.PIPE).stdout.decode().strip()
    who = {'GIT_AUTHOR_NAME': 'upload', 'GIT_AUTHOR_EMAIL': 'upload@localhost',
           'GIT_COMMITTER_NAME': 'upload', 'GIT_COMMITTER_EMAIL': 'upload@localhost'}
    made = subprocess.run(['git', 'commit-tree', tree, '-m', 'chore: temporary upload [skip ci]'],
                          env={**os.environ, **who}, check=True, stdout=subprocess.PIPE).stdout.decode().strip()
    git('push', '--quiet', '--force', 'origin', made + ':' + ref)
    return ref


def commit(repo, branch, message):
    """Commit the staged files, then delete any temporary upload branches."""
    uploads = []
    try:
        return commit_staged(repo, branch, message, uploads)
    finally:
        for ref in uploads:
            subprocess.run(['git', 'push', '--quiet', 'origin', '--delete', ref], check=False)


def commit_staged(repo, branch, message, uploads):
    api = 'repos/%s/git/' % repo
    entries = []
    for path, mode, blob in staged_changes():
        if blob and int(git('cat-file', '-s', blob)) > API_LIMIT:
            uploads.append(push_blob(blob))
        elif blob:
            content = base64.b64encode(git('cat-file', 'blob', blob, text=False)).decode()
            reply = gh('--method', 'POST', api + 'blobs', body={'content': content, 'encoding': 'base64'})
            if reply['sha'] != blob:
                raise SystemExit('The upload of %s does not match the staged file, so %s was not updated.' % (path, branch))
        entries.append({'path': path, 'mode': mode, 'type': 'blob', 'sha': blob})
    if not entries:
        raise SystemExit('Nothing is staged.')

    def tip():
        return gh(api + 'ref/heads/' + branch)['object']['sha']

    head = tip()
    for _ in range(ATTEMPTS):
        base = gh(api + 'commits/' + head)['tree']['sha']
        tree = gh('--method', 'POST', api + 'trees', body={'base_tree': base, 'tree': entries})['sha']
        # Naming an author or committer here would stop GitHub signing the commit.
        made = gh('--method', 'POST', api + 'commits', body={'message': message, 'tree': tree, 'parents': [head]})
        if not made['verification']['verified']:
            raise SystemExit('GitHub did not sign commit %s, so %s was not updated.' % (made['sha'], branch))
        try:
            gh('--method', 'PATCH', api + 'refs/heads/' + branch, body={'sha': made['sha'], 'force': False})
            return made['sha']
        except subprocess.CalledProcessError:
            latest = tip()
            if latest == made['sha']:
                return latest
            if latest == head:
                raise  # The branch hasn't moved, so trying again won't help.
            print('%s moved during the update. Trying again on top of %s.' % (branch, latest))
            head = latest
    raise SystemExit('%s kept moving, so it was not updated. Run the workflow again.' % branch)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--repo', required=True)
    parser.add_argument('--branch', required=True)
    parser.add_argument('--message', required=True)
    args = parser.parse_args()
    print('Signed commit %s is on %s.' % (commit(args.repo, args.branch, args.message), args.branch))
