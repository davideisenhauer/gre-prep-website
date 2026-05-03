// =============================================================================
// SPACED REPETITION ENGINE — SM-2 Algorithm
// Based on the SuperMemo SM-2 algorithm (1987, Piotr Wozniak), which is in
// the public domain. Cards are rated 0–5 (0=complete blackout, 5=perfect).
// All state is stored in localStorage. Nothing is sent to any server.
// =============================================================================

export interface CardState {
  word: string;
  easeFactor: number;   // starts at 2.5, adjusted by performance
  interval: number;     // days until next review
  repetitions: number;  // consecutive correct reviews
  nextReviewDate: string; // ISO date string YYYY-MM-DD
  lastReviewDate: string | null;
  totalReviews: number;
  correctReviews: number;
}

export interface FlashcardProgress {
  cards: Record<string, CardState>;
  lastStudyDate: string | null;
  totalSessionsCompleted: number;
}

const STORAGE_KEY = "gre-flashcard-progress-v1";
const MIN_EASE = 1.3;

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function defaultCardState(word: string): CardState {
  return {
    word,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: todayStr(),
    lastReviewDate: null,
    totalReviews: 0,
    correctReviews: 0,
  };
}

export function loadFlashcardProgress(): FlashcardProgress {
  if (typeof window === "undefined") {
    return { cards: {}, lastStudyDate: null, totalSessionsCompleted: 0 };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cards: {}, lastStudyDate: null, totalSessionsCompleted: 0 };
    return JSON.parse(raw) as FlashcardProgress;
  } catch {
    return { cards: {}, lastStudyDate: null, totalSessionsCompleted: 0 };
  }
}

export function saveFlashcardProgress(state: FlashcardProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// SM-2: quality is 0–5
// 5 = perfect response
// 4 = correct response after a hesitation
// 3 = correct response recalled with serious difficulty
// 2 = incorrect; correct answer seemed easy to recall
// 1 = incorrect; correct answer was hard to recall
// 0 = complete blackout
export function applyReview(card: CardState, quality: 0 | 1 | 2 | 3 | 4 | 5): CardState {
  const today = todayStr();
  let { easeFactor, interval, repetitions } = card;

  if (quality >= 3) {
    // Correct response
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else {
    // Incorrect — reset repetitions, keep interval short
    repetitions = 0;
    interval = 1;
  }

  // Adjust ease factor
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < MIN_EASE) easeFactor = MIN_EASE;

  // Next review date
  const next = new Date();
  next.setDate(next.getDate() + interval);
  const nextReviewDate = next.toISOString().slice(0, 10);

  return {
    ...card,
    easeFactor,
    interval,
    repetitions,
    nextReviewDate,
    lastReviewDate: today,
    totalReviews: card.totalReviews + 1,
    correctReviews: card.correctReviews + (quality >= 3 ? 1 : 0),
  };
}

export function recordCardReview(word: string, quality: 0 | 1 | 2 | 3 | 4 | 5): void {
  const state = loadFlashcardProgress();
  const existing = state.cards[word] ?? defaultCardState(word);
  state.cards[word] = applyReview(existing, quality);
  state.lastStudyDate = todayStr();
  saveFlashcardProgress(state);
}

// Returns cards due for review today (sorted: overdue first)
export function getDueCards(allWords: string[]): CardState[] {
  const state = loadFlashcardProgress();
  const today = todayStr();

  return allWords
    .map((w) => state.cards[w] ?? defaultCardState(w))
    .filter((c) => c.nextReviewDate <= today)
    .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate));
}

// Returns new cards (never reviewed) from a list
export function getNewCards(allWords: string[], limit = 10): string[] {
  const state = loadFlashcardProgress();
  return allWords
    .filter((w) => !state.cards[w])
    .slice(0, limit);
}

export function getCardState(word: string): CardState {
  const state = loadFlashcardProgress();
  return state.cards[word] ?? defaultCardState(word);
}

export interface FlashcardStats {
  totalLearned: number;   // ever reviewed at least once
  dueToday: number;
  newAvailable: number;   // never seen
  masteredCount: number;  // interval >= 21 days
  avgAccuracy: number;    // 0–1
}

export function getFlashcardStats(allWords: string[]): FlashcardStats {
  const state = loadFlashcardProgress();
  const today = todayStr();
  let totalLearned = 0;
  let dueToday = 0;
  let masteredCount = 0;
  let totalReviews = 0;
  let totalCorrect = 0;

  for (const word of allWords) {
    const card = state.cards[word];
    if (card) {
      totalLearned++;
      totalReviews += card.totalReviews;
      totalCorrect += card.correctReviews;
      if (card.nextReviewDate <= today) dueToday++;
      if (card.interval >= 21) masteredCount++;
    }
  }

  return {
    totalLearned,
    dueToday,
    newAvailable: allWords.length - totalLearned,
    masteredCount,
    avgAccuracy: totalReviews === 0 ? 0 : totalCorrect / totalReviews,
  };
}

export function clearFlashcardProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
