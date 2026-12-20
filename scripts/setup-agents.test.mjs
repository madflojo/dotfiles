import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync,
  realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

function fixture(t) {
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
test "$1 $2 $3 $5 $7 $8 $9 \${10}" = "--yes skills add --skill --agent codex --copy --yes"
test "$6" != unavailable
if [ "$6" = network ]; then
  test "$NODE_USE_ENV_PROXY" = 1
  test "$HTTPS_PROXY" = https://proxy.invalid:8443
  test "$http_proxy" = http://proxy.invalid:8080/
  test "$ALL_PROXY" = 'http://[::1]:3128'
  test "$no_proxy" = 'localhost,.example.invalid,10.0.0.0/8'
  test "$NO_PROXY" = '*'
  test "$NODE_EXTRA_CA_CERTS" = "/fixture/extra ca.pem"
  test "$GIT_SSL_CAINFO" = "/fixture/git.pem"
  test "$SSL_CERT_FILE" = "/fixture/ca.pem"
  test "$SSL_CERT_DIR" = "/fixture/certs"
  test "$npm_config_cafile" = "/fixture/npm.pem"
  test "$GIT_TERMINAL_PROMPT" = 0
  test "$GIT_CONFIG_NOSYSTEM" = 1
  test "$GIT_ALLOW_PROTOCOL" = https
  if env | grep -q 'excluded-fixture'; then exit 42; fi
fi
mkdir -p ".agents/skills/$6/references"
echo "$6" > ".agents/skills/$6/SKILL.md"
echo "$4" > ".agents/skills/$6/references/source"
`, { mode: 0o700 });
  const run = (settings = {}) => spawnSync('/bin/bash', [script], {
    cwd: join(root, 'project'), encoding: 'utf8',
    env: { HOME: home, PATH: join(root, 'bin') + ':/usr/bin:/bin', TMPDIR: root, ...settings },
  });
  const skills = join(home, '.agents/skills');
  return { home, project, run, select, skills };
}

test('cloud agent setup uses a staged installer and preserves existing instructions', t => {
  const { home, project, run, select, skills } = fixture(t);
  for (const row of ['local unavailable', 'local ../escape', 'local example', 'org/repo@main extra', 'org/repo@' + 'a'.repeat(40) + ' extra', 'org/../repo extra']) {
    select(['local example', row]);
    assert.notEqual(run().status, 0);
    assert.ok(!existsSync(skills) && !existsSync(join(home, 'AGENTS.md')));
  }
  const source = 'org/repo';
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

test('editable selection installs current local and upstream skills via the stub', t => {
  const { select, run, skills } = fixture(t);
  const doc = readFileSync(new URL('../docs/agent-skills.md', import.meta.url), 'utf8');
  const rows = doc.split('```text\n')[1].split('\n```')[0].split('\n');
  select(rows);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  for (const row of rows) {
    const [source, name] = row.split(/\s+/);
    const actual = readFileSync(join(skills, name, 'references/source'), 'utf8').trim();
    if (source === 'local') assert.equal(actual, join(skills, '../../..'));
    else {
      assert.match(source, /^[\w-]+\/[\w-]+$/);
      assert.equal(actual, source);
    }
  }
});

test('forwards selected proxy and CA settings only to the stub', t => {
  const { run, select } = fixture(t);
  select(['local network']);
  const result = run({
    NODE_USE_ENV_PROXY: '1', HTTPS_PROXY: 'https://proxy.invalid:8443', http_proxy: 'http://proxy.invalid:8080/',
    ALL_PROXY: 'http://[::1]:3128', no_proxy: 'localhost,.example.invalid,10.0.0.0/8',
    NO_PROXY: '*', NODE_EXTRA_CA_CERTS: '/fixture/extra ca.pem',
    GIT_SSL_CAINFO: '/fixture/git.pem', SSL_CERT_FILE: '/fixture/ca.pem',
    SSL_CERT_DIR: '/fixture/certs', npm_config_cafile: '/fixture/npm.pem',
    GH_TOKEN: 'excluded-fixture', NPM_TOKEN: 'excluded-fixture', NODE_OPTIONS: 'excluded-fixture',
    GIT_SSL_NO_VERIFY: 'excluded-fixture', npm_config_userconfig: 'excluded-fixture',
    HTTPS_PROXY_AUTH: 'excluded-fixture', GIT_SSL_KEY: 'excluded-fixture',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stdout + result.stderr, /excluded-fixture|proxy\.invalid|\/fixture\//);
});

test('rejects unsafe network values without echoing them or staging a skill', t => {
  const { run, select, skills } = fixture(t);
  select(['local example']);
  for (const settings of [
    { HTTPS_PROXY: 'https://user:synthetic@example.invalid' },
    { http_proxy: 'http://proxy.invalid/?token=synthetic' },
    { ALL_PROXY: 'http://proxy.invalid/synthetic' },
    { no_proxy: 'user:synthetic@example.invalid' },
    { NODE_EXTRA_CA_CERTS: 'https://synthetic.invalid/ca' },
  ]) {
    const result = run(settings);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, new RegExp(Object.keys(settings)[0]));
    assert.doesNotMatch(result.stdout + result.stderr, /synthetic|Staging/);
    assert.ok(!existsSync(skills));
  }
});
