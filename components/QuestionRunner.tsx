"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flag, Clock } from "lucide-react";
import type { Question } from "../lib/questions";
import { recordSession } from "../lib/progress";
import type { SessionRecord, AnswerRecord } from "../lib/progress";
import { useRouter } from "next/navigation";

type AnswerState = {
  // For tc-* and rc-mc-multi: array of indices; for mc-single, qc, rc-mc-single: single index in array; for numeric: string
  selected: number[] | string | null;
  flagged: boolean;
  timeStart: number;
  timeSpentSec: number;
};

interface RunnerProps {
  questions: Question[];
  sessionLabel: string;
  sessionType: "full-test" | "section" | "custom" | "drill";
  totalSeconds: number; // 0 for untimed
  onFinishHref?: string;
  onFinish?: (session: SessionRecord) => void;
  hideReview?: boolean;
}

export default function QuestionRunner({
  questions,
  sessionLabel,
  sessionType,
  totalSeconds,
  onFinishHref = "/dashboard",
  onFinish,
  hideReview = false,
}: RunnerProps) {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>(() =>
    questions.map(() => ({
      selected: null,
      flagged: false,
      timeStart: Date.now(),
      timeSpentSec: 0,
    }))
  );
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [reviewMode, setReviewMode] = useState(false);
  const sessionStart = useRef(Date.now());

  // Timer tick (only if timed)
  useEffect(() => {
    if (totalSeconds === 0 || submitted) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          handleFinish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, totalSeconds]);

  // Track time spent on the current question
  useEffect(() => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[current] = { ...copy[current], timeStart: Date.now() };
      return copy;
    });
  }, [current]);

  function setCurrentAnswer(value: number[] | string | null) {
    setAnswers((prev) => {
      const copy = [...prev];
      const a = copy[current];
      const elapsed = Math.round((Date.now() - a.timeStart) / 1000);
      copy[current] = {
        ...a,
        selected: value,
        timeSpentSec: a.timeSpentSec + elapsed,
        timeStart: Date.now(),
      };
      return copy;
    });
  }

  function toggleFlag() {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[current] = { ...copy[current], flagged: !copy[current].flagged };
      return copy;
    });
  }

  function go(delta: number) {
    const next = current + delta;
    if (next < 0 || next >= questions.length) return;
    // Save time on current
    setAnswers((prev) => {
      const copy = [...prev];
      const a = copy[current];
      const elapsed = Math.round((Date.now() - a.timeStart) / 1000);
      copy[current] = {
        ...a,
        timeSpentSec: a.timeSpentSec + elapsed,
        timeStart: Date.now(),
      };
      return copy;
    });
    setCurrent(next);
  }

  function isCorrect(q: Question, ans: AnswerState): boolean {
    if (ans.selected === null) return false;
    if (q.type === "numeric") {
      const expected = String(q.correct).trim();
      const got = typeof ans.selected === "string" ? ans.selected.trim() : "";
      // Compare numerically for tolerance
      const eN = parseFloat(expected);
      const gN = parseFloat(got);
      if (!isNaN(eN) && !isNaN(gN)) return Math.abs(eN - gN) < 1e-6;
      return expected === got;
    }
    if (Array.isArray(q.correct)) {
      const sel = (ans.selected as number[]) ?? [];
      if (sel.length !== q.correct.length) return false;
      const a = [...sel].sort();
      const b = [...q.correct].sort();
      return a.every((v, i) => v === b[i]);
    }
    if (typeof q.correct === "number") {
      const sel = ans.selected as number[];
      return Array.isArray(sel) && sel.length === 1 && sel[0] === q.correct;
    }
    return false;
  }

  function handleFinish() {
    if (submitted) return;
    setSubmitted(true);

    // Build session record with real metrics
    const records: AnswerRecord[] = questions.map((q, i) => {
      const a = answers[i];
      const elapsed =
        a.timeSpentSec +
        (i === current ? Math.round((Date.now() - a.timeStart) / 1000) : 0);
      return {
        questionId: q.id,
        section: q.section,
        topic: q.topic,
        difficulty: q.difficulty,
        correct: isCorrect(q, a),
        timeSpentSec: elapsed,
        timestamp: Date.now(),
      };
    });

    const verbalAnswers = records.filter((r) => r.section === "verbal");
    const quantAnswers = records.filter((r) => r.section === "quant");

    const session: SessionRecord = {
      id: `s-${Date.now()}`,
      type: sessionType,
      label: sessionLabel,
      startedAt: sessionStart.current,
      completedAt: Date.now(),
      answers: records,
      rawScores: {
        ...(verbalAnswers.length > 0 && {
          verbal: {
            correct: verbalAnswers.filter((r) => r.correct).length,
            total: verbalAnswers.length,
          },
        }),
        ...(quantAnswers.length > 0 && {
          quant: {
            correct: quantAnswers.filter((r) => r.correct).length,
            total: quantAnswers.length,
          },
        }),
      },
    };
    recordSession(session);
    if (onFinish) {
      onFinish(session);
      return;
    }
    setReviewMode(true);
  }

  // Results summary for review screen
  const summary = useMemo(() => {
    if (!submitted) return null;
    const correctCount = questions.filter((q, i) =>
      isCorrect(q, answers[i])
    ).length;
    return { correct: correctCount, total: questions.length };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  if (questions.length === 0) {
    return (
      <div className="pt-12">
        <p className="text-ink-500">
          No questions available for this configuration. Try widening your
          criteria.
        </p>
      </div>
    );
  }

  const q = questions[current];
  const a = answers[current];

  // ─── Review screen ───────────────────────────────────────────────────────
  if (reviewMode && summary) {
    return (
      <ReviewScreen
        questions={questions}
        answers={answers}
        isCorrect={isCorrect}
        summary={summary}
        onExit={() => router.push(onFinishHref)}
      />
    );
  }

  // ─── Question screen ────────────────────────────────────────────────────
  const timerClass =
    totalSeconds === 0
      ? ""
      : secondsLeft < 60
      ? "timer-critical"
      : secondsLeft < 180
      ? "timer-warn"
      : "";

  return (
    <div className="pt-8">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-ink-100">
        <div>
          <div className="deco-num mb-1">{sessionLabel}</div>
          <div className="text-sm text-ink-500">
            Question {current + 1} of {questions.length}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {totalSeconds > 0 && (
            <div className={`flex items-center gap-2 timer ${timerClass}`}>
              <Clock size={16} />
              {formatTime(secondsLeft)}
            </div>
          )}
          <button
            onClick={toggleFlag}
            className={`p-2 rounded transition-colors ${
              a.flagged
                ? "bg-accent text-white"
                : "text-ink-400 hover:text-ink-900"
            }`}
            title="Flag for review"
          >
            <Flag size={16} />
          </button>
        </div>
      </div>

      {/* Question card */}
      <div className="grid md:grid-cols-12 gap-6">
        <div className="md:col-span-9 editorial-card p-7">
          <div className="flex gap-2 mb-5">
            <span
              className={`badge ${
                q.section === "quant" ? "badge-quant" : "badge-verbal"
              }`}
            >
              {q.section}
            </span>
            <span className="badge">{questionTypeLabel(q.type)}</span>
            <span className="badge">{q.difficulty}</span>
          </div>

          {q.passage && (
            <div className="mb-6 p-4 bg-ink-50 border-l-2 border-ink-300 text-sm leading-relaxed text-ink-700">
              {q.passage}
            </div>
          )}

          <div className="display text-lg md:text-xl text-ink-900 leading-relaxed mb-7 whitespace-pre-wrap">
            {q.prompt}
          </div>

          {/* Answer interface based on question type */}
          <AnswerInterface
            question={q}
            value={a.selected}
            onChange={setCurrentAnswer}
            disabled={false}
          />
        </div>

        {/* Question palette */}
        <div className="md:col-span-3">
          <div className="editorial-card p-4 sticky top-24">
            <div className="deco-num mb-3">Palette</div>
            <div className="grid grid-cols-5 md:grid-cols-4 gap-1.5">
              {questions.map((_, i) => {
                const ans = answers[i];
                const answered = ans.selected !== null;
                const isCurrent = i === current;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      // commit time for current first
                      setAnswers((prev) => {
                        const copy = [...prev];
                        const cur = copy[current];
                        copy[current] = {
                          ...cur,
                          timeSpentSec:
                            cur.timeSpentSec +
                            Math.round((Date.now() - cur.timeStart) / 1000),
                          timeStart: Date.now(),
                        };
                        return copy;
                      });
                      setCurrent(i);
                    }}
                    className={`aspect-square text-xs mono rounded border transition-colors relative ${
                      isCurrent
                        ? "bg-ink-900 text-ink-50 border-ink-900"
                        : answered
                        ? "bg-ink-100 border-ink-200 text-ink-900"
                        : "bg-white border-ink-200 text-ink-400 hover:border-ink-400"
                    }`}
                  >
                    {i + 1}
                    {ans.flagged && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 text-[11px] text-ink-400 space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" /> Flagged
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-ink-100 border border-ink-200" />{" "}
                Answered
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-ink-100">
        <button
          className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed"
          onClick={() => go(-1)}
          disabled={current === 0}
        >
          <ChevronLeft size={14} /> Previous
        </button>
        {current === questions.length - 1 ? (
          <button className="btn-primary" onClick={handleFinish}>
            Finish session
          </button>
        ) : (
          <button className="btn-primary" onClick={() => go(1)}>
            Next <ChevronRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function questionTypeLabel(t: Question["type"]): string {
  const map: Record<Question["type"], string> = {
    "tc-1blank": "Text Completion",
    "tc-2blank": "Text Completion",
    "tc-3blank": "Text Completion",
    se: "Sentence Equivalence",
    "rc-mc-single": "Reading Comp",
    "rc-mc-multi": "Reading Comp · multi",
    "rc-select-passage": "Reading Comp",
    qc: "Quantitative Comparison",
    "mc-single": "Multiple Choice",
    "mc-multi": "Multiple Choice · multi",
    numeric: "Numeric Entry",
  };
  return map[t];
}

// ─── Answer Interface ──────────────────────────────────────────────────────

function AnswerInterface({
  question,
  value,
  onChange,
  disabled,
}: {
  question: Question;
  value: number[] | string | null;
  onChange: (v: number[] | string | null) => void;
  disabled: boolean;
}) {
  const t = question.type;

  // Single-answer (mc-single, qc, rc-mc-single)
  if (t === "mc-single" || t === "qc" || t === "rc-mc-single") {
    const selected = (Array.isArray(value) ? value[0] : null) ?? null;
    const choices = question.choices ?? [];
    return (
      <div className="space-y-2">
        {choices.map((c, i) => (
          <button
            key={i}
            disabled={disabled}
            data-selected={selected === i}
            className="choice-btn"
            onClick={() => onChange([i])}
          >
            <span className="choice-marker">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="text-ink-800 text-[0.95rem] leading-relaxed">
              {c}
            </span>
          </button>
        ))}
      </div>
    );
  }

  // Multi-answer (mc-multi, rc-mc-multi, se)
  if (t === "mc-multi" || t === "rc-mc-multi" || t === "se") {
    const arr = Array.isArray(value) ? value : [];
    const choices = question.choices ?? [];
    return (
      <div>
        <div className="text-xs text-ink-500 mb-3 italic">
          {t === "se"
            ? "Select TWO choices."
            : "Select ALL that apply."}
        </div>
        <div className="space-y-2">
          {choices.map((c, i) => (
            <button
              key={i}
              disabled={disabled}
              data-selected={arr.includes(i)}
              className="choice-btn"
              onClick={() => {
                if (arr.includes(i)) onChange(arr.filter((x) => x !== i));
                else onChange([...arr, i]);
              }}
            >
              <span className="choice-marker">
                {arr.includes(i) ? "✓" : ""}
              </span>
              <span className="text-ink-800 text-[0.95rem] leading-relaxed">
                {c}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Text completion (per-blank choices)
  if (t === "tc-1blank" || t === "tc-2blank" || t === "tc-3blank") {
    const arr = Array.isArray(value) ? value : new Array(question.blanks?.length ?? 0).fill(-1);
    return (
      <div className="space-y-5">
        {question.blanks?.map((b, bi) => (
          <div key={bi}>
            <div className="text-xs uppercase tracking-wider text-ink-400 mono mb-2">
              {b.label}
            </div>
            <div className="space-y-1.5">
              {b.choices.map((c, ci) => (
                <button
                  key={ci}
                  disabled={disabled}
                  data-selected={arr[bi] === ci}
                  className="choice-btn"
                  onClick={() => {
                    const next = [...arr];
                    while (next.length < (question.blanks?.length ?? 0)) next.push(-1);
                    next[bi] = ci;
                    onChange(next);
                  }}
                >
                  <span className="choice-marker">
                    {String.fromCharCode(65 + ci)}
                  </span>
                  <span className="text-ink-800 text-[0.95rem]">{c}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Numeric entry
  if (t === "numeric") {
    const v = typeof value === "string" ? value : "";
    return (
      <div>
        <label className="text-xs uppercase tracking-wider text-ink-400 mono mb-2 block">
          Enter your answer
        </label>
        <input
          type="text"
          inputMode="decimal"
          disabled={disabled}
          value={v}
          onChange={(e) => onChange(e.target.value)}
          className="border border-ink-300 rounded px-4 py-3 mono text-lg w-48 focus:outline-none focus:border-ink-900 bg-white"
          placeholder="—"
        />
      </div>
    );
  }

  return null;
}

// ─── Review screen ─────────────────────────────────────────────────────────

function ReviewScreen({
  questions,
  answers,
  isCorrect,
  summary,
  onExit,
}: {
  questions: Question[];
  answers: AnswerState[];
  isCorrect: (q: Question, a: AnswerState) => boolean;
  summary: { correct: number; total: number };
  onExit: () => void;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const accuracy = Math.round((summary.correct / summary.total) * 100);

  return (
    <div className="pt-8">
      <div className="mb-10">
        <div className="deco-num mb-2">Session complete</div>
        <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
          {accuracy}% accuracy
        </h1>
        <p className="text-ink-500">
          You answered {summary.correct} of {summary.total} questions correctly.
        </p>
      </div>

      <div className="disclosure mb-8">
        <strong>About this score:</strong> Accuracy is the percent of questions
        you answered correctly. This app does not estimate a 130–170 scaled
        score. ETS uses a proprietary equating formula that accounts for
        section-level adaptive difficulty, which cannot be replicated outside
        official ETS materials.
      </div>

      <div className="editorial-card p-6 mb-8">
        <div className="deco-num mb-4">Per-question review</div>
        <div className="divide-y divide-ink-100">
          {questions.map((q, i) => {
            const a = answers[i];
            const correct = isCorrect(q, a);
            const isOpen = openIndex === i;
            return (
              <div key={q.id}>
                <button
                  className="w-full py-3 flex items-center justify-between text-left hover:bg-ink-50 px-2 -mx-2 rounded transition-colors"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`mono text-xs w-7 h-7 rounded-full flex items-center justify-center ${
                        correct
                          ? "bg-sage/20 text-sage"
                          : "bg-accent/20 text-accent-dark"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-ink-700">
                      {q.prompt.length > 90
                        ? q.prompt.slice(0, 90) + "…"
                        : q.prompt}
                    </span>
                  </div>
                  <span className="text-xs mono text-ink-400">
                    {correct ? "Correct" : "Review"}
                  </span>
                </button>
                {isOpen && (
                  <div className="py-4 px-3 bg-ink-50 rounded mb-3 mt-2">
                    {q.passage && (
                      <div className="mb-3 p-3 bg-white border-l-2 border-ink-300 text-sm leading-relaxed text-ink-700">
                        {q.passage}
                      </div>
                    )}
                    <div className="text-sm text-ink-900 mb-3 whitespace-pre-wrap">
                      {q.prompt}
                    </div>
                    <div className="text-xs uppercase tracking-wider mono text-ink-500 mb-2">
                      Explanation
                    </div>
                    <p className="text-sm text-ink-700 leading-relaxed">
                      {q.explanation}
                    </p>
                    {q.choices && (
                      <details className="mt-3 text-xs text-ink-500">
                        <summary className="cursor-pointer">View answer key</summary>
                        <div className="mt-2 mono">
                          Correct:{" "}
                          {Array.isArray(q.correct)
                            ? q.correct.map((c) => q.choices?.[c]).join(", ")
                            : typeof q.correct === "number"
                            ? q.choices?.[q.correct]
                            : q.correct}
                        </div>
                      </details>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onExit} className="btn-primary">
          Back to dashboard
        </button>
      </div>
    </div>
  );
}
