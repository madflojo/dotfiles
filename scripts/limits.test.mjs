import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { helper } from './go-helper-test.mjs';

const check = helper('skills/non-functional-requirements/scripts/check-limits.go');
const limits = { peak_p99_ms: { max: 100 }, recovery_jobs: { min: 12 } };
const exact = { peak_p99_ms: 100, recovery_jobs: 12 };

function run(t, expected, observed) {
  const dir = mkdtempSync(join(tmpdir(), 'limits-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const paths = [expected, observed].map((value, i) => {
    const path = join(dir, i + '.json');
    writeFileSync(path, typeof value === 'string' ? value : JSON.stringify(value));
    return path;
  });
  return spawnSync(check, paths, { encoding: 'utf8', timeout: 5000 });
}

test('bounds include equality and every breach names its metric', t => {
  assert.equal(run(t, limits, exact).status, 0);
  assert.equal(run(t, limits, { peak_p99_ms: 90, recovery_jobs: 13 }).status, 0);
  const result = run(t, limits, { peak_p99_ms: 101, recovery_jobs: 11 });
  assert.equal(result.status, 1);
  for (const key in limits) assert.match(result.stderr, new RegExp(key));
});

test('decimal comparisons preserve precision in both inputs', t => {
  assert.equal(run(t, '{"x":{"min":1.00000000000000001}}', { x: 1 }).status, 1);
  assert.equal(run(t, '{"x":{"max":9007199254740992}}', '{"x":9007199254740993.0}').status, 1);
  assert.equal(run(t, '{"x":{"max":0.100}}', '{"x":0.1}').status, 0);
  assert.equal(run(t, { loss: { max: 0 } }, '{"loss":1e-400}').status, 1);
  assert.equal(run(t, { total: { max: 1 } }, '{"total":1.00000000000000001}').status, 1);
});

test('valid Unicode keys retain exact identity', t => {
  assert.equal(run(t, '{"\\ud83d\\ude00":{"max":1}}', '{"😀":1}').status, 0);
  assert.equal(run(t, '{"\\ufffd":{"max":1}}', '{"�":1}').status, 0);
  assert.equal(run(t, '{"\\\\ud800":{"max":1}}', '{"\\\\ud800":1}').status, 0);
});

test('bad inputs never count as passing measurements or ordinary breaches', t => {
  for (const [rules, values] of [
    [{}, {}], [limits, { recovery_jobs: 10 }], [limits, {...exact, extra: 1}],
    [limits, { peak_p99_s: 1, recovery_jobs: 12 }], [limits, { idle_p99_ms: 1, recovery_jobs: 12 }],
    [{ x: { max: 0 } }, { x: false }], [{ x: { minimum: 1 } }, { x: 2 }],
    [{ x: { max: 1, min: 2 } }, { x: 1 }], [limits, '[]'], [limits, '{'],
    [{x:{min:0}}, '{"x":0,"x":2}'], [{x:{max:0}}, '{"x":NaN}'],
    [{x:{min:0}}, '{"x":1e999}'], [{x:{min:true}}, {x:1}],
    ['{"\\ud800":{"max":1}}', '{"\\udc00":1}'],
    ['{"\\uDEAD":{"max":1}}', '{"\\uFFFD":1}'],
    ['{"x":{"max":1}}', '{"\\uD800":1}'],
  ]) {
    const result = run(t, rules, values);
    assert.equal(result.status, 2, result.stderr);
    assert.match(result.stderr, /invalid/i);
    assert.equal(result.stdout, '');
  }
});
