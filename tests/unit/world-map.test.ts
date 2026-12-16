import { describe, expect, it } from "vitest";
import {
  isLand,
  landDots,
  MAP_HEIGHT,
  project,
} from "@/lib/branches/world-map";
import { HEADQUARTERS, REGIONS } from "@/lib/branches/network";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

describe("세계지도", () => {
  it.each([
    ["서울", [127, 37.5]],
    ["런던", [-0.1, 51.5]],
    ["사하라", [10, 23]],
    ["아마존", [-60, -5]],
    ["시베리아", [100, 62]],
    ["호주 내륙", [135, -25]],
    ["그린란드", [-40, 75]],
  ] as const)("%s는 육지", (_name, point) => {
    expect(isLand(point)).toBe(true);
  });

  it.each([
    ["태평양", [-150, 0]],
    ["대서양", [-30, 30]],
    ["지중해", [18, 35]],
    ["허드슨만", [-85, 60]],
    ["인도양", [80, -20]],
    ["흑해", [34, 43]],
  ] as const)("%s는 바다", (_name, point) => {
    expect(isLand(point)).toBe(false);
  });

  it("점은 지도 범위 안에 있고, 육지는 지구 겉넓이 비율만큼 차지한다", () => {
    const dots = landDots(2.5);
    expect(dots.every((d) => d.x >= 0 && d.x <= 360)).toBe(true);
    expect(dots.every((d) => d.y >= 0 && d.y <= MAP_HEIGHT)).toBe(true);
    // 격자점 약 8,200개 가운데 육지는 대략 3분의 1
    expect(dots.length).toBeGreaterThan(2000);
    expect(dots.length).toBeLessThan(3500);
  });

  it("경도·위도를 지도 좌표로 바꾼다", () => {
    expect(project([0, 0])).toEqual({ x: 180, y: 84 });
    expect(project([-180, 84])).toEqual({ x: 0, y: 0 });
  });
});

describe("지부 위치", () => {
  it("대륙 본부와 국가 지부는 모두 육지 위에 있다 (피지는 섬이라 제외)", () => {
    for (const region of REGIONS) {
      expect(isLand(region.office)).toBe(true);
      for (const branch of region.branches) {
        if (branch.key === "fiji") continue;
        expect(isLand(branch.at), branch.key).toBe(true);
      }
    }
    expect(project(HEADQUARTERS).y).toBeGreaterThan(0);
  });

  it("지도 문구에 대륙 본부와 나라 이름이 모두 있다", () => {
    for (const dict of [ko, en]) {
      const t = dict.branches.map;
      expect(t.regions.map((r) => r.key)).toEqual(REGIONS.map((r) => r.key));
      const keys = REGIONS.flatMap((r) => r.branches.map((b) => b.key));
      expect(Object.keys(t.countries).sort()).toEqual([...keys].sort());
    }
  });

  it("대륙 본부의 국가 지부 수를 더하면 195곳이다", () => {
    const total = ko.branches.map.regions.reduce(
      (sum, r) => sum + Number(r.count),
      0,
    );
    expect(total).toBe(195);
  });
});
