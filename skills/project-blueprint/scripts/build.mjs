import { createHash } from 'node:crypto';
import {
  linkSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readlinkSync,
  realpathSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, posix, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import Eleventy from '@11ty/eleventy';
import { JSON_SCHEMA, load } from 'js-yaml';
import { labels, layout } from '../assets/handbook/layout.mjs';
import { readCalm, readContext } from './calm.mjs';
import { filePath, projectInputs, reference, requireThat, sha256 } from './inputs.mjs';
import { checkFragments, escape, inspect, markdown, relative } from './pages.mjs';

const require = createRequire(import.meta.url);
const handbook = new URL('../assets/handbook/', import.meta.url);
const assetTypes = { '.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.gif': 'gif', '.webp': 'webp', '.avif': 'avif' };
const routePath = source => source.toLowerCase().normalize('NFC').replaceAll(' ', '-');
const routeFor = (namespace, source) => `${namespace}/${routePath(source).replace(/\.(?:md|calm\.json)$/, '')}/index.html`;

function newSite(config, revision, draft, read, staging) {
  const pages = new Map();
  const docs = new Map();
  const output = new Map();
  const pending = [];
  const register = (source, route, info = {}) => {
    filePath(route);
    requireThat(!pages.has(source), `Duplicate source: ${source}`);
    requireThat(![...output.keys()].some(existing => existing === route ||
      existing.startsWith(route + '/') || route.startsWith(existing + '/')), `Route collision: ${route}`);
    const page = { source, route, ...info };
    pages.set(source, page);
    output.set(route, page);
    return page;
  };
  const home = register('', 'index.html', { title: 'Overview' });
  for (const source of config.documents) {
    requireThat(filePath(source).endsWith('.md'), `Expected a Markdown source: ${source}`);
    const content = read(source).toString();
    const frontMatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n/)?.[1] ?? '';
    docs.set(source, register(source, routeFor('docs', source), { frontMatter, markdown: content }));
  }
  for (const source of config.assets ?? []) {
    const type = assetTypes[extname(filePath(source)).toLowerCase()];
    requireThat(type, `Unsupported asset: ${source}`);
    register(source, `assets/${routePath(source)}`, { asset: read(source), type });
  }
  for (const source of config.sourceFiles ?? []) {
    filePath(source);
    const content = read(source).toString();
    const html = content.split(/\r?\n/).map((line, index) => `<span id="L${index + 1}">${escape(line)}</span>`).join('\n');
    register(source, `sources/${routePath(source)}/index.html`, {
      title: source, html: `<h1>${escape(source)}</h1><pre><code>${html}</code></pre>`,
      anchors: new Set(content.split(/\r?\n/).map((_, index) => `L${index + 1}`)),
    });
  }
  const { snapshots, timeline } = readCalm(config, read, staging, docs);
  for (const [source, snapshot] of snapshots) {
    const page = register(source, routeFor('architecture', source), { snapshot });
    const raw = register(`${source}#raw`, `sources/${routePath(source)}/index.html`, {
      title: source, html: `<h1>${escape(source)}</h1><pre><code>${escape(read(source))}</code></pre>`,
    });
    page.raw = raw;
    if (snapshot.detail) {
      const { target, fragment } = reference(source, snapshot.detail);
      requireThat(docs.has(target), `Snapshot detail must cite selected Markdown: ${source}`);
      snapshot.detail = { target, fragment };
    }
  }
  for (const [alias, source] of Object.entries(config.aliases ?? {})) {
    filePath(alias);
    requireThat(alias.endsWith('.md') && snapshots.has(source) && !pages.has(alias), `Invalid or colliding Markdown alias: ${alias}`);
    pages.set(alias, pages.get(source));
  }
  for (const page of docs.values()) markdown(page.markdown, page, pages, pending);
  const calms = [...snapshots.keys()].map(source => pages.get(source));
  for (const page of calms.filter(page => page.snapshot.state === 'approved')) {
    const decision = docs.get(page.snapshot.decision);
    requireThat(decision, `Approved snapshot requires a selected accepted decision: ${page.source}`);
    const metadata = load(decision.frontMatter, { schema: JSON_SCHEMA }) ?? {};
    requireThat(metadata.status === 'accepted', `Approved snapshot requires a selected accepted decision: ${page.source}`);
    requireThat(decision.links.has(page.source), `Accepted decision does not link the approved snapshot: ${page.source}`);
    const boundDigest = metadata['approved-snapshots']?.[page.source] ?? metadata['approved-snapshot-sha256'];
    requireThat(boundDigest === sha256(read(page.source)), `Accepted decision must bind the exact snapshot bytes: ${page.source}`);
  }
  const href = (from, to, fragment) => escape(relative(from.route, to.route) +
    (fragment ? '#' + encodeURIComponent(fragment) : ''));
  const link = (from, to, label = to.title, fragment) => `<a href="${href(from, to, fragment)}">${escape(label)}</a>`;
  const linked = (page, target, label) => {
    const destination = pages.get(target.target);
    requireThat(destination, `Outside the selected inputs: ${page.source} → ${target.target}`);
    if (target.fragment) pending.push({ from: page.source, destination, fragment: target.fragment });
    return link(page, destination, label, target.fragment);
  };
  for (const page of calms) markdown(page.snapshot.markdown, page, pages, pending);
  const elementAnchor = id => 'element-' + id;
  for (const page of calms) {
    const { level, state, detail, drilldowns, decision } = page.snapshot;
    const crossLinks = [
      link(page, page.raw, 'CALM source'),
      ...(decision ? [linked(page, { target: decision }, 'Decision record')] : []),
      ...(detail ? [linked(page, detail, 'Implementation detail')] : []),
      ...[...drilldowns].map(target => linked(page, { target }, pages.get(target).title)),
    ];
    const deployment = timeline?.moments.filter(moment => moment.source === page.source && moment['valid-from']) ?? [];
    const disclaimer = state === 'source-inspected' && !deployment.length ? ' · deployment unobserved' : '';
    const observed = deployment.map(moment => `<p>${labels[moment.state]} on ${escape(moment['valid-from'])} ·
${escape(config.environment)} · ${escape(config.scope)} · ${linked(page, moment.evidence, 'Observation evidence')}</p>`).join('');
    const heading = `<h1>${escape(page.title)}</h1>`;
    const status = `<p>Level ${level} · ${labels[state]}${disclaimer}</p>${observed}<p>${crossLinks.join(' · ')}</p>`;
    page.html = page.html.startsWith('<h1 ')
      ? page.html.replace(/<\/h1>/, () => '</h1>' + status)
      : heading + status + page.html;
    const { nodes, relationships, flows = [] } = page.snapshot.model;
    const elements = [...nodes, ...relationships, ...flows];
    page.html += `<h2>CALM element references</h2><ul>${elements.map(element => {
      const id = element['unique-id'];
      const anchor = elementAnchor(id);
      page.anchors.add(anchor);
      return `<li id="${escape(anchor)}">${escape(element.name ?? element.description ?? id)} · <code>${escape(id)}</code></li>`;
    }).join('')}</ul>`;
  }
  const context = config.context ? readContext(config.context, read, snapshots, docs, pending, {
    draft, digest: config.reviewedContextDigest, sources: config.reviewedContextSources,
  }) : undefined;
  const sequence = timeline ? `<h2>Architecture timeline</h2>
<p>${escape(config.environment)} · ${escape(config.scope)}</p>
<ol>${timeline.moments.map(moment => `<li><strong>${labels[moment.state]}${moment.transition ? ' transition' : ''}</strong> ·
${link(home, pages.get(moment.source), moment.name)}${moment['valid-from'] ? ' · ' + escape(moment['valid-from']) : ''}<br>
${escape(moment.description ?? '')}${moment.decisions.map(decision => ' · ' + linked(home, decision, 'Decision')).join('')}
${moment.evidence ? ' · ' + linked(home, moment.evidence, 'Observation evidence') : ''}</li>`).join('')}</ol>` : '';
  const sectionNames = {
    intent: 'Enduring intent', principles: 'Principles',
    functionalRequirements: 'Functional requirements', nonFunctionalRequirements: 'Non-functional requirements',
  };
  const contextHtml = Object.entries(context?.data ?? {}).filter(([, entries]) => entries.length).map(([section, entries]) =>
    `<h2>${sectionNames[section]}</h2><ul>${entries.map(entry => {
      const details = [
        ...['strength', 'concern', 'target', 'measurementGap'].filter(key => entry[key]).map(key => entry[key]),
        ...(entry.acceptanceCriteria ?? []), ...(entry.outcomes ?? []), ...(entry.measures ?? []), ...(entry.conditions ?? []),
      ];
      const verification = entry.evidence
        ? ' · ' + link(home, entry.evidence.destination, 'Verification', entry.evidence.fragment)
        : '';
      const elements = (entry.elements ?? []).map(id =>
        linked(home, { target: context.snapshot, fragment: elementAnchor(id) }, id));
      return `<li>${link(home, entry.link.destination, entry.id, entry.link.fragment)} · ${escape(entry.statement)}${verification}
${elements.length ? ' · CALM ' + elements.join(', ') : ''}
${details.length ? `<ul>${details.map(detail => `<li>${escape(detail)}</li>`).join('')}</ul>` : ''}</li>`;
    }).join('')}</ul>`).join('');
  home.html = `<h1>${escape(config.title)}</h1>
${timeline?.['current-moment'] ? '' : '<p>No current implementation has been observed for this scope.</p>'}
${sequence}
<h2>Architecture views</h2><ul>${calms.map(page =>
    `<li>Level ${page.snapshot.level} · ${link(home, page)} · ${labels[page.snapshot.state]}</li>`).join('')}</ul>
${context && !context.reviewed ? '<p>Draft project context has no recorded review against its Markdown sources.</p>' : ''}
${contextHtml}
<h2>Project documents</h2><ul>${[...docs.values()].map(page => `<li>${link(home, page)}</li>`).join('')}</ul>`;
  checkFragments(pending);
  const navigation = [home, ...calms, ...docs.values()];
  const siteArgs = { title: config.title, revision, draft, escape, relative, navigation };
  return { output, siteArgs };
}

