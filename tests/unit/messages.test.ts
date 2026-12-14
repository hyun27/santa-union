import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

/** 중첩된 객체·배열을 "home.hero.title", "about.history.0.year" 같은 키로 펼친다. */
function flatten(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") return { [prefix]: value };
  if (value === null || typeof value !== "object") {
    throw new Error(`${prefix}: 문구는 문자열이어야 합니다`);
  }
  return Object.entries(value).reduce<Record<string, string>>(
    (acc, [key, child]) => ({
      ...acc,
      ...flatten(child, prefix ? `${prefix}.${key}` : key),
    }),
    {},
  );
}

const flatKo = flatten(ko);
const flatEn = flatten(en);

describe("messages", () => {
  it("ko와 en의 문구 키와 목록 개수가 정확히 같다 (번역 누락 방지)", () => {
    expect(Object.keys(flatEn).sort()).toEqual(Object.keys(flatKo).sort());
  });

  it.each([
    ["ko", flatKo],
    ["en", flatEn],
  ])("%s에 비어 있는 문구가 없다", (_locale, flat) => {
    const empty = Object.entries(flat)
      .filter(([, value]) => value.trim() === "")
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });
});
