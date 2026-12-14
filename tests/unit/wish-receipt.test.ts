import { describe, expect, it } from "vitest";
import { createReceiptNumber } from "@/lib/wish/receipt";

describe("createReceiptNumber", () => {
  it("SU-연도-6자리 형식으로 만든다", () => {
    const bytes = Uint8Array.from([0, 1, 2, 3, 4, 31]);
    expect(createReceiptNumber(2026, () => bytes)).toBe("SU-2026-23456Z");
  });

  it("어떤 바이트가 나와도 헷갈리는 문자(0, O, 1, I)는 쓰지 않는다", () => {
    for (let byte = 0; byte < 256; byte++) {
      const code = createReceiptNumber(2026, (size) =>
        new Uint8Array(size).fill(byte),
      );
      expect(code.slice("SU-2026-".length)).toMatch(/^[2-9A-HJ-NP-Z]{6}$/);
    }
  });
});
