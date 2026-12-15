import { describe, expect, it } from "vitest";
import { listDistricts } from "@/lib/address/districts";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

describe("listDistricts", () => {
  it("지부별로 묶고 지부-지사-지역구 순번을 id로 쓴다", () => {
    const groups = listDistricts([
      {
        name: "A 지부",
        offices: [
          { districts: [{ name: "1지구" }, { name: "2지구" }] },
          { districts: [{ name: "3지구" }] },
        ],
      },
    ]);
    expect(groups).toEqual([
      {
        branch: "A 지부",
        districts: [
          { id: "0-0-0", label: "A 지부 · 1지구" },
          { id: "0-0-1", label: "A 지부 · 2지구" },
          { id: "0-1-0", label: "A 지부 · 3지구" },
        ],
      },
    ]);
  });

  it("한국어와 영어 지부 안내의 지역구 id가 같다", () => {
    const ids = (groups: ReturnType<typeof listDistricts>) =>
      groups.flatMap((group) => group.districts.map(({ id }) => id));
    const koIds = ids(listDistricts(ko.branches.directory.branches));
    expect(koIds.length).toBeGreaterThan(0);
    expect(ids(listDistricts(en.branches.directory.branches))).toEqual(koIds);
  });

  it("모든 지역구의 배송 수단 문구가 있다", () => {
    for (const messages of [ko, en]) {
      const { vehicles, branches } = messages.branches.directory;
      const used = branches.flatMap((branch) =>
        branch.offices.flatMap((office) =>
          office.districts.map((district) => district.vehicle),
        ),
      );
      for (const vehicle of used) {
        expect(Object.keys(vehicles)).toContain(vehicle);
      }
    }
  });
});
