// Spaced repetition: a simplified SM-2 schedule, one schedule per direction.
const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;

export const GRADES = ['again', 'hard', 'good', 'easy'];

export function next(s, grade, now = Date.now()) {
  let { ivl, ease, reps } = s;
  const isNew = reps === 0 || ivl < DAY;
  if (grade === 'again') {
    return { due: now + MIN, ivl: MIN, ease: Math.max(1.3, ease - 0.2), reps: 0 };
  }
  if (grade === 'hard') {
    ivl = isNew ? 10 * MIN : Math.max(DAY, ivl * 1.2);
    ease = Math.max(1.3, ease - 0.15);
  } else if (grade === 'good') {
    ivl = isNew ? DAY : ivl * ease;
  } else {
    ivl = isNew ? 4 * DAY : ivl * ease * 1.3;
    ease += 0.15;
  }
  return { due: now + ivl, ivl, ease, reps: reps + 1 };
}

export function label(ms) {
  if (ms < 60 * MIN) return `${Math.round(ms / MIN)} min`;
  if (ms < DAY) return `${Math.round(ms / (60 * MIN))} h`;
  const d = Math.round(ms / DAY);
  if (d < 31) return `${d} day${d === 1 ? '' : 's'}`;
  const m = Math.round(d / 30);
  return m < 12 ? `${m} mo` : `${(d / 365).toFixed(1)} yr`;
}

export function preview(s, now = Date.now()) {
  return Object.fromEntries(GRADES.map((g) => [g, label(next(s, g, now).due - now)]));
}

/** Due (card, direction) pairs for a direction setting: 'fwd' | 'rev' | 'mixed'. */
export function dueQueue(cards, dir, now = Date.now()) {
  const dirs = dir === 'mixed' ? ['fwd', 'rev'] : [dir];
  const q = [];
  for (const c of cards) {
    for (const d of dirs) {
      // Reverse cards need a meaning to recall from.
      if (d === 'rev' && !c.en) continue;
      if ((c[d]?.due || 0) <= now) q.push({ card: c, dir: d });
    }
  }
  // New cards last, otherwise oldest due first; spread directions of one card apart.
  q.sort((a, b) => (a.card[a.dir].reps === 0) - (b.card[b.dir].reps === 0) || a.card[a.dir].due - b.card[b.dir].due);
  return q;
}
