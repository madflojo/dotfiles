import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { chmodSync, linkSync, mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, mkdirSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { helper } from './go-helper-test.mjs';
import { tmpdir } from 'node:os';

const script = helper('skills/repo-baseline-setup/scripts/local.go');
const auditCommand = helper('skills/repo-baseline-setup/scripts/audit.go');
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'baseline-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const at = path => join(root, path);
  const exec = (command, ...args) => execFileSync(command, args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
  const git = (...args) => exec('git', ...args);
  git('init', '-q');
  const run = (...args) => exec(script, ...args);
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
  execFileSync(script,['--apply'],{cwd:at('src')});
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
test('refuses case variants of tracked local content before writing', t => {
  const {at, git, run} = fixture(t);
  git('config', 'core.ignoreCase', 'true');
  mkdirSync(at('.LOCAL'));
  writeFileSync(at('.LOCAL/data'), 'keep');
  git('add', '-f', '.LOCAL/data');
  const input = 'build/\n';
  writeFileSync(at('.gitignore'), input);

  assert.throws(() => run('--apply'), /tracked/);
  assert.equal(readFileSync(at('.gitignore'), 'utf8'), input);
  assert.equal(readFileSync(at('.LOCAL/data'), 'utf8'), 'keep');
  assert.equal(git('ls-files').trim(), '.LOCAL/data');
  for (const folder of ['learnings', 'brainstorming', 'scratch']) {
    assert.ok(!existsSync(at('.LOCAL/' + folder)));
    assert.ok(!existsSync(at('.local/' + folder)));
  }
});

test('reports contradictory rules without rewriting user intent', t => {
  const {at, run} = fixture(t);
  const input = '/.local/\n!/.local/\n';
  writeFileSync(at('.gitignore'),input);
  assert.throws(() => run('--apply'), /conflict/);
  assert.equal(readFileSync(at('.gitignore'),'utf8'), input);
  assert.ok(!existsSync(at('.local')));
});

const workspaceExceptions = {
  'uppercase component': '/*\n!/.LOCAL/\n',
  'escaped literal': '/*\n!/\\.local/\n',
  'escaped uppercase literal': '/*\n!/\\.LOCAL/\n',
  'unescaped trailing spaces': '/*\n!/\\.local   \n',
  'UTF-8 BOM on the first line': '\uFEFF!/\\.local/\n',
};
for (const [description, input] of Object.entries(workspaceExceptions)) {
  test('preserves explicit workspace exception with ' + description, t => {
    const {at, git, run} = fixture(t);
    git('config', 'core.ignoreCase', 'true');
    writeFileSync(at('.gitignore'), input);
    mkdirSync(at('.local'));
    writeFileSync(at('.local/data'), 'keep');

    const status = () => git('status', '--porcelain', '--untracked-files=all');
    const before = status();
    assert.match(before, /[.]local[/]data/);
    assert.throws(() => run('--apply'), /conflict/);
    assert.equal(readFileSync(at('.gitignore'), 'utf8'), input);
    assert.equal(readFileSync(at('.local/data'), 'utf8'), 'keep');
    assert.equal(status(), before);
    assert.ok(!existsSync(at('.local/scratch')));
  });
}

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
  const input = '!.local.env\n!/.local\\ \n';
  writeFileSync(at('.gitignore'), input);
  run('--apply');
  assert.equal(readFileSync(at('.gitignore'), 'utf8'), input + '/.local/\n');
});

test('a large ignore rule does not stall workspace preview', t => {
  const {at} = fixture(t);
  const input = '!/other' + ' '.repeat(80000) + 'file\n';
  writeFileSync(at('.gitignore'), input);
  const output = execFileSync(script, [], {
    cwd: at('.'), encoding: 'utf8', stdio: 'pipe', timeout: 5000,
  });
  assert.match(output, /preview/);
  assert.equal(readFileSync(at('.gitignore'), 'utf8'), input);
  assert.ok(!existsSync(at('.local')));
});

