import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name, file) => readFileSync(`skills/${name}/${file}`, 'utf8');
const names = ['engineering-tribunal', 'dont-overcomplicate-things'];

test('each entrypoint carries the same classified engineering principles', () => {
  const sections = names.map(name => {
    const entry = read(name, 'SKILL.md');
    assert.ok(entry.includes('Start with the simplest complete solution a maintainer can understand.'), name);
    const section = entry.match(/^## Six principles\n[\s\S]*?(?=^## )/m)?.[0];
    assert.ok(section, name);
    const parts = section.split(/^### /m).slice(1);
    assert.deepEqual(parts.map(part => part.split('\n')[0]), [
      '1. Understand the problem', '2. Choose the right size',
      '3. Put decisions where they belong', '4. Make change safe',
      '5. Count the ongoing cost', '6. Get approval for significant complexity',
    ]);
    assert.deepEqual(parts.map(part => [...part.matchAll(/^\*\*(Rule|Guideline)\.\*\*/gm)]
      .map(match => match[1]).join('/')), [
      'Rule/Guideline', 'Rule/Guideline', 'Guideline',
      'Rule/Guideline', 'Rule/Guideline', 'Rule',
    ]);
    return section;
  });
  assert.equal(sections[0], sections[1]);
});

test('the independently packaged scorecards keep all 17 questions in sync', () => {
  const cards = names.map(name => read(name, 'references/scorecard.md'));
  assert.equal(cards[0], cards[1]);
  const labels = [...cards[0].replace(/\n +/g, ' ').matchAll(/^- \*\*(\d+)\. ([^*]+)\.\*\* .+\?$/gm)];
  assert.deepEqual(labels.map(row => row[1] + ' ' + row[2]), [
    '1 Goal', '2 Functional requirements', '3 Nonfunctional requirements',
    '4 Complexity', '5 Responsibility', '6 Size of solution', '7 Consistency',
    '8 Reuse', '9 Usability', '10 Operational overhead', '11 Testability',
    '12 Maintainability', '13 Performance', '14 Resource utilization',
    '15 Implementation effort', '16 Future-proofing', '17 Cost to undo',
  ]);
});
