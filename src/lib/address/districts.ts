/** 지부 안내 문구에서 지역구 목록만 꺼내 쓰기 위한 최소 모양 */
type BranchTree = ReadonlyArray<{
  name: string;
  offices: ReadonlyArray<{
    districts: ReadonlyArray<{ name: string }>;
  }>;
}>;

export type DistrictOption = {
  /** "지부-지사-지역구" 순번. 언어가 달라도 같은 지역구는 같은 id다. */
  id: string;
  /** 예: "핀란드 지부 · 자작나무 3지구" */
  label: string;
};

export type DistrictGroup = {
  branch: string;
  districts: ReadonlyArray<DistrictOption>;
};

/** 주소 변경 신고서의 지역구 선택 목록. 지부별로 묶는다. */
export function listDistricts(branches: BranchTree): DistrictGroup[] {
  return branches.map((branch, b) => ({
    branch: branch.name,
    districts: branch.offices.flatMap((office, o) =>
      office.districts.map((district, d) => ({
        id: `${b}-${o}-${d}`,
        label: `${branch.name} · ${district.name}`,
      })),
    ),
  }));
}
