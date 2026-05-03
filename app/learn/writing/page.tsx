import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";

// Score-level descriptions paraphrased from the official ETS rubric at
// https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html
// and https://www.ets.org/gre/score-users/scores/descriptions-guides.html
// Wording is rewritten in this app's own voice; we do not reproduce the
// ETS prose verbatim. The structural facts (0-6 in 0.5 increments, single
// holistic score, human + e-rater process) are confirmed against ETS.
const SCORE_LEVELS = [
  {
    score: "6",
    label: "Outstanding",
    description:
      "Insightful, in-depth analysis of the issue. Develops and supports its position with logically compelling reasons and persuasive examples. Well focused, well organized, with sentence variety and precise vocabulary. Demonstrates superior facility with standard written English; minor errors don't interfere with meaning.",
  },
  {
    score: "5",
    label: "Strong",
    description:
      "Generally thoughtful, well-developed analysis. Logically sound reasons and well-chosen examples. Generally focused and organized, with appropriate transitions. Good control of language; minor errors only.",
  },
  {
    score: "4",
    label: "Adequate",
    description:
      "Competent analysis. Adequate reasons and examples. Generally organized, though development may be uneven. Generally controls grammar and usage with some errors that don't seriously interfere with meaning.",
  },
  {
    score: "3",
    label: "Limited",
    description:
      "Some competence in analysis but obviously flawed. May feature limited or weak development, weak organization, or errors in sentence structure or usage that result in vagueness or lack of clarity.",
  },
  {
    score: "2",
    label: "Seriously flawed",
    description:
      "Serious weaknesses. Lack of analysis or development; unclear organization; serious and frequent errors in sentence structure or usage that obscure meaning.",
  },
  {
    score: "1",
    label: "Fundamentally deficient",
    description:
      "Little or no evidence of understanding the issue. Disorganized or extremely brief; severe problems in language and sentence structure that persistently interfere with meaning.",
  },
  {
    score: "0",
    label: "Unscorable",
    description:
      "Off topic, in a foreign language, merely copies the prompt, consists only of keystroke characters, is illegible/nonverbal, or is blank.",
  },
];

// Original prompts written for this app, modeled on the style of the
// official ETS Issue topic pool. NOT reproduced from the ETS pool.
const SAMPLE_PROMPTS = [
  {
    statement:
      "Universities should require every undergraduate to spend a semester working in a field unrelated to their major.",
    directions:
      "Write a response in which you discuss the extent to which you agree or disagree with the recommendation and explain your reasoning. In developing and supporting your position, describe specific circumstances in which adopting the recommendation would or would not be advantageous, and explain how those circumstances shape your position.",
  },
  {
    statement:
      "The most reliable measure of a society's progress is the well-being of its least advantaged members.",
    directions:
      "Write a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, be sure to address the most compelling reasons or examples that could be used to challenge your view.",
  },
  {
    statement:
      "Cities should prioritize public transit over personal vehicles, even when doing so creates short-term inconvenience for drivers.",
    directions:
      "Write a response in which you discuss your views on the policy and explain your reasoning. In developing and supporting your position, you should consider the possible consequences of implementing the policy and explain how those consequences shape your view.",
  },
];

