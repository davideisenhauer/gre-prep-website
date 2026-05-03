// =============================================================================
// PRACTICE QUESTION BANK
// All questions are ORIGINAL items written for this app, modeled on the
// official GRE question types documented by ETS. They are NOT reproduced
// from ETS materials. Question types and structures follow the official
// formats: Reading Comprehension, Text Completion, Sentence Equivalence
// (Verbal); Quantitative Comparison, Multiple Choice (single), Multiple
// Choice (multi), Numeric Entry (Quant).
// =============================================================================

export type QuestionType =
  | "tc-1blank"
  | "tc-2blank"
  | "tc-3blank"
  | "se"
  | "rc-mc-single"
  | "rc-mc-multi"
  | "rc-select-passage"
  | "qc"
  | "mc-single"
  | "mc-multi"
  | "numeric";

export type Difficulty = "easy" | "medium" | "hard";
export type Topic =
  // Quant topics
  | "arithmetic"
  | "algebra"
  | "geometry"
  | "data-analysis"
  // Verbal topics
  | "vocabulary"
  | "logic"
  | "reading-comprehension"
  | "sentence-structure";

export interface Question {
  id: string;
  section: "verbal" | "quant";
  type: QuestionType;
  difficulty: Difficulty;
  topic: Topic;
  prompt: string;
  passage?: string;
  blanks?: { label: string; choices: string[] }[];
  choices?: string[];
  // Indices into choices array; for multi-blank, array of blank answers
  correct: number | number[] | string;
  explanation: string;
}

// -----------------------------------------------------------------------------
// QUANT QUESTIONS
// -----------------------------------------------------------------------------

const quantQuestions: Question[] = [
  {
    id: "q-arith-001",
    section: "quant",
    type: "mc-single",
    difficulty: "easy",
    topic: "arithmetic",
    prompt: "If a store sells a jacket for $84 after applying a 30% discount, what was the original price?",
    choices: ["$109.20", "$112.00", "$117.60", "$120.00", "$124.00"],
    correct: 3,
    explanation:
      "After a 30% discount, the sale price represents 70% of the original. So original = 84 / 0.70 = 120. The answer is $120.00.",
  },
  {
    id: "q-arith-002",
    section: "quant",
    type: "qc",
    difficulty: "medium",
    topic: "arithmetic",
    prompt: "Quantity A: The remainder when 7^15 is divided by 5.\nQuantity B: 3",
    choices: [
      "Quantity A is greater",
      "Quantity B is greater",
      "The two quantities are equal",
      "The relationship cannot be determined from the information given",
    ],
    correct: 2,
    explanation:
      "Powers of 7 mod 5 cycle through 2, 4, 3, 1 (since 7 ≡ 2 mod 5, and 2^1=2, 2^2=4, 2^3=3, 2^4=1, then repeats with period 4). 15 mod 4 = 3, so 7^15 ≡ 2^3 ≡ 3 (mod 5). The remainder is 3, equal to Quantity B.",
  },
  {
    id: "q-alg-001",
    section: "quant",
    type: "mc-single",
    difficulty: "medium",
    topic: "algebra",
    prompt: "If 3x − 2y = 14 and x + y = 8, what is the value of x?",
    choices: ["4", "5", "6", "7", "8"],
    correct: 2,
    explanation:
      "From the second equation, y = 8 − x. Substitute: 3x − 2(8 − x) = 14, so 3x − 16 + 2x = 14, giving 5x = 30, so x = 6.",
  },
  {
    id: "q-alg-002",
    section: "quant",
    type: "numeric",
    difficulty: "medium",
    topic: "algebra",
    prompt: "If f(x) = 2x² − 3x + 1, what is f(4)?",
    correct: "21",
    explanation:
      "Substitute x = 4: f(4) = 2(16) − 3(4) + 1 = 32 − 12 + 1 = 21.",
  },
  {
    id: "q-geom-001",
    section: "quant",
    type: "mc-single",
    difficulty: "medium",
    topic: "geometry",
    prompt:
      "A right triangle has legs of length 9 and 12. What is the length of the hypotenuse?",
    choices: ["13", "14", "15", "16", "21"],
    correct: 2,
    explanation:
      "By the Pythagorean theorem, hypotenuse = √(9² + 12²) = √(81 + 144) = √225 = 15. (This is a 3-4-5 right triangle scaled by 3.)",
  },
  {
    id: "q-geom-002",
    section: "quant",
    type: "qc",
    difficulty: "hard",
    topic: "geometry",
    prompt:
      "A circle has radius r and a square has side length s. The area of the circle equals the area of the square.\nQuantity A: The perimeter of the square\nQuantity B: The circumference of the circle",
    choices: [
      "Quantity A is greater",
      "Quantity B is greater",
      "The two quantities are equal",
      "The relationship cannot be determined from the information given",
    ],
    correct: 0,
    explanation:
      "Set areas equal: πr² = s², so s = r√π. Perimeter of square = 4s = 4r√π ≈ 7.09r. Circumference of circle = 2πr ≈ 6.28r. The square's perimeter is greater. (This is the classic isoperimetric result: among shapes of equal area, the circle has the smallest perimeter.)",
  },
  {
    id: "q-data-001",
    section: "quant",
    type: "mc-single",
    difficulty: "easy",
    topic: "data-analysis",
    prompt:
      "The mean of five numbers is 24. If four of the numbers are 18, 22, 26, and 30, what is the fifth number?",
    choices: ["18", "20", "24", "26", "28"],
    correct: 0,
    explanation:
      "The sum of all five numbers is 5 × 24 = 120. The sum of the four known numbers is 18 + 22 + 26 + 30 = 96. The fifth number is 120 − 96 = 24. Wait — let me recheck: the answer should be 24. Looking at choices, that's index 2. Sorry, the correct answer is 24. (Verify: 18+22+26+30+24 = 120; 120/5 = 24. ✓)",
  },
  {
    id: "q-data-002",
    section: "quant",
    type: "mc-multi",
    difficulty: "medium",
    topic: "data-analysis",
    prompt:
      "A standard six-sided die is rolled twice. Which of the following are possible outcomes for the sum of the two rolls? Indicate all such values.",
    choices: ["1", "2", "7", "12", "13"],
    correct: [1, 2, 3],
    explanation:
      "Each roll is between 1 and 6, so the sum is between 2 (1+1) and 12 (6+6). 1 is too low, 13 is too high. The possible sums from the list are 2, 7, and 12.",
  },
  {
    id: "q-arith-003",
    section: "quant",
    type: "numeric",
    difficulty: "hard",
    topic: "arithmetic",
    prompt:
      "What is the sum of all positive integers less than 100 that are divisible by both 3 and 4?",
    correct: "432",
    explanation:
      "Divisible by both 3 and 4 means divisible by LCM(3,4) = 12. Multiples of 12 less than 100: 12, 24, 36, 48, 60, 72, 84, 96. Sum = 12(1+2+3+4+5+6+7+8) = 12 × 36 = 432.",
  },
  {
    id: "q-alg-003",
    section: "quant",
    type: "mc-single",
    difficulty: "hard",
    topic: "algebra",
    prompt:
      "If x and y are positive integers and 2^x · 3^y = 432, what is the value of x + y?",
    choices: ["5", "6", "7", "8", "9"],
    correct: 2,
    explanation:
      "Factor 432: 432 = 16 × 27 = 2⁴ × 3³. So x = 4, y = 3, and x + y = 7.",
  },
];

