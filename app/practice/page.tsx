import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GRE_STRUCTURE } from "../../lib/gre-data";

export default function PracticePage() {
  return (
    <div className="pt-12">
      <div className="mb-12 fade-up">
        <div className="deco-num mb-2">№ 02 — Practice</div>
        <h1 className="display text-4xl md:text-5xl text-ink-900">
          Three ways to practice.
        </h1>
        <p className="text-ink-500 mt-2 max-w-xl">
          Choose a format depending on how much time you have and what you want
          to work on. Every option uses the official ETS section structure for
          timing.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-12">
        <PracticeOption
          kicker="A"
          title="Full-length test"
          time={`${GRE_STRUCTURE.totalTimeMinutes} min total`}
          description="The complete simulated GRE: AWA Issue task, two Verbal sections (12 + 15 questions; 18 + 23 minutes), and two Quant sections (12 + 15 questions; 21 + 26 minutes). No scheduled breaks, per official format."
          href="/practice/full-test"
        />
        <PracticeOption
          kicker="B"
          title="Single section"
          time="18–26 min"
          description="One Verbal or one Quant section at official length. Useful for warming up, reviewing a section type, or fitting a quick study block into your schedule."
          href="/practice/section"
        />
        <PracticeOption
          kicker="C"
          title="Custom drill"
          time="You decide"
          description="Pick the section, topic, difficulty, and number of questions. Useful for focused practice on a specific weak area."
          href="/practice/custom"
        />
      </div>

      {/* Structure reference */}
      <div className="editorial-card p-6 mb-8">
        <div className="deco-num mb-3">Reference — official structure</div>
        <h2 className="display text-2xl text-ink-900 mb-5">
          The current GRE General Test
        </h2>
        <table className="w-full text-sm">
          <thead className="text-ink-400">
            <tr className="border-b border-ink-100">
              <th className="text-left py-2 font-normal text-xs uppercase tracking-wider">
                Section
              </th>
              <th className="text-left py-2 font-normal text-xs uppercase tracking-wider">
                Questions
              </th>
              <th className="text-left py-2 font-normal text-xs uppercase tracking-wider">
                Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            <tr>
              <td className="py-3 font-medium">Analytical Writing</td>
              <td className="py-3 mono">1 Issue task</td>
              <td className="py-3 mono">30 min</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Verbal Reasoning Section 1</td>
              <td className="py-3 mono">12 questions</td>
              <td className="py-3 mono">18 min</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Verbal Reasoning Section 2</td>
              <td className="py-3 mono">15 questions</td>
              <td className="py-3 mono">23 min</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Quantitative Reasoning Section 1</td>
              <td className="py-3 mono">12 questions</td>
              <td className="py-3 mono">21 min</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Quantitative Reasoning Section 2</td>
              <td className="py-3 mono">15 questions</td>
              <td className="py-3 mono">26 min</td>
            </tr>
            <tr className="border-t-2 border-ink-200">
              <td className="py-3 font-medium">Total</td>
              <td className="py-3 mono">55 questions</td>
              <td className="py-3 mono">118 min (1h 58m)</td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs text-ink-400 mt-4">
          Source: ETS, current shorter GRE format effective Sept 22, 2023. AWA
          appears first; Verbal and Quant sections may appear in any order
          afterward. There is no scheduled break and no unscored experimental
          section in the current format.
        </p>
      </div>

      <div className="disclosure">
        <strong>Note on adaptive scoring:</strong> The official GRE is
        section-level adaptive — the difficulty of your second Verbal and Quant
        section depends on your performance in the first. Replicating this
        precisely requires ETS's proprietary equating formula, which is not
        public. Practice in this app uses the correct timing and question
        counts but does not adjust difficulty between sections; this should not
        affect your topic-level practice.
      </div>
    </div>
  );
}

function PracticeOption({
  kicker,
  title,
  time,
  description,
  href,
}: {
  kicker: string;
  title: string;
  time: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="editorial-card p-6 group block">
      <div className="flex items-start justify-between mb-5">
        <div className="deco-num">{kicker}</div>
        <span className="badge">{time}</span>
      </div>
      <h3 className="display text-2xl text-ink-900 mb-3">{title}</h3>
      <p className="text-sm text-ink-500 leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center gap-1 text-xs font-medium text-ink-700 group-hover:text-accent transition-colors">
        Begin <ArrowRight size={12} />
      </div>
    </Link>
  );
}
