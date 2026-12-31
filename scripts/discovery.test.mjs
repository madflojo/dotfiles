import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, symlinkSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { helper } from './go-helper-test.mjs';

const command = helper('skills/learn-this-project/scripts/landmarks.go');
const scan = root => JSON.parse(execFileSync(command, [root], {stdio:'pipe'}));

test('landmarks are shallow paths, never contents, symlinks or generated trees', t => {
  const root = mkdtempSync(join(tmpdir(), 'landmarks-'));
  t.after(() => rmSync(root, {force:true, recursive:true}));
  for (const dir of ['lib','node_modules','.local','lib/src']) {
    mkdirSync(join(root,dir));
    writeFileSync(join(root,dir,'go.mod'), 'private value');
  }
  symlinkSync('lib', join(root,'link'));
  symlinkSync('lib/go.mod', join(root,'README.md'));
  writeFileSync(join(root,'package.json'), 'malformed');
  assert.deepEqual(scan(root), {paths:['package.json','lib/go.mod'], truncated:false});
  assert.throws(() => scan(join(root, 'missing')), /Command failed/);
});

test('root signals survive truncation', t => {
  const root = mkdtempSync(join(tmpdir(), 'landmarks-'));
  t.after(() => rmSync(root, {force:true, recursive:true}));
  for (let i = 0; i < 41; i++) {
    mkdirSync(join(root, String(i)));
    writeFileSync(join(root, String(i), 'Makefile'), '');
  }
  writeFileSync(join(root, 'README.md'), '');
  const result = scan(root);
  assert.equal(result.paths.length, 40);
  assert.equal(result.paths[0], 'README.md');
  assert.equal(result.truncated, true);
});
