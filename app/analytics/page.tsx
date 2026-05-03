"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  loadProgress,
  computeTopicStats,
  computeSectionStats,
  clearProgress,
  type TopicStats,
  type SectionStats,
  type SessionRecord,
} from "@/lib/progress";
import { SCORING_DISCLOSURES } from "@/lib/gre-data";
import { TrendingUp, Clock, Target, AlertCircle, Trash2 } from "lucide-react";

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

function formatDuration(ms: number): string {
  const sec = Math.round(ms / 1000);
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (min < 60) return `${min}m ${remSec}s`;
  const hr = Math.floor(min / 60);
  const remMin = min % 60;
  return `${hr}h ${remMin}m`;
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const [topicStats, setTopicStats] = useState<TopicStats[]>([]);
  const [sectionStats, setSectionStats] = useState<SectionStats[]>([]);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);

  useEffect(() => {
    const state = loadProgress();
    setTopicStats(computeTopicStats(state));
    setSectionStats(computeSectionStats(state));
    setSessions(state.sessions);
    setMounted(true);
  }, []);

  function handleReset() {
    if (confirm("Reset all practice progress? This cannot be undone.")) {
      clearProgress();
      setTopicStats([]);
      setSectionStats([]);
      setSessions([]);
    }
  }

  if (!mounted) {
    return (
      <div className="px-6 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-ink-500">Loading…</div>
        </div>
      </div>
    );
  }

  const totalAnswers = topicStats.reduce((s, t) => s + t.attempted, 0);
  const totalCorrect = topicStats.reduce((s, t) => s + t.correct, 0);
  const overallAccuracy = totalAnswers === 0 ? 0 : totalCorrect / totalAnswers;
  const totalTimeSec = topicStats.reduce(
    (s, t) => s + t.avgTimeSec * t.attempted,
    0,
  );

  const sortedTopicStats = [...topicStats].sort(
    (a, b) => b.attempted - a.attempted,
  );

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 fade-up flex flex-wrap justify-between items-end gap-4">
          <div>
            <div className="deco-num mb-2">Analytics</div>
            <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
              Your performance, in detail.
            </h1>
            <p className="text-ink-600 max-w-2xl leading-relaxed">
              Every figure on this page is computed from your actual practice
              activity. Nothing is estimated, predicted, or filled in.
            </p>
          </div>
          {sessions.length > 0 && (
            <button
              onClick={handleReset}
              className="text-sm text-ink-500 hover:text-accent inline-flex items-center gap-1.5 transition-colors"
            >
              <Trash2 size={14} /> Reset progress
            </button>
          )}
        </div>

        {totalAnswers === 0 ? (
          <div className="editorial-card p-10 text-center">
            <AlertCircle className="text-ink-300 mx-auto mb-4" size={32} />
            <h2 className="display text-2xl text-ink-900 mb-2">
              No practice data yet.
            </h2>
            <p className="text-ink-600 mb-6 max-w-md mx-auto">
              Once you've completed a few questions, this page will show your
              accuracy and pacing by topic, by section, and over time.
            </p>
            <Link href="/practice" className="btn-primary inline-flex">
              Start practicing
            </Link>
          </div>
        ) : (
          <>
            {/* Top stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
              <div className="editorial-card p-5">
                <div className="text-xs text-ink-500 uppercase tracking-wider mb-1">
                  Questions attempted
                </div>
                <div className="display text-3xl text-ink-900 mono">
                  {totalAnswers}
                </div>
              </div>
              <div className="editorial-card p-5">
                <div className="text-xs text-ink-500 uppercase tracking-wider mb-1">
                  Overall accuracy
                </div>
                <div className="display text-3xl text-ink-900 mono">
                  {Math.round(overallAccuracy * 100)}%
                </div>
              </div>
              <div className="editorial-card p-5">
                <div className="text-xs text-ink-500 uppercase tracking-wider mb-1">
                  Time on practice
                </div>
                <div className="display text-3xl text-ink-900 mono">
                  {formatDuration(totalTimeSec * 1000)}
                </div>
              </div>
              <div className="editorial-card p-5">
                <div className="text-xs text-ink-500 uppercase tracking-wider mb-1">
                  Sessions
                </div>
                <div className="display text-3xl text-ink-900 mono">
                  {sessions.length}
                </div>
              </div>
            </div>

            {/* Section breakdown */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Target size={16} className="text-accent" />
                <h2 className="display text-xl text-ink-900">
                  Section accuracy
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {sectionStats.map((s) => (
                  <div key={s.section} className="editorial-card p-5">
                    <div className="flex justify-between items-baseline mb-2">
                      <div className="font-medium text-ink-900 capitalize">
                        {s.section} reasoning
                      </div>
                      <div className="mono text-sm text-ink-600">
                        {s.correct} / {s.attempted}
                      </div>
                    </div>
                    {s.attempted > 0 ? (
                      <>
                        <div className="progress-track mb-2">
                          <div
                            className="progress-fill"
                            style={{ width: `${s.accuracy * 100}%` }}
                          />
                        </div>
                        <div className="mono text-xs text-ink-500">
                          {Math.round(s.accuracy * 100)}% accuracy
                        </div>
                      </>
                    ) : (
                      <div className="text-sm text-ink-400">
                        No attempts yet.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Topic breakdown */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={16} className="text-accent" />
                <h2 className="display text-xl text-ink-900">By topic</h2>
              </div>

              <div className="editorial-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-ink-50">
                    <tr className="text-xs uppercase tracking-wider text-ink-500">
                      <th className="text-left py-3 px-5 font-normal">Topic</th>
                      <th className="text-left py-3 px-3 font-normal">
                        Section
                      </th>
                      <th className="text-right py-3 px-3 font-normal">
                        Attempted
                      </th>
                      <th className="text-right py-3 px-3 font-normal">
                        Accuracy
                      </th>
                      <th className="text-right py-3 px-5 font-normal">
                        Avg time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedTopicStats.map((t) => (
                      <tr
                        key={t.topic}
                        className="border-t border-ink-100"
                      >
                        <td className="py-3 px-5 text-ink-900">
                          {TOPIC_LABELS[t.topic] ?? t.topic}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={
                              QUANT_TOPICS.has(t.topic)
                                ? "badge badge-quant"
                                : "badge badge-verbal"
                            }
                          >
                            {QUANT_TOPICS.has(t.topic) ? "Quant" : "Verbal"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right mono text-ink-700">
                          {t.attempted}
                        </td>
                        <td className="py-3 px-3 text-right mono text-ink-900">
                          {Math.round(t.accuracy * 100)}%
                        </td>
                        <td className="py-3 px-5 text-right mono text-ink-600">
                          {Math.round(t.avgTimeSec)}s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-ink-500 mt-3 leading-relaxed">
                "Avg time" is wall-clock time you spent on each question in
                this topic, averaged across attempts. Use it alongside accuracy
                — quick and wrong is a different problem from slow and wrong.
              </p>
            </section>

            {/* Pacing analysis */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-accent" />
                <h2 className="display text-xl text-ink-900">
                  Pacing reference
                </h2>
              </div>
              <div className="editorial-card p-6">
                <p className="text-sm text-ink-700 leading-relaxed mb-4">
                  Official ETS per-question pacing for the shorter GRE:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-ink-900 mb-1">Verbal</div>
                    <div className="text-ink-600 leading-relaxed">
                      27 questions in 41 min →{" "}
                      <span className="mono">~91 sec</span> per question.
                      Reading Comp tends to consume more; Sentence Equivalence less.
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-ink-900 mb-1">Quant</div>
                    <div className="text-ink-600 leading-relaxed">
                      27 questions in 47 min →{" "}
                      <span className="mono">~104 sec</span> per question. Data
                      Interpretation sets pull more time per item.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent sessions */}
            <section className="mb-10">
              <h2 className="display text-xl text-ink-900 mb-4">
                Session history
              </h2>
              <div className="editorial-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-ink-50">
                    <tr className="text-xs uppercase tracking-wider text-ink-500">
                      <th className="text-left py-3 px-5 font-normal">When</th>
                      <th className="text-left py-3 px-3 font-normal">
                        Session
                      </th>
                      <th className="text-right py-3 px-3 font-normal">Questions</th>
                      <th className="text-right py-3 px-5 font-normal">
                        Correct
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.slice(0, 25).map((s) => {
                      const total = s.answers.length;
                      const correct = s.answers.filter((a) => a.correct).length;
                      return (
                        <tr key={s.id} className="border-t border-ink-100">
                          <td className="py-3 px-5 mono text-xs text-ink-600">
                            {formatDate(s.startedAt)}
                          </td>
                          <td className="py-3 px-3 text-ink-900">{s.label}</td>
                          <td className="py-3 px-3 text-right mono text-ink-700">
                            {total}
                          </td>
                          <td className="py-3 px-5 text-right mono text-ink-900">
                            {correct} / {total}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="editorial-card p-5 disclosure">
              <div className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
                Important: no scaled-score predictions
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">
                {SCORING_DISCLOSURES.scaledScore}{" "}
                {SCORING_DISCLOSURES.adaptiveDifficulty}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
