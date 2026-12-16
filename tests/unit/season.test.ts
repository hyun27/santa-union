import { describe, expect, it } from "vitest";
import {
  fromDateKey,
  getSeason,
  isOnOrAfter,
  normalizeDate,
  toDateKey,
} from "@/lib/season/season";

// 월은 0부터 시작 (11 = 12월). 모두 현지 시각.
const at = (y: number, m: number, d: number, h = 12) => new Date(y, m, d, h);

describe("getSeason", () => {
  it("12월 16일은 그해 시즌 접수 중", () => {
    expect(getSeason(at(2026, 11, 16))).toEqual({
      phase: "open",
      year: 2026,
      acceptingYear: 2026,
    });
  });

  it("12월 24일 밤 11시까지는 그해 시즌으로 접수한다", () => {
    expect(getSeason(at(2026, 11, 24, 23))).toEqual({
      phase: "delivering",
      year: 2026,
      acceptingYear: 2026,
    });
  });

  it("12월 25일부터 보내는 편지는 다음 해 시즌", () => {
    expect(getSeason(at(2026, 11, 25, 0))).toEqual({
      phase: "delivering",
      year: 2026,
      acceptingYear: 2027,
    });
  });

  it("12월 26일부터는 배송 완료", () => {
    expect(getSeason(at(2026, 11, 26))).toEqual({
      phase: "closed",
      year: 2026,
      acceptingYear: 2027,
    });
  });

  it("새해 1월 1일은 새 시즌 접수 중", () => {
    expect(getSeason(at(2027, 0, 1, 0))).toEqual({
      phase: "open",
      year: 2027,
      acceptingYear: 2027,
    });
  });
});

describe("날짜 비교", () => {
  it("현지 날짜를 0을 채운 꼴로 만든다", () => {
    expect(toDateKey(at(2027, 0, 2))).toBe("2027-01-02");
  });

  it("점 표기를 하이픈 표기로 맞춘다", () => {
    expect(normalizeDate("2026.12.26")).toBe("2026-12-26");
  });

  it("당일부터 공개한다", () => {
    expect(isOnOrAfter("2026-12-25", "2026.12.26")).toBe(false);
    expect(isOnOrAfter("2026-12-26", "2026.12.26")).toBe(true);
    expect(isOnOrAfter("2027-01-01", "2026-12-26")).toBe(true);
  });
});

describe("fromDateKey", () => {
  it("날짜 문자열을 그날 현지 날짜로 되돌린다", () => {
    expect(toDateKey(fromDateKey("2026-12-26"))).toBe("2026-12-26");
    expect(getSeason(fromDateKey("2026.12.26")).phase).toBe("closed");
  });
});
