import assert from 'node:assert/strict';
import { createHash } from "node:crypto";

import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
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
  assert.match(run().stderr, /Stale or missing decorator source review: decision.md/);
  config.reviewedContextSources['decision.md'] = digest('decision.md');
  write('blueprint.json', config);
  const approved = run();
  assert.equal(approved.status, 0, approved.stderr);
  write('decision.md', '# Decision\n\n## Verification\n\nChanged evidence.\n');
  assert.match(run().stderr, /Stale or missing decorator source review: decision.md/);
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

test('diagram failures restore readable source after the renderer clears it', async () => {
  const source = 'graph TD; A --> B';
  const notices = [];
  const nodes = [true, false].map(fail => ({ fail, textContent: source, before: notice => notices.push(notice) }));
  const document = { querySelectorAll: () => nodes, createElement: () => ({ setAttribute() {} }) };
  const mermaid = {
    initialize() {},
    async run({ nodes: [node] }) {
      node.textContent = '';
      if (node.fail) throw new Error('Parse error');
      node.textContent = 'Rendered';
    },
  };
  const script = readFileSync(new URL('../skills/project-blueprint/assets/handbook/diagrams.js', import.meta.url), 'utf8');
  const { runInNewContext } = await import('node:vm');
  runInNewContext(script, { window: { mermaid }, document });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(nodes[0].textContent, source);
  assert.equal(nodes[1].textContent, 'Rendered');
  assert.equal(notices.length, 1);
  assert.match(notices[0].textContent, /source is shown/);
});

test('selected paths support repository conventions without traversal or Git metadata', async () => {
  const { filePath } = await import('../skills/project-blueprint/scripts/inputs.mjs');
  for (const path of ['.editorconfig', '.github/workflows/validate.yml', 'docs/架構.md', 'docs/Cafe\u0301.md']) {
    assert.equal(filePath(path), path);
  }
  for (const path of ['../file', '/abs', 'x//y', 'a/./b', '.Git/config', 'x/.git/HEAD', 'a\\b', 'x\n', '*.md']) {
    assert.throws(() => filePath(path), /Invalid project path/);
  }
});

