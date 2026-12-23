import base64
import os
import subprocess
import tempfile
import unittest
from unittest import mock

import commit_signed
from commit_signed import git


def run(*args, data=None, **env):
    return subprocess.run(['git', *args], input=data, check=True, stdout=subprocess.PIPE,
                          env={**os.environ, **env}).stdout.decode().strip()


class FakeGitHub:
    """Replays Git database requests into the local repository."""

    def __init__(self, head, signed=True, corrupt=False, moves=(), refuse=False):
        self.head, self.signed, self.corrupt = head, signed, corrupt
        self.moves, self.refuse = list(moves), refuse

    def __call__(self, *args, body=None):
        path = args[-1].split('/git/')[1]
        if path == 'blobs':
            data = base64.b64decode(body['content']) + (b'x' if self.corrupt else b'')
            return {'sha': run('hash-object', '-w', '--stdin', data=data)}
        if path == 'trees':
            index = {'GIT_INDEX_FILE': os.path.abspath('.git/fake-index')}
            run('read-tree', body['base_tree'], **index)
            for item in body['tree']:
                if item['sha'] is None:
                    run('update-index', '--force-remove', item['path'], **index)
                else:
                    run('update-index', '--add', '--cacheinfo',
                        '%s,%s,%s' % (item['mode'], item['sha'], item['path']), **index)
            return {'sha': run('write-tree', **index)}
        if path == 'commits':
            assert set(body) == {'message', 'tree', 'parents'}, 'a named author stops GitHub signing'
            sha = run('commit-tree', body['tree'], '-p', body['parents'][0], '-m', body['message'])
            return {'sha': sha, 'verification': {'verified': self.signed}}
        if path.startswith('commits/'):
            return {'tree': {'sha': run('rev-parse', path.split('/')[1] + '^{tree}')}}
        if path == 'ref/heads/main':
            return {'object': {'sha': self.head}}
        assert path == 'refs/heads/main' and body['force'] is False
        if self.moves:
            self.head = self.moves.pop(0)
        if self.refuse or run('rev-parse', body['sha'] + '^') != self.head:
            raise subprocess.CalledProcessError(1, 'gh')
        self.head = body['sha']
        return {}


class CommitSignedTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.addCleanup(os.chdir, os.getcwd())
        os.chdir(folder.name)
        git('init', '-q')
        git('config', 'user.name', 'Test')
        git('config', 'user.email', 'test@example.com')
        for name in ('book.pdf', 'old.pdf', 'source.typ'):
            self.write(name, name.encode())
        git('add', '-A')
        git('commit', '-q', '-m', 'start')
        self.start = git('rev-parse', 'HEAD')
        self.write('source.typ', b'merged by someone else')
        git('commit', '-q', '-am', 'other work')
        self.other = git('rev-parse', 'HEAD')
        git('reset', '-q', '--hard', self.start)
        os.remove('old.pdf')
        self.write('book.pdf', bytes(range(256)))
        self.write('new sheet é.pdf', b'new')
        git('add', '-A')

    def write(self, name, data):
        with open(name, 'wb') as handle:
            handle.write(data)

    def commit(self, fake):
        with mock.patch.object(commit_signed, 'gh', fake):
            return commit_signed.commit('o/r', 'main', 'docs: update PDF [skip ci]')

    def test_branch_gets_one_commit_with_the_staged_files(self):
        fake = FakeGitHub(self.start)
        self.assertEqual(self.commit(fake), fake.head)
        self.assertEqual(git('rev-parse', fake.head + '^'), self.start)
        self.assertEqual(git('rev-parse', fake.head + '^{tree}'), git('write-tree'))
        self.assertEqual(git('log', '-1', '--format=%B', fake.head), 'docs: update PDF [skip ci]')

    def test_work_merged_during_the_build_is_kept(self):
        for fake in (FakeGitHub(self.other), FakeGitHub(self.start, moves=[self.other])):
            with self.subTest(moves=fake.moves):
                self.commit(fake)
                self.assertEqual(git('rev-parse', fake.head + '^'), self.other)
                self.assertEqual(git('show', fake.head + ':source.typ'), 'merged by someone else')
                self.assertEqual(git('show', fake.head + ':book.pdf', text=False), bytes(range(256)))

    def test_unsigned_or_wrong_files_leave_the_branch_alone(self):
        for problem in ({'signed': False}, {'corrupt': True}):
            with self.subTest(problem):
                fake = FakeGitHub(self.start, **problem)
                with self.assertRaises(SystemExit):
                    self.commit(fake)
                self.assertEqual(fake.head, self.start)

    def test_a_refused_update_is_reported(self):
        fake = FakeGitHub(self.start, refuse=True)
        with self.assertRaises(subprocess.CalledProcessError):
            self.commit(fake)
        self.assertEqual(fake.head, self.start)

    def test_nothing_staged_is_an_error(self):
        git('reset', '-q', '--hard')
        with self.assertRaises(SystemExit):
            self.commit(FakeGitHub(self.start))


if __name__ == '__main__':
    unittest.main()
