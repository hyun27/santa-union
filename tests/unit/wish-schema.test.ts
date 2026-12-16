import { describe, expect, it } from "vitest";
import { parseNickname, parseWishForm } from "@/lib/wish/schema";

const valid = {
  nickname: "착한어린이",
  wish: "블록 기차 세트를 받고 싶어요!",
  locale: "ko",
};

describe("parseWishForm", () => {
  it("정상 입력은 앞뒤 공백을 정리해 통과시킨다", () => {
    const result = parseWishForm({ ...valid, nickname: "  순록팬  " });
    expect(result).toEqual({
      success: true,
      data: { ...valid, nickname: "순록팬" },
    });
  });

  it("닉네임이 비어 있으면 nicknameRequired", () => {
    expect(parseWishForm({ ...valid, nickname: "   " })).toEqual({
      success: false,
      errors: { nickname: "nicknameRequired" },
    });
  });

  it("닉네임이 20자를 넘으면 nicknameTooLong", () => {
    expect(parseWishForm({ ...valid, nickname: "가".repeat(21) })).toEqual({
      success: false,
      errors: { nickname: "nicknameTooLong" },
    });
  });

  it("소원이 5자 미만이면 wishTooShort", () => {
    expect(parseWishForm({ ...valid, wish: "블록" })).toEqual({
      success: false,
      errors: { wish: "wishTooShort" },
    });
  });

  it("소원이 500자를 넘으면 wishTooLong", () => {
    expect(parseWishForm({ ...valid, wish: "가".repeat(501) })).toEqual({
      success: false,
      errors: { wish: "wishTooLong" },
    });
  });

  it.each([
    "제 번호는 010-1234-5678 이에요",
    "01012345678로 연락주세요",
    "엄마 번호 02 123 4567",
    "santa@example.com 으로 답장 주세요",
  ])("연락처가 들어 있으면 noContactInfo: %s", (wish) => {
    expect(parseWishForm({ ...valid, wish })).toEqual({
      success: false,
      errors: { wish: "noContactInfo" },
    });
  });

  it("닉네임에 연락처가 있어도 noContactInfo", () => {
    expect(parseWishForm({ ...valid, nickname: "kid@mail.com" })).toEqual({
      success: false,
      errors: { nickname: "noContactInfo" },
    });
  });

  it.each(["https://spam.example 방문하세요", "www.spam.example 최고"])(
    "링크가 있으면 noLinks: %s",
    (wish) => {
      expect(parseWishForm({ ...valid, wish })).toEqual({
        success: false,
        errors: { wish: "noLinks" },
      });
    },
  );

  it("숫자가 들어간 평범한 소원은 통과한다", () => {
    const wish = "2026년에는 자전거 1대와 색연필 24색을 받고 싶어요";
    expect(parseWishForm({ ...valid, wish }).success).toBe(true);
  });

  it("두 칸이 모두 틀리면 둘 다 알려준다", () => {
    expect(parseWishForm({ ...valid, nickname: "", wish: "" })).toEqual({
      success: false,
      errors: { nickname: "nicknameRequired", wish: "wishTooShort" },
    });
  });

  it("지원하지 않는 언어나 문자열이 아닌 값은 invalid", () => {
    expect(parseWishForm({ ...valid, locale: "fr" }).success).toBe(false);
    expect(parseWishForm({ ...valid, wish: 123 }).success).toBe(false);
  });
});

describe("parseNickname", () => {
  it("앞뒤 공백을 지운 닉네임을 돌려준다", () => {
    expect(parseNickname("  눈사람 ")).toEqual({
      success: true,
      data: "눈사람",
    });
  });

  it.each([
    ["", "nicknameRequired"],
    ["가".repeat(21), "nicknameTooLong"],
    ["010-1234-5678", "noContactInfo"],
    ["www.example.com", "noLinks"],
    [42, "invalid"],
  ])("%s → %s", (raw, error) => {
    expect(parseNickname(raw)).toEqual({ success: false, error });
  });
});
