import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const reference = readFileSync(
  'skills/fun-pull-requests/references/github-operations.md', 'utf8');

for (const moveHead of [false, true]) {
  test(`documented publication pins inspected SHA with differing branch names (HEAD moves: ${moveHead})`, () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'pr-push-target-'));
    const fetchRemote = path.join(directory, 'fetch.git');
    const pushRemote = path.join(directory, 'push.git');
    const local = path.join(directory, 'local');
    const git = (...args) => execFileSync('git', args, {
      cwd: local, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
    try {
      for (const remote of [fetchRemote, pushRemote]) {
        execFileSync('git', ['init', '--bare', '--quiet', remote]);
      }
      execFileSync('git', ['init', '--quiet', '--initial-branch=local-fix', local]);
      const commit = message => git('-c', 'commit.gpgsign=false',
        '-c', 'user.name=PR Fixture', '-c', 'user.email=fixture@example.invalid',
        'commit', '--quiet', '--allow-empty', '-m', message);
      commit('original');
      git('remote', 'add', 'origin', fetchRemote);
      git('remote', 'set-url', '--push', 'origin', pushRemote);
      git('push', 'origin', 'HEAD:refs/heads/review-fix');
      commit('reviewed change');
      const inspected = git('rev-parse', 'HEAD');
      // Fetch already has the expected SHA: querying it could hide a failed push.
      git('push', fetchRemote, 'HEAD:refs/heads/review-fix');
      const block = reference.match(/```bash\nINSPECTED_HEAD=[\s\S]*?\n```/)?.[0];
      assert(block, 'reference must include executable publication and readback');
      let script = block.slice('```bash\n'.length).split('\nPR_HEAD_ARG=')[0];
      script = script.replaceAll('<reviewed-local-commit-sha>', inspected)
        .replaceAll('<verified-single-push-url>', pushRemote)
        .replaceAll('<verified-head>', 'review-fix')
        .replaceAll('<remote>', 'origin');
      if (moveHead) {
        script = script.replace('git push ',
          `git -c commit.gpgsign=false -c user.name=Fixture -c user.email=fixture@example.invalid commit --quiet --allow-empty -m concurrent\ngit push `);
      }
      execFileSync('sh', ['-c', script], { cwd: local, stdio: ['ignore', 'pipe', 'pipe'] });
      assert.equal(git('ls-remote', '--heads', pushRemote,
        'refs/heads/review-fix').split(/\s/)[0], inspected);
      assert.equal(git('ls-remote', '--heads', pushRemote, 'refs/heads/local-fix'), '');
      if (moveHead) assert.notEqual(git('rev-parse', 'HEAD'), inspected);
      assert.match(script, /git ls-remote --heads "\$PUSH_URL"/,
        'readback must query the verified push destination');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
}

test('GitHub examples bind PR lookup, creation and readback to the verified repository', () => {
  const shell = [...reference.matchAll(/```bash\n([\s\S]*?)```/g)]
    .map(match => match[1]).join('\n');
  const commands = [...shell.matchAll(/gh pr (?:list|create|view) [^\n]+/g)]
    .map(match => match[0]);
  assert(commands.length >= 3);
  assert.match(shell, /gh api --method GET --paginate/);
  assert.match(shell, /'repos\/<verified-owner\/repository>\/pulls'/);
  assert.match(shell, /-f head='<verified-head-owner>:<verified-head>'/);
  for (const command of commands) {
    assert.match(command, /--repo '<verified-owner\/repository>'/);
  }
  const jsonFields = [...reference.matchAll(/--json ([^\n]+)/g)].map(match => match[1]);
  for (const fields of jsonFields.filter(fields => fields.includes('$HEAD_FIELDS'))) {
    assert.match(reference, /HEAD_FIELDS='headRefName,headRefOid,headRepositoryOwner,headRepository'/);
  }
  assert.match(reference, /Stop if a candidate lacks identity fields or multiple candidates/);
});
