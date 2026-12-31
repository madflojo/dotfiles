import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after } from 'node:test';

export function helper(source) {
  const directory = mkdtempSync(join(tmpdir(), 'dotfiles-go-helper-'));
  const binary = join(directory, 'helper');
  after(() => rmSync(directory, { recursive: true, force: true }));
  execFileSync('go', ['build', '-o', binary, resolve(source)], {
    cwd: directory,
    env: { ...process.env, GOTOOLCHAIN: 'local', GOPROXY: 'off', GO111MODULE: 'off', GOWORK: 'off', CGO_ENABLED: '0' },
    stdio: 'pipe',
  });
  return binary;
}
