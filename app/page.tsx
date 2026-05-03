import Link from "next/link";
import { ArrowRight, BookOpen, BarChart3, Target, Layers } from "lucide-react";
import { GRE_STRUCTURE } from "../lib/gre-data";

export default function Home() {
  return (
    <div className="pt-12 md:pt-20">
      {/* Hero */}
      <section className="grid md:grid-cols-12 gap-8 mb-20 fade-up">
        <div className="md:col-span-8">
          <div className="deco-num mb-4">№ 01 — Introducing Acuity</div>
          <h1 className="display text-5xl md:text-7xl text-ink-900 leading-[0.95] mb-6">
            Prepare for the GRE
            <br />
            <span className="italic text-accent">with precision.</span>
          </h1>
          <p className="text-lg text-ink-600 max-w-xl leading-relaxed mb-8">
            A focused study environment built around the official ETS test
            structure. Full-length and section-based practice, customizable
            drills, learning modules, and analytics that show you exactly where
            to spend your next study hour.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary">
              Open dashboard <ArrowRight size={14} />
            </Link>
            <Link href="/practice" className="btn-secondary">
              Browse practice tests
            </Link>
          </div>
        </div>
        <div className="md:col-span-4">
          <div className="editorial-card p-6">
            <div className="deco-num mb-3">Test at a glance</div>
            <div className="space-y-3 text-sm">
              <Row label="Total time" value={`${GRE_STRUCTURE.totalTimeMinutes} min`} />
              <Row label="Sections" value="5" />
              <Row label="Verbal questions" value="27 (12 + 15)" />
              <Row label="Quant questions" value="27 (12 + 15)" />
              <Row label="AWA tasks" value="1 Issue essay" />
              <Row label="Scheduled breaks" value="None" />
            </div>
            <p className="text-[11px] text-ink-400 mt-4 leading-snug">
              Per ETS, current shorter GRE format effective Sept 22, 2023.
            </p>
          </div>
        </div>
      </section>

      <div className="accent-rule mb-20" />

      {/* Feature grid */}
      <section className="mb-20">
        <div className="deco-num mb-3">№ 02 — What's inside</div>
        <h2 className="display text-3xl md:text-4xl text-ink-900 mb-12 max-w-2xl">
          Every tool you need, none you don't.
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <FeatureCard
            icon={<Layers size={20} />}
            kicker="A"
            title="Full-length practice"
            body="Complete GRE simulations following the exact ETS section order, question counts, and per-section timing."
            href="/practice/full-test"
          />
          <FeatureCard
            icon={<Target size={20} />}
            kicker="B"
            title="Custom drills"
            body="Build a session by section, topic, difficulty, and question count. Useful for tight, targeted practice."
            href="/practice/custom"
          />
          <FeatureCard
            icon={<BookOpen size={20} />}
            kicker="C"
            title="Learning modules"
            body="Concise lessons on Quant, Verbal, and the Analyze-an-Issue task with worked examples and strategies."
            href="/learn"
          />
          <FeatureCard
            icon={<BarChart3 size={20} />}
            kicker="D"
            title="Honest analytics"
            body="Real metrics from your real attempts — accuracy by topic, weak areas, and pacing — never fabricated."
            href="/analytics"
          />
        </div>
      </section>

      <div className="accent-rule mb-20" />

      {/* Accuracy guarantee */}
      <section className="grid md:grid-cols-12 gap-8 mb-20">
        <div className="md:col-span-5">
          <div className="deco-num mb-3">№ 03 — On accuracy</div>
          <h2 className="display text-3xl md:text-4xl text-ink-900 leading-tight">
            The numbers in this app come from{" "}
            <span className="italic">somewhere real.</span>
          </h2>
        </div>
        <div className="md:col-span-7 space-y-4 text-ink-700 leading-relaxed">
          <p>
            Section structure, scoring scales, percentile tables, and timing all
            come directly from ETS publications. When the official source is
            ambiguous or proprietary — for example, the exact equating algorithm
            ETS uses to convert raw answers into 130–170 scaled scores — this
            app{" "}
            <span className="font-medium text-ink-900">flags the gap</span>{" "}
            rather than fabricating a number.
          </p>
          <p>
            All metrics on your dashboard are derived from your own attempts in
            this app. Nothing is invented to look impressive.
          </p>
        </div>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline border-b border-ink-100 pb-2 last:border-0">
      <span className="text-ink-500 text-xs uppercase tracking-wider">
        {label}
      </span>
      <span className="font-medium text-ink-900 mono text-sm">{value}</span>
    </div>
  );
}

function FeatureCard({
  icon,
  kicker,
  title,
  body,
  href,
}: {
  icon: React.ReactNode;
  kicker: string;
  title: string;
  body: string;
  href: string;
}) {
  return (
    <Link href={href} className="editorial-card p-6 block group">
      <div className="flex items-center justify-between mb-6">
        <div className="text-ink-400">{icon}</div>
        <div className="deco-num">{kicker}</div>
      </div>
      <h3 className="display text-xl text-ink-900 mb-2">{title}</h3>
      <p className="text-sm text-ink-500 leading-relaxed mb-4">{body}</p>
      <div className="flex items-center gap-1 text-xs font-medium text-ink-700 group-hover:text-accent transition-colors">
        Open <ArrowRight size={12} />
      </div>
    </Link>
  );
}
