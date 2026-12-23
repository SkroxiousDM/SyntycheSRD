import base64
import os
import subprocess
import tempfile
import unittest
from unittest import mock

import push_signed


class FakeGitHub:
    """Replays requests into the local repository and tracks its branches."""

    def __init__(self, head, signed=True, corrupt=False):
        self.refs = {'main': head}
        self.head, self.signed, self.corrupt, self.messages = head, signed, corrupt, []

    def __call__(self, *args, body=None):
        if args[0] == 'graphql':
            return self.commit(body['variables']['input'])
        if 'matching-refs/heads/' in args[-1]:
            prefix = args[-1].split('matching-refs/heads/')[1]
            return [{'ref': 'refs/heads/' + name} for name in self.refs if name.startswith(prefix)]
        if 'DELETE' in args:
            del self.refs[args[-1].split('refs/heads/')[1]]
        elif 'POST' in args:
            name = body['ref'].removeprefix('refs/heads/')
            assert name not in self.refs
            self.refs[name] = body['sha']
        elif 'PATCH' in args:
            self.refs[args[-1].split('refs/heads/')[1]] = body['sha']

    def commit(self, request):
        branch = request['branch']['branchName']
        assert self.refs[branch] == request['expectedHeadOid']
        env = {**os.environ, 'GIT_INDEX_FILE': os.path.abspath('.git/fake-index')}

        def run(*args, data=None):
            return subprocess.run(['git', *args], env=env, input=data, check=True,
                                  stdout=subprocess.PIPE).stdout.decode().strip()
        run('read-tree', self.refs[branch])
        for item in request['fileChanges'].get('deletions', []):
            run('update-index', '--force-remove', item['path'])
        for item in request['fileChanges']['additions']:
            data = base64.b64decode(item['contents']) + (b'x' if self.corrupt else b'')
            blob = run('hash-object', '-w', '--stdin', data=data)
            run('update-index', '--add', '--cacheinfo', '100644,%s,%s' % (blob, item['path']))
        tree = run('write-tree')
        oid = run('commit-tree', tree, '-p', self.refs[branch], '-m', 'x')
        self.refs[branch] = oid
        self.messages.append(request['message']['headline'])
        return {'data': {'createCommitOnBranch': {'commit': {
            'oid': oid, 'tree': {'oid': tree}, 'signature': {'isValid': True} if self.signed else None}}}}


class PushSignedTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.addCleanup(os.chdir, os.getcwd())
        os.chdir(folder.name)
        push_signed.git('init', '-q')
        push_signed.git('config', 'user.name', 'Test')
        push_signed.git('config', 'user.email', 'test@example.com')
        for name in ('keep.html', 'old.html', 'edit.html'):
            self.write(name, name.encode())
        push_signed.git('add', '-A')
        push_signed.git('commit', '-q', '-m', 'start')
        os.remove('old.html')
        self.write('edit.html', b'changed')
        self.write('naïve art.jpg', bytes(range(256)))
        push_signed.git('add', '-A')
        self.head = push_signed.git('rev-parse', 'HEAD')

    def write(self, name, data):
        with open(name, 'wb') as handle:
            handle.write(data)

    def push(self, fake, **options):
        with mock.patch.object(push_signed, 'gh', fake):
            return push_signed.push('o/r', 'update', 'rules: update', **options)

    def test_branch_ends_with_the_staged_files(self):
        fake = FakeGitHub(self.head)
        oid = self.push(fake)
        self.assertEqual(fake.refs, {'main': self.head, 'update': oid})
        self.assertEqual(push_signed.git('rev-parse', oid + '^{tree}'), push_signed.git('write-tree'))
        self.assertEqual(fake.messages, ['rules: update'])

    def test_existing_and_leftover_branches_are_replaced(self):
        fake = FakeGitHub(self.head)
        fake.refs.update({'update': 'older', 'update-pending': 'leftover'})
        oid = self.push(fake)
        self.assertEqual(fake.refs, {'main': self.head, 'update': oid})

    def test_large_updates_use_numbered_commits(self):
        fake = FakeGitHub(self.head)
        oid = self.push(fake, limit=10)
        self.assertEqual(fake.messages, ['rules: update (1 of 2)', 'rules: update (2 of 2)'])
        self.assertEqual(push_signed.git('rev-parse', oid + '^{tree}'), push_signed.git('write-tree'))

    def test_deletions_alone_make_a_commit(self):
        push_signed.git('reset', '-q', '--hard')
        push_signed.git('rm', '-q', 'old.html')
        oid = self.push(FakeGitHub(self.head))
        self.assertEqual(push_signed.git('rev-parse', oid + '^{tree}'), push_signed.git('write-tree'))

    def test_unsigned_or_wrong_files_leave_the_branch_alone(self):
        for problem in ({'signed': False}, {'corrupt': True}):
            with self.subTest(problem):
                fake = FakeGitHub(self.head, **problem)
                fake.refs['update'] = 'older'
                with self.assertRaises(SystemExit):
                    self.push(fake)
                self.assertEqual(fake.refs, {'main': self.head, 'update': 'older'})


if __name__ == '__main__':
    unittest.main()
