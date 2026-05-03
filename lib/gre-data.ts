// =============================================================================
// VERIFIED GRE STRUCTURE — Source: ETS Official (ets.org)
// All data current as of the shorter GRE format launched September 22, 2023.
// Last verified: 2026 testing year.
// =============================================================================
//
// SOURCES:
//  - https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html
//  - https://www.ets.org/pdfs/gre/gre-guide-table-1a.pdf  (Interpretive Data)
//  - https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/scoring.html
//  - ETS Press Release, May 31, 2023 (announcing shorter GRE)
//
// =============================================================================

export const GRE_STRUCTURE = {
  // The 1h 58min figure reflects the four scored sections plus the 30-min AWA task.
  // Per ETS, an unidentified unscored section OR an identified research section
  // may also be administered — when present, total seat time will be longer.
  totalTimeMinutes: 118, // 1 hour 58 minutes (scored portion only)
  totalQuestions: 55, // 27 V + 27 Q + 1 AWA task (scored portion only)
  scheduledBreaks: 0, // No scheduled breaks on the shorter GRE
  // ETS: an unidentified unscored section MAY appear (in any order after AWA),
  // OR an identified research section MAY appear at the end. We model only the
  // scored portion in this app — see SCORING_DISCLOSURES.experimentalSection.
  mayIncludeUnscoredSection: true,
  sections: [
    {
      id: "awa",
      name: "Analytical Writing",
      order: 1,
      isFirst: true,
      tasks: [
        {
          id: "issue",
          name: "Analyze an Issue",
          minutes: 30,
          questionCount: 1,
        },
      ],
      scoreScale: { min: 0, max: 6, increment: 0.5 },
      note: "AWA is always the first section. The Argument essay was removed in Sept 2023.",
    },
    {
      id: "verbal",
      name: "Verbal Reasoning",
      order: 2, // Order after AWA can vary; V and Q can appear in any order
      sections: [
        { id: "v1", name: "Verbal Section 1", questions: 12, minutes: 18 },
        { id: "v2", name: "Verbal Section 2", questions: 15, minutes: 23 },
      ],
      totalQuestions: 27,
      totalMinutes: 41,
      scoreScale: { min: 130, max: 170, increment: 1 },
      adaptive: "section-level",
      questionTypes: ["Reading Comprehension", "Text Completion", "Sentence Equivalence"],
    },
    {
      id: "quant",
      name: "Quantitative Reasoning",
      order: 3, // Order after AWA can vary
      sections: [
        { id: "q1", name: "Quant Section 1", questions: 12, minutes: 21 },
        { id: "q2", name: "Quant Section 2", questions: 15, minutes: 26 },
      ],
      totalQuestions: 27,
      totalMinutes: 47,
      scoreScale: { min: 130, max: 170, increment: 1 },
      adaptive: "section-level",
      questionTypes: [
        "Quantitative Comparison",
        "Multiple Choice (single answer)",
        "Multiple Choice (one or more answers)",
        "Numeric Entry",
      ],
      onScreenCalculator: true,
    },
  ],
  scoreReporting: {
    unofficialOnScreen: ["Verbal Reasoning", "Quantitative Reasoning"],
    officialDays: "8–10 days",
    awaDelayed: true, // Essay scored later by human + e-rater
    validityYears: 5,
  },
  retakePolicy: {
    minDaysBetween: 21,
    maxPerRolling12Months: 5,
  },
} as const;

// =============================================================================
// OFFICIAL PERCENTILE TABLE
// Source: ETS Table 1B & 1C — Interpretive Data
// Reference period: July 1, 2021 – June 30, 2024
// (Values represent % of test takers scoring LOWER than the listed score.)
// Note: ETS updates this table annually each July.
// =============================================================================

