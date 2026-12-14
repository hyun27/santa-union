import { describe, expect, it } from "vitest";
import { clampLines, wrapText } from "@/lib/wish/wrap-text";

// 글자 하나 = 너비 1
const measure = (text: string) => Array.from(text).length;

describe("wrapText", () => {
  it("띄어쓰기에서 줄을 나눈다", () => {
    expect(wrapText("블록 기차 세트를 받고 싶어요", 9, measure)).toEqual([
      "블록 기차 세트를",
      "받고 싶어요",
    ]);
  });

  it("줄바꿈 문자는 그대로 지키고 빈 줄도 남긴다", () => {
    expect(wrapText("안녕\n\n산타", 10, measure)).toEqual(["안녕", "", "산타"]);
  });

  it("한 줄보다 긴 단어는 글자 단위로 자른다", () => {
    expect(wrapText("가나다라마바사", 3, measure)).toEqual([
      "가나다",
      "라마바",
      "사",
    ]);
  });

  it("연속된 공백은 하나로 본다", () => {
    expect(wrapText("a   b", 10, measure)).toEqual(["a b"]);
  });
});

describe("clampLines", () => {
  it("줄 수가 넘치면 자르고 말줄임표를 붙인다", () => {
    expect(clampLines(["a", "b", "c"], 2)).toEqual(["a", "b…"]);
  });

  it("넘치지 않으면 그대로 둔다", () => {
    expect(clampLines(["a", "b"], 2)).toEqual(["a", "b"]);
  });
});
