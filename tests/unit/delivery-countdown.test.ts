import { describe, expect, it } from "vitest";
import { getDeliveryStatus } from "@/lib/delivery-countdown";

// 월은 0부터 시작 (11 = 12월). 모두 사용자 현지 시각 기준.
const at = (y: number, m: number, d: number, h = 12) => new Date(y, m, d, h);

describe("getDeliveryStatus", () => {
  it("12월 14일이면 D-10", () => {
    expect(getDeliveryStatus(at(2026, 11, 14))).toEqual({
      phase: "before",
      days: 10,
    });
  });

  it("12월 23일 밤 11시여도 D-1", () => {
    expect(getDeliveryStatus(at(2026, 11, 23, 23))).toEqual({
      phase: "before",
      days: 1,
    });
  });

  it("12월 24일 0시부터 배송 중", () => {
    expect(getDeliveryStatus(at(2026, 11, 24, 0))).toEqual({ phase: "live" });
  });

  it("12월 25일도 배송 중", () => {
    expect(getDeliveryStatus(at(2026, 11, 25, 23))).toEqual({ phase: "live" });
  });

  it("12월 26일이면 내년 12월 24일까지 카운트", () => {
    expect(getDeliveryStatus(at(2026, 11, 26))).toEqual({
      phase: "before",
      days: 363,
    });
  });

  it("연초에도 올해 12월 24일까지 카운트", () => {
    expect(getDeliveryStatus(at(2027, 0, 1))).toEqual({
      phase: "before",
      days: 357,
    });
  });

  it("윤년(2028)의 2월 29일을 포함해 계산", () => {
    expect(getDeliveryStatus(at(2028, 0, 1))).toEqual({
      phase: "before",
      days: 358,
    });
  });
});
