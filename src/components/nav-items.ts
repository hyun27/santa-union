import type { Dictionary } from "@/i18n/dictionaries";

/** 규정집(rules)은 메인 메뉴에 두지 않고 바닥글에서만 연결한다. */
type NavKey = Exclude<keyof Dictionary["nav"], "rules">;

/** 헤더 메뉴 순서와 경로. 페이지를 추가하면 여기와 messages/*.json의 nav에 함께 추가. */
export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; path: string }> = [
  { key: "about", path: "/about" },
  { key: "business", path: "/business" },
  { key: "branches", path: "/branches" },
  { key: "careers", path: "/careers" },
  { key: "faq", path: "/faq" },
  { key: "wish", path: "/wish" },
];
