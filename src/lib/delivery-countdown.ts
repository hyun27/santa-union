const DECEMBER = 11;
const DELIVERY_START_DAY = 24;
const DELIVERY_END_DAY = 25;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export type DeliveryStatus =
  { phase: "before"; days: number } | { phase: "live" };

/** 현지 날짜를 UTC 자정 기준 일수로 바꾼다 (서머타임 영향 제거). */
function toDayNumber(year: number, month: number, day: number): number {
  return Date.UTC(year, month, day) / MS_PER_DAY;
}

/** 12월 24~25일은 배송 중, 그 외에는 다음 12월 24일까지 남은 날수. */
export function getDeliveryStatus(now: Date): DeliveryStatus {
  const year = now.getFullYear();
  const month = now.getMonth();
  const day = now.getDate();

  if (
    month === DECEMBER &&
    day >= DELIVERY_START_DAY &&
    day <= DELIVERY_END_DAY
  ) {
    return { phase: "live" };
  }

  const isPastThisYear = month === DECEMBER && day > DELIVERY_END_DAY;
  const targetYear = isPastThisYear ? year + 1 : year;
  const days =
    toDayNumber(targetYear, DECEMBER, DELIVERY_START_DAY) -
    toDayNumber(year, month, day);

  return { phase: "before", days };
}
