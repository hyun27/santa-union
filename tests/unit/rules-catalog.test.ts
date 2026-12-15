import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";
import {
  findRegulation,
  groupByCategory,
  parseScope,
  searchRegulations,
  sortByTitle,
  toDotDate,
  toUpdateStatus,
} from "@/lib/rules/catalog";

const regulations = ko.rules.regulations;

describe("규정 목록", () => {
  it("모든 규정이 있는 분류에 속하고, 분류마다 규정이 하나 이상 있다", () => {
    const groups = groupByCategory(ko.rules);
    const grouped = groups.flatMap((g) => g.regulations.map((r) => r.id));
    expect(grouped.sort()).toEqual(regulations.map((r) => r.id).sort());
    expect(groups.every((g) => g.regulations.length > 0)).toBe(true);
  });

  it("ko와 en의 규정 id·번호·조문 id가 같다", () => {
    const shape = (list: typeof regulations) =>
      list.map((r) => [r.id, r.code, r.articles.map((a) => a.id)]);
    expect(shape(en.rules.regulations)).toEqual(shape(regulations));
  });

  it("제·개정 정보는 최신순이고, 링크는 있는 규정만 가리킨다", () => {
    const dates = ko.rules.updates.map((u) => u.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const update of ko.rules.updates) {
      if (update.regulation !== undefined) {
        expect(findRegulation(regulations, update.regulation)).toBeDefined();
      } else {
        expect(update.status).toBe("repealed");
      }
    }
  });

  it("가나다순으로 정렬하고 원래 목록은 그대로 둔다", () => {
    const before = regulations.map((r) => r.id);
    const sorted = sortByTitle(regulations, "ko").map((r) => r.title);
    expect(sorted[0]).toBe("배송 수단 및 순록 은퇴 지침");
    expect(regulations.map((r) => r.id)).toEqual(before);
  });

  it("제·개정 상태는 제정·개정·폐지 중 하나다", () => {
    for (const update of [...ko.rules.updates, ...en.rules.updates]) {
      expect(() => toUpdateStatus(update.status)).not.toThrow();
    }
    expect(() => toUpdateStatus("deleted")).toThrow();
  });

  it("날짜를 점 표기로 바꾼다", () => {
    expect(toDotDate("2026-12-10")).toBe("2026.12.10");
  });
});

describe("규정 검색", () => {
  it("빈 검색어는 결과가 없다", () => {
    expect(searchRegulations(regulations, "  ", "all")).toEqual({
      titles: [],
      articles: [],
    });
  });

  it("조문 내용에서 찾고, 검색어가 든 항을 돌려준다", () => {
    const { titles, articles } = searchRegulations(
      regulations,
      "트렁크",
      "all",
    );
    expect(titles).toEqual([]);
    expect(articles.map((m) => `${m.regulation.id}/${m.article.id}`)).toEqual([
      "delivery/article-4",
      "district-santa/article-2",
    ]);
    expect(articles[0].clause).toContain("트렁크에 보관");
  });

  it("범위를 규정명으로 좁히면 조문은 찾지 않는다", () => {
    const result = searchRegulations(regulations, "블랙리스트", "title");
    expect(result.titles.map((m) => m.regulation.id)).toEqual(["blacklist"]);
    expect(result.articles).toEqual([]);
  });

  it("영어는 대소문자를 가리지 않는다", () => {
    const result = searchRegulations(en.rules.regulations, "MOSS", "body");
    expect(result.articles.map((m) => m.regulation.id)).toEqual(["vehicles"]);
  });

  it("조 제목만 맞아도 그 조의 첫 항을 보여 준다", () => {
    const { articles } = searchRegulations(regulations, "이사회", "body");
    const board = articles.find((m) => m.article.title === "이사회");
    expect(board?.clause).toBe(
      "연합의 중요 사항은 회장과 5개 대륙 본부장으로 구성된 이사회에서 정한다.",
    );
  });

  it("알 수 없는 범위 값은 전체로 본다", () => {
    expect(parseScope("body")).toBe("body");
    expect(parseScope("x")).toBe("all");
    expect(parseScope(null)).toBe("all");
  });
});
