"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import QuestionRunner from "../../../components/QuestionRunner";
import { getQuestionsBySection, type Question } from "../../../lib/questions";

type SectionChoice = "v1" | "v2" | "q1" | "q2";

const sectionMeta = {
  v1: {
    label: "Verbal Reasoning · Section 1",
    section: "verbal" as const,
    count: 12,
    minutes: 18,
  },
  v2: {
    label: "Verbal Reasoning · Section 2",
    section: "verbal" as const,
    count: 15,
    minutes: 23,
  },
  q1: {
    label: "Quantitative Reasoning · Section 1",
    section: "quant" as const,
    count: 12,
    minutes: 21,
  },
  q2: {
    label: "Quantitative Reasoning · Section 2",
    section: "quant" as const,
    count: 15,
    minutes: 26,
  },
};

export default function SectionPractice() {
  const [picked, setPicked] = useState<SectionChoice | null>(null);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);

  function startSection(s: SectionChoice) {
    const meta = sectionMeta[s];
    setQuestions(getQuestionsBySection(meta.section, meta.count));
    setPicked(s);
    setStarted(true);
  }

  if (started && picked) {
    const meta = sectionMeta[picked];
    return (
      <QuestionRunner
        questions={questions}
        sessionLabel={meta.label}
        sessionType="section"
        totalSeconds={meta.minutes * 60}
      />
    );
  }

  return (
    <div className="pt-12">
      <div className="mb-12 fade-up">
        <div className="deco-num mb-2">Practice → Section</div>
        <h1 className="display text-4xl md:text-5xl text-ink-900">
          Single-section practice.
        </h1>
        <p className="text-ink-500 mt-2 max-w-xl">
          Take one Verbal or one Quant section at the official length and time.
          Useful for short, focused study blocks.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {(Object.keys(sectionMeta) as SectionChoice[]).map((s) => {
          const m = sectionMeta[s];
          return (
            <button
              key={s}
              onClick={() => startSection(s)}
              className="editorial-card p-7 text-left group"
            >
              <div className="flex items-start justify-between mb-5">
                <span
                  className={`badge ${
                    m.section === "quant" ? "badge-quant" : "badge-verbal"
                  }`}
                >
                  {m.section}
                </span>
                <span className="deco-num">
                  {s.toUpperCase()}
                </span>
              </div>
              <h3 className="display text-2xl text-ink-900 mb-3">{m.label}</h3>
              <div className="flex gap-6 text-sm text-ink-500">
                <span>
                  <span className="mono text-ink-900 mr-1">{m.count}</span>{" "}
                  questions
                </span>
                <span>
                  <span className="mono text-ink-900 mr-1">{m.minutes}</span>{" "}
                  minutes
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-ink-700 group-hover:text-accent transition-colors mt-5">
                Start <ChevronRight size={12} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="disclosure mt-8">
        <strong>Per official ETS structure:</strong> Verbal Section 1 has 12
        questions in 18 minutes; Verbal Section 2 has 15 questions in 23
        minutes. Quant Section 1 has 12 questions in 21 minutes; Quant Section 2
        has 15 questions in 26 minutes.
      </div>
    </div>
  );
}
