"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  loadProgress,
  getWeakAreas,
  getMissedQuestions,
  type TopicStats,
} from "@/lib/progress";
import { QUESTION_BANK, type Question } from "@/lib/questions";
import QuestionRunner from "@/components/QuestionRunner";
import { AlertCircle, RefreshCw, Target, ArrowLeft } from "lucide-react";

const TOPIC_LABELS: Record<string, string> = {
  arithmetic: "Arithmetic",
  algebra: "Algebra",
  geometry: "Geometry",
  "data-analysis": "Data Analysis",
  vocabulary: "Vocabulary",
  logic: "Logic & Reasoning",
  "reading-comprehension": "Reading Comprehension",
  "sentence-structure": "Sentence Structure",
};

const QUANT_TOPICS = new Set(["arithmetic", "algebra", "geometry", "data-analysis"]);

export default function ReviewPage() {
  const [mounted, setMounted] = useState(false);
  const [weakAreas, setWeakAreas] = useState<TopicStats[]>([]);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [activeReview, setActiveReview] = useState<{
    questions: Question[];
    label: string;
  } | null>(null);

  function refreshFromStorage() {
    const state = loadProgress();
    setWeakAreas(getWeakAreas(state, 3));
    setMissedIds(getMissedQuestions(state));
  }

  useEffect(() => {
    refreshFromStorage();
    setMounted(true);
  }, []);

  function startMissedReview() {
    const qs = QUESTION_BANK.filter((q) => missedIds.includes(q.id));
    if (qs.length === 0) return;
    setActiveReview({
      questions: qs,
      label: `Missed-questions review (${qs.length})`,
    });
  }

  function startTopicReview(topic: string) {
    const qs = QUESTION_BANK.filter(
      (q) => q.topic === topic && missedIds.includes(q.id),
    );
    if (qs.length === 0) {
      // fall back to all questions in that topic
      const fallback = QUESTION_BANK.filter((q) => q.topic === topic);
      setActiveReview({
        questions: fallback,
        label: `${TOPIC_LABELS[topic] ?? topic} drill`,
      });
      return;
    }
    setActiveReview({
      questions: qs,
      label: `${TOPIC_LABELS[topic] ?? topic} — missed questions`,
    });
  }

  function exitReview() {
    setActiveReview(null);
    refreshFromStorage();
  }

  if (!mounted) {
    return (
      <div className="px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-ink-500">Loading…</div>
        </div>
      </div>
    );
  }

  // Active review session
  if (activeReview) {
    return (
      <div className="px-6 py-6">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={exitReview}
            className="text-sm text-ink-500 hover:text-accent inline-flex items-center gap-1.5 mb-4 transition-colors"
          >
            <ArrowLeft size={14} /> Exit review
          </button>
          <QuestionRunner
            questions={activeReview.questions}
            sessionLabel={activeReview.label}
            sessionType="drill"
            totalSeconds={0}
            onFinishHref="/dashboard"
          />
        </div>
      </div>
    );
  }

  const missedQuestions = QUESTION_BANK.filter((q) => missedIds.includes(q.id));
  const hasData = weakAreas.length > 0 || missedQuestions.length > 0;

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 fade-up">
          <div className="deco-num mb-2">Review</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            What to revisit.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            Weak areas are computed from your real attempts — only topics with
            three or more attempts qualify, so a single bad day doesn't
            distort the picture. Missed questions are pulled from every
            session you've completed.
          </p>
        </div>

        {!hasData ? (
          <div className="editorial-card p-10 text-center">
            <AlertCircle className="text-ink-300 mx-auto mb-4" size={32} />
            <h2 className="display text-2xl text-ink-900 mb-2">
              Nothing to review yet.
            </h2>
            <p className="text-ink-600 mb-6 max-w-md mx-auto">
              Once you've attempted some questions, your weakest topics and
              missed questions will appear here.
            </p>
            <Link href="/practice" className="btn-primary inline-flex">
              Start practicing
            </Link>
          </div>
        ) : (
          <>
            {/* Missed questions queue */}
            <section className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <RefreshCw size={16} className="text-accent" />
                  <h2 className="display text-xl text-ink-900">
                    Missed-question queue
                  </h2>
                </div>
                {missedQuestions.length > 0 && (
                  <button
                    onClick={startMissedReview}
                    className="btn-primary text-sm"
                  >
                    Re-attempt all {missedQuestions.length}
                  </button>
                )}
              </div>

              {missedQuestions.length === 0 ? (
                <div className="editorial-card p-6 text-sm text-ink-600">
                  You haven't missed any questions yet.
                </div>
              ) : (
                <div className="editorial-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-ink-50">
                      <tr className="text-xs uppercase tracking-wider text-ink-500">
                        <th className="text-left py-3 px-5 font-normal">ID</th>
                        <th className="text-left py-3 px-3 font-normal">Section</th>
                        <th className="text-left py-3 px-3 font-normal">Topic</th>
                        <th className="text-left py-3 px-3 font-normal">
                          Difficulty
                        </th>
                        <th className="text-left py-3 px-5 font-normal">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {missedQuestions.slice(0, 25).map((q) => (
                        <tr key={q.id} className="border-t border-ink-100">
                          <td className="py-3 px-5 mono text-xs text-ink-500">
                            {q.id}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={
                                q.section === "quant"
                                  ? "badge badge-quant"
                                  : "badge badge-verbal"
                              }
                            >
                              {q.section === "quant" ? "Quant" : "Verbal"}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-ink-700">
                            {TOPIC_LABELS[q.topic] ?? q.topic}
                          </td>
                          <td className="py-3 px-3 text-ink-600 capitalize">
                            {q.difficulty}
                          </td>
                          <td className="py-3 px-5 text-xs text-ink-500 mono">
                            {q.type}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {missedQuestions.length > 25 && (
                    <div className="text-xs text-ink-500 px-5 py-3 border-t border-ink-100">
                      Showing 25 of {missedQuestions.length}. Re-attempt the
                      full queue to see them all.
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Weak areas */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Target size={16} className="text-accent" />
                <h2 className="display text-xl text-ink-900">Weakest topics</h2>
              </div>
              {weakAreas.length === 0 ? (
                <div className="editorial-card p-6 text-sm text-ink-600">
                  No topic has three or more attempts yet — keep practicing
                  and they'll surface here.
                </div>
              ) : (
                <div className="space-y-3">
                  {weakAreas.map((t) => (
                    <div
                      key={t.topic}
                      className="editorial-card p-5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex-1 min-w-[200px]">
                        <div className="flex items-baseline gap-3 mb-1">
                          <div className="font-medium text-ink-900">
                            {TOPIC_LABELS[t.topic] ?? t.topic}
                          </div>
                          <span
                            className={
                              QUANT_TOPICS.has(t.topic)
                                ? "badge badge-quant"
                                : "badge badge-verbal"
                            }
                          >
                            {QUANT_TOPICS.has(t.topic) ? "Quant" : "Verbal"}
                          </span>
                        </div>
                        <div className="progress-track mb-1">
                          <div
                            className="progress-fill"
                            style={{ width: `${t.accuracy * 100}%` }}
                          />
                        </div>
                        <div className="mono text-xs text-ink-500">
                          {Math.round(t.accuracy * 100)}% · {t.correct} of{" "}
                          {t.attempted} correct
                        </div>
                      </div>
                      <button
                        onClick={() => startTopicReview(t.topic)}
                        className="btn-secondary text-sm"
                      >
                        Drill this topic
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className="editorial-card p-5 disclosure">
              <div className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
                A note on this queue
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">
                When you re-attempt a missed question and get it right, it
                doesn't disappear from this queue automatically — every
                attempt is recorded, so we still know you missed it once. The
                weak-areas list, by contrast, is a moving average: as your
                accuracy in a topic improves, that topic moves down (or off)
                the list. Spaced repetition works.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
