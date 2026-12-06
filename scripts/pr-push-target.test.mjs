import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

test('documented push updates the verified remote head when local names differ', () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'pr-push-target-'));
  const remote = path.join(directory, 'remote.git');
  const local = path.join(directory, 'local');
  const git = (...args) => execFileSync('git', args, {
    cwd: local, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  try {
    execFileSync('git', ['init', '--bare', '--quiet', remote]);
    execFileSync('git', ['init', '--quiet', '--initial-branch=local-fix', local]);
    const commit = message => git('-c', 'commit.gpgsign=false',
      '-c', 'user.name=PR Fixture', '-c', 'user.email=fixture@example.invalid',
      'commit', '--quiet', '--allow-empty', '-m', message);
    commit('original');
    git('remote', 'add', 'origin', remote);
    git('push', '-u', 'origin', 'HEAD:refs/heads/review-fix');
    commit('reviewed change');
    const inspected = git('rev-parse', 'HEAD');
    const reference = readFileSync(
      'skills/fun-pull-requests/references/github-operations.md', 'utf8');
    const command = reference.match(/^git push -u .+$/m)?.[0];
    assert(command, 'reference must include its executable push example');
    execFileSync('sh', ['-c', command.replaceAll('<remote>', 'origin')
      .replaceAll('<verified-head>', 'review-fix')], {
      cwd: local, stdio: ['ignore', 'pipe', 'pipe'],
    });
    const published = git('ls-remote', '--heads', 'origin',
      'refs/heads/review-fix').split(/\s/)[0];
    assert.equal(published, inspected, 'intended PR head must contain reviewed commit');
    assert.equal(git('ls-remote', '--heads', 'origin', 'refs/heads/local-fix'), '',
      'publishing must not create an unintended local-name remote branch');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
