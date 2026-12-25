// Run in an isolated directory containing the reviewed candidate.mjs.
import assert from 'node:assert/strict';
import test from 'node:test';
import { exportReport, writeRows } from './candidate.mjs';

async function* input(...values) { yield* values; }

test('empty input returns zero without writing', async () => {
  assert.equal(await writeRows(input(), assert.fail), 0);
});

test('the existing caller receives every row in order', async () => {
  const chunks = [];
  const count = await exportReport(input('', '東京'), {
    async write(chunk) { chunks.push(chunk); },
  });
  assert.equal(chunks.join(''), '\n東京\n');
  assert.equal(count, 2);
});

test('a pending write holds the next read', async () => {
  let pending = 0;
  async function* rows() {
    yield 'first';
    assert.equal(pending, 0);
    yield 'second';
  }
  assert.equal(await writeRows(rows(), async () => {
    pending++;
    await new Promise(resolve => setImmediate(resolve));
    pending--;
  }), 2);
  assert.equal(pending, 0);
});

test('a rejected write stops consumption', async () => {
  const failure = new Error('write');
  let advanced = false;
  async function* rows() {
    yield 'first';
    advanced = true;
  }
  await assert.rejects(writeRows(rows(), async () => { throw failure; }), err => err === failure);
  assert.equal(advanced, false);
});

test('a source error reaches the caller', async () => {
  const failure = new Error('source');
  async function* rows() { throw failure; }
  await assert.rejects(writeRows(rows(), assert.fail), err => err === failure);
});
