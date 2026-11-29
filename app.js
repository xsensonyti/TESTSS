'use strict';

const { criteria, rankPrograms } = window.directionModel;
const form = document.querySelector('#profile');
const list = document.querySelector('#criteria');
const results = document.querySelector('#results');

for (const criterion of criteria) {
  const row = document.createElement('div');
  row.className = 'criterion';

  const label = document.createElement('label');
  label.htmlFor = criterion.key;
  label.textContent = criterion.label;

  const input = document.createElement('input');
  input.id = criterion.key;
  input.name = criterion.key;
  input.type = 'range';
  input.min = '0';
  input.max = '5';
  input.step = '1';
  input.defaultValue = '0';

  const value = document.createElement('output');
  value.htmlFor = criterion.key;
  value.defaultValue = input.defaultValue;
  input.addEventListener('input', () => value.value = input.value);

  row.append(label, value, input);
  list.append(row);
}

function showMessage(message) {
  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  results.replaceChildren(paragraph);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const profile = criteria.map(criterion => form.elements[criterion.key].valueAsNumber);
  const ranking = rankPrograms(profile);
  if (ranking.length === 0) {
    showMessage('Укажи интерес хотя бы по одному критерию.');
    return;
  }

  const programs = document.createElement('ol');
  programs.className = 'programs';
  for (const program of ranking) {
    const card = document.createElement('li');
    const title = document.createElement('h3');
    title.textContent = `${program.code} ${program.name}`;
    const score = document.createElement('p');
    score.className = 'score';
    score.textContent = `Совпадение ${Math.round(program.score)}%`;
    card.append(title, score);

    if (program.matched.length > 0) {
      const details = document.createElement('p');
      details.className = 'details';
      details.textContent = `Сильные совпадения — ${program.matched.join(', ')}.`;
      card.append(details);
    }
    programs.append(card);
  }
  results.replaceChildren(programs);
});

form.addEventListener('reset', () => {
  showMessage('Заполни шкалы и запусти подбор.');
});