export const VERBAL_PERCENTILES: Record<number, number> = {
  170: 99, 169: 99, 168: 99, 167: 98, 166: 96, 165: 95, 164: 93, 163: 91,
  162: 89, 161: 86, 160: 84, 159: 80, 158: 77, 157: 73, 156: 70, 155: 65,
  154: 60, 153: 55, 152: 48, 151: 43, 150: 39, 149: 34, 148: 30, 147: 27,
  146: 24, 145: 21, 144: 18, 143: 16, 142: 14, 141: 12, 140: 10, 139: 8,
  138: 6, 137: 5, 136: 4, 135: 3, 134: 2, 133: 2, 132: 1, 131: 1, 130: 0,
};

export const QUANT_PERCENTILES: Record<number, number> = {
  170: 91, 169: 86, 168: 81, 167: 76, 166: 71, 165: 67, 164: 63, 163: 60,
  162: 57, 161: 53, 160: 50, 159: 47, 158: 45, 157: 42, 156: 39, 155: 37,
  154: 34, 153: 31, 152: 29, 151: 26, 150: 24, 149: 21, 148: 19, 147: 17,
  146: 14, 145: 12, 144: 10, 143: 9, 142: 7, 141: 6, 140: 5, 139: 4,
  138: 3, 137: 2, 136: 2, 135: 1, 134: 1, 133: 1, 132: 0, 131: 0, 130: 0,
};

export const AWA_PERCENTILES: Record<string, number> = {
  "6.0": 99, "5.5": 98, "5.0": 93, "4.5": 85, "4.0": 63,
  "3.5": 43, "3.0": 17, "2.5": 8, "2.0": 3, "1.5": 1,
  "1.0": 0, "0.5": 0, "0.0": 0,
};

export const POPULATION_STATS = {
  verbal: { mean: 151.21, sd: 8.31, n: 927349 },
  quant: { mean: 157.58, sd: 9.89, n: 930062 },
  awa: { mean: 3.44, sd: 0.87, n: 925853 },
  // Correlations between measures (ETS, same reference period)
  correlations: {
    verbalQuant: 0.45,
    verbalAwa: 0.49,
    quantAwa: 0.04,
  },
};

export function getVerbalPercentile(score: number): number | null {
  if (score < 130 || score > 170) return null;
  return VERBAL_PERCENTILES[score] ?? null;
}

export function getQuantPercentile(score: number): number | null {
  if (score < 130 || score > 170) return null;
  return QUANT_PERCENTILES[score] ?? null;
}

export function getAwaPercentile(score: number): number | null {
  const key = score.toFixed(1);
  return AWA_PERCENTILES[key] ?? null;
}

// =============================================================================
// IMPORTANT FLAGS — Things this app does NOT compute and should not fake.
// =============================================================================

export const SCORING_DISCLOSURES = {
  scaledScore: `The official GRE uses section-level adaptive scoring: your raw score is converted to a scaled 130–170 score using ETS equating, and the difficulty of your second section depends on performance in the first. ETS does not publish the exact equating formula. This app does not compute scaled 130–170 scores or attempt to predict them.`,
  awaScoring: `The official AWA score is determined by a trained human rater plus the ETS e-rater (a proprietary automated scorer). This app cannot replicate either. Self-evaluation tools here are study aids, not score predictions.`,
  percentileSource: `Percentile data comes from the ETS Interpretive Data table for test takers between July 1, 2021 and June 30, 2024. ETS updates these annually each July; check ets.org for the latest.`,
  noTotalPercentile: `ETS does not publish a percentile rank for the combined Verbal+Quant total (260–340). Only section-level percentiles are official.`,
  experimentalSection: `On the real GRE, ETS may add an unidentified unscored section (or an identified research section at the end) that doesn't count toward your score. This app simulates only the scored portion — your actual test day may run longer.`,
  adaptiveDifficulty: `The official GRE is section-level adaptive: the difficulty of your second Verbal/Quant section depends on your first-section performance. This app does not implement that adaptive logic — practice sections here are fixed.`,
};
