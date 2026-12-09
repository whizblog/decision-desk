import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'decision-desk',
  title = 'Decision Desk',
  description =
    'A comparison matrix with weighted criteria and transparent client-side ranking.';
let pending;
export const getPosts = () =>
  (pending ??= loadPosts(starter, { ...process.env, ...import.meta.env }).then(
    validateEntries,
  ));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
