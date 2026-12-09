import { rankOptions, criteria } from './logic.js';
const rows = [...document.querySelectorAll('[data-option]')],
  inputs = [...document.querySelectorAll('[data-weight]')];
if (rows.length) {
  const options = rows.map((r) => ({
    id: r.dataset.id,
    title: r.dataset.title,
    scores: JSON.parse(r.dataset.scores),
  }));
  function update() {
    const weights = Object.fromEntries(
      inputs.map((i) => [i.dataset.weight, Number(i.value)]),
    );
    for (const input of inputs)
      document.getElementById('output-' + input.dataset.weight).textContent =
        input.value;
    const budget = document.getElementById('comparison-budget');
    const limit =
      budget?.value && budget.validity.valid
        ? Number(budget.value) * 100
        : Infinity;
    const eligible = options.filter(
      (o) =>
        Number(rows.find((r) => r.dataset.id === o.id).dataset.price) <= limit,
    );
    for (const row of rows)
      row.hidden = !eligible.some((o) => o.id === row.dataset.id);
    if (!eligible.length) {
      document.getElementById('recommendation').textContent =
        'No workspace is within this budget.';
      document.getElementById('score-explanation').textContent =
        'Increase the budget or clear it.';
      return;
    }
    const ranked = rankOptions(eligible, weights),
      total = criteria.reduce((s, k) => s + weights[k], 0);
    document.getElementById('recommendation').textContent = total
      ? ranked.filter((o) => Math.abs(o.score - ranked[0].score) < 1e-9)
          .length > 1
        ? ranked.filter((o) => Math.abs(o.score - ranked[0].score) < 1e-9)
            .length + ' options share the highest weighted score.'
        : ranked[0].title + ' has the highest weighted score.'
      : 'Give at least one criterion some weight.';
    document.getElementById('score-explanation').textContent = total
      ? 'This ranking reflects your current weights. Inspect the scores before choosing.'
      : 'All options currently have a score of zero.';
    ranked.forEach((o, i) => {
      const row = rows.find((r) => r.dataset.id === o.id);
      row.querySelector('[data-total]').textContent = o.score.toFixed(1);
      row.querySelector('[data-rank]').textContent = total
        ? 'Rank ' +
          (ranked.findIndex((r) => Math.abs(r.score - o.score) < 1e-9) + 1)
        : 'No ranking';
      row.dataset.best = String(
        total > 0 && Math.abs(o.score - ranked[0].score) < 1e-9,
      );
      row.parentNode.append(row);
    });
  }
  for (const input of inputs) input.addEventListener('input', update);
  document.querySelector('.reset-weights').addEventListener('click', () => {
    inputs.forEach((i) => (i.value = '3'));
    update();
  });
  update();
}
