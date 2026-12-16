/** 착한아이 지수 질문. messages의 nice.check.questions 순서와 같다 (단위 테스트로 확인). */
export const NICE_QUESTIONS = [
  "gratitude",
  "help",
  "apology",
  "share",
  "care",
  "grit",
  "self",
] as const;

export type NiceQuestion = (typeof NICE_QUESTIONS)[number];
export type NiceAnswer = "often" | "sometimes" | "notYet";
export type NiceAnswers = Partial<Record<NiceQuestion, NiceAnswer>>;
export type NiceGrade = "sparkle" | "cozy" | "growing" | "sprout";

export const NICE_ANSWERS: ReadonlyArray<NiceAnswer> = [
  "often",
  "sometimes",
  "notYet",
];

/** 누구나 착한 마음을 갖고 태어난다는 연합의 기본 입장 */
const BASE_SCORE = 70;
const HONESTY_BONUS = 2;
const MAX_SCORE = 100;
const ANSWER_POINTS: Record<NiceAnswer, number> = {
  often: 4,
  sometimes: 2,
  notYet: 0,
};

/** 높은 등급부터. 지수가 기준 이상이면 그 등급 */
const GRADE_THRESHOLDS: ReadonlyArray<[NiceGrade, number]> = [
  ["sparkle", 95],
  ["cozy", 88],
  ["growing", 80],
];

export type NiceResult = {
  index: number;
  grade: NiceGrade;
  /** '아직이에요'라고 솔직하게 답해서 가산점을 받았는지 */
  honestBonus: boolean;
  /** 내년에 해 볼 일. 모두 '자주'면 없음 */
  weakest: NiceQuestion | undefined;
};

export function gradeFor(index: number): NiceGrade {
  return GRADE_THRESHOLDS.find(([, min]) => index >= min)?.[0] ?? "sprout";
}

export function unansweredCount(answers: NiceAnswers): number {
  return NICE_QUESTIONS.filter((key) => answers[key] === undefined).length;
}

/** 답하지 않은 질문은 '아직이에요'로 본다. 호출 전에 unansweredCount로 막는다. */
export function scoreNice(answers: NiceAnswers): NiceResult {
  const points = NICE_QUESTIONS.map(
    (key) => ANSWER_POINTS[answers[key] ?? "notYet"],
  );
  const honestBonus = NICE_QUESTIONS.some(
    (key) => (answers[key] ?? "notYet") === "notYet",
  );
  const raw = points.reduce((sum, value) => sum + value, 0);
  const index = Math.min(
    MAX_SCORE,
    BASE_SCORE + raw + (honestBonus ? HONESTY_BONUS : 0),
  );

  const lowest = Math.min(...points);
  const weakest =
    lowest === ANSWER_POINTS.often
      ? undefined
      : NICE_QUESTIONS[points.indexOf(lowest)];

  return { index, grade: gradeFor(index), honestBonus, weakest };
}
