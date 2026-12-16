/**
 * 세계 지부 지도에 찍는 위치. 이름은 messages의 branches.map에 있고,
 * 여기에는 언어와 상관없는 키와 좌표([경도, 위도])만 둔다.
 */

export type RegionKey =
  "europe" | "asia" | "americas" | "africaMiddleEast" | "oceania";

export type CountryKey =
  | "finland"
  | "germany"
  | "uk"
  | "france"
  | "spain"
  | "italy"
  | "poland"
  | "norway"
  | "korea"
  | "japan"
  | "china"
  | "india"
  | "indonesia"
  | "vietnam"
  | "mongolia"
  | "singapore"
  | "canada"
  | "usa"
  | "mexico"
  | "brazil"
  | "argentina"
  | "peru"
  | "kenya"
  | "southAfrica"
  | "egypt"
  | "nigeria"
  | "morocco"
  | "jordan"
  | "saudiArabia"
  | "australia"
  | "newZealand"
  | "fiji"
  | "papuaNewGuinea";

type Place = readonly [number, number];

/** 북극 연합 본사. 북극 라플란드 캠퍼스를 지도 위쪽 끝에 둔다. */
export const HEADQUARTERS: Place = [25, 76];

export const REGIONS: ReadonlyArray<{
  key: RegionKey;
  /** 대륙 본부가 있는 곳 */
  office: Place;
  /** 지도에 찍는 주요 국가 지부 (본부가 있는 나라가 맨 앞) */
  branches: ReadonlyArray<{ key: CountryKey; at: Place }>;
}> = [
  {
    key: "europe",
    office: [9, 50],
    branches: [
      { key: "germany", at: [10, 51] },
      { key: "finland", at: [26, 63] },
      { key: "uk", at: [-2, 53] },
      { key: "france", at: [2, 47] },
      { key: "spain", at: [-4, 40] },
      { key: "italy", at: [12.5, 42.5] },
      { key: "poland", at: [19, 52] },
      { key: "norway", at: [9, 61] },
    ],
  },
  {
    key: "asia",
    office: [103.6, 1.8],
    branches: [
      { key: "singapore", at: [103.6, 1.8] },
      { key: "korea", at: [127.8, 36.5] },
      { key: "japan", at: [138, 36] },
      { key: "china", at: [104, 35] },
      { key: "india", at: [78, 22] },
      { key: "indonesia", at: [110, -7.5] },
      { key: "vietnam", at: [106, 16] },
      { key: "mongolia", at: [104, 47] },
    ],
  },
  {
    key: "americas",
    office: [-88, 42],
    branches: [
      { key: "usa", at: [-98, 39] },
      { key: "canada", at: [-106, 56] },
      { key: "mexico", at: [-102, 23] },
      { key: "brazil", at: [-51, -10] },
      { key: "argentina", at: [-64, -34] },
      { key: "peru", at: [-75, -9] },
    ],
  },
  {
    key: "africaMiddleEast",
    office: [37, -1.3],
    branches: [
      { key: "kenya", at: [38, 0.5] },
      { key: "southAfrica", at: [24, -29] },
      { key: "egypt", at: [30, 26] },
      { key: "nigeria", at: [8, 9] },
      { key: "morocco", at: [-7, 32] },
      { key: "jordan", at: [36, 31] },
      { key: "saudiArabia", at: [45, 24] },
    ],
  },
  {
    key: "oceania",
    office: [151, -33.9],
    branches: [
      { key: "australia", at: [134, -25] },
      { key: "newZealand", at: [175.5, -39] },
      { key: "fiji", at: [178, -18] },
      { key: "papuaNewGuinea", at: [145, -6] },
    ],
  },
];
