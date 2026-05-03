import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Layers } from "lucide-react";

export default function VerbalLearnPage() {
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
          <div className="deco-num mt-4 mb-2">Module № 02 · Verbal Reasoning</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            Reading carefully, choosing precisely.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            ETS uses three Verbal question types: Reading Comprehension, Text
            Completion, and Sentence Equivalence. Each one rewards a slightly
            different reading habit. The vocabulary required is broad but
            largely middlebrow — words an attentive reader of long-form
            journalism would meet routinely.
          </p>
        </div>

        <div className="editorial-card p-5 mb-10 disclosure">
          <div className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
            Test mechanics
          </div>
          <p className="text-sm text-ink-700 leading-relaxed">
            Verbal Reasoning has two sections: 12 questions in 18 minutes, then
            15 questions in 23 minutes (27 questions, 41 minutes total).
            That's <span className="mono">~1 min 30 sec</span> per question on
            average, but RC sets pull more time and TC/SE less. Plan to spend
            extra on the passage and recover speed on completions.
          </p>
        </div>

        {/* Type 1: Reading Comprehension */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <BookOpen size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Type 01</div>
              <h2 className="display text-2xl text-ink-900">Reading Comprehension</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Three sub-formats</h3>
            <div className="space-y-3 text-sm text-ink-700 leading-relaxed">
              <div>
                <span className="font-medium text-ink-900">Multiple choice — single answer.</span>{" "}
                Five choices, one correct. The standard format.
              </div>
              <div>
                <span className="font-medium text-ink-900">Multiple choice — one or more answers.</span>{" "}
                Three choices, and any number may be correct. You must select
                every correct answer to earn credit.
              </div>
              <div>
                <span className="font-medium text-ink-900">Select-in-passage.</span>{" "}
                You click the sentence in the passage that performs a specified
                function. (E.g., "Select the sentence that introduces the
                author's primary objection.")
              </div>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">A reading method that works</h3>
            <ol className="space-y-3 text-sm text-ink-700 leading-relaxed list-decimal list-inside">
              <li>
                <span className="font-medium text-ink-900">First pass: structure, not detail.</span>{" "}
                Read the passage once at a moderate pace. Note the author's
                <em> claim</em>, the <em>shape</em> of the argument (does it
                describe? compare? refute?), and any pivot words —{" "}
                <span className="mono">but, however, although, yet, despite</span>.
                Don't memorize facts.
              </li>
              <li>
                <span className="font-medium text-ink-900">Second: read the question carefully.</span>{" "}
                "Primary purpose" is not "main idea" is not "implied." Each is
                a different question.
              </li>
              <li>
                <span className="font-medium text-ink-900">Third: predict, then choose.</span>{" "}
                Before looking at the choices, articulate the answer in your own
                words. Then find the choice closest to it. This blocks trap
                answers that distort tone or scope.
              </li>
            </ol>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Common trap patterns</h3>
            <ul className="space-y-2 text-sm text-ink-700 leading-relaxed">
              <li>
                · <span className="font-medium">Out-of-scope.</span> The choice
                makes a true-sounding claim that the passage never actually supports.
              </li>
              <li>
                · <span className="font-medium">Half right.</span> The first
                clause matches the passage; the second clause distorts it.
                Read the whole choice.
              </li>
              <li>
                · <span className="font-medium">Extreme language.</span> Words
                like <em>always, never, only, all, must</em> rarely match a
                hedged academic passage.
              </li>
              <li>
                · <span className="font-medium">Right answer to a different question.</span>{" "}
                The choice is supported by the passage but doesn't address what
                the question asked.
              </li>
            </ul>
          </div>
        </section>

        {/* Type 2: Text Completion */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <FileText size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Type 02</div>
              <h2 className="display text-2xl text-ink-900">Text Completion</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Format</h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              A passage of one to five sentences with one, two, or three blanks.
              For each blank you choose from a list (5 choices for 1-blank
              questions; 3 choices each for 2- and 3-blank questions). All
              blanks must be correct for credit — there is no partial credit.
            </p>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Method</h3>
            <ol className="space-y-3 text-sm text-ink-700 leading-relaxed list-decimal list-inside">
              <li>
                <span className="font-medium text-ink-900">Read the whole sentence first.</span>{" "}
                Don't peek at the choices. Find the structural clue —{" "}
                a contrast word, a colon, a parallel construction — that tells
                you what the blank must do.
              </li>
              <li>
                <span className="font-medium text-ink-900">Predict in plain language.</span>{" "}
                Fill the blank with your own word, even an awkward one. "The
                blank should mean roughly <em>uninterested</em>." Then look.
              </li>
              <li>
                <span className="font-medium text-ink-900">Match the prediction.</span>{" "}
                Choose the option closest in meaning. Eliminate words that
                point in the wrong direction even if they're impressive.
              </li>
              <li>
                <span className="font-medium text-ink-900">Check the whole sentence.</span>{" "}
                For multi-blank questions, the easiest blank often constrains
                the others. Solve in whatever order is easiest, not left to right.
              </li>
            </ol>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Pivot words to watch for</h3>
            <div className="grid grid-cols-2 gap-3 text-sm text-ink-700">
              <div>
                <div className="font-medium text-ink-900 mb-1">Continuation</div>
                <div className="mono text-xs leading-relaxed">
                  and · also · moreover ·<br />
                  similarly · indeed · in fact
                </div>
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">Contrast</div>
                <div className="mono text-xs leading-relaxed">
                  but · however · although ·<br />
                  yet · despite · in contrast
                </div>
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">Cause / effect</div>
                <div className="mono text-xs leading-relaxed">
                  because · since · therefore ·<br />
                  thus · consequently
                </div>
              </div>
              <div>
                <div className="font-medium text-ink-900 mb-1">Restatement</div>
                <div className="mono text-xs leading-relaxed">
                  that is · in other words ·<br />
                  i.e. · namely · : (colon)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Type 3: Sentence Equivalence */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Layers size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Type 03</div>
              <h2 className="display text-2xl text-ink-900">Sentence Equivalence</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Format</h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              A single sentence with one blank and six answer choices. You pick{" "}
              <em>two</em> choices that both fit — and that produce sentences
              equivalent in meaning. No partial credit: both selections must
              be correct.
            </p>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">The key insight</h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              "Equivalent" doesn't mean any two synonymous-sounding words from
              the list. It means two words that <em>both</em> fit the sentence
              and produce sentences with the same meaning. A common trap is a
              pair of synonyms that don't actually work in context — or a word
              that fits the slot but creates a sentence with a slightly
              different sense from its supposed pair.
            </p>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Method</h3>
            <ol className="space-y-3 text-sm text-ink-700 leading-relaxed list-decimal list-inside">
              <li>Predict the meaning of the blank from the sentence alone.</li>
              <li>
                Find pairs of choices with similar meanings that match your prediction.
                A correct pair almost always exists — that's the structure of the question.
              </li>
              <li>
                Plug both candidates back in and confirm the resulting sentences
                say roughly the same thing.
              </li>
              <li>
                If two choices are synonyms but neither fits the sentence,
                that's a trap pair — discard them.
              </li>
            </ol>
          </div>
        </section>

        {/* Vocabulary tips */}
        <section className="mb-12">
          <div className="deco-num mb-2">Bonus</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            Building vocabulary that actually pays off
          </h2>

          <div className="editorial-card p-6 mb-4">
            <p className="text-sm text-ink-700 leading-relaxed mb-3">
              GRE vocabulary lists are vast and many words rarely appear. A
              better return on time:
            </p>
            <ul className="space-y-2 text-sm text-ink-700 leading-relaxed">
              <li>
                · Read long-form journalism daily —{" "}
                <em>The Atlantic</em>, <em>The New Yorker</em>,{" "}
                <em>The Economist</em>, <em>Harper's</em>. The GRE's register lives there.
              </li>
              <li>
                · Learn words in context, not from flashcards alone. A word's
                <em> connotation</em> (positive, negative, neutral) is often
                more useful than its dictionary definition.
              </li>
              <li>
                · Keep a personal list of words you've missed on practice
                questions. That list outperforms any generic top-500 list.
              </li>
              <li>
                · Roots and prefixes help on words you've never seen, but only
                when used cautiously — false cognates are real.
              </li>
            </ul>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3 mt-12">
          <Link
            href="/practice/custom"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            Build a verbal drill <ArrowRight size={16} />
          </Link>
          <Link
            href="/practice/section"
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            Practice a full verbal section
          </Link>
        </div>
      </div>
    </div>
  );
}
