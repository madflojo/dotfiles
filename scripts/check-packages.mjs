import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { load } from 'js-yaml';
import { repositoryFiles, skillNames } from './files.mjs';

const require = createRequire(import.meta.url);
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const config = json('release-please-config.json');
const versions = json('.release-please-manifest.json');
const provenance = json('skills/provenance.json');
const skills = skillNames();
const ajv = new Ajv({ strict: false });
addFormats(ajv);
for (const [file, schema] of [
  ['release-please-config.json', 'config.json'],
  ['.release-please-manifest.json', 'manifest.json'],
]) {
  const validate = ajv.compile(require(`release-please/schemas/${schema}`));
  assert(validate(json(file)), `${file}: ${JSON.stringify(validate.errors)}`);
}
assert.deepEqual(Object.keys(config.packages), ['.']);
assert.deepEqual(Object.keys(versions), ['.']);
const rootRelease = config.packages['.'];
assert.equal(rootRelease['release-type'], 'simple');
assert.equal(rootRelease['include-component-in-tag'], false);
assert.equal(rootRelease['include-v-in-tag'], true);
assert.equal(rootRelease['changelog-path'], 'CHANGELOG.md');
assert.equal(rootRelease['version-file'], 'version.txt');
assert.equal(readFileSync('version.txt', 'utf8').trim(), versions['.']);
readFileSync('CHANGELOG.md');
readFileSync('LICENSE');
for (const name of skills) {
  const license = provenance[name]?.sourceLicense;
  const packageLicense = `skills/${name}/LICENSE`;
  if (license?.bundled) {
    assert.equal(license.path, 'LICENSE');
    const digest = createHash('sha256').update(readFileSync(packageLicense)).digest('hex');
    assert.equal(digest, license.sha256, `${name}: bundled license differs from source`);
  } else {
    assert(!existsSync(packageLicense), `${name}: use the shared root LICENSE`);
  }
  for (const file of Object.keys(provenance[name]?.files ?? {})) {
    readFileSync(`skills/${name}/${file}`);
  }
  const source = readFileSync(`skills/${name}/SKILL.md`, 'utf8');
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  assert(match, `${name}: missing frontmatter`);
  const metadata = load(match[1]);
  assert.equal(metadata.name, name);
  assert.equal(typeof metadata.description, 'string');
  assert(metadata.description.trim());
}
for (const file of repositoryFiles().filter(f => /\.(json|ya?ml)$/.test(f))) {
  if (file.endsWith('.json')) json(file);
  else load(readFileSync(file, 'utf8'));
}
const dependabot = load(readFileSync('.github/dependabot.yml', 'utf8'));
assert.equal(dependabot.version, 2);
assert.deepEqual(dependabot.updates.map(update => `${update['package-ecosystem']}:${update.directory}`).sort(),
  ['github-actions:/', 'npm:/', 'npm:/.github/commitlint', 'npm:/skills/project-blueprint/scripts']);
assert.equal(new Set(dependabot.updates.map(update => `${update['package-ecosystem']}:${update.directory}`)).size, dependabot.updates.length);
console.log('Skill packaging, frontmatter, release schemas, JSON/YAML and dependency ecosystems passed.');
