import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { nextRead, sameObservation } from '../scripts/next-read.mjs';

const template = JSON.parse(readFileSync(new URL('../assets/recurring/schedules.template.json', import.meta.url)));
const watch = template.triggers.find(trigger => trigger.kind === 'fallback');

test('a copied watch starts disabled and gives the operator an idle policy', () => {
  assert.equal(template.enabled, false);
  const recurring = template.triggers.find(trigger => trigger.kind === "scheduled");
  assert.deepEqual(recurring.policy, watch.policy);
  assert.deepEqual(watch?.policy, { activeMinutes: 20, maxMinutes: 240, idle: 'poll' });
  assert.ok(readFileSync(new URL('../assets/recurring/' + watch.promptFile, import.meta.url), 'utf8').trim());
});

const plan = (observation, policy = watch.policy) => nextRead(policy, observation);

test('one empty day costs eight planned reads instead of 72, then activity resets the delay', () => {
  const reads = [];
  let previousMinutes;
  for (let minute = 0; minute < 1440; minute += previousMinutes) {
    reads.push(minute);
    previousMinutes = plan({ outcome: 'empty', previousMinutes }).minutes;
    assert.ok(previousMinutes > 0);
  }
  assert.deepEqual(reads, [0, 40, 120, 280, 520, 760, 1000, 1240]);
  for (const outcome of ['changed', 'changed', 'unchanged', 'changed']) {
    previousMinutes = plan({ outcome, previousMinutes }).minutes;
    assert.equal(previousMinutes, outcome === 'changed' ? 20 : 40);
  }
});

test('event-only standby requires verified coverage and a fully drained queue', () => {
  const policy = { ...watch.policy, idle: 'event' };
  assert.deepEqual(plan({ outcome: 'empty', verifiedWake: true, recoveryMinutes: 120 }, policy), { action: 'standby' });
  assert.deepEqual(plan({ recoveryMinutes: 120, outcome: 'empty' }, policy), { action: 'poll', minutes: 40 });
  assert.equal(plan({ recoveryMinutes: 120, outcome: 'empty', verifiedWake: 'false' }, policy).action, 'poll');
  assert.equal(plan({ recoveryMinutes: 120, outcome: 'unchanged', verifiedWake: true }, policy).action, 'poll');
  assert.equal(plan({ recoveryMinutes: 120, outcome: 'empty', verifiedWake: true }).action, 'poll');
  assert.equal(plan({ recoveryMinutes: 120, outcome: 'changed', verifiedWake: true }, policy).minutes, 20);
});

test('incomplete reads never clear work and known deadlines bound the wait', () => {
  const policy = { ...watch.policy, idle: 'event' };
  assert.deepEqual(plan({ outcome: 'incomplete', verifiedWake: true }, policy), { action: 'reconcile' });
  assert.equal(plan({ outcome: 'empty', verifiedWake: true, recoveryMinutes: 120, dueInMinutes: 7 }, policy).minutes, 7);
  assert.equal(plan({ outcome: 'unchanged', previousMinutes: 240, dueInMinutes: 0 }).action, 'due');
  assert.equal(plan({ outcome: 'changed', dueInMinutes: 5 }).minutes, 5);
});

test('invalid policies and observations cannot silently pause a watch', () => {
  for (const invalid of [{ activeMinutes: 0 }, { maxMinutes: 10 }, { idle: 'stop' }]) {
    assert.throws(() => plan({ outcome: 'empty' }, { ...watch.policy, ...invalid }));
  }
  assert.throws(() => plan({ outcome: 'unknown' }));
  assert.throws(() => plan({ outcome: 'empty', previousMinutes: -1 }));
  assert.throws(() => plan({ outcome: 'empty', dueInMinutes: NaN }));
});

test('same-head check changes wake the watch but exact replays leave its timer alone', () => {
  const earlier = { work: 'PR1', revision: 'abc', evidence: 'check-7:pending' };
  const failed = { ...earlier, evidence: 'check-7:failed' };
  assert.equal(sameObservation(earlier, failed), false);
  assert.equal(plan({ outcome: 'changed', previousMinutes: 240 }).minutes, 20);
  assert.equal(sameObservation(failed, { ...failed }), true);
  assert.equal(sameObservation({ ...failed, evidence: '' }, { ...failed, evidence: '' }), false);
});

test('silent event loss requires an independent check within the cap', () => {
  const policy = { ...watch.policy, idle: 'event' };
  const empty = { outcome: 'empty', verifiedWake: true };
  for (const recoveryMinutes of [undefined, 241, 0]) {
    assert.equal(plan({ ...empty, recoveryMinutes }, policy).action, 'poll');
  }
  assert.equal(plan({ ...empty, recoveryMinutes: 120 }, policy).action, 'standby');
  // A missed event is discovered by the independent check.
  assert.equal(plan({ outcome: 'changed', previousMinutes: 120 }, policy).minutes, 20);
});
