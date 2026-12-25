import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv/dist/2020.js';
import { reference, requireThat, sha256 } from './inputs.mjs';

const require = createRequire(import.meta.url);
const modules = fileURLToPath(new URL('node_modules', import.meta.url));
const cli = realpathSync(join(modules, '.bin/calm'));
const schemaBase = 'https://calm.finos.org/release/1.3/meta/';
const metaPath = 'dist/calm/release/1.3/meta/';
const template = fileURLToPath(new URL('../assets/handbook/snapshot.md.hbs', import.meta.url));

function run(args, cwd, working) {
  const result = spawnSync(process.execPath, [
    '--permission', `--allow-fs-read=${modules}`, `--allow-fs-read=${working}`, `--allow-fs-read=${template}`,
    `--allow-fs-write=${working}`, cli, ...args,
  ], {
    cwd, env: { HOME: working, TMPDIR: working, LANG: 'C' }, encoding: 'utf8',
    timeout: 30_000, maxBuffer: 8 * 1024 * 1024,
  });
  requireThat(result.status === 0, `CALM ${args.join(' ')}: ${result.error?.message ?? ''}\n${result.stdout}\n${result.stderr}`);
}

function guardModel(model, source, snapshots, schema) {
  requireThat(model.$schema === schemaBase + schema, `Use pinned CALM 1.3 schema in ${source}`);
  function walk(object) {
    if (!object || typeof object !== 'object') return;
    for (const [key, value] of Object.entries(object)) {
      if (key === 'detailed-architecture') {
        const { target, fragment } = reference(source, value);
        requireThat(snapshots.has(target) && !fragment, `Outside the selected CALM models: ${source} → ${value}`);
      } else {
        requireThat(!['required-pattern', '$ref', '$id', '$dynamicRef', 'definition-url', 'requirement-url', 'config-url',
          'control-requirement-url', 'control-config-url'].includes(key)
          && (key !== '$schema' || object === model), `Unsupported CALM reference ${key} in ${source}`);
        walk(value);
      }
    }
  }
  walk(model);
}

export function readCalm(config, read, working, docs) {
  const snapshots = new Map();
  for (const snapshot of config.snapshots) {
    const { source, level, state } = snapshot;
    requireThat(typeof source === 'string' && source.endsWith('.calm.json'), `Expected a .calm.json source: ${source}`);
    requireThat([1, 2, 3].includes(level), `Invalid CALM level for ${source}`);
    requireThat(['source-inspected', 'proposed', 'approved'].includes(state), `Invalid configured snapshot state for ${source}`);
    requireThat(!snapshots.has(source), `Duplicate source: ${source}`);
    const model = JSON.parse(read(source));
    snapshots.set(source, { ...snapshot, model, drilldowns: new Set() });
  }
  const observedSources = new Set();
  const timeline = config.timeline ? JSON.parse(read(config.timeline)) : undefined;
  if (timeline) {
    guardModel(timeline, config.timeline, snapshots, 'calm-timeline.json');
    const ids = new Set();
    const current = timeline['current-moment'];
    const currentIndex = timeline.moments.findIndex(moment => moment['unique-id'] === current);
    let lastDate = '';
    requireThat(typeof config.environment === 'string' && config.environment.trim() &&
      typeof config.scope === 'string' && config.scope.trim(), 'Timeline requires an environment and rollout scope');
    for (const [index, moment] of timeline.moments.entries()) {
      const id = moment['unique-id'];
      requireThat(!ids.has(id), `Duplicate timeline moment: ${id}`);
      ids.add(id);
      const snapshot = snapshots.get(reference(config.timeline, moment.details['detailed-architecture']).target);
      const decisions = (moment.adrs ?? []).map(link => reference(config.timeline, link));
      for (const link of decisions) requireThat(docs.has(link.target), `Timeline decision must be a selected Markdown source: ${link.target}`);
      const observation = config.observations?.[id];
      const date = moment['valid-from'];
      const dated = Boolean(date);
      requireThat(dated ? index <= currentIndex && date >= lastDate : index > currentIndex,
        `Timeline must order observed moments before future moments: ${id}`);
      if (id === current || dated) {
        requireThat(dated && typeof observation?.evidence === 'string', `Observed moment requires valid-from and evidence: ${id}`);
        requireThat(observation.snapshotDigest === sha256(read(snapshot.source)), `Stale observation for moment: ${id}`);
        const link = reference(config.timeline, observation.evidence);
        requireThat(docs.has(link.target) && link.fragment, `Observation must cite selected Markdown evidence: ${id}`);
        requireThat(observation.evidenceDigest === sha256(read(link.target)) &&
          observation.environment === config.environment && observation.scope === config.scope &&
          observation.effectiveDate === date, `Stale observation evidence or scope for moment: ${id}`);
        observedSources.add(snapshot.source);
        lastDate = date;
      }
      moment.state = id === current ? 'observed' : dated ? 'historical' : snapshot.state;
      moment.source = snapshot.source;
      moment.decisions = decisions;
      moment.evidence = dated ? reference(config.timeline, observation.evidence) : undefined;
      moment.transition = !dated && index < timeline.moments.length - 1;
      if (snapshot.state === 'approved') {
        requireThat(decisions.some(link => link.target === snapshot.decision), `Approved moment must link its approval decision: ${id}`);
      }
    }
    requireThat(!current || ids.has(current), `Unknown current timeline moment: ${current}`);
    requireThat(current || observedSources.size === 0, 'Dated timeline history requires a current moment');
  }
  for (const snapshot of snapshots.values()) {
    const { source, model } = snapshot;
    guardModel(model, source, snapshots, 'calm.json');
    for (const node of model.nodes ?? []) {
      const details = node.details?.['detailed-architecture'];
      if (details) snapshot.drilldowns.add(reference(source, details).target);
    }
  }
  const toolInputs = join(working, 'calm-inputs');
  mkdirSync(join(toolInputs, '.git'), { recursive: true });
  const toolPaths = new Map([...snapshots.keys()].map((source, index) =>
    [source, join(toolInputs, `${index}-${basename(source)}`)]));
  function toolCopy(source, value) {
    const path = toolPaths.get(source) ?? join(toolInputs, 'timeline.json');
    // CALM's recursive loader shares a base path. Use the already checked exact target for each link.
    const content = JSON.stringify(value, (key, item) => key === 'detailed-architecture'
      ? toolPaths.get(reference(source, item).target)
      : item, 2);
    writeFileSync(path, content);
    return path;
  }
  for (const snapshot of snapshots.values()) toolCopy(snapshot.source, snapshot.model);
  if (timeline) {
    const path = toolCopy(config.timeline, JSON.parse(read(config.timeline)));
    run(['validate', '--strict', '--timeline', basename(path)], dirname(path), working);
  }
  let index = 0;
  for (const snapshot of snapshots.values()) {
    const path = toolPaths.get(snapshot.source);
    const markdown = join(working, `${index++}.md`);
    run(['validate', '--strict', '-a', basename(path)], dirname(path), working);
    run(['docify', '-a', basename(path), '-t', template, '-o', markdown], dirname(path), working);
    snapshot.markdown = readFileSync(markdown, 'utf8');
  }
  return { snapshots, timeline };
}

