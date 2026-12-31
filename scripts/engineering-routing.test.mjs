import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const catalog = read('skills/engineering-tribunal/references/perspectives.md');
const roles = [...catalog.matchAll(/^\| `([\w-]+)` \| ([^|]+) \|$/gm)];

test('each canonical role has one complete, addressable brief', () => {
  assert.equal(roles.length, 14);
  assert.equal(new Set(roles.map(m => m[1])).size, roles.length);
  for (const [, id, title] of roles) {
    const location = 'roles/' + id + '.md';
    assert.ok(catalog.includes('[' + title + ' persona](' + location + ')'), id);
    const brief = read('skills/engineering-tribunal/references/' + location);
    assert.ok(brief.startsWith('# ' + title + '\n'), title);
    assert.ok(brief.includes('`' + id + '`'), id);
    for (const field of ['Prefer', 'Reconsider', 'Evidence']) {
      const value = brief.split('**' + field + '.** ')[1]?.split('\n')[0];
      assert.ok(value?.trim(), title + ' ' + field);
    }
    for (const section of ['Identity', 'Scope', 'What I care about', "What I don't care about", 'Uncompromising principles', 'Evidence to request', 'Watch items', 'Illustrative tradeoff']) {
      assert.ok(brief.includes('## ' + section + '\n'), title + ' ' + section);
    }
  }
});

test('optional engineering routes resolve to independent skill packages', () => {
  const policy = read('AGENTS.md');
  const routes = {
    'Significant tradeoff or uncertain design': 'engineering-decision',
    'A disputed claim a small experiment can settle': 'validate-with-code',
    'Operating targets or degraded behavior': 'non-functional-requirements',
    'Requirements, feature verification or decision maps': 'project-blueprint',
    'Unknown cause of a failure': 'bug-detective',
    'Migrating callers or removing an old contract': 'bye-bye-legacy',
    'Repeated manual work with a checkable result': 'should-i-script-it',
    'Concurrent writers, cancellation or ordering hazards': 'concurrency-review',
    'New behavior, regression or weak assertions': 'behavioral-testing',
  };
  for (const [trigger, name] of Object.entries(routes)) {
    assert.ok(policy.includes(trigger + ' → `' + name + '`'), name);
    assert.ok(read('skills/' + name + '/SKILL.md').includes('name: ' + name + '\n'));
  }
});

test('replacement routes keep their destinations without legacy prerequisites', () => {
  const policy = read('AGENTS.md');
  const modules = [policy, read('AGENTS-review.md'), read('AGENTS-workflow.md')].join('\n');
  for (const name of ['repo-baseline-setup','kick-it-around','many-hands','once-bitten']) {
    assert.ok(policy.includes('→ `' + name + '`'));
    assert.ok(read('skills/' + name + '/SKILL.md').includes('name: ' + name + '\n'));
  }
  for (const old of ['self-improvement','self-healing','simplify-and-harden']) {
    assert.ok(!modules.includes('`' + old + '`'));
  }
});
