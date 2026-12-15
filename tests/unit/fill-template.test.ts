import { describe, expect, it } from "vitest";
import { fillTemplate } from "@/lib/fill-template";

describe("fillTemplate", () => {
  it("{자리}를 값으로 채운다", () => {
    expect(
      fillTemplate("{from}에서 {to}로", { from: "1지구", to: "2지구" }),
    ).toBe("1지구에서 2지구로");
  });

  it("값이 없는 자리는 그대로 둔다", () => {
    expect(fillTemplate("{name} 님, {missing}", { name: "루돌" })).toBe(
      "루돌 님, {missing}",
    );
  });

  it("값에 든 {자리} 모양 글자는 다시 바꾸지 않는다", () => {
    expect(fillTemplate("{a} / {b}", { a: "{b}", b: "B" })).toBe("{b} / B");
  });
});