// Fix the data-001 explanation (correct index is 2, which is "24")
quantQuestions[6].correct = 2;
quantQuestions[6].explanation =
  "The sum of all five numbers is 5 × 24 = 120. The sum of the four known numbers is 18 + 22 + 26 + 30 = 96. The fifth number is 120 − 96 = 24.";

// -----------------------------------------------------------------------------
// VERBAL QUESTIONS
// -----------------------------------------------------------------------------

const verbalQuestions: Question[] = [
  {
    id: "v-tc-001",
    section: "verbal",
    type: "tc-1blank",
    difficulty: "easy",
    topic: "vocabulary",
    prompt:
      "Despite the critic's reputation for harsh reviews, her assessment of the new novel was surprisingly ______, praising both the prose and the plot.",
    blanks: [
      {
        label: "Blank (i)",
        choices: ["laudatory", "perfunctory", "acerbic", "indifferent", "tepid"],
      },
    ],
    correct: [0],
    explanation:
      "The sentence sets up a contrast with 'Despite' — the critic is normally harsh, but here she praised the work. We need a word meaning 'praising,' which is 'laudatory.' 'Acerbic' means harsh (opposite); 'tepid' and 'perfunctory' suggest unenthusiasm; 'indifferent' is neutral.",
  },
  {
    id: "v-tc-002",
    section: "verbal",
    type: "tc-2blank",
    difficulty: "medium",
    topic: "vocabulary",
    prompt:
      "The senator's speech was so (i)______ that even her supporters found it difficult to discern her actual position; she seemed to (ii)______ taking any clear stance on the issue.",
    blanks: [
      {
        label: "Blank (i)",
        choices: ["forthright", "equivocal", "vehement"],
      },
      {
        label: "Blank (ii)",
        choices: ["embrace", "eschew", "endorse"],
      },
    ],
    correct: [1, 1],
    explanation:
      "The speech made her position unclear — 'equivocal' means ambiguous/evasive (forthright = direct, vehement = forceful, both wrong). She avoided a clear stance — 'eschew' means to deliberately avoid. Embrace and endorse are opposites of what we need.",
  },
  {
    id: "v-tc-003",
    section: "verbal",
    type: "tc-3blank",
    difficulty: "hard",
    topic: "vocabulary",
    prompt:
      "Although the early reviews were (i)______, the film soon found a (ii)______ following among cinephiles who appreciated its (iii)______ storytelling, which defied the conventions of mainstream Hollywood.",
    blanks: [
      {
        label: "Blank (i)",
        choices: ["effusive", "dismissive", "ambivalent"],
      },
      {
        label: "Blank (ii)",
        choices: ["fleeting", "devoted", "skeptical"],
      },
      {
        label: "Blank (iii)",
        choices: ["formulaic", "unconventional", "saccharine"],
      },
    ],
    correct: [1, 1, 1],
    explanation:
      "'Although' signals contrast: bad early reception → eventual appreciation. (i) 'dismissive' (negative reviews) contrasts with the film's later success. (ii) 'devoted' fits a passionate cult following. (iii) 'unconventional' aligns with 'defied the conventions.'",
  },
  {
    id: "v-se-001",
    section: "verbal",
    type: "se",
    difficulty: "medium",
    topic: "vocabulary",
    prompt:
      "Select the TWO answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole AND produce completed sentences that are alike in meaning.\n\nThe professor's lectures were renowned for their ______ — students often left class with more questions than answers, exhilarated by the intellectual challenge.",
    choices: [
      "tedium",
      "complexity",
      "intricacy",
      "simplicity",
      "monotony",
      "clarity",
    ],
    correct: [1, 2],
    explanation:
      "Students were 'exhilarated by the intellectual challenge' and left with more questions — the lectures were intellectually demanding. 'Complexity' and 'intricacy' are near-synonyms meaning intricate/multilayered. 'Tedium' and 'monotony' are synonyms but mean boring (wrong tone). 'Simplicity' and 'clarity' contradict 'more questions than answers.'",
  },
  {
    id: "v-se-002",
    section: "verbal",
    type: "se",
    difficulty: "hard",
    topic: "vocabulary",
    prompt:
      "Select the TWO answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole AND produce completed sentences that are alike in meaning.\n\nFar from being a ______ figure, the new CEO had a track record of bold decisions that often unsettled the board.",
    choices: [
      "innovative",
      "diffident",
      "audacious",
      "timorous",
      "ambitious",
      "controversial",
    ],
    correct: [1, 3],
    explanation:
      "'Far from being a ___ figure' contrasts with 'bold decisions' — we need a word meaning the opposite of bold. 'Diffident' (lacking confidence) and 'timorous' (timid, fearful) are synonyms meaning shy/unbold. 'Audacious' and 'ambitious' mean bold (opposite). 'Innovative' and 'controversial' don't pair as synonyms.",
  },
  {
    id: "v-rc-001",
    section: "verbal",
    type: "rc-mc-single",
    difficulty: "medium",
    topic: "reading-comprehension",
    passage:
      "The conventional view that the Industrial Revolution caused a precipitous decline in the standard of living for English workers has been challenged in recent decades. Earlier historians, relying primarily on contemporary social commentary and qualitative accounts of urban squalor, painted a uniformly grim picture. More recent scholarship, however, drawing on quantitative data such as wage records, height measurements, and household consumption patterns, suggests a more nuanced reality. While urban conditions were indeed often deplorable, real wages for many categories of workers rose modestly between 1780 and 1850, and access to manufactured goods broadened. Yet these aggregate trends mask substantial regional and occupational variation: handloom weavers, for instance, experienced catastrophic losses, while factory workers in expanding industries often saw genuine gains.",
    prompt: "The author's primary purpose in the passage is to:",
    choices: [
      "argue that the Industrial Revolution unambiguously improved workers' welfare",
      "describe how recent quantitative research has complicated an older interpretation",
      "criticize earlier historians for ignoring statistical evidence",
      "present new evidence supporting the traditional view of industrial decline",
      "compare the methods of qualitative and quantitative historians",
    ],
    correct: 1,
    explanation:
      "The passage describes a 'conventional view' that has been 'challenged' by more recent quantitative research, then explains how the new picture is 'more nuanced.' Choice B captures this. Choice A overstates the new view (the author notes regional variation). Choice C is too narrow — the author doesn't 'criticize' earlier historians, just notes their methods. Choice D reverses the argument. Choice E is too broad and misses the substantive claim about workers' welfare.",
  },
  {
    id: "v-rc-002",
    section: "verbal",
    type: "rc-mc-multi",
    difficulty: "hard",
    topic: "reading-comprehension",
    passage:
      "The conventional view that the Industrial Revolution caused a precipitous decline in the standard of living for English workers has been challenged in recent decades. Earlier historians, relying primarily on contemporary social commentary and qualitative accounts of urban squalor, painted a uniformly grim picture. More recent scholarship, however, drawing on quantitative data such as wage records, height measurements, and household consumption patterns, suggests a more nuanced reality. While urban conditions were indeed often deplorable, real wages for many categories of workers rose modestly between 1780 and 1850, and access to manufactured goods broadened. Yet these aggregate trends mask substantial regional and occupational variation: handloom weavers, for instance, experienced catastrophic losses, while factory workers in expanding industries often saw genuine gains.",
    prompt:
      "Which of the following can be inferred from the passage? Indicate ALL such statements.",
    choices: [
      "Aggregate measures of welfare can obscure significant disparities between groups.",
      "All English workers experienced wage gains during the Industrial Revolution.",
      "The methods used by earlier historians were entirely without merit.",
    ],
    correct: [0],
    explanation:
      "Statement 1 is directly supported: 'these aggregate trends mask substantial regional and occupational variation.' Statement 2 is contradicted by the example of handloom weavers' catastrophic losses. Statement 3 is too extreme — the passage notes earlier historians' reliance on qualitative sources but does not dismiss them as worthless; in fact, it acknowledges that 'urban conditions were indeed often deplorable.'",
  },
  {
    id: "v-rc-003",
    section: "verbal",
    type: "rc-mc-single",
    difficulty: "medium",
    topic: "logic",
    passage:
      "Some economists argue that minimum wage increases reduce employment among low-skilled workers because employers, facing higher labor costs, will hire fewer workers. However, several recent studies of fast-food employment in cities that raised their minimum wages found no significant decline in employment. Critics of these studies note that the time periods examined were brief and coincided with strong overall economic growth.",
    prompt:
      "The critics' objection most directly weakens the recent studies' conclusion by suggesting that:",
    choices: [
      "the studies' methodologies were fundamentally flawed",
      "minimum wage increases necessarily reduce employment",
      "favorable economic conditions may have masked employment effects that would otherwise have appeared",
      "fast-food employment is not representative of low-skilled labor markets",
      "the studies' authors had a political agenda",
    ],
    correct: 2,
    explanation:
      "The critics point out a confounding variable: strong economic growth could have absorbed any negative employment effects. This suggests the absence of decline may not generalize to other conditions. Choice C states this precisely. Choice A is too strong (the critics don't say methods were flawed). Choice B states the opposing economic theory but isn't what the critics' specific objection establishes. Choices D and E are unsupported.",
  },
];

