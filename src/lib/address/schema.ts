import { z } from "zod";
import { nicknameField, type WishErrorCode } from "@/lib/wish/schema";

export type AddressErrorCode =
  | Exclude<WishErrorCode, "wishTooShort" | "wishTooLong">
  | "districtRequired"
  | "sameDistrict";

export type AddressField = "nickname" | "from" | "to";
export type AddressFieldErrors = Partial<
  Record<AddressField, AddressErrorCode>
>;

export type AddressForm = { nickname: string; from: string; to: string };

export type AddressParseResult =
  | { success: true; data: AddressForm }
  | { success: false; errors: AddressFieldErrors };

const FIELDS: ReadonlyArray<AddressField> = ["nickname", "from", "to"];

/**
 * 주소 변경 신고서를 검사한다. 실제 주소는 받지 않고, 지부 안내에 나오는 지역구 중에서만
 * 고르게 한다. 칸마다 첫 번째 오류 코드 하나만 돌려준다.
 */
export function parseAddressForm(
  raw: Record<string, unknown>,
  districtIds: ReadonlyArray<string>,
): AddressParseResult {
  const district = z
    .string({ error: "districtRequired" })
    .refine((id) => districtIds.includes(id), { error: "districtRequired" });
  const schema = z
    .object({ nickname: nicknameField, from: district, to: district })
    .refine((form) => form.from !== form.to, {
      error: "sameDistrict",
      path: ["to"],
    });

  const result = schema.safeParse(raw);
  if (result.success) return { success: true, data: result.data };

  const errors = result.error.issues.reduce<AddressFieldErrors>(
    (acc, issue) => {
      const field = FIELDS.find((name) => name === issue.path[0]) ?? "nickname";
      if (acc[field]) return acc;
      return { ...acc, [field]: issue.message as AddressErrorCode };
    },
    {},
  );
  return { success: false, errors };
}
