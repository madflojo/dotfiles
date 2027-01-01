import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

function directory(path) {
  if (!lstatSync(path).isDirectory()) throw new Error(`expected a directory: ${path}`);
}

function file(path) {
  if (!lstatSync(path).isFile()) throw new Error(`not a regular file: ${path}`);
}

function inspectPackage(path) {
  for (const entry of readdirSync(path)) {
    const item = join(path, entry);
    if (lstatSync(item).isDirectory()) inspectPackage(item);
    else file(item);
  }
}

function object(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function entries(manifest) {
  if (!object(manifest) || !object(manifest.required)) {
    throw new Error('manifest must have a required object');
  }

  const skills = new Map();
  for (const [group, sources] of Object.entries(manifest)) {
    if (!['required', 'onDemand'].includes(group) || !object(sources)) {
      throw new Error(`invalid manifest group: ${group}`);
    }
    for (const [source, names] of Object.entries(sources)) {
      if (!/^(\.\/|\.\.\/)/u.test(source) || !Array.isArray(names) || names.length === 0) {
        throw new Error(`expected a relative source with a nonempty skill list: ${source}`);
      }
      for (const name of names) {
        if (typeof name !== 'string' || !slug.test(name)) {
          throw new Error(`invalid skill name: ${String(name)}`);
        }
        if (skills.has(name)) throw new Error(`duplicate skill: ${name}`);
        skills.set(name, { name, group, source });
      }
    }
  }
  return skills;
}

function check(role, sharedPath, requested) {
  const shared = realpathSync(sharedPath);
  directory(role);
  directory(shared);

  for (const name of ['PROFILE.md', 'AGENTS.md', 'required_skills.json']) {
    file(join(role, name));
  }
  const manifest = JSON.parse(readFileSync(join(role, 'required_skills.json'), 'utf8'));
  const skills = entries(manifest);
  const selected = [...skills.values()].filter(entry => entry.group === 'required');
  for (const name of new Set(requested)) {
    const entry = skills.get(name);
    if (entry?.group !== 'onDemand') throw new Error(`unknown on-demand skill: ${name}`);
    selected.push(entry);
  }

  return selected.map(({ name, group, source }) => {
    const root = resolve(role, source);
    if (root !== shared && root !== join(role, 'skills')) {
      throw new Error(`skill source outside approved roots: ${source}`);
    }
    directory(root);
    const path = join(root, name);
    directory(path);
    file(join(path, 'SKILL.md'));
    inspectPackage(path);
    return { name, group, source: path };
  });
}

function filled(path, starterMarker) {
  file(path);
  const content = readFileSync(path, 'utf8');
  if (!content.trim()) throw new Error(`${path}: empty file`);
  if (starterMarker?.test(content)) throw new Error(`${path}: unfinished template`);
  return path;
}

try {
  const args = process.argv.slice(2);
  const ready = args[0] === '--ready';
  if (ready) args.shift();
  const [rolePath, shared, ...requested] = args;
  const handoff = ready ? requested.shift() : undefined;
  if (!rolePath || !shared || (ready && !handoff)) {
    throw new Error(
      'usage: node check.mjs [--ready] BOT_DIR SHARED_SKILLS_DIR [HANDOFF_FILE for --ready] [ON_DEMAND_SKILL ...]',
    );
  }
  const role = realpathSync(rolePath);
  const skills = check(role, shared, requested);
  if (ready) {
    for (const { source } of skills) filled(join(source, 'SKILL.md'));
  }
  const result = ready ? {
    status: 'role-files-ready',
    profile: filled(join(role, 'PROFILE.md'), /^- [^:\n]+: `<[^>\n]+>`[ \t]*$/mu),
    instructions: filled(join(role, 'AGENTS.md'), /^Replace this paragraph\b/mu),
    handoff: filled(resolve(handoff)),
    skills,
  } : skills;
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(`Assemble a Bot Crew: ${error.message}`);
  process.exitCode = 1;
}
