# Acuity — GRE Prep

A polished, accuracy-first GRE General Test prep application. Built with
Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## What's inside

- **Full-length practice test** that simulates the current GRE format
  (effective Sept 22, 2023): 1 AWA Issue task, then four scored sections
  (V1, Q1, V2, Q2).
- **Single-section practice** for any of the four scored sections at the
  exact ETS-published count and time limit.
- **Custom drill builder** — pick a section, count, difficulty, and
  whether to time yourself.
- **Learning modules** for Quant (arithmetic, algebra, geometry, data
  analysis), Verbal (RC, TC, SE), and Analytical Writing (with the
  official ETS rubric paraphrased and original Issue-style prompts).
- **Dashboard, analytics, and review** — every metric is computed from
  your real attempts (stored in `localStorage`), nothing fabricated.
- All ETS percentile data is loaded from the official ETS Interpretive
  Data table (July 2021 – June 2024 reference period).

## Accuracy commitments

This app is built to a strict honesty standard. Specifically, it:

- **Never** displays a fake 130–170 scaled score. ETS section-level
  adaptive equating is proprietary and cannot be replicated honestly.
  We show raw accuracy only.
- **Never** auto-scores AWA essays. Real AWA scoring uses a trained
  human rater + ETS's proprietary e-rater. The app saves your essay and
  provides the official rubric for self-evaluation.
- **Surfaces** facts ETS publishes (per-section question counts, times,
  question types, percentile tables) verbatim from ets.org with
  citation.
- **Flags** every limitation explicitly rather than guessing — see the
  `SCORING_DISCLOSURES` object in `lib/gre-data.ts`.
- **Original** practice questions modeled on the official ETS question
  types. No questions are reproduced from ETS materials.

The footer on every page disclaims any affiliation with ETS and notes
that GRE® is a registered trademark of ETS.

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — accept the defaults and click **Deploy**.

No environment variables are required. All persistence is client-side
(localStorage) so there's no database to provision.

## Project structure

```
app/
  page.tsx                 — landing page
  layout.tsx               — root layout (Nav + footer)
  globals.css              — design tokens + components
  dashboard/page.tsx       — student dashboard
  practice/
    page.tsx               — practice index
    full-test/page.tsx     — full-length simulation
    section/page.tsx       — single-section practice
    custom/page.tsx        — custom drill builder
  learn/
    page.tsx               — learning index
    quant/page.tsx         — quantitative reasoning module
    verbal/page.tsx        — verbal reasoning module
    writing/page.tsx       — analytical writing module
  analytics/page.tsx       — performance analytics
  review/page.tsx          — weak-area + missed-question review
components/
  Nav.tsx                  — sticky navigation
  QuestionRunner.tsx       — shared question runner used by every
                             practice mode (timer, palette, review)
lib/
  gre-data.ts              — verified ETS structure constants,
                             percentile tables, disclosures
  questions.ts             — original GRE-style question bank
  progress.ts              — localStorage progress tracking
public/                    — static assets
tailwind.config.js         — design tokens (warm cream + burnt orange)
next.config.js             — Next.js config (defaults)
```

## Design

Editorial aesthetic: warm cream backgrounds (`#f7f6f2`), burnt orange
accent (`#c9622e`), Fraunces serif for display, Inter Tight for body,
JetBrains Mono for numerics. Subtle paper-grain SVG noise overlay,
decorative `№` numbering, accent rule dividers. No emoji, no rounded-pill
buttons, no generic AI aesthetic.

## Sources

All structural and statistical claims are sourced from ETS:

- [GRE General Test Structure](https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html)
- [GRE Interpretive Data (Table 1A, 1B, 1C)](https://www.ets.org/pdfs/gre/gre-guide-table-1a.pdf)
- [Analytical Writing Scoring](https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html)
- [Score Level Descriptions](https://www.ets.org/gre/score-users/scores/descriptions-guides.html)

Last verified: 2026 testing year.

## License & attribution

All practice questions and learning content in this repository are
original. GRE® is a registered trademark of Educational Testing Service
(ETS); this project is not affiliated with or endorsed by ETS.
