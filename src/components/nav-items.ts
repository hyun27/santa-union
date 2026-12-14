import type { Dictionary } from "@/i18n/dictionaries";

type NavKey = keyof Dictionary["nav"];

/** 헤더 메뉴 순서와 경로. 페이지를 추가하면 여기와 messages/*.json의 nav에 함께 추가. */
export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; path: string }> = [
  { key: "about", path: "/about" },
  { key: "business", path: "/business" },
  { key: "careers", path: "/careers" },
  { key: "faq", path: "/faq" },
  { key: "wish", path: "/wish" },
];
