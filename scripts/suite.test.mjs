import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { skillNames } from './files.mjs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));

test('the suite lists every local package once and keeps trials optional', () => {
  const suite = read('required-skills.json');
  const local = skillNames();
  const listedLocal = Object.values(suite).flatMap(group => group['./skills'] ?? []);
  assert.deepEqual(listedLocal.toSorted(), local);
  assert(suite.onDemand['./skills'].includes('deck-it-out'));
  assert.deepEqual(suite.required['juliusbrussee/caveman'], ['caveman']);
  const names = Object.values(suite).flatMap(group => Object.values(group).flat());
  assert.equal(new Set(names).size, names.length);
  assert(!names.includes('frontend-slides'));
  for (const name of names) assert.match(name, /^[a-z0-9-]+$/);
  assert.equal(Object.values(suite.compare).flat().length, 6);
});

test('Deck It Out exposes one standalone skill entrypoint', () => {
  const files = readdirSync('skills/deck-it-out', { recursive: true });
  assert.deepEqual(files.filter(file => basename(file) === 'SKILL.md'), ['SKILL.md']);
});

test('every required skill has a representative evaluation case', () => {
  const { './skills': local, ...external } = read('required-skills.json').required;
  const catalog = read('evals/required-skills.json');
  assert.deepEqual(catalog.localCasePaths.toSorted(),
    local.toSorted().map(name => `skills/${name}/evals/coverage.json`));
  const localCases = catalog.localCasePaths.flatMap(path => {
    const [, name] = path.split('/');
    const { cases } = read(path);
    assert(cases.length > 0 && cases.every(item => item.skill === name), path);
    return cases;
  });
  const cases = [...localCases, ...catalog.externalCases];
  assert.deepEqual(catalog.externalCases.map(item => item.skill).sort(),
    Object.values(external).flat().sort());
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
