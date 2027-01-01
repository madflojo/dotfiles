import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { test } from 'node:test';

const kit = resolve('skills/assemble-a-bot-crew');
const shared = resolve('skills');
const checker = join(kit, 'scripts/check.mjs');

function check(role, source, ...onDemand) {
  return spawnSync(process.execPath, [checker, role, source, ...onDemand], { encoding: 'utf8' });
}

function selected(result) {
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout).map(entry => entry.name);
}

function rejected(result, message) {
  assert.equal(result.status, 1, result.stderr);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, message);
}

function fixture(context) {
  const directory = mkdtempSync(join(tmpdir(), 'assemble-a-bot-crew-'));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const role = join(directory, 'bots', 'observer');
  cpSync(join(kit, 'assets/bots/custom'), role, { recursive: true });
  return { role, source: join(directory, 'skills') };
}

function manifest(role, groups) {
  const path = join(role, 'required_skills.json');
  const content = JSON.stringify(groups);
  writeFileSync(path, content);
  return { path, content };
}

function packageAt(root, name) {
  const file = join(root, name, 'SKILL.md');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `---\nname: ${name}\ndescription: Synthetic fixture.\n---\n`);
  return file;
}

test('base roles and custom role resolve the documented minimum skill list', () => {
  const expected = {
    custom: [],
    lead: ['many-hands', 'work-follow-up'],
    engineering: ['behavioral-testing'],
    review: ['review-this'],
    research: [],
    ci: [],
    dependencies: [],
  };
  for (const [role, names] of Object.entries(expected)) {
    assert.deepEqual(selected(check(join(kit, 'assets/bots', role), shared)), names, role);
  }
  const lead = join(kit, 'assets/bots/lead');
  assert.deepEqual(selected(check(lead, shared, 'project-blueprint')), [
    'many-hands', 'work-follow-up', 'project-blueprint',
  ]);
  rejected(check(lead, shared, 'validate-with-code'), /on-demand skill.*validate-with-code/u);
});

test('custom package stages into a disposable bot catalog, with safe and identical reruns', context => {
  const { role, source } = fixture(context);
  mkdirSync(source);
  const privateFile = packageAt(join(role, 'skills'), 'fixture-observer');
  const input = manifest(role, { required: { './skills': ['fixture-observer'] } });
  const first = check(role, source);
  assert.deepEqual(selected(first), ['fixture-observer']);
  const [{ source: packageSource }] = JSON.parse(first.stdout);
  assert.equal(join(packageSource, 'SKILL.md'), realpathSync(privateFile));
  const workbench = join(dirname(source), 'runtime', '.agents', 'skills', 'fixture-observer');
  cpSync(packageSource, workbench, { recursive: true });
  assert.deepEqual(readFileSync(join(workbench, 'SKILL.md')), readFileSync(privateFile));
  const second = check(role, source);
  assert.equal(second.status, 0, second.stderr);
  assert.equal(second.stdout, first.stdout);
  assert.equal(readFileSync(input.path, 'utf8'), input.content);
  assert.deepEqual(selected(check(join(kit, 'assets/bots/research'), shared)), []);
});

test('missing session brief blocks a copied role even with an empty loadout', context => {
  const { role, source } = fixture(context);
  mkdirSync(source);
  rmSync(join(role, 'AGENTS.md'));
  rejected(check(role, source), /AGENTS\.md/u);
});

test('missing required dependency fails atomically after a valid entry', context => {
  const { role, source } = fixture(context);
  packageAt(source, 'present-skill');
  const key = relative(role, source);
  const input = manifest(role, { required: { [key]: ['present-skill', 'missing-skill'] } });
  rejected(check(role, source), /missing-skill/u);
  assert.equal(readFileSync(input.path, 'utf8'), input.content);
});

test('rejects undeclared source, duplicate name and symlinked package resources', context => {
  const { role, source } = fixture(context);
  const outside = join(dirname(source), 'outside');
  const foreign = packageAt(outside, 'fixture-skill');
  const sharedFile = packageAt(source, 'fixture-skill');
  const sharedKey = relative(role, source);
  const outsideKey = relative(role, outside);

  manifest(role, { required: { [outsideKey]: ['fixture-skill'] } });
  rejected(check(role, source), /outside approved roots/u);

  manifest(role, {
    required: { [sharedKey]: ['fixture-skill'] },
    onDemand: { './skills': ['fixture-skill'] },
  });
  rejected(check(role, source), /duplicate skill.*fixture-skill/u);

  manifest(role, { required: { './skills': ['fixture-skill'] } });
  symlinkSync(outside, join(role, 'skills'), 'dir');
  rejected(check(role, source), /expected a directory/u);

  manifest(role, { required: { [sharedKey]: ['fixture-skill'] } });
  symlinkSync(foreign, join(dirname(sharedFile), 'external.md'));
  rejected(check(role, source), /not a regular file.*external.md/u);
  assert.match(readFileSync(foreign, 'utf8'), /Synthetic fixture/u);
});

