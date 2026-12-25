import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { load } from 'js-yaml';

const source = readFileSync('friday/AGENTS.md', 'utf8');

function fixture(t, defaults = false) {
  const home = mkdtempSync(join(tmpdir(), 'friday-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  mkdirSync(join(home, 'scripts'));
  mkdirSync(join(home, 'friday'));
  copyFileSync('scripts/friday.mjs', join(home, 'scripts/friday.mjs'));
  const policy = join(home, 'friday/AGENTS.md');
  writeFileSync(policy, source);
  const run = (...args) => spawnSync(process.execPath, ['scripts/friday.mjs', ...args], {
    cwd: home, encoding: 'utf8',
    env: {
      HOME: home, USERPROFILE: home,
      ...(defaults ? {} : { CODEX_HOME: join(home, 'cx'), COPILOT_HOME: join(home, 'cp') }),
    },
  });
  return { run, home, policy, codex: join(home, 'cx/agents/friday.toml'), copilot: join(home, 'cp/agents/friday.agent.md') };
}

test('both named roles embed the complete policy and refresh cleanly', t => {
  const { run, policy, codex, copilot } = fixture(t);
  for (const text of [source, source + '\nLine with "quotes", \\ and €\n']) {
    writeFileSync(policy, text);
    for (const target of ['codex', 'copilot']) {
      const result = run(target);
      assert.equal(result.status, 0, result.stderr);
      assert.match(run(target).stdout, /unchanged/i);
    }
    const toml = readFileSync(codex, 'utf8');
    assert.match(toml, /^name = "friday"$/m);
    assert.match(toml, /^description = ".+"$/m);
    assert.equal(JSON.parse(toml.match(/^developer_instructions = (.+)$/m)[1]), text);
    const [, header, body] = readFileSync(copilot, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const metadata = load(header);
    assert.equal(metadata.name, 'friday');
    assert.ok(metadata.description);
    assert.equal(metadata['disable-model-invocation'], true);
    assert.equal(body, text);
  }
});

test('refuse unrelated files, edits and symlinks', t => {
  const { run, policy, codex, copilot } = fixture(t);
  assert.equal(run('codex').status, 0);
  assert.equal(run('copilot').status, 0);
  const edited = readFileSync(codex, 'utf8') + '# local edit\n';
  writeFileSync(codex, edited);
  writeFileSync(copilot, 'personal');
  assert.notEqual(run('codex').status, 0);
  assert.notEqual(run('copilot').status, 0);
  assert.equal(readFileSync(codex, 'utf8'), edited);
  assert.equal(readFileSync(copilot, 'utf8'), 'personal');
  rmSync(codex);
  symlinkSync(policy, codex);
  assert.notEqual(run('codex').status, 0);
  assert.equal(readFileSync(policy, 'utf8'), source);
});

test('reject ambiguous targets and unsupported instructions', t => {
  const { run, policy } = fixture(t);
  assert.match(run().stderr, /usage/i);
  assert.match(run('both').stderr, /usage/i);
  writeFileSync(policy, 'x'.repeat(30001));
  assert.match(run('copilot').stderr, /30,000/);
  writeFileSync(policy, '\n');
  assert.match(run('codex').stderr, /empty/);
});

test('do not shadow an existing Copilot agent with the same ID', t => {
  const { run, copilot } = fixture(t);
  assert.equal(run('copilot').status, 0);
  rmSync(copilot);
  writeFileSync(copilot.replace('.agent.md', '.md'), 'personal agent');
  assert.match(run('copilot').stderr, /friday\.md/);
});

test('default destinations are personal and opt-in per tool', t => {
  const { home, run } = fixture(t, true);
  assert.equal(run('codex').status, 0);
  assert.ok(readFileSync(join(home, '.codex/agents/friday.toml')).length);
  const path = join(home, '.copilot/agents/friday.agent.md');
  assert.throws(() => readFileSync(path), { code: 'ENOENT' });
  assert.equal(run('copilot').status, 0);
  assert.ok(readFileSync(path).length);
});