async function render(output, siteArgs, working, site) {
  const input = join(working, 'eleventy-input');
  mkdirSync(input);
  const configPath = join(working, 'eleventy.config.cjs');
  writeFileSync(configPath, 'module.exports = {};\n');
  const eleventy = new Eleventy(input, site, {
    configPath,
    quietMode: true,
    config(config) {
      config.setTemplateFormats(['11ty.js']);
      let index = 0;
      for (const page of output.values()) {
        if (page.asset) continue;
        const html = layout({ page, ...siteArgs });
        config.addTemplate(`page-${index++}.11ty.js`, { render: () => html }, { permalink: page.route });
      }
    },
  });
  await eleventy.write();
  const staticAssets = new Map([
    ['static/handbook.css', readFileSync(new URL('handbook.css', handbook))],
    ['static/diagrams.js', readFileSync(new URL('diagrams.js', handbook))],
    ['static/mermaid.min.js', readFileSync(require.resolve('mermaid/dist/mermaid.min.js'))],
  ]);
  for (const page of output.values()) if (page.asset) staticAssets.set(page.route, page.asset);
  for (const [file, contents] of staticAssets) {
    const path = join(site, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  const fragments = new Map();
  for (const [route, page] of output) {
    if (page.asset) continue;
    const found = new Set();
    inspect(readFileSync(join(site, route), 'utf8'), (_, { id }) => {
      if (!id) return;
      requireThat(!found.has(id), `Duplicate rendered anchor: ${route}#${id}`);
      found.add(id);
    });
    fragments.set(route, found);
  }
  for (const route of fragments.keys()) {
    inspect(readFileSync(join(site, route), 'utf8'), (_, attrs) => {
      for (const url of [attrs.href, attrs.src].filter(Boolean)) {
        if (/^(https?:\/\/|mailto:)/i.test(url)) continue;
        if (attrs.src === url && /^data:image\/(?:png|jpeg|gif|webp|avif);base64,/.test(url)) continue;
        const { target, fragment } = reference(route, url);
        requireThat(fragments.has(target) || staticAssets.has(target), `Missing rendered route: ${route} → ${url}`);
        if (fragment) requireThat(fragments.get(target)?.has(fragment), `Missing rendered fragment: ${route} → ${url}`);
      }
    });
  }
  writeFileSync(join(site, 'routes.json'), JSON.stringify([...output.keys(), ...staticAssets.keys()].sort(), null, 2) + '\n');
}

async function main() {
  const [nodeMajor, nodeMinor] = process.versions.node.split('.').map(Number);
  requireThat(nodeMajor === 26 && nodeMinor >= 15, 'Use Node 26.15 or later in the Node 26 line');
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    draft: { type: 'boolean' }, revision: { type: 'string' },
  } });
  const [root, manifest, requested] = positionals;
  requireThat(positionals.length === 3 && !(values.draft && values.revision),
    'Usage: node build.mjs PROJECT_ROOT MANIFEST.json OUTPUT [--draft | --revision=COMMIT]');
  const parent = realpathSync(dirname(resolve(requested)));
  const output = join(parent, basename(resolve(requested)));
  requireThat(!realpathSync(root).startsWith(output + '/') && output !== realpathSync(root),
    'Output cannot replace the source checkout');
  const prefix = `.${basename(output)}.blueprint-`;
  const lock = output + '.lock';
  try {
    mkdirSync(lock);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (!lstatSync(lock, { throwIfNoEntry: false })?.isDirectory()) {
      throw new Error(`Lock path conflict: ${lock}. Preserve the path and use a fresh output location.`);
    }
    throw new Error(`Preview locked: ${lock}. Only if you confirm this is a leftover Blueprint lock and ` +
      'no build is running, remove the lock directory and retry. Otherwise preserve it and use a fresh output location.');
  }
  let working;
  let site;
  let exposed = false;
  const statusPath = output + '.status.json';
  const tempStatus = join(lock, 'status.json');
  const statusOwner = 'project-blueprint-preview-v1';
  const encodeStatus = record => JSON.stringify({ format: statusOwner, ...record }, null, 2) + '\n';
  const status = record => {
    writeFileSync(tempStatus, encodeStatus(record));
    renameSync(tempStatus, statusPath);
  };
  let revision;
  let digest;
  let started = false;
  let previous;
  const managed = name => typeof name === 'string' && name.startsWith(prefix) &&
    /^[a-zA-Z0-9]{6}$/.test(name.slice(prefix.length));
  const marker = generation => `.blueprint-ready-${generation.slice(prefix.length)}.json`;
  const readStatus = () => {
    const info = lstatSync(statusPath);
    const invalid = `Status path must be new or Blueprint-managed: ${statusPath}`;
    if (info.isFile()) {
      const record = JSON.parse(readFileSync(statusPath));
      requireThat(record?.format === statusOwner, invalid);
      return record;
    }
    requireThat(info.isSymbolicLink(), invalid);
    const link = readlinkSync(statusPath);
    const name = basename(link);
    requireThat(link === join(basename(output), name) && /^\.blueprint-ready-[a-zA-Z0-9]{6}\.json$/.test(name), invalid);
    // An interruption before the switch leaves the new marker unreachable.
    if (!previous || name !== marker(previous)) {
      requireThat(!lstatSync(join(output, name), { throwIfNoEntry: false }), invalid);
      return {};
    }
    const path = join(parent, previous, name);
    requireThat(lstatSync(path).isFile(), invalid);
    const record = JSON.parse(readFileSync(path));
    requireThat(record?.format === statusOwner && record.status === 'ready' && record.generation === previous, invalid);
    return record;
  };
  // Recover journals left by versions that switched before writing ready.
  const restore = (candidate, prior) => {
    requireThat(readlinkSync(output) === candidate, 'Preview changed during publication');
    if (prior === null) {
      unlinkSync(output);
    } else {
      requireThat(managed(prior) && lstatSync(join(parent, prior)).isDirectory(),
        'Previous preview unavailable');
      symlinkSync(prior, join(lock, 'restore'));
      renameSync(join(lock, 'restore'), output);
    }
  };
  try {
    previous = null;
    try {
      requireThat(lstatSync(output).isSymbolicLink(), `Output must be new or Blueprint-managed: ${output}`);
      previous = readlinkSync(output);
      requireThat(managed(previous), `Output must be new or Blueprint-managed: ${output}`);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    if (previous) requireThat(lstatSync(join(parent, previous)).isDirectory(), 'Expected a managed preview directory');
    const building = () => ({ status: 'building', requestedRevision: values.revision ?? 'HEAD',
      retainedPreview: previous ? join(output, 'index.html') : undefined });
    writeFileSync(tempStatus, encodeStatus(building()));
    try {
      linkSync(tempStatus, statusPath);
      unlinkSync(tempStatus);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const last = readStatus();
      // A process can exit on either side of the atomic preview switch.
      if (last.status === 'publishing') {
        requireThat(managed(last.generation) && (last.previous === null || managed(last.previous)) &&
          (previous === last.generation || previous === last.previous),
        `Interrupted publication: inspect ${output} and ${statusPath} before retrying`);
        if (previous === last.generation) restore(last.generation, last.previous);
        previous = last.previous;
      }
      status(building());
    }
    started = true;
    working = mkdtempSync(join(realpathSync(tmpdir()), 'blueprint-input-'));
    const { config, commit, read, files } = projectInputs(root, manifest, values.draft, values.revision);
    revision = commit;
    requireThat(typeof config.title === 'string' && config.title.trim() && Array.isArray(config.documents) &&
      Array.isArray(config.snapshots) && config.snapshots.length, 'Manifest requires a title, documents, and snapshots');
    const { output: pages, siteArgs } = newSite(config, commit, values.draft, read, working);
    const hash = createHash('sha256');
    for (const path of [...files.keys()].sort()) {
      hash.update(path + '\0' + sha256(files.get(path)) + '\n');
    }
    digest = hash.digest('hex');
    siteArgs.digest = digest;
    site = mkdtempSync(join(parent, prefix));
    await render(pages, siteArgs, working, site);
    const generation = basename(site);
    symlinkSync(generation, join(lock, 'preview'));
    // The new sidecar points through the preview to a generation-specific
    // marker. Only the final rename makes both the page and marker visible.
    const name = marker(generation);
    const ready = { status: 'ready', revision, digest, draft: Boolean(values.draft), generation };
    writeFileSync(join(site, name), encodeStatus(ready), { flag: 'wx' });
    const nextStatus = join(lock, 'ready-link');
    symlinkSync(join(basename(output), name), nextStatus);
    renameSync(nextStatus, statusPath);
    renameSync(join(lock, 'preview'), output);
    exposed = true;
    started = false;
    console.log(`Handbook: ${join(output, 'index.html')}`);
  } catch (error) {
    if (started) {
      try {
        status({ status: previous ? 'stale' : 'failed',
          requestedRevision: revision ?? values.revision ?? 'HEAD', digest,
          retainedPreview: previous ? join(output, 'index.html') : undefined, error: error.message });
      } catch (recovery) {
        throw new Error(`${error.message}. Recovery failed: ${recovery.message}. Inspect ${output} and ${statusPath}`);
      }
      if (previous) console.error(`Previous preview retained and stale: ${output}`);
    }
    throw error;
  } finally {
    // Cleanup must neither change the publication result nor skip the lock.
    for (const path of [working, exposed ? undefined : site, lock]) {
      if (!path) continue;
      try {
        rmSync(path, { recursive: true, force: true });
      } catch (error) {
        console.error(`Warning: could not remove ${path}: ${error.message}`);
      }
    }
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
