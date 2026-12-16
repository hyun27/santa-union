import { z } from "zod";
import { LOCALES } from "@/i18n/config";
import { NICKNAME_MAX, WISH_MAX, WISH_MIN } from "./limits";

export type WishErrorCode =
  | "nicknameRequired"
  | "nicknameTooLong"
  | "wishTooShort"
  | "wishTooLong"
  | "noContactInfo"
  | "noLinks"
  | "invalid";

export type WishField = "nickname" | "wish";
export type WishFieldErrors = Partial<Record<WishField, WishErrorCode>>;

// 아이들도 쓰는 곳이고 접수증 이미지로 공유될 수 있어서 연락처·링크는 받지 않는다
const PHONE_PATTERN = /\d{2,3}[-.\s]?\d{3,4}[-.\s]?\d{4}/;
const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const LINK_PATTERN = /(https?:\/\/|www\.)/i;

const hasContactInfo = (text: string) =>
  PHONE_PATTERN.test(text) || EMAIL_PATTERN.test(text);
const hasLink = (text: string) => LINK_PATTERN.test(text);

const safeText = (field: z.ZodString) =>
  field
    .refine((text) => !hasContactInfo(text), { error: "noContactInfo" })
    .refine((text) => !hasLink(text), { error: "noLinks" });

/** 닉네임 칸. 소원 편지와 주소 변경 신고가 같은 규칙을 쓴다. */
export const nicknameField = safeText(
  z
    .string({ error: "invalid" })
    .trim()
    .min(1, { error: "nicknameRequired" })
    .max(NICKNAME_MAX, { error: "nicknameTooLong" }),
);

const wishFormSchema = z.object({
  nickname: nicknameField,
  wish: safeText(
    z
      .string({ error: "invalid" })
      .trim()
      .min(WISH_MIN, { error: "wishTooShort" })
      .max(WISH_MAX, { error: "wishTooLong" }),
  ),
  locale: z.enum(LOCALES, { error: "invalid" }),
});

export type WishForm = z.infer<typeof wishFormSchema>;

export type ParseResult =
  | { success: true; data: WishForm }
  | { success: false; errors: WishFieldErrors };

/** 폼 입력을 검사한다. 칸마다 첫 번째 오류 코드 하나만 돌려준다. */
export function parseWishForm(raw: Record<string, unknown>): ParseResult {
  const result = wishFormSchema.safeParse(raw);
  if (result.success) return { success: true, data: result.data };

  const errors = result.error.issues.reduce<WishFieldErrors>((acc, issue) => {
    const field = issue.path[0];
    if (field !== "nickname" && field !== "wish") {
      return { ...acc, nickname: acc.nickname ?? "invalid" };
    }
    if (acc[field]) return acc;
    return { ...acc, [field]: issue.message as WishErrorCode };
  }, {});

  return { success: false, errors };
}

export type NicknameErrorCode = Exclude<
  WishErrorCode,
  "wishTooShort" | "wishTooLong"
>;

/** 닉네임 한 칸만 검사한다 (착한아이 지수 조회처럼 닉네임만 받는 곳). */
export function parseNickname(
  raw: unknown,
):
  | { success: true; data: string }
  | { success: false; error: NicknameErrorCode } {
  const result = nicknameField.safeParse(raw);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    error: (result.error.issues[0]?.message ?? "invalid") as NicknameErrorCode,
  };
}
