'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { rankPrograms } = require('./model.js');

test('профиль с высоким интересом к математике и анализу данных', () => {
  const ranked = rankPrograms([4, 5, 5, 1, 1]);
  assert.equal(ranked[0].code, '01.03.02');
  assert.equal(Math.round(ranked[0].score), 85);
  assert.deepEqual(ranked[0].matched, ['программирование', 'математика', 'анализ данных']);
});

test('профиль с выраженным интересом к бизнес-процессам', () => {
  assert.equal(rankPrograms([1, 0, 4, 5, 0])[0].code, '38.03.05');
});

test('нулевые интересы не формируют рейтинг', () => {
  assert.deepEqual(rankPrograms([0, 0, 0, 0, 0]), []);
});

test('равные оценки отсортированы по коду программы', () => {
  const ranked = rankPrograms([5, 5, 5, 5, 5]);
  assert.ok(ranked.every(program => program.score === 100));
  assert.deepEqual(ranked.map(program => program.code), ['01.03.02', '09.03.03', '09.03.04', '38.03.05']);
});

test('недопустимые оценки отклоняются', () => {
  assert.throws(() => rankPrograms([6, 1, 1, 1, 1]), RangeError);
  assert.throws(() => rankPrograms([0, 0, 0]), RangeError);
});
