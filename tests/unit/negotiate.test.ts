import { describe, expect, it } from "vitest";
import { pickLocale } from "@/i18n/negotiate";

describe("pickLocale", () => {
  it("returns ko when the header is missing", () => {
    expect(pickLocale(null)).toBe("ko");
    expect(pickLocale("")).toBe("ko");
  });

  it("picks en for an English browser", () => {
    expect(pickLocale("en-US,en;q=0.9")).toBe("en");
  });

  it("picks ko for a Korean browser", () => {
    expect(pickLocale("ko-KR,ko;q=0.9,en-US;q=0.8")).toBe("ko");
  });

  it("respects quality values over header order", () => {
    expect(pickLocale("ko;q=0.5,en;q=0.9")).toBe("en");
  });

  it("skips unsupported languages and falls back to the next one", () => {
    expect(pickLocale("ja-JP,ja;q=0.9,en;q=0.8")).toBe("en");
  });

  it("returns ko when no language is supported", () => {
    expect(pickLocale("fr-FR,de;q=0.8")).toBe("ko");
  });

  it("ignores languages with q=0", () => {
    expect(pickLocale("en;q=0,ko;q=0.5")).toBe("ko");
  });
});
