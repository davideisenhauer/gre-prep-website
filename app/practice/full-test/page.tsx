"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import QuestionRunner from "../../../components/QuestionRunner";
import {
  getQuestionsBySection,
  type Question,
} from "../../../lib/questions";
import type { SessionRecord } from "../../../lib/progress";
import Link from "next/link";

type Stage = "intro" | "awa" | "section" | "complete";

interface SectionPlan {
  id: string;
  label: string;
  section: "verbal" | "quant";
  count: number;
  minutes: number;
}

const SECTION_PLAN: SectionPlan[] = [
  { id: "v1", label: "Verbal Reasoning · Section 1", section: "verbal", count: 12, minutes: 18 },
  { id: "q1", label: "Quantitative Reasoning · Section 1", section: "quant", count: 12, minutes: 21 },
  { id: "v2", label: "Verbal Reasoning · Section 2", section: "verbal", count: 15, minutes: 23 },
  { id: "q2", label: "Quantitative Reasoning · Section 2", section: "quant", count: 15, minutes: 26 },
];

const ISSUE_PROMPTS = [
  "Universities should require all students to study a foreign language for at least two years, regardless of their major.",
  "The most effective leaders are those who are willing to admit publicly when they are wrong.",
  "Governments should invest more heavily in basic scientific research than in applied research, even though the former produces fewer immediate practical benefits.",
  "A nation's progress is best measured by the well-being of its most disadvantaged citizens, not by its average prosperity.",
  "Technological innovation has done more to harm meaningful human connection than to enhance it.",
  "Schools should prioritize teaching skills that are useful in the workplace over teaching subjects valued primarily for their cultural or intellectual significance.",
];

