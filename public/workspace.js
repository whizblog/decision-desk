import { read, save, download } from './device.js';
const inputs = [...document.querySelectorAll('[data-weight]')],
  budget = document.getElementById('comparison-budget'),
  status = document.getElementById('comparison-status');
for (const b of document.querySelectorAll('[data-preset]'))
  b.addEventListener('click', () => {
    for (const input of inputs)
      input.value =
        b.dataset.preset === 'equal'
          ? '3'
          : input.dataset.weight === b.dataset.preset
            ? '5'
            : '1';
    inputs[0].dispatchEvent(new Event('input'));
  });
document.getElementById('save-comparison').addEventListener('click', () => {
  save('decision-desk:comparison', {
    weights: Object.fromEntries(
      inputs.map((i) => [i.dataset.weight, Number(i.value)]),
    ),
    budget: budget.value,
  });
  status.textContent = 'Comparison saved on this device.';
});
document.getElementById('load-comparison').addEventListener('click', () => {
  const v = read('decision-desk:comparison', null);
  if (!v || typeof v.weights !== 'object') {
    status.textContent = 'No saved comparison yet.';
    return;
  }
  for (const i of inputs) {
    const n = v.weights[i.dataset.weight];
    if (Number.isInteger(n) && n >= 0 && n <= 5) i.value = String(n);
  }
  budget.value = typeof v.budget === 'string' ? v.budget : '';
  inputs[0].dispatchEvent(new Event('input'));
  status.textContent = 'Saved comparison restored.';
});
budget.addEventListener('input', () =>
  inputs[0].dispatchEvent(new Event('input')),
);
