/** 엘프 적성검사의 본부 (순서 = 동점일 때 우선순위) */
export const DIVISIONS = [
  "workshop",
  "reindeer",
  "datacenter",
  "support",
] as const;

export type Division = (typeof DIVISIONS)[number];

/** 가장 많이 고른 본부. 동점이면 DIVISIONS 순서상 앞선 본부. */
export function scoreAptitude(answers: readonly Division[]): Division {
  const counts = DIVISIONS.map(
    (division) => answers.filter((answer) => answer === division).length,
  );
  const best = Math.max(...counts);
  return DIVISIONS[counts.indexOf(best)];
}
