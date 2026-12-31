import type { Sm2CardState } from '../types/book';

// quality: 1 = Again, 3 = Hard, 4 = Good, 5 = Easy
export function reviewCardSm2(prev: Sm2CardState | undefined, quality: 1 | 3 | 4 | 5): Sm2CardState {
  const now = Date.now();
  const baseEase = prev?.ease ?? 2.5;
  const baseReps = prev?.repetitions ?? 0;
  const baseInterval = prev?.interval ?? 0;

  let repetitions = baseReps;
  let interval = baseInterval;
  let ease = baseEase;

  if (quality < 3) {
    repetitions = 0;
    interval = 0.007; // ~10 minutes
  } else {
    if (repetitions === 0) {
      interval = quality === 3 ? 0.5 : quality === 5 ? 3 : 1;
    } else if (repetitions === 1) {
      interval = quality === 3 ? 3 : quality === 5 ? 8 : 6;
    } else {
      const mult = quality === 3 ? 1.2 : quality === 5 ? 1.3 : 1.0;
      interval = Math.round(Math.max(1, baseInterval * ease * mult) * 10) / 10;
    }
    repetitions += 1;
  }

  ease = Math.max(1.3, baseEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  const dueAt = now + interval * 24 * 60 * 60 * 1000;

  return {
    interval,
    repetitions,
    ease: Math.round(ease * 100) / 100,
    dueAt,
    lastQuality: quality,
  };
}

export function formatIntervalLabel(days: number): string {
  if (days < 0.04) return '10m';
  if (days < 1) return `${Math.round(days * 24)}h`;
  if (days < 30) return `${Math.round(days)}d`;
  return `${(days / 30).toFixed(1)}mo`;
}

export function isCardDue(state: Sm2CardState | undefined): boolean {
  if (!state) return true;
  return state.dueAt <= Date.now();
}
