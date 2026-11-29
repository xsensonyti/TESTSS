(function (root) {
  'use strict';

  const criteria = [
    { key: 'code', label: 'Программирование' },
    { key: 'math', label: 'Математика' },
    { key: 'data', label: 'Анализ данных' },
    { key: 'business', label: 'Бизнес-процессы' },
    { key: 'design', label: 'Проектирование интерфейсов' },
  ];

  const programs = [
    { code: '09.03.03', name: 'Прикладная информатика', weights: [4, 2, 4, 5, 3] },
    { code: '09.03.04', name: 'Программная инженерия', weights: [5, 3, 2, 2, 4] },
    { code: '01.03.02', name: 'Прикладная математика и информатика', weights: [4, 5, 5, 1, 1] },
    { code: '38.03.05', name: 'Бизнес-информатика', weights: [2, 2, 4, 5, 2] },
  ];

  function rankPrograms(interest) {
    if (!Array.isArray(interest) || interest.length !== criteria.length ||
        interest.some(value => !Number.isInteger(value) || value < 0 || value > 5)) {
      throw new RangeError('Ожидаются пять целых оценок от 0 до 5.');
    }

    if (interest.every(value => value === 0)) return [];

    return programs.map(program => {
      const weightSum = program.weights.reduce((total, weight) => total + weight, 0);
      const weightedInterest = program.weights.reduce((total, weight, index) => total + weight * interest[index], 0);
      const matched = criteria
        .filter((_, index) => program.weights[index] >= 4 && interest[index] >= 4)
        .map(criterion => criterion.label.toLowerCase());
      return { code: program.code, name: program.name, score: 20 * weightedInterest / weightSum, matched };
    }).sort((left, right) => right.score - left.score || left.code.localeCompare(right.code));
  }

  const model = { criteria, rankPrograms };
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.directionModel = model;
})(globalThis);
