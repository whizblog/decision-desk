import test from 'node:test';
import assert from 'node:assert/strict';
import { weightedScore, rankOptions } from '../public/logic.js';
test('zero weights produce no false recommendation score', () =>
  assert.equal(
    weightedScore(
      { quiet: 8, access: 9, space: 6 },
      { quiet: 0, access: 0, space: 0 },
    ),
    0,
  ));
test('one criterion can change the ranking without affecting the underlying scores', () => {
  const options = [
    { title: 'A', scores: { quiet: 10, access: 1, space: 1 } },
    { title: 'B', scores: { quiet: 1, access: 10, space: 1 } },
  ];
  assert.equal(
    rankOptions(options, { quiet: 5, access: 0, space: 0 })[0].title,
    'A',
  );
  assert.equal(
    rankOptions(options, { quiet: 0, access: 5, space: 0 })[0].title,
    'B',
  );
  assert.equal(options[0].scores.quiet, 10);
});
