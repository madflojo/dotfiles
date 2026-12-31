import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));

test('required skills cover every package once and keep trials optional', () => {
  const suite = read('required-skills.json');
  const local = Object.keys(read('release-please-config.json').packages)
    .map(path => path.split('/').at(-1)).sort();
  assert.deepEqual(suite.required['./skills'].toSorted(), local);
  assert.deepEqual(suite.required['juliusbrussee/caveman'], ['caveman']);
  const names = Object.values(suite).flatMap(group => Object.values(group).flat());
  assert.equal(new Set(names).size, names.length);
  for (const name of names) assert.match(name, /^[a-z0-9-]+$/);
  assert.equal(Object.values(suite.compare).flat().length, 6);
});

test('every required skill has a representative evaluation case', () => {
  const required = Object.values(read('required-skills.json').required).flat();
  const cases = read('evals/required-skills.json').cases;
  assert.deepEqual(cases.map(item => item.skill).sort(), required.sort());
  for (const item of cases) {
    assert.ok(item.request.trim(), item.skill);
    assert.ok(item.criterion.trim(), item.skill);
  }
});

test('documented staging stops before installation on failed or empty lookup', () => {
  const example = readFileSync('docs/suite.md', 'utf8').split('```sh\n')[1].split('```')[0];
  for (const [lookup, count] of [['return 1', 0], ['return 0', 0], ['echo first second', 3]]) {
    const result = spawnSync('sh', ['-c', [
      'node() { ' + lookup + '; }',
      'gh() { echo install; }',
      example
    ].join('\n')], { encoding:'utf8', env:{ STAGE:'/staged', CAVEMAN_REPO:'/source', PATH:'/usr/bin:/bin' } });
    assert.equal(result.status, count ? 0 : 1);
    assert.equal(result.stdout, 'install\n'.repeat(count));
  }
});

test('observability profile focuses on instrumentation and dashboard diagnostics', () => {
  const suite = read('required-skills.json');
  assert.deepEqual(suite.onDemand['grafana/skills'], [
    'app-observability', 'dashboarding', 'opentelemetry',
    'prometheus-cardinality-troubleshooter', 'prometheus-label-strategy', 'promql',
  ]);
});
