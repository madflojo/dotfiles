import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { linkSync, mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, mkdirSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const script = resolve('skills/repo-baseline-setup/scripts/local.py');
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'baseline-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const at = path => join(root, path);
  const exec = (command, ...args) => execFileSync(command, args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
  const git = (...args) => exec('git', ...args);
  git('init', '-q');
  const run = (...args) => exec('python3', script, ...args);
  return { at, git, run };
}

test('preview is read-only and repeated setup preserves notes and index', t => {
  const {at, git, run} = fixture(t);
  assert.match(run(), /preview/i);
  assert.ok(!existsSync(at('.gitignore')) && !existsSync(at('.local')));
  run('--apply');
  for (const folder of ['learnings','brainstorming','scratch']) {
    const file = '.local/' + folder + '/example';
    writeFileSync(at(file), 'keep');
    assert.equal(git('check-ignore', file).trim(), file);
  }
  run('--apply');
  assert.equal(readFileSync(at('.local/scratch/example'),'utf8'), 'keep');
  assert.equal(readFileSync(at('.gitignore'),'utf8'), '/.local/\n');
  assert.equal(git('ls-files'), '');
});

test('preserves CRLF and preexisting rules from a subdirectory', t => {
  const {at} = fixture(t);
  writeFileSync(at('.gitignore'),'build/\r\n*.tmp');
  mkdirSync(at('src'));
  execFileSync('python3',[script,'--apply'],{cwd:at('src')});
  assert.equal(readFileSync(at('.gitignore'),'utf8'),'build/\r\n*.tmp\r\n/.local/\r\n');
  assert.ok(!existsSync(at('src/.local')));
});

for (const path of ['.local','.local/scratch','.gitignore']) {
  test('rejects symlink at ' + path + ' before writing', t => {
    const {at, run} = fixture(t);
    if (path.includes('/')) mkdirSync(at('.local'));
    symlinkSync(at('absent'), at(path));
    assert.throws(() => run('--apply'), /symlink/);
    assert.ok(!existsSync(at('absent')) && !existsSync(at('.gitignore')));
  });
}
test('refuses tracked content without hiding it', t => {
  const {at, git, run} = fixture(t);
  mkdirSync(at('.local'));
  writeFileSync(at('.local/data'),'keep');
  git('add','-f','.local/data');
  assert.throws(() => run('--apply'), /tracked/);
  assert.ok(!existsSync(at('.gitignore')));
});
test('reports contradictory rules without rewriting user intent', t => {
  const {at, run} = fixture(t);
  const input = '/.local/\n!/.local/\n';
  writeFileSync(at('.gitignore'),input);
  assert.throws(() => run('--apply'), /conflict/);
  assert.equal(readFileSync(at('.gitignore'),'utf8'), input);
  assert.ok(!existsSync(at('.local')));
});

test('does not append through a hard link', t => {
  const {at, run} = fixture(t);
  writeFileSync(at('other'),'keep');
  linkSync(at('other'), at('.gitignore'));
  assert.throws(() => run('--apply'), /hard link/);
  for (const path of ['other','.gitignore']) assert.equal(readFileSync(at(path),'utf8'),'keep');
  assert.ok(!existsSync(at('.local')));
});

test('unrelated local file exception survives', t => {
  const {at, run} = fixture(t);
  writeFileSync(at('.gitignore'),'!.local.env\n');
  run('--apply');
  assert.equal(readFileSync(at('.gitignore'),'utf8'),'!.local.env\n/.local/\n');
});

test('preserves deleted ignore file and index', t => {
  const {at, run, git} = fixture(t);
  writeFileSync(at('.gitignore'),'keep');
  git('add','-f','.gitignore');
  rmSync(at('.gitignore'));
  assert.throws(() => run('--apply'), /deleted/);
  assert.equal(git('show',':.gitignore'),'keep');
  assert.ok(!existsSync(at('.local')) && !existsSync(at('.gitignore')));
});

test('a trailing newline cannot redirect setup to a sibling checkout', t => {
  const {at, git} = fixture(t);
  git('init','-q','repo');
  git('init','-q','repo\n');
  execFileSync('python3',[script,'--apply'],{cwd:at('repo\n')});
  assert.ok(existsSync(at('repo\n/.local/scratch')));
  assert.ok(!existsSync(at('repo/.gitignore')) && !existsSync(at('repo/.local')));
});

test('preserves a staged deletion of the ignore file', t => {
  const {at, run, git} = fixture(t);
  writeFileSync(at('.gitignore'),'keep');
  git('add','-f','.gitignore');
  git('-c','user.email=test@example.org','-c','user.name=Test','-c','commit.gpgSign=false',
      '-c','core.hooksPath=/dev/null','commit','-qm','fixture');
  git('rm','-q','.gitignore');
  assert.throws(() => run('--apply'), /deleted/);
  assert.ok(!existsSync(at('.local')) && !existsSync(at('.gitignore')));
});
