import { describe, expect, it } from "vitest";
import { parseAddressForm } from "@/lib/address/schema";

const DISTRICTS = ["0-0-0", "0-0-1", "1-1-0"];

describe("parseAddressForm", () => {
  it("닉네임과 서로 다른 두 지역구가 있으면 통과한다", () => {
    const result = parseAddressForm(
      { nickname: "  이사간어린이 ", from: "0-0-0", to: "1-1-0" },
      DISTRICTS,
    );
    expect(result).toEqual({
      success: true,
      data: { nickname: "이사간어린이", from: "0-0-0", to: "1-1-0" },
    });
  });

  it("지역구를 고르지 않으면 districtRequired", () => {
    const result = parseAddressForm(
      { nickname: "어린이", from: "", to: "0-0-1" },
      DISTRICTS,
    );
    expect(result).toEqual({
      success: false,
      errors: { from: "districtRequired" },
    });
  });

  it("목록에 없는 지역구는 districtRequired", () => {
    const result = parseAddressForm(
      { nickname: "어린이", from: "0-0-0", to: "9-9-9" },
      DISTRICTS,
    );
    expect(result).toEqual({
      success: false,
      errors: { to: "districtRequired" },
    });
  });

  it("이전 지역구와 새 지역구가 같으면 sameDistrict", () => {
    const result = parseAddressForm(
      { nickname: "어린이", from: "0-0-1", to: "0-0-1" },
      DISTRICTS,
    );
    expect(result).toEqual({
      success: false,
      errors: { to: "sameDistrict" },
    });
  });

  it("닉네임은 소원 편지와 같은 규칙으로 검사한다", () => {
    const result = parseAddressForm(
      { nickname: "010-1234-5678", from: "0-0-0", to: "0-0-1" },
      DISTRICTS,
    );
    expect(result).toEqual({
      success: false,
      errors: { nickname: "noContactInfo" },
    });
  });
});
