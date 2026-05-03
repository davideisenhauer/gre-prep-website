import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LearnIndex() {
  const modules = [
    {
      href: "/learn/quant",
      kicker: "I",
      title: "Quantitative Reasoning",
      body: "Arithmetic, algebra, geometry, and data analysis. Concepts, strategies, and worked examples for every official question type.",
      topics: ["Arithmetic", "Algebra", "Geometry", "Data Analysis"],
    },
    {
      href: "/learn/verbal",
      kicker: "II",
      title: "Verbal Reasoning",
      body: "How to approach Reading Comprehension, Text Completion, and Sentence Equivalence — the three official ETS verbal question types.",
      topics: ["Reading Comp", "Text Completion", "Sentence Equivalence"],
    },
    {
      href: "/learn/writing",
      kicker: "III",
      title: "Analytical Writing",
      body: "Structure, scoring rubric, and example responses for the Analyze-an-Issue task — the only writing task on the current GRE.",
      topics: ["Issue task", "Rubric", "Templates"],
    },
    {
      href: "/learn/vocab",
      kicker: "IV",
      title: "Vocabulary",
      body: "120 high-frequency GRE words with definitions, synonyms, antonyms, and live pronunciations. Study with spaced-repetition flashcards.",
      topics: ["120 words", "Flashcards", "Spaced repetition", "Dictionary API"],
    },
  ];

  return (
    <div className="pt-12">
      <div className="mb-12 fade-up">
        <div className="deco-num mb-2">№ 03 — Learn</div>
        <h1 className="display text-4xl md:text-5xl text-ink-900">
          Three sections, three approaches.
        </h1>
        <p className="text-ink-500 mt-2 max-w-xl">
          Concept refreshers and strategy lessons aligned to the official ETS
          question types. Read first, then practice.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {modules.map((m) => (
          <Link key={m.href} href={m.href} className="editorial-card p-7 group">
            <div className="deco-num mb-5">{m.kicker}</div>
            <h2 className="display text-2xl text-ink-900 mb-3">{m.title}</h2>
            <p className="text-sm text-ink-500 leading-relaxed mb-5">
              {m.body}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {m.topics.map((t) => (
                <span key={t} className="badge text-[10px]">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-ink-700 group-hover:text-accent transition-colors">
              Open module <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
