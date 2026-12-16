import { describe, expect, it } from "vitest";
import { listDistricts } from "@/lib/address/districts";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

describe("listDistricts", () => {
  it("지부별로 묶고 지부-지역구 순번을 id로 쓴다", () => {
    const groups = listDistricts([
      { branch: "A 지부", districts: ["1지구", "2지구"] },
      { branch: "B 지부", districts: ["3지구"] },
    ]);
    expect(groups).toEqual([
      {
        branch: "A 지부",
        districts: [
          { id: "0-0", label: "A 지부 · 1지구" },
          { id: "0-1", label: "A 지부 · 2지구" },
        ],
      },
      { branch: "B 지부", districts: [{ id: "1-0", label: "B 지부 · 3지구" }] },
    ]);
  });

  it("한국어와 영어 신고서의 지역구 id가 같다", () => {
    const ids = (groups: ReturnType<typeof listDistricts>) =>
      groups.flatMap((group) => group.districts.map(({ id }) => id));
    const koIds = ids(listDistricts(ko.branches.address.districts));
    expect(koIds.length).toBeGreaterThan(0);
    expect(ids(listDistricts(en.branches.address.districts))).toEqual(koIds);
  });
});