test('standalone metabot definitions resolve independently of any crew', () => {
  assert.deepEqual(selected(check('bots/friday', shared)), []);
  assert.deepEqual(selected(check('bots/friday', shared, 'assemble-a-bot-crew', 'many-hands')), [
    'assemble-a-bot-crew', 'many-hands',
  ]);
  rejected(check('bots/friday', shared, 'behavioral-testing'), /unknown on-demand skill/u);
  assert.deepEqual(selected(check('bots/glados', shared)), [
    'session-analyzer', 'should-i-script-it', 'validate-with-code',
  ]);
  assert.deepEqual(selected(check('bots/r2-d2', shared)), ['work-follow-up']);
  assert.deepEqual(selected(check('bots/r2-d2', shared, 'once-bitten')), [
    'work-follow-up', 'once-bitten',
  ]);
});

test('copied base crew accepts a private custom specialist without sharing its skill', context => {
  const { role: custom, source } = fixture(context);
  const crew = dirname(custom);
  packageAt(join(custom, 'skills'), 'fixture-observer');
  manifest(custom, { required: { './skills': ['fixture-observer'] } });

  const lead = join(crew, 'lead');
  cpSync(join(kit, 'assets/MISSION.md'), join(crew, 'MISSION.md'));
  cpSync(join(kit, 'assets/HANDOFF.md'), join(crew, 'HANDOFF.md'));
  const roles = {
    lead: ['many-hands', 'work-follow-up'],
    engineering: ['behavioral-testing'],
    review: ['review-this'],
    research: [],
  };
  for (const [role, names] of Object.entries(roles)) {
    const target = join(crew, role);
    cpSync(join(kit, 'assets/bots', role), target, { recursive: true });
    for (const name of names) {
      cpSync(join(shared, name), join(source, name), { recursive: true });
    }
    const manifestPath = join(target, 'required_skills.json');
    const template = readFileSync(manifestPath, 'utf8');
    writeFileSync(manifestPath, template.replaceAll('"../../../.."', '"../../skills"'));
    assert.deepEqual(selected(check(target, source)), names);
  }

  assert.deepEqual(selected(check(custom, source)), ['fixture-observer']);
  assert.deepEqual(selected(check(lead, source)), ['many-hands', 'work-follow-up']);
  rejected(check(lead, source, 'fixture-observer'), /unknown on-demand skill/u);

  manifest(lead, { required: { '../observer/skills': ['fixture-observer'] } });
  rejected(check(lead, source), /outside approved roots/u);
});

test('copied skill package can check role assets outside the dotfiles checkout', context => {
  const { source } = fixture(context);
  const copy = join(source, 'assemble-a-bot-crew');
  cpSync(kit, copy, { recursive: true });
  for (const name of ['many-hands', 'work-follow-up']) {
    cpSync(join(shared, name), join(source, name), { recursive: true });
  }
  const result = spawnSync(process.execPath, [
    join(copy, 'scripts/check.mjs'), join(copy, 'assets/bots/lead'), source,
  ], { encoding: 'utf8' });
  assert.deepEqual(selected(result), ['many-hands', 'work-follow-up']);
});

