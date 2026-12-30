import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { load } from 'js-yaml';
import { Manifest, setLogger } from 'release-please';

const config = JSON.parse(readFileSync('release-please-config.json'));
// Keep simulation baselines stable when the live packages are released.
const fixtureVersions = {
  'skills/fun-commit-msg': '1.1.0',
  'skills/fun-pull-requests': '1.1.0',
  'skills/learn-this-project': '1.0.1',
  'skills/review-this': '1.0.1',
  'skills/engineering-tribunal': '0.1.0',
  'skills/material-design-m3': '0.1.0',
  'skills/diagram-quality': '0.1.0',
  'skills/work-follow-up': '0.1.0',
  'skills/session-analyzer': '0.1.0',
  'skills/technical-writing': '0.1.0',
  'skills/dont-overcomplicate-things': '0.0.0',
  'skills/engineering-decision': '0.0.0',
  'skills/repo-baseline-setup': '0.0.0',
  'skills/kick-it-around': '0.0.0',
  'skills/many-hands': '0.0.0',
  'skills/validate-with-code': '0.0.0',
  'skills/bug-detective': '0.0.0',
  'skills/bye-bye-legacy': '0.0.0',
  'skills/should-i-script-it': '0.0.0',
  'skills/once-bitten': '0.0.0',
  'skills/behavioral-testing': '0.0.0',
  'skills/concurrency-review': '0.0.0',
  'skills/non-functional-requirements': '0.0.0',
  'skills/project-blueprint': '0.0.0',
};
const boundary = 'a'.repeat(40);
const names = Object.keys(config.packages);
const [first, second] = names;
const commit = (sha, message, files) => ({ sha, message, files });
const importCommit = commit(boundary, 'feat: historic import', names.map(p => `${p}/SKILL.md`));
const quiet = Object.fromEntries(['info', 'warn', 'debug', 'error', 'trace'].map(key => [key, () => {}]));

// Some Release Please helpers use the module logger instead of the manifest's.
setLogger(quiet);

test('release workflow publishes component releases and opens PRs on main pushes', () => {
  const workflow = load(readFileSync('.github/workflows/release-please.yml', 'utf8'));
  assert.deepEqual(workflow.on.push?.branches, ['main']);
  assert('workflow_dispatch' in workflow.on);
  assert.equal(workflow.jobs.release.needs, 'boundary');
  const release = workflow.jobs.release.steps.find(step => step.uses?.startsWith('googleapis/release-please-action@'));
  assert.equal(release.with['skip-github-release'], false);
  assert.equal(config['skip-github-release'], false);
  assert.equal(config['separate-pull-requests'], true);
  assert.equal(release.with['skip-github-pull-request'] ?? false, false);
  assert.equal(config['bootstrap-sha'], '303626387d238095d18317844469300d77609d5d');
});

