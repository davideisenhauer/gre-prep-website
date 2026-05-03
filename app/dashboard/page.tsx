"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  loadProgress,
  computeSectionStats,
  computeTopicStats,
  getWeakAreas,
} from "../../lib/progress";
import type { SessionRecord } from "../../lib/progress";

export default function Dashboard() {
  const [state, setState] = useState<ReturnType<typeof loadProgress> | null>(
    null
  );

  useEffect(() => {
    setState(loadProgress());
  }, []);

  if (!state) {
    return (
      <div className="pt-12 text-ink-400 text-sm">Loading your progress…</div>
    );
  }

  const totalAnswers = state.sessions.reduce(
    (acc, s) => acc + s.answers.length,
    0
  );
  const totalCorrect = state.sessions.reduce(
    (acc, s) => acc + s.answers.filter((a) => a.correct).length,
    0
  );
  const overallAccuracy = totalAnswers === 0 ? 0 : totalCorrect / totalAnswers;
  const totalTimeMin =
    state.sessions.reduce(
      (acc, s) => acc + s.answers.reduce((a, x) => a + x.timeSpentSec, 0),
      0
    ) / 60;
  const sectionStats = computeSectionStats(state);
  const topicStats = computeTopicStats(state);
  const weakAreas = getWeakAreas(state);

  return (
    <div className="pt-12">
      <div className="flex items-end justify-between mb-12 fade-up">
        <div>
          <div className="deco-num mb-2">№ 01 — Dashboard</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900">
            {totalAnswers === 0 ? "Welcome." : "Welcome back."}
          </h1>
          <p className="text-ink-500 mt-2">
            {totalAnswers === 0
              ? "Take your first session to begin tracking real progress."
              : "Your study summary, drawn from your own attempts in this app."}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-ink-400">
          <Calendar size={14} />
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-12">
        <Stat
          icon={<Flame size={18} />}
          label="Study streak"
          value={`${state.studyStreakDays} ${
            state.studyStreakDays === 1 ? "day" : "days"
          }`}
          sub={state.lastStudyDate ?? "No sessions yet"}
        />
        <Stat
          icon={<Target size={18} />}
          label="Questions attempted"
          value={`${totalAnswers}`}
          sub={`${totalCorrect} correct`}
        />
        <Stat
          icon={<TrendingUp size={18} />}
          label="Overall accuracy"
          value={
            totalAnswers === 0 ? "—" : `${Math.round(overallAccuracy * 100)}%`
          }
          sub="across all sections"
        />
        <Stat
          icon={<Clock size={18} />}
          label="Time spent"
          value={`${Math.round(totalTimeMin)} min`}
          sub="active study"
        />
      </div>

      {/* Section progress */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="editorial-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="deco-num mb-1">A</div>
              <h2 className="display text-2xl text-ink-900">By section</h2>
            </div>
          </div>
          <div className="space-y-5">
            {sectionStats.map((s) => (
              <div key={s.section}>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="capitalize font-medium text-ink-900">
                    {s.section === "verbal"
                      ? "Verbal Reasoning"
                      : "Quantitative Reasoning"}
                  </span>
                  <span className="mono text-sm text-ink-500">
                    {s.attempted === 0
                      ? "Not yet attempted"
                      : `${s.correct}/${s.attempted} · ${Math.round(
                          s.accuracy * 100
                        )}%`}
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${s.attempted === 0 ? 0 : s.accuracy * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="deco-num mb-1">B</div>
              <h2 className="display text-2xl text-ink-900">Weak areas</h2>
            </div>
            <Link
              href="/review"
              className="text-xs text-ink-500 hover:text-accent inline-flex items-center gap-1"
            >
              Review <ArrowRight size={12} />
            </Link>
          </div>
          {weakAreas.length === 0 ? (
            <p className="text-sm text-ink-400">
              Complete at least 3 questions per topic to identify weak areas.
            </p>
          ) : (
            <div className="space-y-3">
              {weakAreas.map((w) => (
                <div
                  key={w.topic}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="capitalize text-ink-700">
                    {w.topic.replace("-", " ")}
                  </span>
                  <span className="mono text-ink-500">
                    {Math.round(w.accuracy * 100)}% · {w.attempted} qs
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent sessions */}
      <div className="editorial-card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="deco-num mb-1">C</div>
            <h2 className="display text-2xl text-ink-900">Recent sessions</h2>
          </div>
        </div>
        {state.sessions.length === 0 ? (
          <div className="py-8 text-center text-ink-400 text-sm">
            No sessions yet. Try a{" "}
            <Link href="/practice/custom" className="underline">
              custom drill
            </Link>{" "}
            or{" "}
            <Link href="/practice/full-test" className="underline">
              full-length test
            </Link>
            .
          </div>
        ) : (
          <div className="divide-y divide-ink-100">
            {state.sessions.slice(0, 6).map((s) => (
              <SessionRow key={s.id} session={s} />
            ))}
          </div>
        )}
      </div>

      {/* CTA tiles */}
      <div className="grid md:grid-cols-3 gap-4">
        <CTA
          href="/practice/custom"
          kicker="Quick"
          title="Build a custom drill"
          body="Any section, any difficulty, any length."
        />
        <CTA
          href="/practice/section"
          kicker="Section"
          title="Single-section practice"
          body="One Verbal or one Quant section at official length."
        />
        <CTA
          href="/learn"
          kicker="Study"
          title="Open learning modules"
          body="Concept review and strategy lessons."
        />
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="editorial-card p-5">
      <div className="flex items-center justify-between text-ink-400 mb-3">
        {icon}
        <span className="text-[10px] uppercase tracking-wider mono">
          {label}
        </span>
      </div>
      <div className="display text-3xl text-ink-900 leading-none mb-1">
        {value}
      </div>
      <div className="text-xs text-ink-400">{sub}</div>
    </div>
  );
}

function SessionRow({ session }: { session: SessionRecord }) {
  const correct = session.answers.filter((a) => a.correct).length;
  const total = session.answers.length;
  const accuracy = total === 0 ? 0 : correct / total;
  return (
    <div className="py-3 flex items-center justify-between">
      <div>
        <div className="font-medium text-ink-900 text-sm">{session.label}</div>
        <div className="text-xs text-ink-400 mono">
          {new Date(session.startedAt).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </div>
      </div>
      <div className="text-right">
        <div className="mono text-sm text-ink-700">
          {correct}/{total}
        </div>
        <div className="text-xs text-ink-400">
          {Math.round(accuracy * 100)}% accuracy
        </div>
      </div>
    </div>
  );
}

function CTA({
  href,
  kicker,
  title,
  body,
}: {
  href: string;
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <Link href={href} className="editorial-card p-5 group block">
      <div className="deco-num mb-3">{kicker}</div>
      <div className="font-medium text-ink-900 mb-1 flex items-center justify-between">
        {title}
        <ArrowRight
          size={14}
          className="text-ink-400 group-hover:text-accent transition-colors"
        />
      </div>
      <p className="text-xs text-ink-500">{body}</p>
    </Link>
  );
}
