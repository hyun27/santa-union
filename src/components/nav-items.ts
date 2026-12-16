import type { Dictionary } from "@/i18n/dictionaries";

type NavCopy = Dictionary["nav"];
type GroupKey = keyof NavCopy["groups"];
type ItemKey = keyof NavCopy["items"];

/**
 * 머리글 메뉴 트리. 관련 페이지를 그룹으로 묶고, 그룹 이름을 누르면 첫 항목으로 간다.
 * 규정집(/rules)은 메인 메뉴에 두지 않고 바닥글에서만 연결한다.
 * 항목을 추가하면 messages/*.json의 nav.items에도 함께 추가.
 */
export const NAV_GROUPS: ReadonlyArray<{
  key: GroupKey;
  items: ReadonlyArray<{ key: ItemKey; path: string }>;
}> = [
  {
    key: "about",
    items: [
      { key: "overview", path: "/about" },
      { key: "branches", path: "/branches" },
      { key: "esg", path: "/esg" },
      { key: "ir", path: "/ir" },
    ],
  },
  {
    key: "business",
    items: [
      { key: "businessOverview", path: "/business" },
      { key: "nice", path: "/nice" },
    ],
  },
  {
    key: "careers",
    items: [
      { key: "jobs", path: "/careers" },
      { key: "quiz", path: "/careers#quiz" },
    ],
  },
  {
    key: "support",
    items: [
      { key: "wish", path: "/wish" },
      { key: "address", path: "/branches#address" },
      { key: "faq", path: "/faq" },
    ],
  },
];

export type NavLink = { href: string; text: string };
export type NavSection = { title?: string; href?: string; items: NavLink[] };

/** 메뉴 트리를 현재 언어의 주소·문구로 바꾼다. */
export function navSections(locale: string, nav: NavCopy): NavSection[] {
  return NAV_GROUPS.map((group) => ({
    title: nav.groups[group.key],
    href: `/${locale}${group.items[0].path}`,
    items: group.items.map(({ key, path }) => ({
      href: `/${locale}${path}`,
      text: nav.items[key],
    })),
  }));
}

/**
 * 지금 주소가 이 그룹의 페이지인지. #이 붙은 항목(예: 고객센터의 "주소 변경 신고"
 * → /branches#address)은 다른 그룹 페이지로 가는 바로가기라서 따지지 않는다.
 */
export function isCurrentSection(section: NavSection, pathname: string) {
  const path = pathname.replace(/\/$/, "");
  return section.items.some(({ href }) => !href.includes("#") && href === path);
}
