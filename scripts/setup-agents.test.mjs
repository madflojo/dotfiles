import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync,
  realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('cloud agent setup uses a staged installer and preserves existing instructions', t => {
  const root = mkdtempSync(join(realpathSync(tmpdir()), 'agent-setup-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const home = join(root, 'home');
  for (const dir of ['home', 'bin', 'project', 'docs', 'scripts']) mkdirSync(join(root, dir));
  const script = join(root, 'scripts/setup-agents.sh');
  copyFileSync(new URL('./setup-agents.sh', import.meta.url), script);
  for (const suffix of ['', '-working-style', '-workflow', '-validation', '-review', '-architecture']) {
    writeFileSync(join(root, 'AGENTS' + suffix + '.md'), 'shared');
  }
  const list = join(root, 'docs/agent-skills.md');
  const select = rows => writeFileSync(list, ['```text', ...rows, '```', ''].join('\n'));
  const project = join(root, 'project/AGENTS.md');
  writeFileSync(project, 'keep');
  writeFileSync(join(root, 'bin/npx'), `#!/bin/sh
set -eu
test "$1 $2 $3 $5 $7 $8 $9 \${10}" = "--yes skills@1.11.0 add --skill --agent codex --copy --yes"
test "$6" != unavailable
mkdir -p ".agents/skills/$6/references"
echo "$6" > ".agents/skills/$6/SKILL.md"
echo "$4" > ".agents/skills/$6/references/source"
`, { mode: 0o700 });
  const run = () => spawnSync('/bin/bash', [script], {
    cwd: join(root, 'project'), encoding: 'utf8',
    env: { HOME: home, PATH: join(root, 'bin') + ':/usr/bin:/bin', TMPDIR: root },
  });
  const skills = join(home, '.agents/skills');
  for (const row of ['local unavailable', 'local ../escape', 'local example', 'org/repo@main example']) {
    select(['local example', row]);
    assert.notEqual(run().status, 0);
    assert.ok(!existsSync(skills) && !existsSync(join(home, 'AGENTS.md')));
  }
  const source = 'org/repo@' + 'a'.repeat(40);
  select(['local example', source + ' extra']);
  const guide = join(home, 'AGENTS-validation.md');
  writeFileSync(guide, 'custom');
  assert.match(run().stderr, /Conflict/);
  assert.ok(!existsSync(skills));
  rmSync(guide);
  for (let i = 0; i < 2; i++) {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
  }
  assert.equal(readFileSync(project, 'utf8'), 'keep');
  assert.equal(readFileSync(join(home, '.codex/AGENTS.md'), 'utf8'), 'shared');
  assert.equal(readFileSync(join(skills, 'extra/references/source'), 'utf8').trim(), source);
  symlinkSync(project, join(skills, 'example/link'));
  assert.match(run().stderr, /Unsafe entry/);
});