test('role files must be filled before standing setup even when packages resolve', context => {
  const { role, source } = fixture(context);
  mkdirSync(source);
  const handoff = join(dirname(role), 'HANDOFF.md');
  cpSync(join(kit, 'assets/HANDOFF.md'), handoff);
  const readiness = (...names) => spawnSync(process.execPath, [
    checker, '--ready', role, source, handoff, ...names,
  ], { encoding: 'utf8' });

  assert.deepEqual(selected(check(role, source)), []);
  rejected(readiness(), /PROFILE\.md.*unfinished/u);

  const profile = join(role, 'PROFILE.md');
  const instructions = join(role, 'AGENTS.md');
  const completedProfile = `# Observer

- Purpose: Read fixture counts.
- Human decision owner: Fixture operator.
- Capabilities: Read fixture inputs and return a count to the lead.
- Events: Verified read-only assignments from the lead.
- Return: Count, inspected fixture version and any blocked reads.
`;
  writeFileSync(profile, completedProfile);
  rejected(readiness(), /AGENTS\.md.*unfinished/u);
  writeFileSync(instructions, '# Observer\nRead fixtures only. Return to the lead.\n');

  packageAt(source, 'inspector');
  const key = relative(role, source);
  manifest(role, {
    required: { [key]: ['inspector'] },
    onDemand: { [key]: ['extra-inspector'] },
  });
  const first = readiness();
  assert.equal(first.status, 0, first.stderr);
  assert.deepEqual(JSON.parse(first.stdout), {
    status: 'role-files-ready',
    profile: realpathSync(profile),
    instructions: realpathSync(instructions),
    handoff: resolve(handoff),
    skills: [{ name: 'inspector', group: 'required', source: realpathSync(join(source, 'inspector')) }],
  });
  assert.equal(readiness().stdout, first.stdout);
  rejected(readiness('extra-inspector'), /extra-inspector/u);
  packageAt(source, 'extra-inspector');
  const optional = readiness('extra-inspector');
  assert.equal(optional.status, 0, optional.stderr);
  assert.deepEqual(JSON.parse(optional.stdout).skills.map(skill => skill.name), [
    'inspector', 'extra-inspector',
  ]);
  const requiredEntry = join(source, 'inspector', 'SKILL.md');
  writeFileSync(requiredEntry, '');
  assert.deepEqual(selected(check(role, source)), ['inspector']);
  rejected(readiness(), /inspector.*SKILL\.md.*empty/u);
  packageAt(source, 'inspector');

  writeFileSync(join(source, 'extra-inspector', 'SKILL.md'), ' \t\n');
  assert.equal(readiness().status, 0);
  rejected(readiness('extra-inspector'), /extra-inspector.*SKILL\.md.*empty/u);
  assert.equal(readFileSync(profile, 'utf8'), completedProfile);

  writeFileSync(instructions, '   \n');
  rejected(readiness(), /AGENTS\.md.*empty/u);
  writeFileSync(instructions, '# Observer\nRead fixtures only. Return to the lead.\n');
  rmSync(handoff);
  rejected(readiness(), /HANDOFF\.md/u);
  writeFileSync(handoff, '\n');
  rejected(readiness(), /HANDOFF\.md.*empty/u);
  cpSync(join(kit, 'assets/HANDOFF.md'), handoff);
  manifest(role, { required: { [key]: ['missing-inspector'] } });
  rejected(readiness(), /missing-inspector/u);
});

test('recurring example documents an inline event and a relative fallback prompt', () => {
  const recurring = join(kit, 'assets/recurring');
  const design = JSON.parse(readFileSync(join(recurring, 'schedules.json'), 'utf8'));
  assert.equal(design.purpose, 'design example');
  const [event, fallback] = design.triggers;
  assert.equal(event.kind, 'event');
  assert.ok(event.prompt);
  assert.equal(fallback.kind, 'fallback');
  assert.match(readFileSync(join(recurring, fallback.promptFile), 'utf8'), /read-only reconciliation/u);
  assert.deepEqual(fallback.backoffHours, { initial: 2, multiplier: 2, maximum: 24 });
});

test('metabot plans resolve to scoped prompts and stay inert', () => {
  for (const role of ['friday', 'glados']) {
    const root = join('bots', role);
    const plan = JSON.parse(readFileSync(join(root, 'schedules.json'), 'utf8'));
    assert.equal(plan.role, role);
    assert.equal(plan.enabled, false);
    assert.ok(plan.triggers.length);
    for (const trigger of plan.triggers) {
      assert.match(trigger.promptFile, /^schedules\/[a-z-]+\.md$/u);
      assert.ok(readFileSync(join(root, trigger.promptFile), 'utf8').trim());
    }
    if (role === 'friday') assert.ok(plan.triggers.every(t => t.kind === 'event'));
    else assert.ok(plan.triggers.some(t => t.kind === 'scheduled' && t.cadence));
  }
});

test('coordinators can select additional evidence and decision skills on demand', () => {
  for (const [role, names] of [
    ['friday', ['work-follow-up', 'say-it-plainly', 'learn-this-project']],
    ['glados', ['engineering-decision', 'learn-this-project']],
  ]) {
    const base = selected(check('bots/' + role, shared));
    assert.deepEqual(selected(check('bots/' + role, shared, ...names)), [...base, ...names]);
  }
});
