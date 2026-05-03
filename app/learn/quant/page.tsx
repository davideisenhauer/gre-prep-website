import Link from "next/link";
import { ArrowRight, Calculator, Sigma, Triangle, BarChart3 } from "lucide-react";

export default function QuantLearnPage() {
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
          <div className="deco-num mt-4 mb-2">Module № 01 · Quantitative Reasoning</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            The four pillars of GRE quant.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            ETS organizes the Quantitative Reasoning measure around four content
            areas: arithmetic, algebra, geometry, and data analysis. The four
            question types — Quantitative Comparison, Multiple Choice (single
            answer), Multiple Choice (one or more answers), and Numeric Entry —
            are drawn from these areas and combined with on-screen calculator
            access for non-trivial computation.
          </p>
        </div>

        <div className="editorial-card p-5 mb-10 disclosure">
          <div className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
            Test mechanics
          </div>
          <p className="text-sm text-ink-700 leading-relaxed">
            Quantitative Reasoning has two sections: 12 questions in 21 minutes,
            then 15 questions in 26 minutes (27 questions, 47 minutes total).
            That's a hair under <span className="mono">1 min 44 sec</span> per
            question on average. The on-screen calculator is basic
            (add/subtract/multiply/divide, square root, parentheses, +/−, MR/MC/M+);
            don't reach for it on questions that are faster by hand.
          </p>
        </div>

        {/* Pillar 1: Arithmetic */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Calculator size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Pillar 01</div>
              <h2 className="display text-2xl text-ink-900">Arithmetic</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">What you'll see</h3>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>· Integer properties: divisibility, remainders, primes, factors, multiples</li>
              <li>· Fractions, decimals, percent — converting between them fluently</li>
              <li>· Ratios and proportions</li>
              <li>· Exponents and roots, including negative and fractional exponents</li>
              <li>· Number lines, absolute value, and ordering</li>
            </ul>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Core strategies</h3>
            <div className="space-y-4 text-sm text-ink-700 leading-relaxed">
              <div>
                <span className="font-medium text-ink-900">Translate percent into a multiplier.</span>{" "}
                A <span className="mono">15%</span> increase is multiplication by{" "}
                <span className="mono">1.15</span>. A <span className="mono">15%</span>{" "}
                decrease is multiplication by <span className="mono">0.85</span>. Two
                successive percent changes multiply, they do not add — a 20% rise then
                a 20% fall is{" "}
                <span className="mono">1.20 × 0.80 = 0.96</span>, a net 4% loss.
              </div>
              <div>
                <span className="font-medium text-ink-900">Use the LCM/GCF only when it saves work.</span>{" "}
                For "every <span className="mono">N</span>th" problems (lights flashing,
                runners on a track), the answer usually involves the LCM. For "largest
                box that fits both," it's the GCF.
              </div>
              <div>
                <span className="font-medium text-ink-900">Remainders are positions on a cycle.</span>{" "}
                If today is Tuesday, what day is it in 100 days? Compute{" "}
                <span className="mono">100 mod 7 = 2</span> → Thursday. Same logic for
                units digits of large powers.
              </div>
            </div>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Worked example</h3>
            <p className="text-sm text-ink-700 mb-3 leading-relaxed">
              <span className="font-medium">Question.</span> A jacket is on sale
              for $84 after a 30% discount. What was the original price?
            </p>
            <div className="border-l-2 border-accent/40 pl-4 text-sm text-ink-700 leading-relaxed space-y-2">
              <div>
                Let <span className="mono">P</span> be the original price. After a
                30% discount, the customer pays 70% of <span className="mono">P</span>.
              </div>
              <div className="mono text-ink-900">0.70 · P = 84</div>
              <div className="mono text-ink-900">P = 84 / 0.70 = 120</div>
              <div>
                <span className="font-medium text-ink-900">Answer: $120.</span> The
                trap here is computing 30% of 84 and adding it back —{" "}
                <span className="mono">84 + 25.20 = 109.20</span> — which is wrong
                because the 30% was taken off a larger number, not off 84.
              </div>
            </div>
          </div>
        </section>

        {/* Pillar 2: Algebra */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Sigma size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Pillar 02</div>
              <h2 className="display text-2xl text-ink-900">Algebra</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">What you'll see</h3>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>· Linear equations and systems</li>
              <li>· Quadratic equations and the three classic factoring patterns</li>
              <li>· Inequalities (and what flips them: multiplying by a negative)</li>
              <li>· Functions, including <span className="mono">f(g(x))</span> composition</li>
              <li>· Word problems: rates, work, mixtures, age, distance</li>
            </ul>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">The three patterns to memorize</h3>
            <div className="space-y-2 text-sm text-ink-700 mono">
              <div>(a + b)² = a² + 2ab + b²</div>
              <div>(a − b)² = a² − 2ab + b²</div>
              <div>(a + b)(a − b) = a² − b²</div>
            </div>
            <p className="text-sm text-ink-600 mt-3 leading-relaxed">
              These three appear constantly. When you see a quadratic on the GRE,
              first check if it factors using one of these before reaching for
              the quadratic formula.
            </p>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Strategy: plug in real numbers</h3>
            <p className="text-sm text-ink-700 leading-relaxed mb-3">
              When choices contain variables, substituting a small concrete number
              often beats algebra. Pick numbers that are easy to compute with but
              avoid <span className="mono">0</span>, <span className="mono">1</span>,
              and numbers already in the problem.
            </p>
            <p className="text-sm text-ink-700 leading-relaxed">
              <span className="font-medium text-ink-900">Example.</span> If{" "}
              <span className="mono">x + y = 10</span>, which of the following must
              equal <span className="mono">2x + 2y</span>? Try{" "}
              <span className="mono">x = 3, y = 7</span>: the expression equals 20.
              Now check each choice with those numbers and eliminate.
            </p>
          </div>
        </section>

        {/* Pillar 3: Geometry */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Triangle size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Pillar 03</div>
              <h2 className="display text-2xl text-ink-900">Geometry</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">What you'll see</h3>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>· Lines, angles, parallel lines cut by a transversal</li>
              <li>· Triangles: angle sum, similar triangles, the special right triangles</li>
              <li>· Polygons, circles (arcs, sectors, inscribed angles)</li>
              <li>· 3D figures: rectangular solids, cylinders</li>
              <li>· Coordinate geometry: slope, distance, midpoint</li>
            </ul>
            <div className="mt-3 text-xs text-ink-500 leading-relaxed border-t border-ink-100 pt-3">
              ETS note: figures on the GRE are not necessarily drawn to scale
              unless the problem says so. Don't measure with your eye — use the
              given values.
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Special right triangles</h3>
            <div className="space-y-3 text-sm text-ink-700">
              <div>
                <span className="font-medium text-ink-900 mono">45-45-90:</span>{" "}
                sides in ratio <span className="mono">1 : 1 : √2</span>. Half a square.
              </div>
              <div>
                <span className="font-medium text-ink-900 mono">30-60-90:</span>{" "}
                sides in ratio <span className="mono">1 : √3 : 2</span>. Half an equilateral triangle.
              </div>
              <div>
                <span className="font-medium text-ink-900">Pythagorean triples:</span>{" "}
                <span className="mono">3-4-5</span>, <span className="mono">5-12-13</span>,{" "}
                <span className="mono">8-15-17</span>, and any multiple (e.g.{" "}
                <span className="mono">6-8-10</span>).
              </div>
            </div>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Circle facts worth memorizing</h3>
            <div className="space-y-2 text-sm text-ink-700 mono">
              <div>Circumference = 2πr</div>
              <div>Area = πr²</div>
              <div>Arc length = (θ / 360) · 2πr</div>
              <div>Sector area = (θ / 360) · πr²</div>
            </div>
          </div>
        </section>

        {/* Pillar 4: Data Analysis */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <BarChart3 size={18} className="text-accent" />
            </div>
            <div>
              <div className="deco-num">Pillar 04</div>
              <h2 className="display text-2xl text-ink-900">Data analysis</h2>
            </div>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">What you'll see</h3>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>· Mean, median, mode, range, standard deviation, quartiles</li>
              <li>· Reading tables, bar/line/pie charts, scatterplots, boxplots</li>
              <li>· Counting (combinations, permutations) and basic probability</li>
              <li>· Normal distribution: the rough 68 / 95 / 99.7 rule</li>
            </ul>
          </div>

          <div className="editorial-card p-6 mb-4">
            <h3 className="font-medium text-ink-900 mb-3">Mean vs. median intuition</h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              The mean is sensitive to outliers; the median isn't. If a small
              dataset has one very large or very small value, the mean shifts
              toward it while the median stays put. On QC questions involving
              salary, home price, or skewed distributions, this distinction is
              almost always the point.
            </p>
          </div>

          <div className="editorial-card p-6">
            <h3 className="font-medium text-ink-900 mb-3">Data Interpretation sets</h3>
            <p className="text-sm text-ink-700 leading-relaxed">
              Each Quant section typically includes one Data Interpretation set
              (a chart or table with two or three questions hanging off it).
              Read the axes and units before the questions — most wrong answers
              come from misreading "thousands" as "millions" or confusing two
              series in a stacked bar chart.
            </p>
          </div>
        </section>

        {/* Question types reference */}
        <section className="mb-12">
          <div className="deco-num mb-2">Reference</div>
          <h2 className="display text-2xl text-ink-900 mb-4">
            Quant question types
          </h2>

          <div className="space-y-3">
            <div className="editorial-card p-5">
              <div className="font-medium text-ink-900 mb-1">Quantitative Comparison</div>
              <p className="text-sm text-ink-700 leading-relaxed">
                You're given Quantity A and Quantity B and must decide whether A
                is greater, B is greater, the two are equal, or the relationship
                cannot be determined from the information given. The four
                answer choices never change — memorize them.
              </p>
            </div>
            <div className="editorial-card p-5">
              <div className="font-medium text-ink-900 mb-1">Multiple Choice — single answer</div>
              <p className="text-sm text-ink-700 leading-relaxed">
                Five choices, exactly one correct. Standard format.
              </p>
            </div>
            <div className="editorial-card p-5">
              <div className="font-medium text-ink-900 mb-1">Multiple Choice — one or more answers</div>
              <p className="text-sm text-ink-700 leading-relaxed">
                Three or more choices, and any number of them may be correct.
                You must select <em>every</em> correct answer to receive credit
                — partial credit is not awarded.
              </p>
            </div>
            <div className="editorial-card p-5">
              <div className="font-medium text-ink-900 mb-1">Numeric Entry</div>
              <p className="text-sm text-ink-700 leading-relaxed">
                Type the answer directly into a box (or two boxes for a
                fraction). No choices to eliminate from, so check your work.
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3 mt-12">
          <Link
            href="/practice/custom"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            Build a quant drill <ArrowRight size={16} />
          </Link>
          <Link
            href="/practice/section"
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            Practice a full quant section
          </Link>
        </div>
      </div>
    </div>
  );
}
