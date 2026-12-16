import { describe, expect, it } from "vitest";
import { isCurrentSection, navSections } from "@/components/nav-items";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

describe("머리글 메뉴 트리", () => {
  const sections = navSections("ko", ko.nav);
  const current = (pathname: string) =>
    sections
      .filter((section) => isCurrentSection(section, pathname))
      .map((section) => section.title);

  it("네 그룹으로 묶고, 그룹 이름은 첫 항목으로 연결한다", () => {
    expect(sections.map((s) => s.title)).toEqual([
      "회사소개",
      "사업영역",
      "인재채용",
      "고객센터",
    ]);
    expect(sections.map((s) => s.href)).toEqual([
      "/ko/about",
      "/ko/business",
      "/ko/careers",
      "/ko/wish",
    ]);
  });

  it("영어 메뉴도 같은 주소를 쓴다", () => {
    const hrefs = (locale: string, nav: typeof ko.nav) =>
      navSections(locale, nav).flatMap((s) =>
        s.items.map((i) => i.href.slice(locale.length + 1)),
      );
    expect(hrefs("en", en.nav)).toEqual(hrefs("ko", ko.nav));
  });

  it("보고 있는 페이지의 그룹 하나만 현재 위치로 표시한다", () => {
    expect(current("/ko/branches/")).toEqual(["회사소개"]);
    expect(current("/ko/ir")).toEqual(["회사소개"]);
    expect(current("/ko/nice/")).toEqual(["사업영역"]);
    expect(current("/ko/careers/")).toEqual(["인재채용"]);
    expect(current("/ko/faq/")).toEqual(["고객센터"]);
    expect(current("/ko/")).toEqual([]);
  });
});
