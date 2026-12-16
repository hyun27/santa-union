/**
 * 배송 시즌 계산. 모두 방문자 기기의 현지 날짜 기준이다.
 *
 * - open: 1월 1일 ~ 12월 23일. 그해 시즌 소원 편지를 받는다.
 * - delivering: 12월 24~25일. 24일 밤 11시 59분까지는 그해 시즌으로 접수하고,
 *   25일부터 들어오는 편지는 다음 해 시즌으로 넘긴다.
 * - closed: 12월 26~31일. 그해 배송은 끝났고 다음 해 시즌을 접수 중이다.
 */
export const DECEMBER = 11;
export const DELIVERY_START_DAY = 24;
export const DELIVERY_END_DAY = 25;

export type SeasonPhase = "open" | "delivering" | "closed";

export interface Season {
  phase: SeasonPhase;
  /** 지금 준비 중이거나 막 배송을 마친 시즌 */
  year: number;
  /** 지금 보내는 소원 편지가 들어가는 시즌 */
  acceptingYear: number;
}

export function getSeason(now: Date): Season {
  const year = now.getFullYear();
  const inDecember = now.getMonth() === DECEMBER;
  const day = now.getDate();

  const phase: SeasonPhase =
    !inDecember || day < DELIVERY_START_DAY
      ? "open"
      : day <= DELIVERY_END_DAY
        ? "delivering"
        : "closed";
  const isPastDeadline = inDecember && day > DELIVERY_START_DAY;

  return { phase, year, acceptingYear: isPastDeadline ? year + 1 : year };
}

/** 현지 날짜를 "2026-12-26" 꼴로. 콘텐츠의 날짜와 문자열로 비교할 수 있다. */
export function toDateKey(now: Date): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** "2026.12.26"과 "2026-12-26"을 같은 꼴로 맞춘다. */
export function normalizeDate(date: string): string {
  return date.replaceAll(".", "-");
}

/** 그 날짜가 되었으면(당일 포함) true */
export function isOnOrAfter(today: string, date: string): boolean {
  return normalizeDate(today) >= normalizeDate(date);
}

/** "2026-12-26" → 그날 현지 정오의 Date (시즌 계산용) */
export function fromDateKey(key: string): Date {
  const [year, month, day] = normalizeDate(key).split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}
