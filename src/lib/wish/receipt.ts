/** 0/O, 1/I처럼 아이들이 헷갈리기 쉬운 문자를 뺀 32자 */
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const CODE_LENGTH = 6;

export type RandomBytes = (size: number) => Uint8Array;

/** 예: SU-2026-7K3QXA. 접수 창구마다 앞머리(prefix)를 다르게 쓴다. */
export function createReceiptNumber(
  year: number,
  random: RandomBytes,
  prefix = "SU",
): string {
  const code = Array.from(
    random(CODE_LENGTH),
    (byte) => ALPHABET[byte & 31],
  ).join("");
  return `${prefix}-${year}-${code}`;
}
