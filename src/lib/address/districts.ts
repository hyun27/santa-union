/** 주소 변경 신고서의 지역구 선택지 문구 (messages의 branches.address.districts) */
type DistrictTree = ReadonlyArray<{
  branch: string;
  districts: ReadonlyArray<string>;
}>;

export type DistrictOption = {
  /** "지부-지역구" 순번. 언어가 달라도 같은 지역구는 같은 id다. */
  id: string;
  /** 예: "핀란드 지부 · 자작나무 3지구" */
  label: string;
};

export type DistrictGroup = {
  branch: string;
  districts: ReadonlyArray<DistrictOption>;
};

/** 주소 변경 신고서의 지역구 선택 목록. 지부별로 묶는다. */
export function listDistricts(tree: DistrictTree): DistrictGroup[] {
  return tree.map((group, b) => ({
    branch: group.branch,
    districts: group.districts.map((name, d) => ({
      id: `${b}-${d}`,
      label: `${group.branch} · ${name}`,
    })),
  }));
}
