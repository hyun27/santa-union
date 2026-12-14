import { describe, expect, it } from "vitest";
import { DIVISIONS, scoreAptitude } from "@/lib/careers/aptitude";

describe("scoreAptitude", () => {
  it("가장 많이 고른 본부가 결과다", () => {
    expect(
      scoreAptitude([
        "reindeer",
        "workshop",
        "reindeer",
        "support",
        "reindeer",
      ]),
    ).toBe("reindeer");
  });

  it("동점이면 DIVISIONS 순서상 앞선 본부가 결과다", () => {
    expect(
      scoreAptitude([
        "support",
        "datacenter",
        "support",
        "datacenter",
        "workshop",
      ]),
    ).toBe("datacenter");
  });

  it("모든 본부가 결과로 나올 수 있다", () => {
    for (const division of DIVISIONS) {
      expect(scoreAptitude(Array(5).fill(division))).toBe(division);
    }
  });

  it("답이 없으면 첫 본부", () => {
    expect(scoreAptitude([])).toBe(DIVISIONS[0]);
  });
});