export default function FullLengthTest() {
  const [stage, setStage] = useState<Stage>("intro");
  const [awaText, setAwaText] = useState("");
  const [awaPrompt] = useState(
    () => ISSUE_PROMPTS[Math.floor(Math.random() * ISSUE_PROMPTS.length)]
  );
  const [sectionIdx, setSectionIdx] = useState(0);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [betweenSections, setBetweenSections] = useState(false);
  const [allSessions, setAllSessions] = useState<SessionRecord[]>([]);

  function startSection(idx: number) {
    const meta = SECTION_PLAN[idx];
    setCurrentQuestions(getQuestionsBySection(meta.section, meta.count));
    setSectionIdx(idx);
    setBetweenSections(false);
  }

  if (stage === "intro") {
    return (
      <div className="pt-12">
        <div className="mb-10 fade-up">
          <div className="deco-num mb-2">Practice → Full-length test</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            Before you begin.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            This is a full simulation of the GRE General Test (current ETS
            format, effective Sept 22, 2023). Total time: about{" "}
            <span className="mono">1 hour 58 minutes</span>. There are no
            scheduled breaks on the official test, but you can pause this
            simulation between sections at your discretion.
          </p>
        </div>

        <div className="editorial-card p-6 mb-6">
          <div className="deco-num mb-3">What you'll see</div>
          <ol className="space-y-3 text-sm text-ink-700">
            <li className="flex gap-4">
              <span className="mono text-ink-400 w-6">01.</span>
              <div>
                <span className="font-medium">Analytical Writing — 30 min</span>
                <div className="text-ink-500 text-xs mt-0.5">
                  One Analyze-an-Issue task. Always first per ETS.
                </div>
              </div>
            </li>
            {SECTION_PLAN.map((s, i) => (
              <li key={s.id} className="flex gap-4">
                <span className="mono text-ink-400 w-6">
                  {(i + 2).toString().padStart(2, "0")}.
                </span>
                <div>
                  <span className="font-medium">
                    {s.label} — {s.count} questions, {s.minutes} min
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="disclosure mb-4">
          <strong>Heads up — order of sections:</strong> On the official GRE,
          AWA is always first, then Verbal and Quant sections may appear in any
          order. This simulation uses one representative arrangement
          (V → Q → V → Q). The total time and per-section count are exact.
        </div>

        <div className="disclosure mb-8">
          <strong>About scoring:</strong> ETS uses a proprietary equating
          formula and section-level adaptive difficulty to convert your raw
          answers into 130–170 scaled scores. This app cannot replicate either.
          Your AWA essay is also scored by an ETS-trained rater plus the
          e-rater algorithm, neither of which is available here. After this
          simulation, you'll see your accuracy by question and topic — not a
          predicted scaled score.
        </div>

        <button onClick={() => setStage("awa")} className="btn-primary">
          Begin section 1: Analytical Writing <ChevronRight size={14} />
        </button>
      </div>
    );
  }

  if (stage === "awa") {
    return (
      <AwaScreen
        prompt={awaPrompt}
        text={awaText}
        setText={setAwaText}
        onSubmit={() => {
          setStage("section");
          startSection(0);
        }}
      />
    );
  }

  if (stage === "section") {
    if (betweenSections) {
      return (
        <BetweenSections
          completedIdx={sectionIdx}
          plan={SECTION_PLAN}
          onContinue={() => {
            if (sectionIdx + 1 < SECTION_PLAN.length) {
              startSection(sectionIdx + 1);
            } else {
              setStage("complete");
            }
          }}
        />
      );
    }
    const meta = SECTION_PLAN[sectionIdx];
    return (
      <div>
        <div className="pt-6 pb-2 mb-2">
          <div className="text-xs text-ink-400 mono">
            Full-length · Section {sectionIdx + 2} of 5
          </div>
        </div>
        <QuestionRunner
          key={`section-${sectionIdx}`}
          questions={currentQuestions}
          sessionLabel={`Full-length · ${meta.label}`}
          sessionType="full-test"
          totalSeconds={meta.minutes * 60}
          onFinish={(s) => {
            setAllSessions((prev) => [...prev, s]);
            setBetweenSections(true);
          }}
        />
      </div>
    );
  }

  if (stage === "complete") {
    const totalCorrect = allSessions.reduce(
      (acc, s) => acc + s.answers.filter((a) => a.correct).length,
      0
    );
    const totalQuestions = allSessions.reduce(
      (acc, s) => acc + s.answers.length,
      0
    );
    const accuracy = totalQuestions === 0 ? 0 : totalCorrect / totalQuestions;
    const verbalAnswers = allSessions
      .flatMap((s) => s.answers)
      .filter((a) => a.section === "verbal");
    const quantAnswers = allSessions
      .flatMap((s) => s.answers)
      .filter((a) => a.section === "quant");

    return (
      <div className="pt-12">
        <div className="mb-8">
          <div className="deco-num mb-2">Full-length complete</div>
          <h1 className="display text-5xl md:text-6xl text-ink-900 mb-3">
            Well done.
          </h1>
          <p className="text-ink-500">
            Below is a summary of your raw performance. AWA was not auto-scored
            — see note below.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="editorial-card p-6">
            <div className="deco-num mb-2">Overall</div>
            <div className="display text-4xl text-ink-900 mb-1">
              {Math.round(accuracy * 100)}%
            </div>
            <div className="text-sm text-ink-500">
              {totalCorrect}/{totalQuestions} correct
            </div>
          </div>
          <div className="editorial-card p-6">
            <div className="deco-num mb-2">Verbal</div>
            <div className="display text-4xl text-ink-900 mb-1">
              {verbalAnswers.length === 0
                ? "—"
                : `${verbalAnswers.filter((a) => a.correct).length}/${verbalAnswers.length}`}
            </div>
            <div className="text-sm text-ink-500">raw correct</div>
          </div>
          <div className="editorial-card p-6">
            <div className="deco-num mb-2">Quant</div>
            <div className="display text-4xl text-ink-900 mb-1">
              {quantAnswers.length === 0
                ? "—"
                : `${quantAnswers.filter((a) => a.correct).length}/${quantAnswers.length}`}
            </div>
            <div className="text-sm text-ink-500">raw correct</div>
          </div>
        </div>

        <div className="disclosure mb-8">
          <strong>Why no scaled score?</strong> Converting raw answers into a
          130–170 scaled score requires ETS's proprietary equating formula and
          section-level adaptive difficulty model. Both are confidential to
          ETS. This app reports your honest raw accuracy and topic-level
          breakdown so you can study effectively.
        </div>

        <div className="disclosure mb-8">
          <strong>AWA:</strong> Your essay was saved as a study artifact but
          not scored. Official AWA scoring requires a trained ETS rater and the
          e-rater algorithm. To self-evaluate, compare your essay against the
          official ETS scoring rubric (see the Learn section).
        </div>

        <div className="flex gap-3">
          <Link href="/dashboard" className="btn-primary">
            View dashboard
          </Link>
          <Link href="/analytics" className="btn-secondary">
            Open analytics
          </Link>
        </div>
      </div>
    );
  }

  return null;
}

// ─── AWA Screen ────────────────────────────────────────────────────────────

function AwaScreen({
  prompt,
  text,
  setText,
  onSubmit,
}: {
  prompt: string;
  text: string;
  setText: (s: string) => void;
  onSubmit: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          onSubmit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const min = Math.floor(secondsLeft / 60);
  const sec = secondsLeft % 60;
  const timerCls =
    secondsLeft < 60 ? "timer-critical" : secondsLeft < 300 ? "timer-warn" : "";

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="pt-6">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-ink-100">
        <div>
          <div className="deco-num mb-1">Full-length · Section 1 of 5</div>
          <div className="text-sm text-ink-500">
            Analytical Writing — Analyze an Issue
          </div>
        </div>
        <div className={`timer ${timerCls}`}>
          {min}:{sec.toString().padStart(2, "0")}
        </div>
      </div>

      <div className="editorial-card p-7 mb-4">
        <div className="text-xs uppercase tracking-wider mono text-ink-400 mb-3">
          Issue prompt
        </div>
        <p className="display text-lg leading-relaxed text-ink-900 mb-3">
          {prompt}
        </p>
        <p className="text-sm text-ink-500 italic">
          Write a response in which you discuss the extent to which you agree
          or disagree with the statement and explain your reasoning for the
          position you take. In developing and supporting your position, you
          should consider ways in which the statement might or might not hold
          true and explain how these considerations shape your position.
        </p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Begin your essay here…"
        className="w-full editorial-card p-7 min-h-[400px] font-serif text-base leading-relaxed bg-white outline-none focus:border-ink-400 resize-y"
      />

      <div className="flex items-center justify-between mt-4">
        <div className="text-xs text-ink-400 mono">
          {wordCount} words · {text.length} characters
        </div>
        <button onClick={onSubmit} className="btn-primary">
          Submit and continue <ChevronRight size={14} />
        </button>
      </div>

      <div className="disclosure mt-6">
        <strong>About AWA scoring:</strong> The official AWA is scored on a
        0–6 scale in half-point increments by a trained ETS rater plus the
        e-rater. This app cannot replicate either. Your essay is saved for
        your own review only.
      </div>
    </div>
  );
}

// ─── Between sections screen ───────────────────────────────────────────────

function BetweenSections({
  completedIdx,
  plan,
  onContinue,
}: {
  completedIdx: number;
  plan: SectionPlan[];
  onContinue: () => void;
}) {
  const next = plan[completedIdx + 1];
  const isLast = !next;
  return (
    <div className="pt-12 text-center max-w-xl mx-auto">
      <div className="deco-num mb-3">Section {completedIdx + 2} complete</div>
      <h1 className="display text-3xl md:text-4xl text-ink-900 mb-3">
        {plan[completedIdx].label}
      </h1>
      <p className="text-ink-500 mb-8">
        {isLast
          ? "You've finished the simulation."
          : `Next up: ${next.label} — ${next.count} questions, ${next.minutes} minutes.`}
      </p>
      <button onClick={onContinue} className="btn-primary">
        {isLast ? "View results" : "Continue"} <ChevronRight size={14} />
      </button>
      <p className="text-xs text-ink-400 mt-6">
        On the official GRE, there is no scheduled break between sections.
      </p>
    </div>
  );
}