test('release boundary accepts both publication modes and rejects invalid ancestry', () => {
  const workflow = load(readFileSync('.github/workflows/release-please.yml', 'utf8'));
  const guard = workflow.jobs.boundary.steps.find(step => step.run).run;
  const directory = mkdtempSync(path.join(tmpdir(), 'release-boundary-'));
  try {
    execFileSync('git', ['init', '--quiet', directory]);
    execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Release Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '--allow-empty', '--quiet', '-m', 'fixture import'], { cwd: directory });
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: directory, encoding: 'utf8' }).trim();
    const run = (bootstrap, skipRelease) => {
      writeFileSync(path.join(directory, 'release-please-config.json'), JSON.stringify({ ...config, 'bootstrap-sha': bootstrap, 'skip-github-release': skipRelease }));
      return spawnSync('bash', ['-c', guard], { cwd: directory, encoding: 'utf8' });
    };
    for (const skipRelease of [false, true]) {
      const valid = run(sha, skipRelease);
      assert.equal(valid.status, 0, valid.stderr);
      assert.notEqual(run('0'.repeat(40), skipRelease).status, 0);
      assert.notEqual(run('f'.repeat(40), skipRelease).status, 0);
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

async function candidates(commits, releases = [], manifestVersions = fixtureVersions) {
  const fixtureConfig = { ...config, 'bootstrap-sha': boundary };
  const client = new Proxy({
    repository: { owner: 'madflojo', repo: 'dotfiles', defaultBranch: 'main' },
    async getFileJson(file) {
      if (file === 'release-please-config.json') return fixtureConfig;
      if (file === '.release-please-manifest.json') return manifestVersions;
      throw new Error(`Unexpected fixture read: ${file}`);
    },
    async *releaseIterator() { yield* releases; },
    async *tagIterator() {},
    async *mergeCommitIterator() { yield* [...commits, importCommit, commit('0'.repeat(40), 'feat: old history', names.map(p => `${p}/SKILL.md`))]; },
  }, {
    get(target, key) {
      if (!(key in target)) throw new Error(`Unexpected SCM API: ${String(key)}`);
      return target[key];
    },
  });
  const manifest = await Manifest.fromManifest(client, 'main', undefined, undefined, { logger: quiet });
  return manifest.buildPullRequests();
}

test('import boundary and root-only changes create no releases', async () => {
  assert.deepEqual(await candidates([]), []);
  assert.deepEqual(await candidates([commit('1'.repeat(40), 'feat: improve editor', ['.vimrc'])]), []);
});

test('one package fix selects one independent patch and only its release files', async () => {
  const prs = await candidates([commit('1'.repeat(40), 'fix: clarify staged commits', [`${first}/SKILL.md`])]);
  assert.equal(prs.length, 1);
  assert.equal(prs[0].version.toString(), '1.1.1');
  assert.deepEqual(prs[0].updates.map(update => update.path).sort(), [
    '.release-please-manifest.json', `${first}/CHANGELOG.md`, `${first}/version.txt`,
  ].sort());
  for (const update of prs[0].updates) {
    const before = update.path === '.release-please-manifest.json'
      ? JSON.stringify(fixtureVersions)
      : readFileSync(update.path, 'utf8');
    const after = update.updater.updateContent(before);
    if (update.path === '.release-please-manifest.json') {
      assert.deepEqual(JSON.parse(after), { ...fixtureVersions, [first]: '1.1.1' });
    } else if (update.path.endsWith('version.txt')) {
      assert.equal(update.createIfMissing, false);
      assert.equal(after.trim(), '1.1.1');
    } else {
      assert(after.includes(`${first.split('/')[1]}-v1.1.1`));
      assert(after.includes('https://github.com/madflojo/fun-commit-msg/'));
    }
  }
  assert.deepEqual(await candidates([commit('1'.repeat(40), 'fix: clarify staged commits', [`${first}/SKILL.md`])]), prs);
});

test('two packages create separate PRs with independent versions', async () => {
  const prs = await candidates([
    commit('2'.repeat(40), 'feat: extend review guidance', [`${names[3]}/SKILL.md`]),
    commit('1'.repeat(40), 'fix: clarify staged commits', [`${first}/SKILL.md`]),
  ]);
  assert.equal(prs.length, 2);
  assert.deepEqual(prs.map(pr => pr.version.toString()).sort(), ['1.1.0', '1.1.1']);
  assert.notEqual(prs[0].headRefName, prs[1].headRefName);
});

test('a released package does not erase pending changes in unreleased packages', async () => {
  const releaseSha = '3'.repeat(40);
  const prs = await candidates([
    commit(releaseSha, 'chore(main): release fun-commit-msg 1.1.1', [`${first}/version.txt`]),
    commit('2'.repeat(40), 'fix: pending PR guidance', [`${second}/SKILL.md`]),
    commit('1'.repeat(40), 'fix: already released', [`${first}/SKILL.md`]),
  ], [{ tagName: 'fun-commit-msg-v1.1.1', name: 'fun-commit-msg-v1.1.1', sha: releaseSha, notes: '' }], {
    ...fixtureVersions, [first]: '1.1.1',
  });
  assert.equal(prs.length, 1);
  assert.equal(prs[0].version.toString(), '1.1.1');
  assert(prs[0].updates.every(update => update.path === '.release-please-manifest.json' || update.path.startsWith(`${second}/`)));
});

function initialMinor(name) {
  return ['project-blueprint', 'dont-overcomplicate-things'].includes(name) ? 2 : 1;
}

for (const name of ['engineering-tribunal', 'material-design-m3', 'diagram-quality', 'work-follow-up', 'session-analyzer', 'technical-writing', 'dont-overcomplicate-things', 'project-blueprint', 'engineering-decision', 'behavioral-testing', 'concurrency-review', 'non-functional-requirements', 'repo-baseline-setup', 'kick-it-around', 'many-hands', 'once-bitten', 'validate-with-code', 'bug-detective', 'bye-bye-legacy', 'should-i-script-it']) {
  test(`${name} releases independently and remains pre-major while being refined`, async () => {
    const directory = `skills/${name}`;
    const minor = initialMinor(name);
    for (const [message, expectedVersion] of [
      ['fix: clarify guidance', `0.${minor}.1`],
      ['feat: expand guidance', `0.${minor + 1}.0`],
      ['feat!: revise the skill contract', `0.${minor + 1}.0`],
    ]) {
      const prs = await candidates([
        commit('4'.repeat(40), message, [`${directory}/SKILL.md`]),
      ], [], { ...fixtureVersions, [directory]: `0.${minor}.0` });
      assert.equal(prs.length, 1);
      assert.equal(prs[0].version.toString(), expectedVersion);
      assert.deepEqual(prs[0].updates.map(update => update.path).sort(), [
        '.release-please-manifest.json', `${directory}/CHANGELOG.md`, `${directory}/version.txt`,
      ].sort());
      const update = prs[0].updates.find(update => update.path.endsWith('CHANGELOG.md'));
      const rendered = update.updater.updateContent(readFileSync(update.path, 'utf8'));
      assert(rendered.includes(`${name}-v${expectedVersion}`));
    }
  });

  test(`${name} keeps pending history when an imported package releases`, async () => {
    const directory = `skills/${name}`;
    const releaseSha = '3'.repeat(40);
    const minor = initialMinor(name);
    const prs = await candidates([
      commit(releaseSha, 'chore(main): release fun-commit-msg 1.1.1', [`${first}/version.txt`]),
      commit('2'.repeat(40), 'fix: pending development guidance', [`${directory}/SKILL.md`]),
      commit('1'.repeat(40), 'fix: already released', [`${first}/SKILL.md`]),
    ], [{ tagName: 'fun-commit-msg-v1.1.1', name: 'fun-commit-msg-v1.1.1', sha: releaseSha, notes: '' }], {
      ...fixtureVersions, [first]: '1.1.1', [directory]: `0.${minor}.0`,
    });
    assert.equal(prs.length, 1);
    assert.equal(prs[0].version.toString(), `0.${minor}.1`);
    assert(prs[0].updates.every(update => update.path === '.release-please-manifest.json' || update.path.startsWith(`${directory}/`)));
  });
}

for (const [dir, version] of Object.entries(fixtureVersions)) {
  if (version !== '0.0.0') continue;
  const name = path.basename(dir);
  test(`${name} first feature release does not compare against an unpublished tag`, async () => {
    const [pr] = await candidates([
      commit('4'.repeat(40), `feat: introduce ${name}`, [`skills/${name}/SKILL.md`]),
    ]);
    const initial = `0.${initialMinor(name)}.0`;
    assert.equal(pr.version.toString(), initial);
    const update = pr.updates.find(update => update.path.endsWith('CHANGELOG.md'));
    const notes = update.updater.updateContent('# Changelog\n');
    assert.doesNotMatch(notes, /\/compare\//);
    assert.ok(notes.includes(initial));
  });
}
