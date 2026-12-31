import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { load } from 'js-yaml';
import { skillNames } from './files.mjs';

const root = process.cwd();
const names = skillNames();
const cli = path.join(root, 'node_modules/skills/bin/cli.mjs');
// GitHub CLI normalizes blank lines immediately after its tracking frontmatter.
const body = text => text.replace(/^---\r?\n[\s\S]*?\r?\n---\s*\n/, '');
const frontmatter = text => load(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);

function verify(source, destination) {
  assert.deepEqual(readdirSync(destination).sort(), readdirSync(source).sort());
  for (const file of readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, file.name);
    const to = path.join(destination, file.name);
    if (file.isDirectory()) verify(from, to);
    else if (file.name === 'SKILL.md') {
      const original = readFileSync(from, 'utf8');
      const installed = readFileSync(to, 'utf8');
      assert.equal(body(installed), body(original));
      const actual = frontmatter(installed);
      for (const [key, value] of Object.entries(frontmatter(original))) {
        if (key === 'metadata') {
          for (const [field, data] of Object.entries(value)) assert.deepEqual(actual.metadata[field], data);
        } else assert.deepEqual(actual[key], value);
      }
    } else assert.deepEqual(readFileSync(to), readFileSync(from));
  }
}

function verifyHelpers(installed, temporary) {
  const scripts = path.join(installed, 'scripts');
  let files;
  try {
    files = readdirSync(scripts).filter(file => file.endsWith('.go'));
  } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }
  for (const file of files) {
    const binary = path.join(temporary, 'check-helper');
    execFileSync('go', ['build', '-o', binary, path.join(scripts, file)], {
      cwd: temporary, stdio: 'pipe',
      env: { ...process.env, GOTOOLCHAIN: 'local', GOPROXY: 'off', GO111MODULE: 'off', GOWORK: 'off', CGO_ENABLED: '0' },
    });
    execFileSync(binary, ['--help'], { cwd: temporary, stdio: 'pipe' });
  }
}

for (const name of names) {
  const temporary = mkdtempSync(path.join(tmpdir(), 'dotfiles-install-'));
  try {
    const target = path.join(temporary, 'github-cli');
    execFileSync('gh', ['skill', 'install', root, name, '--from-local', '--dir', target], {
      cwd: temporary, stdio: 'pipe', env: { ...process.env, CI: 'true' },
    });
    assert.deepEqual(readdirSync(target), [name]);
    verify(path.join(root, 'skills', name), path.join(target, name));
    verifyHelpers(path.join(target, name), temporary);
    execFileSync(process.execPath, [cli, 'add', root, '--skill', name, '--agent', 'codex', '--copy', '--yes'], {
      cwd: temporary, stdio: 'pipe', env: { ...process.env, CI: 'true', DISABLE_TELEMETRY: '1', XDG_STATE_HOME: path.join(temporary, 'state') },
    });
    const skills = path.join(temporary, '.agents/skills');
    assert.deepEqual(readdirSync(skills), [name]);
    verify(path.join(root, 'skills', name), path.join(skills, name));
    verifyHelpers(path.join(skills, name), temporary);
    console.log(`${name}: isolated selective installs passed (gh and Skills CLI)`);
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

// A synthetic root tag exercises selective installation from a tagged checkout.
const fixture = mkdtempSync(path.join(tmpdir(), 'dotfiles-tag-'));
try {
  const source = path.join(fixture, 'source');
  const checkout = path.join(fixture, 'checkout');
  const target = path.join(fixture, 'installed');
  mkdirSync(path.join(source, 'skills'), { recursive: true });
  for (const name of ['learn-this-project', 'review-this']) {
    cpSync(path.join(root, 'skills', name), path.join(source, 'skills', name), { recursive: true });
  }
  const git = (args, cwd = source) => execFileSync('git', args, { cwd, stdio: 'pipe' });
  git(['init', '-q']);
  git(['add', '--', 'skills']);
  git(['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
    '-c', 'commit.gpgSign=false', 'commit', '-qm', 'synthetic release fixture']);
  git(['-c', 'tag.gpgSign=false', 'tag', 'v1.0.0']);
  git(['clone', '--quiet', '--branch', 'v1.0.0', source, checkout], fixture);
  execFileSync('gh', ['skill', 'install', checkout, 'learn-this-project',
    '--from-local', '--dir', target], {
    cwd: fixture, stdio: 'pipe', env: { ...process.env, CI: 'true' },
  });
  assert.deepEqual(readdirSync(target), ['learn-this-project']);
  verify(path.join(checkout, 'skills/learn-this-project'), path.join(target, 'learn-this-project'));
  verifyHelpers(path.join(target, 'learn-this-project'), fixture);
  const consumer = path.join(fixture, 'consumer');
  mkdirSync(consumer);
  writeFileSync(path.join(consumer, 'go.mod'), 'malformed module');
  writeFileSync(path.join(consumer, 'go.work'), 'malformed workspace');
  const skill = path.join(target, 'learn-this-project');
  const fence = String.fromCharCode(96).repeat(3);
  const example = readFileSync(path.join(skill, 'SKILL.md'), 'utf8')
    .split(fence + 'sh\n')[1].split(fence)[0];
  const output = execFileSync('sh', ['-c', example], {
    cwd: consumer, env: { ...process.env, SKILL_DIR: skill }, encoding: 'utf8', timeout: 60000,
  });
  assert.deepEqual(JSON.parse(output), { paths: ['go.mod', 'go.work'], truncated: false });
  console.log('Synthetic root tag: selective installation and standalone helper passed.');
} finally {
  rmSync(fixture, { recursive: true, force: true });
}
