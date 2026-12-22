import assert from 'node:assert/strict';
import { createHash } from "node:crypto";

import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const builder = fileURLToPath(new URL('../skills/project-blueprint/scripts/build.mjs', import.meta.url));
const calm = 'https://calm.finos.org/release/1.3/meta/';
const schema = 'https://project-blueprint.invalid/schema/project-context.json';

test('builds source-backed pages, rejects invalid data, preserves previous preview and rebuilds cleanly', t => {
  const root = mkdtempSync(join(tmpdir(), 'blueprint-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'project');
  const output = join(root, 'handbook');
  mkdirSync(project);
  const write = (name, value) => writeFileSync(join(project, name), typeof value === 'string' ? value : JSON.stringify(value));
  const read = path => readFileSync(join(output, path), 'utf8');
  const git = (...args) => assert.equal(spawnSync('git', args, { cwd: project }).status, 0);
  git('init', '-q');
  const config = {
    title: 'Reservations handbook',
    documents: ['prd.md', 'decision.md'],
    assets: ['status.png'],
    snapshots: [{ source: 'target.calm.json', level: 2, state: 'proposed' }],
    context: 'project-context.json',
  };
  write('blueprint.json', config);
  const model = {
    $schema: calm + 'calm.json',
    nodes: [
      { 'unique-id': 'guest', 'node-type': 'actor', name: 'Guest', description: 'Places a booking.' },
      { 'unique-id': 'booking', 'node-type': 'service', name: 'Reservations', description: 'Accept bookings.' },
    ],
    relationships: [{ 'unique-id': 'places', description: 'Places booking.',
      'relationship-type': { connects: { source: { node: 'guest' }, destination: { node: 'booking' } } } }],
  };
  write('target.calm.json', model);
  const context = {
    $schema: schema, 'unique-id': 'bookings', type: 'project-context', 'target-type': ['architecture'],
    target: ['target.calm.json'], 'applies-to': ['booking'],
    data: {
      intent: [{ id: 'I-1', statement: 'Preserve bookings.', source: 'prd.md#intent', elements: ['booking'] }],
      principles: [],
      functionalRequirements: [{ id: 'FR-1', statement: 'Preserve bookings.', source: 'prd.md#intent',
        elements: ['booking'], verification: 'decision.md#verification' }],
      nonFunctionalRequirements: [],
    },
  };
  write('project-context.json', context);
  writeFileSync(join(project, 'status.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jEkoAAAAASUVORK5CYII=', 'base64'));
  const prd = '# Product\n\n## Intent\n\nPreserve bookings. [Decision](decision.md#verification).\n\n![Status](status.png)\n';
  write('prd.md', prd);
  write('decision.md', '# Decision\n\n## Verification\n\n[Architecture](target.calm.json#architecture).\n');
  const run = () => spawnSync(process.execPath, [builder, project, 'blueprint.json', output, '--draft'], { encoding: 'utf8' });
  const first = run();
  assert.equal(first.status, 0, first.stderr);
  const original = read('index.html');
  assert.match(original, /No current implementation has been observed/);
  assert.match(original, /Draft project context has no recorded review/);
  assert.match(original, /base revision <code title="unborn"/);
  assert.match(original, /decision\/index.html#verification">Verification/);
  assert.match(original, /target\/index.html#element-booking">booking/);
  assert.match(original, /Proposed/);
  assert.match(read('docs/prd/index.html'), /\.\.\/decision\/index\.html#verification/);
  assert.match(read('docs/prd/index.html'), /src="data:image\/png;base64,/);
  assert.match(read('architecture/target/index.html'), /class="mermaid"/);

  const statusPath = output + '.status.json';
  const ownedStatus = readFileSync(statusPath);
  writeFileSync(statusPath, '{"status":"outside record"}');
  assert.match(run().stderr, /Status path must be new or Blueprint-managed/);
  assert.equal(readFileSync(statusPath, 'utf8'), '{"status":"outside record"}');
  writeFileSync(statusPath, ownedStatus);
  model.nodes[1].interfaces = [{ 'unique-id': 'schema', 'definition-url': 'unselected.json' }];
  write('target.calm.json', model);
  assert.match(run().stderr, /Unsupported CALM reference definition-url/);
  delete model.nodes[1].interfaces;
  write('target.calm.json', model);

  context.data.intent[0].elements = ['unknown'];
  write('project-context.json', context);
  assert.match(run().stderr, /Unknown CALM element/);
  assert.equal(read('index.html'), original);
  assert.match(readFileSync(output + '.status.json', 'utf8'), /stale/);
  context.data.intent[0].elements = ['booking'];
  context.data.intent[0].statement = '';
  write('project-context.json', context);
  assert.match(run().stderr, /Decorator schema/);
  context.data.intent[0].statement = 'Preserve bookings.';
  write('project-context.json', context);
  const digest = file => createHash('sha256').update(readFileSync(join(project, file))).digest('hex');
  config.reviewedContextDigest = digest('project-context.json');
  config.reviewedContextSources = { 'prd.md': digest('prd.md') };
  write('blueprint.json', config);
  write('prd.md', prd.replace('Preserve bookings.', 'Loses bookings.'));
  assert.match(run().stderr, /Stale or missing decorator source review/);
  write('prd.md', prd);
  context.data.functionalRequirements[0].verification = 'decision.md#missing';
  write('project-context.json', context);
  assert.match(run().stderr, /Stale decorator review/);
  delete config.reviewedContextDigest;
  delete config.reviewedContextSources;
  write('blueprint.json', config);
  assert.match(run().stderr, /Missing fragment.*#missing/);
  delete context.data.functionalRequirements[0].verification;
  write('project-context.json', context);
  write('prd.md', '# Product\n\n## Intent\n\n[Broken](decision.md#missing).\n');
  assert.match(run().stderr, /Missing fragment/);
  write('prd.md', '# Product\n\n## Intent\n\n[Outside](../secret.md).\n');
  assert.match(run().stderr, /Outside the selected inputs/);
  config.documents.push('prd.md');
  write('blueprint.json', config);
  assert.match(run().stderr, /Duplicate source/);
  // A space and its slug separator collide on case-sensitive and case-insensitive filesystems.
  config.documents = ['prd.md', 'duplicate path.md', 'duplicate-path.md'];
  write('duplicate path.md', '# First\n');
  write('duplicate-path.md', '# Second\n');
  write('blueprint.json', config);
  assert.match(run().stderr, /Route collision/);
  config.documents = ['prd.md'];
  write('blueprint.json', config);
  write('prd.md', '---\npermalink: /override/\n---\n# Product\n\n## Intent\n\n{{ 9 | plus: 10 }} <script>danger</script>');
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(read('docs/prd/index.html'), /\{\{ 9 \| plus: 10 \}\}/);
  assert.match(read('docs/prd/index.html'), /&lt;script&gt;/);
  assert.throws(() => read('docs/decision/index.html'), /ENOENT/);
  assert.throws(() => read('override/index.html'), /ENOENT/);
  const rebuilt = read('index.html');
  const routes = read('routes.json');
  assert.match(readFileSync(output + '.status.json', 'utf8'), /"status": "ready"/);
  assert.equal(run().status, 0);
  assert.equal(read('index.html'), rebuilt);
  assert.equal(read('routes.json'), routes);
});

test('projects a reservations timeline with bound approval, observed history, and verified rollback', t => {
  const root = mkdtempSync(join(tmpdir(), 'blueprint-timeline-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'project');
  const output = join(root, 'handbook');
  mkdirSync(project);
  const write = (name, value) => writeFileSync(join(project, name), typeof value === 'string' ? value : JSON.stringify(value));
  const git = (...args) => {
    const result = spawnSync('git', args, { cwd: project, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  };
  const run = () => spawnSync(process.execPath, [builder, project, 'blueprint.json', output], { encoding: 'utf8' });
  git('init', '-q');
  const commit = message => {
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', message);
  };
  const stages = ['existing', 'replicating', 'target'];
  for (const stage of stages) {
    write(stage + '.calm.json', {
      $schema: calm + 'calm.json',
      metadata: [{ name: stage }],
      nodes: [
        { 'unique-id': 'service', 'node-type': 'service', name: 'Reservations', description: 'Manages bookings.' },
        { 'unique-id': 'old', 'node-type': 'database', name: 'Existing database', description: 'Original store.' },
        { 'unique-id': 'new', 'node-type': 'database', name: 'Target database', description: 'Replacement store.' },
      ].filter(node => stage === 'replicating' || node['unique-id'] !== (stage === 'existing' ? 'new' : 'old')),
      relationships: [
        { 'unique-id': 'writes', description: 'Writes bookings.',
          'relationship-type': { connects: { source: { node: 'service' }, destination: { node: stage === 'target' ? 'new' : 'old' } } } },
        ...(stage === 'replicating' ? [{ 'unique-id': 'replicates', description: 'Replicates existing bookings.',
          'relationship-type': { connects: { source: { node: 'old' }, destination: { node: 'new' } } } }] : []),
      ],
    });
  }
  const digest = name => createHash('sha256').update(readFileSync(join(project, name + '.calm.json'))).digest('hex');
  const moment = (id, name, source, date, accepted = false) => ({
    'unique-id': id, 'node-type': 'moment', name, description: name,
    details: { 'detailed-architecture': source + '.calm.json' },
    ...(date ? { 'valid-from': date } : {}),
    ...(accepted ? { adrs: ['decision.md'] } : {}),
  });
  const baseline = moment('baseline', 'Existing database', 'existing', '2026-11-25');
  const replica = moment('replica', 'Replication before cutover', 'replicating');
  const target = moment('cutover', 'Target database', 'target', undefined, true);
  const timeline = { $schema: calm + 'calm-timeline.json', 'current-moment': 'baseline', moments: [baseline, replica, target] };
  write('timeline.json', timeline);
  const observation = (evidence, snapshot, effectiveDate) => ({
    evidence, snapshotDigest: digest(snapshot),
    evidenceDigest: createHash('sha256').update(readFileSync(join(project, 'plan.md'))).digest('hex'),
    environment: 'Migration test fixture', scope: 'Reservations writer', effectiveDate,
  });
  write('plan.md', '# Migration checks\n\n## Baseline check\n\nSynthetic observation of the old writer.\n\n## Cutover check\n\nSynthetic observation of the target writer.\n\n## Rollback check\n\nSynthetic observation of the restored writer.\n');
  const config = {
    title: 'Reservations migration', documents: ['decision.md', 'plan.md'],
    snapshots: stages.map((name, i) => ({ source: name + '.calm.json', level: 2,
      state: ['source-inspected', 'proposed', 'approved'][i],
      ...(i === 2 ? { decision: 'decision.md' } : {}),
    })),
    timeline: 'timeline.json', environment: 'Migration test fixture', scope: 'Reservations writer',
    observations: { baseline: observation('plan.md#baseline-check', 'existing', '2026-11-25') },
  };
  write('blueprint.json', config);
  write('decision.md', '---\nstatus: accepted\napproved-snapshot-sha256: ' + digest('target') +
    '\n---\n# Replicate before cutover\n\n[Approved model](target.calm.json). [Verification](plan.md#baseline-check).\n');
  commit('Add supported migration plan');
  let result = run();
  assert.equal(result.status, 0, result.stderr);
  let html = readFileSync(join(output, 'index.html'), 'utf8');
  assert.match(html, /Observed current[\s\S]*Existing database/);
  assert.match(html, /Proposed transition[\s\S]*Replication before cutover/);
  assert.match(html, /Approved[\s\S]*Target database/);
  assert.match(html, /#baseline-check/);
  let detail = readFileSync(join(output, 'architecture/existing/index.html'), 'utf8');
  assert.match(detail, /Observed current on 2026-11-25/);
  assert.doesNotMatch(detail, /deployment unobserved/);

  timeline.moments = [baseline, { ...target, 'valid-from': '2026-11-27' },
    moment('rollback', 'Restored existing database', 'existing', '2026-11-28')];
  timeline['current-moment'] = 'rollback';
  config.observations.cutover = observation('plan.md#cutover-check', 'target', '2026-11-27');
  config.observations.rollback = observation('plan.md#rollback-check', 'existing', '2026-11-28');
  write('timeline.json', timeline);
  write('blueprint.json', config);
  commit('Record migration and rollback in the test fixture');
  result = run();
  assert.equal(result.status, 0, result.stderr);
  html = readFileSync(join(output, 'index.html'), 'utf8');
  assert.match(html, /Observed history[\s\S]*Target database[\s\S]*Observed current[\s\S]*Restored existing database/);
  assert.match(html, /#rollback-check/);
  detail = readFileSync(join(output, 'architecture/existing/index.html'), 'utf8');
  assert.match(detail, /Observed current on 2026-11-28/);
  assert.doesNotMatch(detail, /deployment unobserved/);

  const decision = readFileSync(join(project, 'decision.md'), 'utf8');
  write('decision.md', decision.replace('[Approved model](target.calm.json)', 'Plain mention (target.calm.json)'));
  commit('Exercise missing approved model link');
  assert.match(run().stderr, /Accepted decision does not link/);
  write('decision.md', decision.replace(digest('target'), 'stale'));
  commit('Exercise stale approval');
  assert.match(run().stderr, /Accepted decision must bind the exact snapshot bytes/);
  write('decision.md', decision);
  commit('Restore accepted decision');

  config.observations.rollback.snapshotDigest = 'stale';
  write('blueprint.json', config);
  assert.equal(run().status, 0, 'Committed build uses the reviewed Git tree, even after a working-tree edit');
  commit('Exercise stale observations');
  assert.match(run().stderr, /Stale observation/);
});

test('validates a nested CALM graph and one decision covering multiple snapshots', t => {
  const root = mkdtempSync(join(tmpdir(), 'blueprint-graph-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'project');
  const output = join(root, 'handbook');
  mkdirSync(join(project, 'calm', 'workloads'), { recursive: true });
  mkdirSync(join(project, 'calm', 'internals'));
  const paths = ['calm/platform.calm.json', 'calm/workloads/service.calm.json', 'calm/internals/service.calm.json'];
  const next = ['workloads/service.calm.json', '../internals/service.calm.json'];
  const write = (name, value) => writeFileSync(join(project, name), typeof value === 'string' ? value : JSON.stringify(value));
  const digest = path => createHash('sha256').update(readFileSync(join(project, path))).digest('hex');
  assert.equal(spawnSync('git', ['init', '-q'], { cwd: project }).status, 0);
  for (const [index, path] of paths.entries()) {
    write(path, {
      $schema: calm + 'calm.json', metadata: [{ name: ['Platform', 'Workload', 'Internal design'][index] }],
      nodes: [
        { 'unique-id': 'consumer', 'node-type': 'actor', name: 'Consumer', description: 'Uses the service.' },
        { 'unique-id': 'service', 'node-type': 'service', name: 'Service', description: 'Handles requests.',
          ...(next[index] ? { details: { 'detailed-architecture': next[index] } } : {}),
        },
      ],
      relationships: [{ 'unique-id': 'uses', description: 'Uses service.',
        'relationship-type': { connects: { source: { node: 'consumer' }, destination: { node: 'service' } } } }],
    });
  }
  write('decision.md', '---\nstatus: accepted\napproved-snapshots:\n' +
    paths.map(path => '  ' + path + ': ' + digest(path)).join('\n') +
    '\n---\n# Adopt architecture\n\n' + paths.map(path => '[Model](<' + path + '>)').join('\n\n') + '\n');
  write('blueprint.json', { title: 'Nested architecture', documents: ['decision.md'],
    snapshots: paths.map((source, index) => ({ source, level: index + 1, state: 'approved', decision: 'decision.md' })),
  });
  const result = spawnSync(process.execPath, [builder, project, 'blueprint.json', output, '--draft'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const workload = readFileSync(join(output, 'architecture/calm/workloads/service/index.html'), 'utf8');
  assert.match(workload, /\.\.\/\.\.\/internals\/service\/index.html">Internal design/);
  assert.match(workload, /Level 2 · Approved/);
});
