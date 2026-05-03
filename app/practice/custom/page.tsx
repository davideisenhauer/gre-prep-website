"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import QuestionRunner from "../../../components/QuestionRunner";
import { getQuestionsBySection, type Difficulty, type Question } from "../../../lib/questions";

type Section = "verbal" | "quant" | "mixed";

export default function CustomPractice() {
  const [section, setSection] = useState<Section>("quant");
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [timed, setTimed] = useState(true);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);

  function start() {
    let qs: Question[] = [];
    if (section === "mixed") {
      const half = Math.ceil(count / 2);
      qs = [
        ...getQuestionsBySection(
          "quant",
          half,
          difficulty === "all" ? undefined : difficulty
        ),
        ...getQuestionsBySection(
          "verbal",
          count - half,
          difficulty === "all" ? undefined : difficulty
        ),
      ].sort(() => Math.random() - 0.5);
    } else {
      qs = getQuestionsBySection(
        section,
        count,
        difficulty === "all" ? undefined : difficulty
      );
    }
    setQuestions(qs);
    setStarted(true);
  }

  if (started) {
    // Estimate total seconds based on official per-question pacing
    // Verbal: 41 min / 27 q ≈ 91 s/q. Quant: 47 min / 27 q ≈ 104 s/q.
    let perQ = section === "verbal" ? 91 : section === "quant" ? 104 : 98;
    const totalSec = timed ? questions.length * perQ : 0;
    return (
      <QuestionRunner
        questions={questions}
        sessionLabel={`Custom · ${section} · ${questions.length} qs`}
        sessionType="custom"
        totalSeconds={totalSec}
      />
    );
  }

  return (
    <div className="pt-12">
      <div className="mb-12 fade-up">
        <div className="deco-num mb-2">Practice → Custom</div>
        <h1 className="display text-4xl md:text-5xl text-ink-900">
          Build your drill.
        </h1>
        <p className="text-ink-500 mt-2 max-w-xl">
          Configure a focused session. Useful when you want exactly 10 quant
          questions, or only hard verbal, or a quick warm-up.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="editorial-card p-6">
          <div className="deco-num mb-3">A — Section</div>
          <div className="grid grid-cols-3 gap-2">
            {(["quant", "verbal", "mixed"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={`py-3 rounded border text-sm capitalize transition-colors ${
                  section === s
                    ? "bg-ink-900 text-ink-50 border-ink-900"
                    : "bg-white border-ink-200 hover:border-ink-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card p-6">
          <div className="deco-num mb-3">B — Question count</div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="display text-3xl text-ink-900 w-16 text-right">
              {count}
            </span>
          </div>
          <div className="flex justify-between text-xs text-ink-400 mt-2">
            <span>5</span>
            <span>30</span>
          </div>
        </div>

        <div className="editorial-card p-6">
          <div className="deco-num mb-3">C — Difficulty</div>
          <div className="grid grid-cols-4 gap-2">
            {(["all", "easy", "medium", "hard"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`py-3 rounded border text-sm capitalize transition-colors ${
                  difficulty === d
                    ? "bg-ink-900 text-ink-50 border-ink-900"
                    : "bg-white border-ink-200 hover:border-ink-400"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card p-6">
          <div className="deco-num mb-3">D — Timing</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setTimed(true)}
              className={`py-3 rounded border text-sm transition-colors ${
                timed
                  ? "bg-ink-900 text-ink-50 border-ink-900"
                  : "bg-white border-ink-200 hover:border-ink-400"
              }`}
            >
              Timed (official pace)
            </button>
            <button
              onClick={() => setTimed(false)}
              className={`py-3 rounded border text-sm transition-colors ${
                !timed
                  ? "bg-ink-900 text-ink-50 border-ink-900"
                  : "bg-white border-ink-200 hover:border-ink-400"
              }`}
            >
              Untimed
            </button>
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-snug">
            Timed pacing uses the official per-question average from ETS:
            ~91 sec/Verbal, ~104 sec/Quant.
          </p>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button onClick={start} className="btn-primary">
          Start drill <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
