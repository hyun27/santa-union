import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";
import {
  gradeFor,
  NICE_QUESTIONS,
  scoreNice,
  unansweredCount,
  type NiceAnswer,
  type NiceAnswers,
} from "@/lib/nice/score";

function allAnswered(answer: NiceAnswer): NiceAnswers {
  return Object.fromEntries(NICE_QUESTIONS.map((key) => [key, answer]));
}

describe("착한아이 지수", () => {
  it("모두 '자주'면 98점, 반짝반짝, 가산점·다음 할 일 없음", () => {
    expect(scoreNice(allAnswered("often"))).toEqual({
      index: 98,
      grade: "sparkle",
      honestBonus: false,
      weakest: undefined,
    });
  });

  it("모두 '아직'이어도 기본 70점에 솔직함 가산점 2점", () => {
    const result = scoreNice(allAnswered("notYet"));
    expect(result.index).toBe(72);
    expect(result.grade).toBe("sprout");
    expect(result.honestBonus).toBe(true);
    expect(result.weakest).toBe("gratitude");
  });

  it("점수가 가장 낮은 첫 항목을 내년에 해 볼 일로 고른다", () => {
    const answers: NiceAnswers = {
      ...allAnswered("often"),
      share: "sometimes",
      grit: "sometimes",
    };
    const result = scoreNice(answers);
    expect(result.index).toBe(94);
    expect(result.grade).toBe("cozy");
    expect(result.weakest).toBe("share");
  });

  it.each([
    [98, "sparkle"],
    [95, "sparkle"],
    [94, "cozy"],
    [88, "cozy"],
    [86, "growing"],
    [80, "growing"],
    [78, "sprout"],
  ] as const)("%i점은 %s 등급", (index, grade) => {
    expect(gradeFor(index)).toBe(grade);
  });

  it("답하지 않은 질문 수를 센다", () => {
    expect(unansweredCount({ gratitude: "often" })).toBe(6);
    expect(unansweredCount(allAnswered("often"))).toBe(0);
  });

  it("문구의 질문 순서·키가 계산 기준과 같다", () => {
    for (const dict of [ko, en]) {
      expect(dict.nice.check.questions.map((q) => q.key)).toEqual([
        ...NICE_QUESTIONS,
      ]);
      expect(Object.keys(dict.nice.result.suggestions)).toEqual([
        ...NICE_QUESTIONS,
      ]);
    }
  });
});
