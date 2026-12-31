import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { load } from 'js-yaml';
import { Manifest, setLogger } from 'release-please';

const config = JSON.parse(readFileSync('release-please-config.json'));
const boundary = 'a'.repeat(40);
const releaseSHA = 'b'.repeat(40);
const commit = (sha, message, files) => ({ sha, message, files });
const release = (tagName, sha) => ({ tagName, name: tagName, sha, notes: '' });
const importCommit = commit(boundary, 'feat: historical components', ['skills/review-this/SKILL.md']);
const quiet = Object.fromEntries(['info', 'warn', 'debug', 'error', 'trace'].map(key => [key, () => {}]));

// Some Release Please helpers use the module logger instead of the manifest's.
setLogger(quiet);

test('release workflow publishes root releases and opens PRs on main pushes', () => {
  const workflow = load(readFileSync('.github/workflows/release-please.yml', 'utf8'));
  assert.deepEqual(workflow.on.push?.branches, ['main']);
  assert('workflow_dispatch' in workflow.on);
  assert.equal(workflow.jobs.release.needs, 'boundary');
  assert.equal(workflow.jobs.boundary.if, "github.ref == 'refs/heads/main'");
  const release = workflow.jobs.release.steps.find(step => step.uses?.startsWith('googleapis/release-please-action@'));
  assert.equal(release.with['skip-github-release'], false);
  assert.equal(release.with['target-branch'], 'main');
  assert.equal(config['skip-github-release'], false);
  assert.deepEqual(Object.keys(config.packages), ['.']);
  assert.equal(release.with['skip-github-pull-request'] ?? false, false);
  assert.equal(config['bootstrap-sha'], '30c05eaee86bfcb23cdd91515735a94ed7190747');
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

async function candidates(commits, releases = [], version = '0.0.0') {
  const fixtureConfig = { ...config, 'bootstrap-sha': boundary };
  const client = new Proxy({
    repository: { owner: 'madflojo', repo: 'dotfiles', defaultBranch: 'main' },
    async getFileJson(file) {
      if (file === 'release-please-config.json') return fixtureConfig;
      if (file === '.release-please-manifest.json') return { '.': version };
      throw new Error(`Unexpected fixture read: ${file}`);
    },
    async *releaseIterator() { yield* releases; },
    async *tagIterator() {},
    async *mergeCommitIterator() { yield* [...commits, importCommit, commit('0'.repeat(40), 'feat: old history', ['README.md'])]; },
  }, {
    get(target, key) {
      if (!(key in target)) throw new Error(`Unexpected SCM API: ${String(key)}`);
      return target[key];
    },
  });
  const manifest = await Manifest.fromManifest(client, 'main', undefined, undefined, { logger: quiet });
  return manifest.buildPullRequests();
}

test('a first root release ignores historical component tags', async () => {
  const component = release('diagram-quality-v0.2.0', 'c'.repeat(40));
  const [pr] = await candidates([
    commit('1'.repeat(40), 'feat: introduce the dotfiles suite', ['README.md']),
  ], [component]);
  assert.equal(pr.version.toString(), '1.0.0');
  const notes = pr.updates.find(update => update.path === 'CHANGELOG.md');
  const rendered = notes.updater.updateContent(readFileSync('CHANGELOG.md', 'utf8'));
  assert.match(rendered, /^## 1\.0\.0 /m);
  assert.equal([...rendered.matchAll(/^#+ Changelog$/gm)].length, 1);
  assert.doesNotMatch(rendered, /\/compare\//);
  assert.doesNotMatch(rendered, /diagram-quality-v/);
});

const changes = [
  ['single skill', 'fix: improve review', ['skills/review-this/SKILL.md'], '1.0.1'],
  ['multiple skills', 'feat: route onboarding', [
    'skills/review-this/SKILL.md', 'skills/learn-this-project/SKILL.md',
  ], '1.1.0'],
  ['editor settings', 'fix: preserve tabs', ['.vimrc'], '1.0.1'],
  ['shared guidance', 'feat: refine handoffs', ['AGENTS.md'], '1.1.0'],
  ['catalog', 'fix: correct profile', ['required-skills.json'], '1.0.1'],
  ['breaking change', 'feat!: replace the installation contract', ['README.md'], '2.0.0'],
];
for (const [area, message, files, expected] of changes) {
  test(`${area} produces one root release at ${expected}`, async () => {
    const commits = [commit('1'.repeat(40), message, files),
      commit(releaseSHA, 'chore(main): release 1.0.0', ['version.txt']),
      commit('2'.repeat(40), 'feat!: prior released work', ['.vimrc'])];
    const releases = [release('v1.0.0', releaseSHA)];
    const prs = await candidates(commits, releases, '1.0.0');
    assert.equal(prs.length, 1);
    assert.equal(prs[0].version.toString(), expected);
    assert.deepEqual(prs[0].updates.map(update => update.path).sort(), [
      '.release-please-manifest.json', 'CHANGELOG.md', 'version.txt',
    ]);
    for (const {path: file, updater} of prs[0].updates) {
      const before = file === '.release-please-manifest.json'
        ? JSON.stringify({'.': '1.0.0'}) : file === 'version.txt' ? '1.0.0\n' : '# Changelog\n';
      const after = updater.updateContent(before);
      if (file === '.release-please-manifest.json') {
        assert.deepEqual(JSON.parse(after), {'.': expected});
      } else if (file === 'version.txt') {
        assert.equal(after.trim(), expected);
      } else {
        assert(after.includes(`v1.0.0...v${expected}`));
        assert(!after.includes('prior released work'));
      }
    }
    assert.deepEqual(await candidates(commits, releases, '1.0.0'), prs);
  });
}

test('bootstrap history and docs, tests, and CI do not create a release', async () => {
  assert.deepEqual(await candidates([]), []);
  const commits = [
    commit('1'.repeat(40), 'docs: clarify setup', ['README.md']),
    commit('2'.repeat(40), 'test: cover install', ['scripts/suite.test.mjs']),
    commit('3'.repeat(40), 'ci: update runner', ['.github/workflows/validate.yml']),
  ];
  assert.deepEqual(await candidates(commits), []);
  assert.deepEqual(await candidates([...commits, commit(releaseSHA, 'chore: release 1.0.0', ['version.txt'])],
    [release('v1.0.0', releaseSHA)], '1.0.0'), []);
});