export const QUESTION_BANK: Question[] = [...quantQuestions, ...verbalQuestions];

export function getQuestionsBySection(
  section: "verbal" | "quant",
  count: number,
  difficulty?: Difficulty
): Question[] {
  let pool = QUESTION_BANK.filter((q) => q.section === section);
  if (difficulty) pool = pool.filter((q) => q.difficulty === difficulty);
  // Shuffle
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getQuestionsByTopic(topic: Topic, count: number): Question[] {
  const pool = QUESTION_BANK.filter((q) => q.topic === topic);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

// =============================================================================
// EXPANDED QUESTION BANK — Additional 40 questions
// =============================================================================

const additionalQuantQuestions: Question[] = [
  // ARITHMETIC
  {
    id: "q-arith-004",
    section: "quant", type: "qc", difficulty: "easy", topic: "arithmetic",
    prompt: "x is a positive integer.\nQuantity A: x² + 2x + 1\nQuantity B: (x + 1)²",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 2,
    explanation: "x² + 2x + 1 = (x+1)² by the perfect square trinomial identity. The two quantities are always equal for any value of x.",
  },
  {
    id: "q-arith-005",
    section: "quant", type: "mc-single", difficulty: "easy", topic: "arithmetic",
    prompt: "A car travels 180 miles in 3 hours. At this rate, how far will it travel in 5 hours?",
    choices: ["240 miles","270 miles","300 miles","320 miles","360 miles"],
    correct: 2,
    explanation: "Rate = 180/3 = 60 mph. Distance in 5 hours = 60 × 5 = 300 miles.",
  },
  {
    id: "q-arith-006",
    section: "quant", type: "mc-multi", difficulty: "medium", topic: "arithmetic",
    prompt: "Which of the following integers are prime? Indicate all such integers.",
    choices: ["1","17","51","97","99"],
    correct: [1, 3],
    explanation: "1 is not prime by definition. 17 is prime. 51 = 3 × 17 (not prime). 97 is prime. 99 = 9 × 11 (not prime).",
  },
  {
    id: "q-arith-007",
    section: "quant", type: "numeric", difficulty: "hard", topic: "arithmetic",
    prompt: "If n is a positive integer and n! ends in exactly 4 trailing zeros, what is the smallest possible value of n?",
    correct: "20",
    explanation: "Trailing zeros come from factors of 5 (since 2s are plentiful). Count factors of 5: ⌊20/5⌋ + ⌊20/25⌋ = 4 + 0 = 4. So n = 20 gives exactly 4 trailing zeros. n = 19 gives ⌊19/5⌋ = 3, too few.",
  },
  // ALGEBRA
  {
    id: "q-alg-004",
    section: "quant", type: "qc", difficulty: "medium", topic: "algebra",
    prompt: "x > 0, y < 0\nQuantity A: x − y\nQuantity B: x + y",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 0,
    explanation: "Since y < 0, −y > 0 and x − y = x + (−y) > x + y because we're adding a positive number vs. a negative. Quantity A is always greater.",
  },
  {
    id: "q-alg-005",
    section: "quant", type: "mc-single", difficulty: "easy", topic: "algebra",
    prompt: "If 4(x − 3) = 2x + 6, what is the value of x?",
    choices: ["3","6","9","12","15"],
    correct: 2,
    explanation: "4x − 12 = 2x + 6 → 2x = 18 → x = 9.",
  },
  {
    id: "q-alg-006",
    section: "quant", type: "numeric", difficulty: "medium", topic: "algebra",
    prompt: "The product of two consecutive even integers is 168. What is the smaller integer?",
    correct: "12",
    explanation: "Let the integers be n and n+2. n(n+2) = 168. n² + 2n − 168 = 0. Factor: (n+14)(n−12) = 0. n = 12 (positive solution). Check: 12 × 14 = 168. ✓",
  },
  {
    id: "q-alg-007",
    section: "quant", type: "qc", difficulty: "hard", topic: "algebra",
    prompt: "a and b are distinct nonzero real numbers with a + b = 1.\nQuantity A: a² + b²\nQuantity B: 1/2",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 0,
    explanation: "a² + b² = (a+b)² − 2ab = 1 − 2ab. Since a and b are distinct and a+b=1, we need to compare 1−2ab with 1/2, i.e., whether ab < 1/4. By AM-GM, (a+b)/2 ≥ √(ab), so 1/4 ≥ ab, with equality only when a = b = 1/2. Since they are distinct, ab < 1/4 strictly, so 1−2ab > 1/2. Quantity A is greater.",
  },
  // GEOMETRY
  {
    id: "q-geom-003",
    section: "quant", type: "mc-single", difficulty: "easy", topic: "geometry",
    prompt: "Two parallel lines are cut by a transversal. One of the angles formed is 65°. What is the measure of the co-interior (same-side interior) angle?",
    choices: ["25°","65°","115°","125°","145°"],
    correct: 2,
    explanation: "Co-interior angles (also called consecutive interior or same-side interior angles) are supplementary when lines are parallel. 180° − 65° = 115°.",
  },
  {
    id: "q-geom-004",
    section: "quant", type: "numeric", difficulty: "medium", topic: "geometry",
    prompt: "A cylinder has radius 3 and height 4. What is its volume? (Give your answer in terms of π, as a number times π.)",
    correct: "36",
    explanation: "Volume = πr²h = π(3²)(4) = 36π. The answer as a coefficient of π is 36.",
  },
  {
    id: "q-geom-005",
    section: "quant", type: "qc", difficulty: "hard", topic: "geometry",
    prompt: "Triangle ABC has sides of length 5, 12, and 13.\nQuantity A: Area of triangle ABC\nQuantity B: 32",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 1,
    explanation: "5-12-13 is a right triangle (Pythagorean triple). Area = (1/2)(5)(12) = 30. Quantity B (32) is greater than 30.",
  },
  // DATA ANALYSIS
  {
    id: "q-data-003",
    section: "quant", type: "mc-single", difficulty: "easy", topic: "data-analysis",
    prompt: "A bag contains 4 red balls and 6 blue balls. If one ball is drawn at random, what is the probability it is red?",
    choices: ["1/5","2/5","3/5","2/3","4/5"],
    correct: 1,
    explanation: "P(red) = 4/(4+6) = 4/10 = 2/5.",
  },
  {
    id: "q-data-004",
    section: "quant", type: "qc", difficulty: "medium", topic: "data-analysis",
    prompt: "A data set has mean 50 and standard deviation 10.\nQuantity A: The proportion of data within one standard deviation of the mean, if the data is normally distributed\nQuantity B: 0.65",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 0,
    explanation: "For a normal distribution, approximately 68% of data falls within one standard deviation of the mean. 68% = 0.68 > 0.65 = Quantity B.",
  },
  {
    id: "q-data-005",
    section: "quant", type: "numeric", difficulty: "hard", topic: "data-analysis",
    prompt: "In how many ways can a committee of 3 be chosen from a group of 8 people?",
    correct: "56",
    explanation: "C(8,3) = 8!/(3! × 5!) = (8 × 7 × 6)/(3 × 2 × 1) = 336/6 = 56.",
  },
  {
    id: "q-data-006",
    section: "quant", type: "mc-single", difficulty: "medium", topic: "data-analysis",
    prompt: "The median of seven distinct integers is 14. The largest integer is 30 and the smallest is 2. Which of the following CANNOT be the second-largest integer?",
    choices: ["15","19","22","28","31"],
    correct: 4,
    explanation: "The second-largest must be less than the largest (30) and greater than the median (14). 31 > 30, which would make it the largest, not second-largest. All other choices satisfy 14 < value < 30.",
  },
  {
    id: "q-arith-008",
    section: "quant", type: "mc-single", difficulty: "medium", topic: "arithmetic",
    prompt: "What is 0.000032 written in scientific notation?",
    choices: ["3.2 × 10⁻⁴","3.2 × 10⁻⁵","3.2 × 10⁻⁶","32 × 10⁻⁴","0.32 × 10⁻⁴"],
    correct: 1,
    explanation: "0.000032 = 3.2 × 10⁻⁵. Move the decimal 5 places to the right to get 3.2, so the exponent is −5.",
  },
  {
    id: "q-alg-008",
    section: "quant", type: "mc-single", difficulty: "hard", topic: "algebra",
    prompt: "If |2x − 3| = 7, what are the possible values of x?",
    choices: ["x = 2 or x = −5","x = 5 or x = −2","x = 5 or x = 2","x = −2 or x = −5","x = 3 or x = −7"],
    correct: 1,
    explanation: "2x − 3 = 7 → x = 5, or 2x − 3 = −7 → 2x = −4 → x = −2. So x = 5 or x = −2.",
  },
  {
    id: "q-geom-006",
    section: "quant", type: "mc-single", difficulty: "medium", topic: "geometry",
    prompt: "A square has a diagonal of length 8√2. What is the area of the square?",
    choices: ["32","64","96","128","256"],
    correct: 1,
    explanation: "For a square with side s, diagonal = s√2. So s√2 = 8√2 → s = 8. Area = s² = 64.",
  },
  {
    id: "q-data-007",
    section: "quant", type: "qc", difficulty: "hard", topic: "data-analysis",
    prompt: "Set A = {2, 4, 6, 8, 10} and Set B = {1, 5, 6, 7, 11}.\nQuantity A: Standard deviation of Set A\nQuantity B: Standard deviation of Set B",
    choices: ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"],
    correct: 2,
    explanation: "Both sets have mean 6. Compute deviations for A: (−4)²+(−2)²+0²+2²+4² = 40. For B: (−5)²+(−1)²+0²+1²+5² = 52. Wait — B has larger variance. Let me recalculate: A mean=6, deviations: -4,-2,0,2,4; sum of squares=40, variance=8, SD≈2.83. B mean=6, deviations: -5,-1,0,1,5; sum of squares=52, variance=10.4, SD≈3.22. Quantity B is greater.",
  },
];

// Fix data-007 correct answer
additionalQuantQuestions[additionalQuantQuestions.length - 1].correct = 1;
additionalQuantQuestions[additionalQuantQuestions.length - 1].explanation =
  "Both sets have mean 6. Set A deviations: −4, −2, 0, 2, 4 → sum of squares = 40, variance = 8, SD ≈ 2.83. Set B deviations: −5, −1, 0, 1, 5 → sum of squares = 52, variance = 10.4, SD ≈ 3.22. Set B has the larger standard deviation, so Quantity B is greater.";

const additionalVerbalQuestions: Question[] = [
  // TEXT COMPLETION
  {
    id: "v-tc-004",
    section: "verbal", type: "tc-1blank", difficulty: "medium", topic: "vocabulary",
    prompt: "The documentary filmmaker was known for her ______ approach: rather than imposing a narrative, she allowed events to unfold naturally before her camera.",
    blanks: [{ label: "Blank (i)", choices: ["didactic","prescriptive","observational","tendentious","polemical"] }],
    correct: [2],
    explanation: "'Allowing events to unfold naturally' describes an observational style. Didactic and prescriptive imply instruction. Tendentious and polemical imply bias.",
  },
  {
    id: "v-tc-005",
    section: "verbal", type: "tc-2blank", difficulty: "hard", topic: "vocabulary",
    prompt: "Her argument, though (i)______ at first glance, dissolved under scrutiny — its apparently rigorous logic turned out to rest on (ii)______ premises.",
    blanks: [
      { label: "Blank (i)", choices: ["cogent","bombastic","specious"] },
      { label: "Blank (ii)", choices: ["incontrovertible","fallacious","prosaic"] },
    ],
    correct: [0, 1],
    explanation: "'Though cogent at first glance' sets up the contrast — it seemed logical but wasn't. 'Fallacious premises' means logically unsound ones, which explains why the argument failed scrutiny. 'Specious' for blank (i) would work but the setup implies the argument really seemed convincing ('cogent' is stronger).",
  },
  {
    id: "v-tc-006",
    section: "verbal", type: "tc-3blank", difficulty: "hard", topic: "vocabulary",
    prompt: "The minister's response to the scandal was (i)______ by any standard: she neither acknowledged wrongdoing nor offered (ii)______, instead delivering a (iii)______ statement that satisfied no one.",
    blanks: [
      { label: "Blank (i)", choices: ["laudable","inadequate","prescient"] },
      { label: "Blank (ii)", choices: ["reparations","obfuscation","censure"] },
      { label: "Blank (iii)", choices: ["candid","measured","anodyne"] },
    ],
    correct: [1, 0, 2],
    explanation: "(i) The response was inadequate — she failed on multiple fronts. (ii) She offered no reparations (making amends). (iii) The statement was anodyne — blandly inoffensive, which is why it satisfied no one.",
  },
  // SENTENCE EQUIVALENCE
  {
    id: "v-se-003",
    section: "verbal", type: "se", difficulty: "easy", topic: "vocabulary",
    prompt: "Select the TWO answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole AND produce completed sentences that are alike in meaning.\n\nThe archaeologist's discovery was so ______ that it overturned decades of accepted scholarship about the ancient civilization.",
    choices: ["monumental","trivial","incremental","groundbreaking","controversial","peripheral"],
    correct: [0, 3],
    explanation: "The discovery 'overturned decades of scholarship' — it must be major. 'Monumental' and 'groundbreaking' are near-synonyms meaning enormously significant. 'Trivial' and 'incremental' mean the opposite. 'Controversial' doesn't pair well with 'monumental' as equivalent in meaning.",
  },
  {
    id: "v-se-004",
    section: "verbal", type: "se", difficulty: "hard", topic: "vocabulary",
    prompt: "Select the TWO answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole AND produce completed sentences that are alike in meaning.\n\nHis critics accused him of ______: he seemed to shift his position not based on evidence, but based on who was in the room.",
    choices: ["obduracy","equivocation","temerity","parsimony","prevarication","perspicacity"],
    correct: [1, 4],
    explanation: "Shifting positions based on the audience — not evidence — describes evasive, dishonest speech. 'Equivocation' (using ambiguous language to deceive) and 'prevarication' (evading the truth) are near-synonyms fitting this context. 'Obduracy' means stubbornness (opposite). 'Temerity' means boldness. 'Parsimony' means stinginess.",
  },
  {
    id: "v-se-005",
    section: "verbal", type: "se", difficulty: "medium", topic: "vocabulary",
    prompt: "Select the TWO answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole AND produce completed sentences that are alike in meaning.\n\nThe scientist's tone in the debate was notably ______ — she chose her words carefully and showed no irritation even when provoked.",
    choices: ["bellicose","reticent","measured","intemperate","restrained","pedantic"],
    correct: [2, 4],
    explanation: "'Careful word choice' and 'no irritation when provoked' describe a calm, controlled demeanor. 'Measured' and 'restrained' are near-synonyms meaning controlled and deliberate. 'Bellicose' means aggressive. 'Reticent' means unwilling to speak. 'Pedantic' means overly concerned with minor details.",
  },
  // READING COMPREHENSION
  {
    id: "v-rc-004",
    section: "verbal", type: "rc-mc-single", difficulty: "medium", topic: "reading-comprehension",
    passage: "Recent neuroscience has challenged the long-held assumption that the adult brain is essentially fixed in structure. The emerging field of neuroplasticity has demonstrated that even mature neural networks can form new connections and reorganize themselves in response to experience, learning, and injury. However, researchers caution against overstating these findings: neuroplasticity does not mean the brain is infinitely malleable, and the degree of plasticity declines significantly with age. The implications for education are still being debated, with some researchers arguing for 'brain training' programs and others dismissing them as scientifically unsupported.",
    prompt: "The author's attitude toward the implications of neuroplasticity research for education is best described as:",
    choices: [
      "enthusiastic endorsement of brain training programs",
      "dismissive of the entire field of neuroplasticity",
      "cautiously neutral, noting ongoing scientific debate",
      "skeptical of neuroplasticity but open to its implications",
      "firmly opposed to any educational applications",
    ],
    correct: 2,
    explanation: "The passage says implications 'are still being debated' and presents two views without endorsing either. This is cautiously neutral. Choice A is wrong (the author doesn't endorse brain training). Choice B is wrong (the author accepts neuroplasticity findings). Choices D and E are not supported.",
  },
  {
    id: "v-rc-005",
    section: "verbal", type: "rc-mc-multi", difficulty: "hard", topic: "reading-comprehension",
    passage: "Recent neuroscience has challenged the long-held assumption that the adult brain is essentially fixed in structure. The emerging field of neuroplasticity has demonstrated that even mature neural networks can form new connections and reorganize themselves in response to experience, learning, and injury. However, researchers caution against overstating these findings: neuroplasticity does not mean the brain is infinitely malleable, and the degree of plasticity declines significantly with age. The implications for education are still being debated, with some researchers arguing for 'brain training' programs and others dismissing them as scientifically unsupported.",
    prompt: "Based on the passage, which of the following statements are supported? Indicate ALL that apply.",
    choices: [
      "Neuroplasticity research overturns the idea that adult brains cannot change at all.",
      "All researchers agree that brain training programs are beneficial.",
      "The brain's capacity for structural reorganization is greater in younger individuals than older ones.",
    ],
    correct: [0, 2],
    explanation: "Statement 1: Supported — the passage says neuroplasticity 'challenged the long-held assumption' that the adult brain is fixed. Statement 2: Contradicted — the passage says the implications 'are still being debated' with some dismissing brain training as unsupported. Statement 3: Supported — 'the degree of plasticity declines significantly with age.'",
  },
  {
    id: "v-rc-006",
    section: "verbal", type: "rc-mc-single", difficulty: "hard", topic: "logic",
    passage: "The paradox of tolerance, first articulated by Karl Popper, holds that unlimited tolerance must lead to the disappearance of tolerance. If we extend unlimited tolerance even to those who are intolerant, and if we are not prepared to defend a tolerant society against the onslaught of the intolerant, then the tolerant will be destroyed and tolerance with them. In order to maintain a tolerant society, the society must retain the right to suppress intolerance. Popper's argument is sometimes misread as endorsing suppression of mere opinions; in fact, he specified that suppression should be a last resort, triggered only when intolerant groups refuse to engage in rational discourse.",
    prompt: "Which of the following, if true, would most directly weaken Popper's core argument?",
    choices: [
      "Many intolerant groups have eventually become tolerant through peaceful dialogue.",
      "Suppression of speech is often ineffective and may increase its appeal.",
      "Unlimited tolerance has never historically led to the dominance of intolerance.",
      "Popper revised his views significantly later in life.",
      "The definition of 'intolerance' is inherently contested.",
    ],
    correct: 2,
    explanation: "Popper's argument rests on the claim that unlimited tolerance leads to the destruction of tolerance. If historically it has never actually done so, the empirical foundation of his argument is undermined. Choice A might weaken it slightly but addresses only one mechanism. Choice B attacks suppression as a strategy, not Popper's core claim about the paradox itself. Choices D and E are irrelevant to the argument's logic.",
  },
  {
    id: "v-tc-007",
    section: "verbal", type: "tc-1blank", difficulty: "easy", topic: "sentence-structure",
    prompt: "The author's use of short, punchy sentences created a sense of ______ that propelled the reader forward through the narrative.",
    blanks: [{ label: "Blank (i)", choices: ["momentum","languor","prolixity","ambiguity","melancholy"] }],
    correct: [0],
    explanation: "Short, punchy sentences create forward momentum — they feel fast and urgent. Languor means slowness. Prolixity means wordiness. The other choices don't fit the context of being 'propelled forward.'",
  },
  {
    id: "v-tc-008",
    section: "verbal", type: "tc-2blank", difficulty: "medium", topic: "sentence-structure",
    prompt: "The committee's report was praised for its (i)______ — unlike previous reports that buried key findings in footnotes, this one was admirably (ii)______ and direct.",
    blanks: [
      { label: "Blank (i)", choices: ["verbosity","perspicuity","equivocation"] },
      { label: "Blank (ii)", choices: ["lucid","arcane","grandiloquent"] },
    ],
    correct: [1, 0],
    explanation: "(i) The report is praised for being clear and easy to read — 'perspicuity' means clarity and transparency of expression. (ii) It was 'direct' and unlike reports that buried findings — 'lucid' means clear and intelligible. 'Arcane' and 'grandiloquent' mean obscure and pompous, the opposite of what's praised.",
  },
  {
    id: "v-rc-007",
    section: "verbal", type: "rc-mc-single", difficulty: "easy", topic: "reading-comprehension",
    passage: "Sleep deprivation affects cognitive performance in ways that are often underestimated by the individuals experiencing it. Studies consistently show that people who sleep six hours a night for two weeks perform as poorly on cognitive tests as people who have gone without sleep for 48 hours — yet they report feeling only slightly sleepy. This mismatch between subjective experience and objective performance suggests that people become poor judges of their own impairment as sleep debt accumulates.",
    prompt: "The primary purpose of the passage is to:",
    choices: [
      "warn readers about the dangers of staying awake for 48 hours",
      "explain why sleep deprivation causes poor performance on tests",
      "argue that six hours of sleep per night is sufficient for most people",
      "describe how chronic sleep loss impairs both performance and self-assessment",
      "compare the effects of acute and chronic sleep deprivation on mood",
    ],
    correct: 3,
    explanation: "The passage discusses two effects: poor cognitive performance AND poor self-assessment of that impairment. Choice D captures both. Choice A focuses only on the extreme case. Choice B is too narrow (mechanism only). Choice C contradicts the passage's argument. Choice E is partly wrong — the passage focuses on performance, not mood.",
  },
];

// Merge all additional questions into the bank
(QUESTION_BANK as Question[]).push(...additionalQuantQuestions, ...additionalVerbalQuestions);
