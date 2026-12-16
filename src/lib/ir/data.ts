/**
 * 투자정보 차트용 숫자. 숫자는 언어와 상관없으니 messages가 아니라 여기 둔다.
 * 문구(제목·항목 이름)는 messages의 ir.*에 있다.
 */

/** 연간 배송 실적 (억 개). 마지막 해는 잠정 */
export const ANNUAL_DELIVERIES: ReadonlyArray<{ year: number; value: number }> =
  [
    { year: 2017, value: 19.8 },
    { year: 2018, value: 20.1 },
    { year: 2019, value: 20.4 },
    { year: 2020, value: 20.6 },
    { year: 2021, value: 20.9 },
    { year: 2022, value: 21.1 },
    { year: 2023, value: 21.4 },
    { year: 2024, value: 21.6 },
    { year: 2025, value: 21.8 },
    { year: 2026, value: 22.0 },
  ];

export type CostKey =
  "workshop" | "logistics" | "datacenter" | "farm" | "welfare";

/** 2026 시즌 부문별 비용 비중 (%), 큰 순서 */
export const COST_SHARES: ReadonlyArray<{ key: CostKey; share: number }> = [
  { key: "workshop", share: 52 },
  { key: "logistics", share: 28 },
  { key: "datacenter", share: 9 },
  { key: "farm", share: 6 },
  { key: "welfare", share: 5 },
];
