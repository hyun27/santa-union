import type { Dictionary } from "@/i18n/dictionaries";

type PortalNav = Dictionary["rules"]["portal"]["nav"];

const PORTAL_PATHS: ReadonlyArray<{ key: keyof PortalNav; path: string }> = [
  { key: "regulations", path: "/rules/regulations" },
  { key: "updates", path: "/rules/updates" },
  { key: "notices", path: "/rules/notices" },
  { key: "search", path: "/rules/search" },
];

/** 규정집 메뉴 (규정정보 · 최신 제·개정정보 · 공지사항 · 통합검색) */
export function portalLinks(locale: string, nav: PortalNav) {
  return PORTAL_PATHS.map(({ key, path }) => ({
    href: `/${locale}${path}`,
    text: nav[key],
  }));
}
