import { describe, expect, it } from "vitest";
import { ANNUAL_DELIVERIES, COST_SHARES } from "@/lib/ir/data";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

describe("투자정보 차트 숫자", () => {
  it("비용 비중의 합은 100%이고 문구에 이름이 모두 있다", () => {
    expect(COST_SHARES.reduce((sum, c) => sum + c.share, 0)).toBe(100);
    for (const dict of [ko, en]) {
      expect(Object.keys(dict.ir.costs.labels).sort()).toEqual(
        COST_SHARES.map((c) => c.key).sort(),
      );
    }
  });

  it("배송 실적은 해마다 이어지고 마지막 해가 홈 화면 수치(22억)와 같다", () => {
    const years = ANNUAL_DELIVERIES.map((d) => d.year);
    expect(years).toEqual(years.map((_, i) => years[0] + i));
    expect(ANNUAL_DELIVERIES.at(-1)).toEqual({ year: 2026, value: 22 });
  });
});