function sampleProject(t) {
  const root = mkdtempSync(join(tmpdir(), 'blueprint-sample-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, 'project');
  const output = join(root, 'handbook');
  mkdirSync(project);
  const git = (...args) => {
    const result = spawnSync('git', args, { cwd: project, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  };
  const commit = () => {
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'fixture');
  };
  git('init', '-q');
  const write = (path, data) => writeFileSync(join(project, path), data);
  write('model.calm.json', JSON.stringify({ $schema: calm + 'calm.json', nodes: [
    { 'unique-id': 'user', 'node-type': 'actor', name: 'User', description: 'Customer' },
    { 'unique-id': 'app', 'node-type': 'system', name: 'App', description: 'Application' },
  ], relationships: [{ 'unique-id': 'uses', description: 'Uses the app',
    'relationship-type': { connects: { source: { node: 'user' }, destination: { node: 'app' } } } }] }));
  const config = { title: 'Test', documents: [], snapshots: [{ source: 'model.calm.json', level: 1, state: 'proposed' }] };
  const run = (...args) => spawnSync(process.execPath, [builder, project, 'manifest.json', output, ...args], { encoding: 'utf8' });
  return { root, project, output, commit, write, config, run };
}

test('restores the last confirmed preview through failed and interrupted publication', t => {
  const { root, project, output, write, config, run } = sampleProject(t);
  write('manifest.json', JSON.stringify(config));
  const status = () => JSON.parse(readFileSync(output + '.status.json'));
  const hook = join(root, 'fault.mjs');
  writeFileSync(hook, `
    import fs from 'node:fs';
    import { syncBuiltinESMExports } from 'node:module';
    const rename = fs.renameSync;
    const write = fs.writeFileSync;
    const mode = process.env.FAULT;
    fs.writeFileSync = (path, ...args) => {
      if (mode === 'fail' && String(path).includes('/.blueprint-ready-')) throw new Error('ready write failed');
      return write(path, ...args);
    };
    fs.renameSync = (from, to) => {
      if (mode === 'before' && from.endsWith('/preview')) process.exit(74);
      if (mode === 'link' && from.endsWith('/ready-link')) throw new Error('link failed');
      if (mode === 'persistent' && (from.endsWith('/preview') ||
          (from.endsWith('/status.json') && JSON.parse(fs.readFileSync(from)).status === 'stale'))) {
        throw new Error('status failed');
      }
      return rename(from, to);
    };
    syncBuiltinESMExports();
  `);
  const fault = mode => spawnSync(process.execPath, ['--import', hook, builder, project, 'manifest.json', output, '--draft'],
    { encoding: 'utf8', env: { ...process.env, FAULT: mode } });
  assert.match(fault('fail').stderr, /ready write failed/);
  assert.equal(existsSync(output), false);
  assert.equal(status().status, 'failed');
  assert.equal(fault('before').status, 74);
  assert.equal(existsSync(output), false);
  assert.equal(existsSync(output + '.status.json'), false);
  rmSync(output + '.lock', { recursive: true });
  const first = run('--draft');
  assert.equal(first.status, 0, first.stderr);
  const previous = readlinkSync(output);
  for (const [mode, message] of [['fail', /ready write failed/], ['link', /link failed/]]) {
    assert.match(fault(mode).stderr, message);
    assert.equal(readlinkSync(output), previous);
    assert.equal(status().status, 'stale');
  }
  assert.match(fault('persistent').stderr, /status failed.*Recovery failed.*status failed/);
  assert.equal(readlinkSync(output), previous);
  assert.equal(fault('before').status, 74);
  assert.equal(readlinkSync(output), previous);
  assert.equal(existsSync(output + '.status.json'), false);
  rmSync(output + '.lock', { recursive: true });
  write('manifest.json', '{}');
  assert.match(run('--draft').stderr, /Manifest requires/);
  assert.equal(readlinkSync(output), previous);
  write('manifest.json', JSON.stringify(config));
  assert.equal(run('--draft').status, 0);
  assert.equal(status().generation, readlinkSync(output));
  unlinkSync(output + '.status.json');
  symlinkSync('manifest.json', output + '.status.json');
  assert.match(run('--draft').stderr, /Status path must be new or Blueprint-managed/);
  assert.equal(readlinkSync(output + '.status.json'), 'manifest.json');
});

test('explicitly selected Unicode documents, workflow sources and Main headings build together', t => {
  const { project, output, commit, write, config, run } = sampleProject(t);
  mkdirSync(join(project, '.github/workflows'), { recursive: true });
  const file = '.github/workflows/validate.yml';
  write(file, 'name: <validate>');
  write('.editorconfig', 'root = true');
  write('.env', 'private fixture');
  symlinkSync('.env', join(project, '.alias'));
  write('架構.md', '# Main\n\n[Check](.github/workflows/validate.yml#L1)\n');
  config.documents.push('架構.md');
  config.sourceFiles = [file, '.editorconfig'];
  write('manifest.json', JSON.stringify(config));
  commit();
  for (const args of [[], ['--draft']]) {
    const result = run(...args);
    assert.equal(result.status, 0, result.stderr);
    const html = readFileSync(join(output, 'docs/架構/index.html'), 'utf8');
    assert.match(html, /<h1 id="main">Main/);
    assert.equal(html.match(/id="main"/g).length, 1);
    assert.equal(existsSync(join(output, 'sources/.env')), false);
    assert.match(readFileSync(join(output, 'sources/.editorconfig/index.html'), 'utf8'), /root = true/);
    assert.match(readFileSync(join(output, 'sources', file, 'index.html'), 'utf8'), /&lt;validate&gt;/);
  }
  config.sourceFiles.push('.alias');
  write('manifest.json', JSON.stringify(config));
  commit();
  for (const args of [[], ['--draft']]) assert.match(run(...args).stderr, /Expected a regular file/);
  config.documents = ['...md'];
  write('...md', '# Invalid route');
  write('manifest.json', JSON.stringify(config));
  assert.match(run('--draft').stderr, /Invalid project path: docs\/\.\.\/index/);
});

test('committed evidence must match its reviewed digest even when the anchor survives', t => {
  const { project, commit, write, config, run } = sampleProject(t);
  const digest = name => createHash('sha256').update(readFileSync(join(project, name))).digest('hex');
  config.documents = ['intent.md', 'results.md'];
  config.context = 'context.json';
  write('intent.md', '# Intent\n\nKeep records.\n');
  write('results.md', '# Result\n\nPassed.\n');
  write(config.context, JSON.stringify({
    $schema: schema, 'unique-id': 'context', type: 'project-context', 'target-type': ['architecture'],
    target: ['model.calm.json'], 'applies-to': ['app'],
    data: {
      intent: [{ id: 'I-1', statement: 'Keep records.', source: 'intent.md#intent' }],
      principles: [], nonFunctionalRequirements: [],
      functionalRequirements: [{ id: 'FR-1', statement: 'Retain edits.', source: 'intent.md#intent',
        verification: 'results.md#result' }],
    },
  }));
  config.reviewedContextDigest = digest(config.context);
  config.reviewedContextSources = Object.fromEntries(config.documents.map(name => [name, digest(name)]));
  write('manifest.json', JSON.stringify(config));
  commit();
  const first = run();
  assert.equal(first.status, 0, first.stderr);
  write('results.md', '# Result\n\nFailed.\n');
  commit();
  assert.match(run().stderr, /Stale or missing decorator source review: results.md/);
});

test('cleanup warnings preserve the publication result and attempt lock removal', t => {
  const { root, project, output, write, config, run } = sampleProject(t);
  write('manifest.json', JSON.stringify(config));
  const hook = join(root, 'cleanup.mjs');
  writeFileSync(hook, `
    import fs from 'node:fs';
    import { basename } from 'node:path';
    import { syncBuiltinESMExports } from 'node:module';
    const remove = fs.rmSync;
    fs.rmSync = (path, options) => {
      const name = basename(path);
      if (name.startsWith('blueprint-input-') || (process.env.KEEP_LOCK && name === 'handbook.lock')) {
        throw new Error('cleanup denied');
      }
      return remove(path, options);
    };
    syncBuiltinESMExports();
  `);
  const fault = (keepLock = '') => spawnSync(process.execPath,
    ['--import', hook, builder, project, 'manifest.json', output, '--draft'],
    { encoding: 'utf8', env: { ...process.env, TMPDIR: root, KEEP_LOCK: keepLock } });
  const ready = fault();
  assert.equal(ready.status, 0, ready.stderr);
  assert.match(ready.stderr, /blueprint-input-.*cleanup denied/);
  assert.equal(existsSync(output + '.lock'), false);
  const status = () => JSON.parse(readFileSync(output + '.status.json'));
  assert.equal(status().status, 'ready');
  assert.equal(status().generation, readlinkSync(output));

  write('manifest.json', '{}');
  const invalid = fault();
  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /cleanup denied/);
  assert.match(invalid.stderr, /Manifest requires/);
  assert.equal(status().status, 'stale');
  assert.equal(existsSync(output + '.lock'), false);

  write('manifest.json', JSON.stringify(config));
  const locked = fault('yes');
  assert.equal(locked.status, 0, locked.stderr);
  assert.match(locked.stderr, /handbook\.lock.*cleanup denied/);
  assert.equal(status().generation, readlinkSync(output));
  assert.equal(existsSync(output + '.lock'), true);
  const blocked = run('--draft');
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /handbook\.lock.*no build is running.*remove.*retry/i);
  assert.equal(existsSync(output + '.lock'), true);
  rmSync(output + '.lock', { recursive: true });
  assert.equal(run('--draft').status, 0);
});

test('the preview switch exposes content and its ready record together', t => {
  const { root, project, output, write, config } = sampleProject(t);
  const hook = join(root, 'exit-at-switch.mjs');
  writeFileSync(hook, `
    import fs from 'node:fs';
    import { syncBuiltinESMExports } from 'node:module';
    const rename = fs.renameSync;
    fs.renameSync = (from, to) => {
      rename(from, to);
      if (from.endsWith('/preview')) process.exit(75);
    };
    syncBuiltinESMExports();
  `);
  for (const title of ['Original', 'Replacement']) {
    write('manifest.json', JSON.stringify({ ...config, title }));
    const attempt = spawnSync(process.execPath, ['--import', hook, builder, project, 'manifest.json', output, '--draft']);
    assert.equal(attempt.status, 75);
    const ready = JSON.parse(readFileSync(output + '.status.json'));
    assert.equal(ready.status, 'ready');
    assert.equal(ready.generation, readlinkSync(output));
    assert.match(readFileSync(join(output, 'index.html'), 'utf8'), new RegExp(title));
    rmSync(output + '.lock', { recursive: true });
  }
});

test('recovers the previous journal format before and after a legacy switch', t => {
  const { output, write, config, run } = sampleProject(t);
  write('manifest.json', JSON.stringify(config));
  assert.equal(run('--draft').status, 0);
  const previous = readlinkSync(output);
  const record = JSON.parse(readFileSync(output + '.status.json'));
  assert.equal(run('--draft').status, 0);
  const generation = readlinkSync(output);
  unlinkSync(output + '.status.json');
  write('manifest.json', '{}');
  for (const active of [generation, previous]) {
    assert.equal(readlinkSync(output), active);
    writeFileSync(output + '.status.json', JSON.stringify({ format: record.format, status: 'publishing', generation, previous }));
    assert.match(run('--draft').stderr, /Manifest requires/);
    assert.equal(readlinkSync(output), previous);
  }
  writeFileSync(output + '.status.json', JSON.stringify({
    format: record.format, status: 'publishing', generation: previous, previous: null,
  }));
  assert.match(run('--draft').stderr, /Manifest requires/);
  assert.equal(existsSync(output), false);
});

test('lock collisions preserve unrelated files, symlinks and directories', t => {
  const { root, output, run } = sampleProject(t);
  const lock = output + '.lock';
  const file = join(root, 'unrelated');
  writeFileSync(file, 'keep');
  for (const create of [() => writeFileSync(lock, 'keep'), () => symlinkSync(file, lock)]) {
    create();
    const result = run('--draft');
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /handbook\.lock.*fresh output/);
    assert.doesNotMatch(result.stderr, /remove/i);
    assert.equal(readFileSync(lock, 'utf8'), 'keep');
    unlinkSync(lock);
  }
  mkdirSync(lock);
  writeFileSync(join(lock, 'notes'), 'keep');
  const blocked = run('--draft');
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /confirm.*Blueprint.*no build is running.*fresh output/i);
  assert.equal(readFileSync(join(lock, 'notes'), 'utf8'), 'keep');
});
