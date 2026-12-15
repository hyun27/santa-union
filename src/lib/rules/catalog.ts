import type { Dictionary } from "@/i18n/dictionaries";

export type RulesCopy = Dictionary["rules"];
export type Regulation = RulesCopy["regulations"][number];
export type Article = Regulation["articles"][number];
export type SearchScope = "all" | "title" | "body";

export const SEARCH_SCOPES: ReadonlyArray<SearchScope> = [
  "all",
  "title",
  "body",
];

/** "2026-12-10" → "2026.12.10" (규정 본문 머리의 날짜 표기) */
export function toDotDate(isoDate: string): string {
  return isoDate.replaceAll("-", ".");
}

export function findRegulation(
  regulations: ReadonlyArray<Regulation>,
  id: string,
): Regulation | undefined {
  return regulations.find((regulation) => regulation.id === id);
}

/** 분류(1 정관·기본, 2 선물 수령 …)별로 규정을 묶는다. 규정이 없는 분류도 남긴다. */
export function groupByCategory(
  t: Pick<RulesCopy, "categories" | "regulations">,
) {
  return t.categories.map((category) => ({
    ...category,
    regulations: t.regulations.filter((r) => r.category === category.id),
  }));
}

/** 가나다순(영어는 알파벳순) 규정 목록 */
export function sortByTitle(
  regulations: ReadonlyArray<Regulation>,
  locale: string,
): Regulation[] {
  return [...regulations].sort((a, b) =>
    a.title.localeCompare(b.title, locale),
  );
}

export function parseScope(value: string | null): SearchScope {
  return SEARCH_SCOPES.find((scope) => scope === value) ?? "all";
}

export type TitleMatch = { regulation: Regulation };
export type ArticleMatch = {
  regulation: Regulation;
  article: Article;
  /** 검색어가 들어 있는 항 */
  clause: string;
};

export type SearchResult = {
  titles: TitleMatch[];
  articles: ArticleMatch[];
};

function includesQuery(text: string, needle: string) {
  return text.toLocaleLowerCase().includes(needle);
}

/**
 * 규정명과 조문(조 제목·항)에서 검색어를 찾는다. 대소문자는 가리지 않는다.
 * 한 조에서 여러 항이 걸리면 첫 항만 보여 준다.
 */
export function searchRegulations(
  regulations: ReadonlyArray<Regulation>,
  query: string,
  scope: SearchScope,
): SearchResult {
  const needle = query.trim().toLocaleLowerCase();
  if (needle === "") return { titles: [], articles: [] };

  const titles =
    scope === "body"
      ? []
      : regulations
          .filter((regulation) => includesQuery(regulation.title, needle))
          .map((regulation) => ({ regulation }));

  const articles =
    scope === "title"
      ? []
      : regulations.flatMap((regulation) =>
          regulation.articles.flatMap((article) => {
            const clause =
              article.clauses.find((text) => includesQuery(text, needle)) ??
              (includesQuery(article.title, needle)
                ? article.clauses[0]
                : undefined);
            return clause === undefined
              ? []
              : [{ regulation, article, clause }];
          }),
        );

  return { titles, articles };
}

export type UpdateStatus = keyof RulesCopy["updatesPage"]["statuses"];
const UPDATE_STATUSES: ReadonlyArray<UpdateStatus> = [
  "enacted",
  "amended",
  "repealed",
];

/** messages의 상태 문자열을 제정·개정·폐지 중 하나로 좁힌다. */
export function toUpdateStatus(value: string): UpdateStatus {
  const status = UPDATE_STATUSES.find((s) => s === value);
  if (status === undefined) throw new Error(`알 수 없는 상태: ${value}`);
  return status;
}
