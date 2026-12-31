import type { BookChapter, QuizQuestion } from '../types/book';

/**
 * Unbiased non-mutating Fisher–Yates shuffle.
 */
export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface BalancedExamResult {
  questions: QuizQuestion[];
  perChapter: number;
  nextSeenIds: Set<string>;
}

/**
 * Builds a balanced random exam (~targetTotal questions) picking an equal number
 * of random questions from each chapter. Prioritizes unseen questions from
 * `seenIds` before cycling back through previously seen questions so every new
 * exam attempt serves fresh questions.
 */
export function buildBalancedRandomExam(
  quiz: QuizQuestion[],
  chapters: BookChapter[],
  seenIds: Set<string> = new Set(),
  targetTotal = 60
): BalancedExamResult {
  if (!chapters.length) {
    return { questions: [], perChapter: 0, nextSeenIds: new Set() };
  }

  const perChapter = Math.max(1, Math.round(targetTotal / chapters.length));
  const picks: QuizQuestion[] = [];
  let anyChapterHasUnseenLeft = false;

  const nextSeenIds = new Set(seenIds);

  for (const ch of chapters) {
    const pool = quiz.filter((q) => q.chapterId === ch.id);
    if (!pool.length) continue;

    const fresh = shuffleArray(pool.filter((q) => !seenIds.has(q.id)));
    const seen = shuffleArray(pool.filter((q) => seenIds.has(q.id)));

    const chosen =
      fresh.length >= perChapter
        ? fresh.slice(0, perChapter)
        : [...fresh, ...seen].slice(0, Math.min(perChapter, pool.length));

    for (const q of chosen) {
      picks.push(q);
      nextSeenIds.add(q.id);
    }

    const remainingAfterPick = pool.filter((q) => !nextSeenIds.has(q.id)).length;
    if (remainingAfterPick >= Math.min(perChapter, pool.length)) {
      anyChapterHasUnseenLeft = true;
    }
  }

  const finalSeenIds = anyChapterHasUnseenLeft
    ? nextSeenIds
    : new Set(picks.map((q) => q.id));

  return {
    questions: shuffleArray(picks),
    perChapter,
    nextSeenIds: finalSeenIds,
  };
}
