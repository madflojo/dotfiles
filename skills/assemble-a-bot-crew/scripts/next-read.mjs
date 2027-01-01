// Pure scheduling advice for one authorized, active fallback watch.
// The owner reconciles duplicate events and applies any approved timer change.
export function sameObservation(previous, current) {
  return ['work', 'revision', 'evidence'].every(key =>
    typeof current[key] === 'string' && current[key].trim() !== '' && previous?.[key] === current[key]);
}

export function nextRead({ activeMinutes, maxMinutes, idle }, {
  outcome, previousMinutes = activeMinutes, dueInMinutes, verifiedWake, recoveryMinutes,
}) {
  for (const minutes of [activeMinutes, maxMinutes, previousMinutes]) {
    if (!Number.isSafeInteger(minutes) || minutes < 1) throw new RangeError('expected positive whole minutes');
  }
  if (maxMinutes < activeMinutes || !['poll', 'event'].includes(idle)) {
    throw new RangeError('invalid watch policy');
  }
  if (dueInMinutes !== undefined && (!Number.isSafeInteger(dueInMinutes) || dueInMinutes < 0)) {
    throw new RangeError('expected nonnegative whole minutes to deadline');
  }
  if (outcome === 'incomplete') return { action: 'reconcile' };
  if (!['changed', 'unchanged', 'empty'].includes(outcome)) throw new RangeError('unknown observation');
  if (dueInMinutes === 0) return { action: 'due' };
  const covered = Number.isSafeInteger(recoveryMinutes) && recoveryMinutes > 0 && recoveryMinutes <= maxMinutes;
  if (covered && outcome === 'empty' && idle === 'event' && verifiedWake === true && dueInMinutes === undefined) {
    return { action: 'standby' };
  }
  const delay = outcome === 'changed' ? activeMinutes : Math.min(maxMinutes, 2 * Math.max(activeMinutes, previousMinutes));
  return { action: 'poll', minutes: Math.min(delay, dueInMinutes ?? maxMinutes) };
}
