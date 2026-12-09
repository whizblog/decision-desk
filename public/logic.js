export const criteria = ['quiet', 'access', 'space'];
export function weightedScore(scores, weights) {
  const total = criteria.reduce(
    (s, k) => s + (Number.isFinite(weights[k]) ? Math.max(0, weights[k]) : 0),
    0,
  );
  if (!total) return 0;
  return (
    criteria.reduce((s, k) => s + scores[k] * Math.max(0, weights[k] || 0), 0) /
    total
  );
}
export function rankOptions(options, weights) {
  return options
    .map((o) => ({ ...o, score: weightedScore(o.scores, weights) }))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}