for (const [type, command] of [['file', 'touch'], ['directory', 'mkdir -p']]) {
  test('workspace apply handles a concurrent ' + type + ' creation', t => {
    const {at} = fixture(t);
    mkdirSync(at('bin'));
    const realGit = execFileSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).trim();
    const wrapper = '#!/bin/sh\n' +
      'if [ "$3" = check-ignore ]; then mkdir -p .local; ' + command + ' .local/learnings; fi\n' +
      'exec "$REAL_GIT" "$@"\n';
    writeFileSync(at('bin/git'), wrapper);
    chmodSync(at('bin/git'), 0o700);

    const options = {
      cwd: at('.'), encoding: 'utf8', stdio: 'pipe',
      env: { ...process.env, REAL_GIT: realGit, PATH: at('bin') + ':' + process.env.PATH },
    };
    if (type === 'file') {
      assert.throws(() => execFileSync(script, ['--apply'], options), /unexpected path type/);
    } else {
      assert.match(execFileSync(script, ['--apply'], options), /verified ignored local workspace/);
    }
  });
}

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
  execFileSync(script,['--apply'],{cwd:at('repo\n')});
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

function audit(at) {
  return JSON.parse(execFileSync(auditCommand, [at('.')], { encoding: 'utf8', timeout: 5000 }));
}

test('audit sees conventional targets without executing either runner', t => {
  const {at, git} = fixture(t);
  mkdirSync(at('.github'));
  writeFileSync(at('.github/dependabot.yaml'), 'version: 2\nupdates:\n  - package-ecosystem: "npm"\n');
  writeFileSync(at('Makefile'), '$(shell touch ran)\nbuild test: deps\n\ttouch ran\n');
  writeFileSync(at('Taskfile.yml'), 'tasks:\n  lint:\n    cmds: [touch ran]\n');
  writeFileSync(at('review.md'), 'Review the contract');
  writeFileSync(at('AGENTS.md'), '  ');
  const snapshot = () => ['.github/dependabot.yaml', 'Makefile', 'Taskfile.yml', 'review.md', 'AGENTS.md']
    .map(path => readFileSync(at(path)));
  const contents = snapshot();
  const before = git('status', '--porcelain', '-uall');
  const result = audit(at);
  assert.deepEqual(result['AGENTS.md'], {state:'empty'});
  assert.deepEqual(snapshot(), contents);
  assert.equal(result['review.md'].state, 'present');
  assert.equal(result.makefile.state, 'missing');
  assert.equal(result['REVIEW.md'].state, 'missing');
  assert.deepEqual(result.Makefile.targets, ['build','test']);
  assert.deepEqual(result['Taskfile.yml'].targets, ['lint']);
  assert.deepEqual(result['.github/dependabot.yaml'].ecosystems, ['npm']);
  assert.equal(existsSync(at('ran')), false);
  assert.equal(git('status', '--porcelain', '-uall'), before);
});

test('audit distinguishes missing paths from symlinks and directories', t => {
  const {at} = fixture(t);
  symlinkSync('.', at('.github'));
  symlinkSync('missing', at('AGENTS.md'));
  mkdirSync(at('Makefile'));
  const report = audit(at);
  assert.equal(report['.github/dependabot.yml'].state, 'unchecked');
  assert.equal(report['AGENTS.md'].state, 'unchecked');
  assert.equal(report.Makefile.state, 'unchecked');
  assert.equal(report['REVIEW.md'].state, 'missing');
  assert.equal(existsSync(at('.local')), false);
});

test('irrelevant long indentation does not stall the inventory', t => {
  const {at} = fixture(t);
  mkdirSync(at('.github'));
  writeFileSync(at('.github/dependabot.yml'), ' '.repeat(500000) + 'x');
  assert.deepEqual(audit(at)['.github/dependabot.yml'].ecosystems, []);
});

test('audit follows an explicit root alias while skipping links inside it', t => {
  const {at} = fixture(t);
  mkdirSync(at('repo'));
  symlinkSync('repo', at('alias'));
  writeFileSync(at('repo/README.md'), 'read me');
  symlinkSync('README.md', at('repo/AGENTS.md'));
  symlinkSync('..', at('repo/.github'));
  writeFileSync(at('dependabot.yml'), 'outside');
  const result = audit(() => at('alias'));
  assert.equal(result['README.md'].state, 'present');
  assert.equal(result['AGENTS.md'].state, 'unchecked');
  assert.equal(result['.github/dependabot.yml'].state, 'unchecked');
});
