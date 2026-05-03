// Local progress store. All metrics are derived from the user's actual
// in-app activity. Nothing is fabricated.

import type { Question, Topic } from "./questions";

export interface AnswerRecord {
  questionId: string;
  section: "verbal" | "quant";
  topic: Topic;
  difficulty: "easy" | "medium" | "hard";
  correct: boolean;
  timeSpentSec: number;
  timestamp: number;
}

export interface SessionRecord {
  id: string;
  type: "full-test" | "section" | "custom" | "drill";
  label: string;
  startedAt: number;
  completedAt?: number;
  answers: AnswerRecord[];
  rawScores?: {
    verbal?: { correct: number; total: number };
    quant?: { correct: number; total: number };
  };
}

const STORAGE_KEY = "gre-prep-progress-v1";

interface ProgressState {
  sessions: SessionRecord[];
  studyStreakDays: number;
  lastStudyDate: string | null;
}

function defaultState(): ProgressState {
  return { sessions: [], studyStreakDays: 0, lastStudyDate: null };
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return JSON.parse(raw) as ProgressState;
  } catch {
    return defaultState();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function recordSession(session: SessionRecord): void {
  const state = loadProgress();
  state.sessions = [session, ...state.sessions].slice(0, 200); // cap history
  // Update streak
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.studyStreakDays =
      state.lastStudyDate === yesterday ? state.studyStreakDays + 1 : 1;
    state.lastStudyDate = today;
  }
  saveProgress(state);
}

export interface TopicStats {
  topic: Topic;
  attempted: number;
  correct: number;
  accuracy: number; // 0-1
  avgTimeSec: number;
}

export function computeTopicStats(state: ProgressState): TopicStats[] {
  const buckets = new Map<Topic, { correct: number; total: number; time: number }>();
  for (const s of state.sessions) {
    for (const a of s.answers) {
      const b = buckets.get(a.topic) ?? { correct: 0, total: 0, time: 0 };
      b.total += 1;
      if (a.correct) b.correct += 1;
      b.time += a.timeSpentSec;
      buckets.set(a.topic, b);
    }
  }
  return Array.from(buckets.entries()).map(([topic, b]) => ({
    topic,
    attempted: b.total,
    correct: b.correct,
    accuracy: b.total === 0 ? 0 : b.correct / b.total,
    avgTimeSec: b.total === 0 ? 0 : b.time / b.total,
  }));
}

export interface SectionStats {
  section: "verbal" | "quant";
  attempted: number;
  correct: number;
  accuracy: number;
}

export function computeSectionStats(state: ProgressState): SectionStats[] {
  const result: SectionStats[] = [];
  for (const section of ["verbal", "quant"] as const) {
    let attempted = 0;
    let correct = 0;
    for (const s of state.sessions) {
      for (const a of s.answers) {
        if (a.section === section) {
          attempted += 1;
          if (a.correct) correct += 1;
        }
      }
    }
    result.push({
      section,
      attempted,
      correct,
      accuracy: attempted === 0 ? 0 : correct / attempted,
    });
  }
  return result;
}

export function getWeakAreas(state: ProgressState, minAttempts = 3): TopicStats[] {
  return computeTopicStats(state)
    .filter((t) => t.attempted >= minAttempts)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);
}

export function getMissedQuestions(state: ProgressState): string[] {
  const missed = new Set<string>();
  for (const s of state.sessions) {
    for (const a of s.answers) {
      if (!a.correct) missed.add(a.questionId);
    }
  }
  return Array.from(missed);
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
