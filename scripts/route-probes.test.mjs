import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from 'js-yaml';

const read = path => readFileSync(path, 'utf8');
const probes = JSON.parse(read('evals/route-probes.json'));
const catalog = JSON.parse(read('required-skills.json')).required['./skills'].map(name => {
  const source = read('skills/' + name + '/SKILL.md');
  const { description } = load(source.split('---')[1]);
  return [name, description];
});

// Vocabulary smoke test only. Ignore common words and explicit exclusions.
function words(text) {
  return new Set(text.toLowerCase().match(/[a-z]{4,}/g)?.filter(word =>
    !['this', 'that', 'when', 'with', 'after', 'from', 'before', 'against', 'should'].includes(word)));
}

function matches(prompt, entries) {
  const query = words(prompt);
  const scores = entries.map(([name, description]) => {
    const cues = words(description.split(/\bSkip\b/)[0]);
    return [name, [...query].filter(word => cues.has(word)).length];
  });
  const best = Math.max(2, ...scores.map(([, score]) => score));
  return scores.filter(([, score]) => score === best).map(([name]) => name).sort();
}

for (const [prompt, expected] of probes) {
  test('description probe — ' + prompt, () => {
    const want = expected ? [expected] : [];
    assert.deepEqual(matches(prompt, catalog), want);
    assert.deepEqual(matches(prompt, catalog.toReversed()), want);
  });
}

test('equal matches expose a collision instead of silently picking a winner', () => {
  const prompt = 'Debug a flaky checkout';
  assert.deepEqual(matches(prompt, [['a', prompt], ['b', prompt]]), ['a', 'b']);
});
