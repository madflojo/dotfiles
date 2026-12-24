import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name, file) => readFileSync(`skills/${name}/${file}`, 'utf8');
const names = ['engineering-tribunal', 'dont-overcomplicate-things'];

test('each entrypoint carries the same classified engineering principles', () => {
  const sections = names.map(name => {
    const section = read(name, 'SKILL.md').match(/^## Engineering principles\n[\s\S]*?(?=^## )/m)?.[0];
    assert.ok(section, name);
    const rows = [...section.matchAll(/^(\d+)\. \*\*(Rule|Guideline)\.\*\* .+/gm)];
    assert.deepEqual(rows.map(row => Number(row[1])), Array.from({length: 16}, (_, i) => i + 1));
    assert.deepEqual(rows.filter(row => row[2] === 'Rule').map(row => Number(row[1])), [2, 4, 5, 10, 11, 12]);
    return section;
  });
  assert.equal(sections[0], sections[1]);
});

test('the independently packaged scorecards keep all 17 questions in sync', () => {
  const cards = names.map(name => read(name, 'references/scorecard.md'));
  assert.equal(cards[0], cards[1]);
  const labels = [...cards[0].replace(/\n +/g, ' ').matchAll(/^(\d+)\. \*\*([^*]+)\.\*\* .+\?$/gm)];
  assert.deepEqual(labels.map(row => row[1] + ' ' + row[2]), [
    '1 Goal', '2 Functional requirements', '3 Nonfunctional requirements',
    '4 Complexity', '5 Responsibility', '6 Size of solution', '7 Consistency',
    '8 Reuse', '9 Usability', '10 Operational overhead', '11 Testability',
    '12 Maintainability', '13 Performance', '14 Resource utilization',
    '15 Implementation effort', '16 Future-proofing', '17 Cost to undo',
  ]);
});