export default function WritingLearnPage() {
  return (
    <div className="px-6 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 fade-up">
          <Link
            href="/learn"
            className="text-sm text-ink-500 hover:text-accent transition-colors"
          >
            ← All modules
          </Link>
          <div className="deco-num mt-4 mb-2">Module № 03 · Analytical Writing</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            One essay. Thirty minutes.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            Since September 2023 the Analytical Writing measure has consisted
            of a single Analyze an Issue task. The Analyze an Argument task
            was retired. You have 30 minutes to read a prompt, take a
            position, develop reasoning, and produce a polished response. It is
            always the first section of the test.
          </p>
        </div>

        <div className="editorial-card p-5 mb-10 disclosure">
          <div className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
            How AWA is scored — and why this app does not score it
          </div>
          <p className="text-sm text-ink-700 leading-relaxed">
            ETS scores AWA on a <span className="mono">0–6</span> scale in
            half-point increments. Each essay is read by a trained human rater
            and by ETS's proprietary e-rater. If the two scores diverge by more
            than a small margin, a second human rater is used and the final
            score is the average of the two human readings. The e-rater is not
            publicly available. This app saves your essay and lets you
            self-evaluate against the rubric below — it does not generate a
            score.
          </p>
        </div>

        {/* The scoring rubric */}
        <section className="mb-12">
          <div className="deco-num mb-2">Reference</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            The official scoring rubric, summarized
          </h2>
          <p className="text-sm text-ink-600 mb-5 leading-relaxed">
            Source: ETS Score Level Descriptions for the Analytical Writing
            measure. Wording below is paraphrased; consult{" "}
            <a
              href="https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-2 hover:underline"
            >
              ets.org
            </a>{" "}
            for the official descriptors.
          </p>

          <div className="space-y-3">
            {SCORE_LEVELS.map((lvl) => (
              <div
                key={lvl.score}
                className="editorial-card p-5 flex gap-5"
              >
                <div className="flex-shrink-0 w-14">
                  <div className="display text-3xl text-accent leading-none">
                    {lvl.score}
                  </div>
                  <div className="text-xs text-ink-500 mt-1">{lvl.label}</div>
                </div>
                <p className="text-sm text-ink-700 leading-relaxed">
                  {lvl.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What graders look for */}
        <section className="mb-12">
          <div className="deco-num mb-2">What graders weigh</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            Five dimensions, one holistic score.
          </h2>

          <div className="editorial-card p-6">
            <ol className="space-y-3 text-sm text-ink-700 leading-relaxed list-decimal list-inside">
              <li>
                <span className="font-medium text-ink-900">Quality of analysis.</span>{" "}
                Do you engage the complexity of the issue, or recite a one-sided take?
              </li>
              <li>
                <span className="font-medium text-ink-900">Development and support.</span>{" "}
                Are reasons and examples specific, relevant, and logically
                connected to the position?
              </li>
              <li>
                <span className="font-medium text-ink-900">Organization.</span>{" "}
                Is the structure clear? Do paragraphs cohere internally and
                connect to one another via real transitions?
              </li>
              <li>
                <span className="font-medium text-ink-900">Sentence variety and word choice.</span>{" "}
                Is the prose alive, or monotone? Is vocabulary precise rather
                than ornamental?
              </li>
              <li>
                <span className="font-medium text-ink-900">Control of standard written English.</span>{" "}
                Grammar, usage, mechanics. Minor errors are tolerated; pervasive
                errors that obscure meaning are not.
              </li>
            </ol>
          </div>
        </section>

        {/* Structure templates */}
        <section className="mb-12">
          <div className="deco-num mb-2">Structure</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            A reliable five-paragraph spine
          </h2>
          <p className="text-sm text-ink-600 mb-5 leading-relaxed">
            ETS doesn't require a five-paragraph essay, but for thirty minutes
            it remains the most efficient structure. The goal is not formula
            but clarity — every paragraph should do one identifiable job.
          </p>

          <div className="editorial-card p-6 mb-4">
            <div className="space-y-5 text-sm text-ink-700 leading-relaxed">
              <div>
                <div className="font-medium text-ink-900 mb-1">¶ 1 — Frame and stake.</div>
                Two or three sentences. Acknowledge the issue's complexity, then
                state your position cleanly. Avoid throat-clearing ("Throughout
                history, humans have wondered…").
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">¶ 2 — First reason.</div>
                Topic sentence asserting the reason. One specific example
                developed across two or three sentences. Final sentence ties the
                example back to your thesis.
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">¶ 3 — Second reason.</div>
                Same shape as ¶ 2. The reasons should be genuinely distinct —
                two angles on the same idea read as one paragraph stretched.
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">¶ 4 — Counterpoint or qualification.</div>
                The single highest-leverage paragraph. Concede the strongest
                objection to your view, then explain why your position survives
                it. This is the hallmark move of 5- and 6-scoring essays.
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">¶ 5 — Close.</div>
                Don't merely restate. Compress the argument into one sharp
                sentence and gesture at the stakes. Two to three sentences total.
              </div>
            </div>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Time budget for 30 minutes</h3>
            <div className="space-y-2 text-sm text-ink-700">
              <div className="flex justify-between">
                <span>Read prompt, plan position, sketch outline</span>
                <span className="mono text-ink-500">~5 min</span>
              </div>
              <div className="flex justify-between">
                <span>Draft introduction</span>
                <span className="mono text-ink-500">~3 min</span>
              </div>
              <div className="flex justify-between">
                <span>Two body paragraphs + counterpoint</span>
                <span className="mono text-ink-500">~17 min</span>
              </div>
              <div className="flex justify-between">
                <span>Conclusion</span>
                <span className="mono text-ink-500">~2 min</span>
              </div>
              <div className="flex justify-between">
                <span>Reread and fix the worst errors</span>
                <span className="mono text-ink-500">~3 min</span>
              </div>
            </div>
          </div>
        </section>

        {/* Common mistakes */}
        <section className="mb-12">
          <div className="deco-num mb-2">What costs points</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            Five mistakes that consistently cap scores
          </h2>

          <div className="editorial-card p-6">
            <ul className="space-y-3 text-sm text-ink-700 leading-relaxed">
              <li>
                <span className="font-medium text-ink-900">Listing examples without analysis.</span>{" "}
                Three examples that aren't explained beat by one example that is.
              </li>
              <li>
                <span className="font-medium text-ink-900">Refusing to take a position.</span>{" "}
                "There are good arguments on both sides" is not a thesis.
                Engage complexity, then commit.
              </li>
              <li>
                <span className="font-medium text-ink-900">Generic, hypothetical "examples."</span>{" "}
                "Imagine a student who…" is weaker than a specific historical,
                contemporary, scientific, or literary case. Be concrete.
              </li>
              <li>
                <span className="font-medium text-ink-900">Padding with vocabulary words that don't fit.</span>{" "}
                The rubric rewards <em>precise</em> vocabulary, not impressive
                vocabulary. A misused fancy word is worse than a plain one.
              </li>
              <li>
                <span className="font-medium text-ink-900">Skipping the proofread.</span>{" "}
                The last three minutes catch the worst sentence-level errors —
                missing verbs, mismatched tenses, run-ons. Don't write to the buzzer.
              </li>
            </ul>
          </div>
        </section>

        {/* Practice prompts */}
        <section className="mb-12">
          <div className="deco-num mb-2">Practice prompts</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            Three Issue prompts to draft against
          </h2>
          <p className="text-sm text-ink-600 mb-5 leading-relaxed">
            These are original prompts written in the style of the official ETS
            Issue pool — they are not reproduced from ETS materials. The
            published ETS Issue pool is available at{" "}
            <a
              href="https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-2 hover:underline"
            >
              ets.org
            </a>
            .
          </p>

          <div className="space-y-4">
            {SAMPLE_PROMPTS.map((p, i) => (
              <div key={i} className="editorial-card p-6">
                <div className="deco-num mb-2">Prompt 0{i + 1}</div>
                <p className="display text-lg text-ink-900 mb-3 leading-relaxed">
                  "{p.statement}"
                </p>
                <p className="text-sm text-ink-600 leading-relaxed italic">
                  {p.directions}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3 mt-12">
          <Link
            href="/practice/full-test"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            <PenLine size={16} /> Try a timed essay in the full test
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