export function readContext(source, read, snapshots, docs, pending, review) {
  const context = JSON.parse(read(source));
  const base = JSON.parse(readFileSync(require.resolve('@finos/calm-cli/' + metaPath + 'decorators.json')));
  const schema = JSON.parse(readFileSync(new URL('../assets/schemas/project-context.schema.json', import.meta.url)));
  const ajv = new Ajv({ allErrors: true, strict: false });
  ajv.addSchema(base);
  const validate = ajv.compile(schema);
  requireThat(validate(context), `Decorator schema: ${ajv.errorsText(validate.errors)}`);
  const link = reference(source, context.target[0]);
  const snapshot = snapshots.get(link.target);
  requireThat(snapshot && !link.fragment, 'Decorator must target one selected CALM architecture');
  const reviewed = Boolean(review.digest);
  requireThat(reviewed || review.draft, 'Committed project context requires a reviewed decorator digest and source digests');
  if (reviewed) requireThat(review.digest === sha256(read(source)), `Stale decorator review: ${source}`);
  const { nodes, relationships, flows = [] } = snapshot.model;
  const ids = new Set([...nodes, ...relationships, ...flows].map(element => element['unique-id']));
  const check = id => requireThat(ids.has(id), `Unknown CALM element in decorator: ${id}`);
  context['applies-to'].forEach(check);
  const checkReview = target => {
    if (reviewed) requireThat(review.sources?.[target] === sha256(read(target)),
      `Stale or missing decorator source review: ${target}`);
  };
  const entries = new Set();
  for (const entry of Object.values(context.data).flat()) {
    requireThat(!entries.has(entry.id), `Duplicate decorator entry: ${entry.id}`);
    entries.add(entry.id);
    (entry.elements ?? []).forEach(check);
    const { target, fragment } = reference(source, entry.source);
    const destination = docs.get(target);
    requireThat(destination && fragment, `Decorator source must be a selected Markdown section: ${entry.source}`);
    checkReview(target);
    pending.push({ from: source, destination, fragment });
    entry.link = { destination, fragment };
    if (entry.verification) {
      const { target, fragment } = reference(source, entry.verification);
      const destination = docs.get(target);
      requireThat(destination && fragment, `Decorator verification must cite selected Markdown evidence or a check: ${entry.verification}`);
      pending.push({ from: source, destination, fragment });
      checkReview(target);
      entry.evidence = { destination, fragment };
    }
  }
  return { data: context.data, snapshot: snapshot.source, reviewed };
}
