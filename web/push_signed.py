#!/usr/bin/env python3
"""Send staged changes to a GitHub branch as commits that GitHub signs.

The site's main branch only accepts signed commits, and commits pushed with
git from a workflow aren't signed. Commits made with GitHub's
createCommitOnBranch request are.

Run it in a checkout with the changes staged and GH_TOKEN set. The commits go
to a temporary branch first. The target branch moves only after every commit
is signed and the files match the staged ones, so a failed run leaves an open
pull request as it was.

Usage: push_signed.py --repo OWNER/NAME --branch NAME --message TEXT
"""
import argparse
import base64
import json
import subprocess

# GitHub limits the size of one request, so large updates use several commits.
BATCH_BYTES = 5_000_000
MUTATION = ('mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) '
            '{ commit { oid tree { oid } signature { isValid } } } }')


def git(*args, text=True):
    out = subprocess.run(['git', *args], check=True, stdout=subprocess.PIPE).stdout
    return out.decode().strip() if text else out


def gh(*args, body=None):
    command = ['gh', 'api', *args]
    if body is not None:
        command += ['--input', '-']
    out = subprocess.run(command, check=True, stdout=subprocess.PIPE,
                         input=None if body is None else json.dumps(body).encode()).stdout
    return json.loads(out) if out.strip() else None


def staged_changes():
    """Return (added or modified paths, deleted paths)."""
    fields = git('diff', '--cached', '--no-renames', '--name-status', '-z').split('\0')
    pairs = list(zip(fields[::2], fields[1::2]))
    return [p for s, p in pairs if s != 'D'], [p for s, p in pairs if s == 'D']


def batches(files, limit=BATCH_BYTES):
    """Group (path, bytes) pairs so each group stays under the limit."""
    group, size = [], 0
    for path, data in files:
        if group and size + len(data) > limit:
            yield group
            group, size = [], 0
        group.append((path, data))
        size += len(data)
    if group:
        yield group


def ref_exists(repo, branch):
    refs = gh('repos/%s/git/matching-refs/heads/%s' % (repo, branch))
    return any(ref['ref'] == 'refs/heads/' + branch for ref in refs)


def push(repo, branch, message, limit=BATCH_BYTES):
    added, deleted = staged_changes()
    if not added and not deleted:
        raise SystemExit('Nothing is staged.')
    files = [(path, git('show', ':' + path, text=False)) for path in added]
    groups = list(batches(files, limit)) or [[]]
    tree = git('write-tree')
    head = git('rev-parse', 'HEAD')
    temporary = branch + '-pending'
    refs = 'repos/%s/git/refs' % repo

    if ref_exists(repo, temporary):
        gh('--method', 'DELETE', '%s/heads/%s' % (refs, temporary))
    gh('--method', 'POST', refs, body={'ref': 'refs/heads/' + temporary, 'sha': head})
    try:
        for number, group in enumerate(groups, 1):
            part = ' (%d of %d)' % (number, len(groups)) if len(groups) > 1 else ''
            changes = {'additions': [{'path': path, 'contents': base64.b64encode(data).decode()}
                                     for path, data in group]}
            if number == 1:
                changes['deletions'] = [{'path': path} for path in deleted]
            reply = gh('graphql', body={'query': MUTATION, 'variables': {'input': {
                'branch': {'repositoryNameWithOwner': repo, 'branchName': temporary},
                'expectedHeadOid': head,
                'message': {'headline': message + part},
                'fileChanges': changes,
            }}})
            commit = reply['data']['createCommitOnBranch']['commit']
            if not (commit['signature'] or {}).get('isValid'):
                raise SystemExit('GitHub did not sign commit %s, so %s was not updated.' % (commit['oid'], branch))
            head = commit['oid']
        if commit['tree']['oid'] != tree:
            raise SystemExit('The uploaded files do not match the staged files, so %s was not updated.' % branch)
        if ref_exists(repo, branch):
            gh('--method', 'PATCH', '%s/heads/%s' % (refs, branch), body={'sha': head, 'force': True})
        else:
            gh('--method', 'POST', refs, body={'ref': 'refs/heads/' + branch, 'sha': head})
    finally:
        gh('--method', 'DELETE', '%s/heads/%s' % (refs, temporary))
    return head


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--repo', required=True)
    parser.add_argument('--branch', required=True)
    parser.add_argument('--message', required=True)
    args = parser.parse_args()
    print('Signed commit %s is on %s.' % (push(args.repo, args.branch, args.message), args.branch))
