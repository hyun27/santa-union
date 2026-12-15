"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { fillTemplate } from "@/lib/fill-template";
import {
  parseScope,
  searchRegulations,
  SEARCH_SCOPES,
  sortByTitle,
  type Regulation,
  type RulesCopy,
} from "@/lib/rules/catalog";
import { SearchBox } from "./search-box";

type SearchCopy = RulesCopy["searchPage"];

/** 검색어 부분을 <mark>로 감싼다. 대소문자는 가리지 않는다. */
function Highlight({ text, query }: { text: string; query: string }) {
  const lower = text.toLocaleLowerCase();
  const needle = query.toLocaleLowerCase();
  const at = lower.indexOf(needle);
  if (needle === "" || at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-gold/30 text-ink">
        {text.slice(at, at + needle.length)}
      </mark>
      <Highlight text={text.slice(at + needle.length)} query={query} />
    </>
  );
}

/**
 * 통합검색. 주소의 ?q=검색어&scope=범위 를 읽어 바로 결과를 보여 준다.
 * 검색어가 없으면 가나다순 규정 목록을 보여 준다.
 */
export function RuleSearch({
  t,
  regulations,
  locale,
}: {
  t: SearchCopy;
  regulations: ReadonlyArray<Regulation>;
  locale: string;
}) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const scope = parseScope(params.get("scope"));
  const result = searchRegulations(regulations, query, scope);
  const count = result.titles.length + result.articles.length;
  const href = (id: string, articleId?: string) =>
    `/${locale}/rules/regulations/${id}${articleId ? `#${articleId}` : ""}`;

  return (
    <div>
      <div className="border border-ink/15 bg-ivory p-5">
        <SearchBox
          key={`${query}|${scope}`}
          locale={locale}
          id="rule-search-query"
          label={t.label}
          placeholder={t.placeholder}
          submit={t.submit}
          defaultValue={query}
        >
          <label htmlFor="rule-search-scope" className="sr-only">
            {t.scopeLabel}
          </label>
          <select
            id="rule-search-scope"
            name="scope"
            defaultValue={scope}
            className="border border-ink/25 bg-white px-3 py-3 text-sm"
          >
            {SEARCH_SCOPES.map((value) => (
              <option key={value} value={value}>
                {t.scopes[value]}
              </option>
            ))}
          </select>
        </SearchBox>
      </div>

      {query === "" ? (
        <section aria-labelledby="rule-search-index" className="mt-10">
          <h2 id="rule-search-index" className="text-lg font-bold">
            {t.indexTitle}
          </h2>
          <ul className="mt-4 grid border-t-2 border-ink sm:grid-cols-2">
            {sortByTitle(regulations, locale).map((regulation) => (
              <li key={regulation.id} className="border-b border-ink/10">
                <Link
                  href={href(regulation.id)}
                  className="flex gap-3 px-2 py-3 hover:text-pine"
                >
                  <span className="text-ink/40 tabular-nums">
                    {regulation.code}
                  </span>
                  {regulation.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="mt-10">
          <p
            data-testid="rule-search-summary"
            className="font-semibold"
            aria-live="polite"
          >
            {fillTemplate(t.resultFormat, { query, count: String(count) })}
          </p>
          {count === 0 && <p className="mt-4 text-ink/60">{t.empty}</p>}

          {result.titles.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm font-semibold text-pine">
                {t.titleMatches} ({result.titles.length})
              </h2>
              <ul className="mt-3 border-t-2 border-ink">
                {result.titles.map(({ regulation }) => (
                  <li key={regulation.id} className="border-b border-ink/10">
                    <Link
                      href={href(regulation.id)}
                      className="block px-2 py-3 hover:text-pine"
                    >
                      <span className="mr-3 text-ink/40 tabular-nums">
                        {regulation.code}
                      </span>
                      <Highlight text={regulation.title} query={query} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {result.articles.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm font-semibold text-pine">
                {t.bodyMatches} ({result.articles.length})
              </h2>
              <ul className="mt-3 border-t-2 border-ink">
                {result.articles.map(({ regulation, article, clause }) => (
                  <li
                    key={`${regulation.id}-${article.id}`}
                    className="border-b border-ink/10"
                  >
                    <Link
                      href={href(regulation.id, article.id)}
                      className="block px-2 py-4 hover:bg-ivory"
                    >
                      <span className="text-xs text-ink/50">
                        {regulation.title}
                      </span>
                      <span className="mt-1 block font-semibold">
                        {article.number} (
                        <Highlight text={article.title} query={query} />)
                      </span>
                      <span className="mt-1 block text-sm text-ink/70">
                        <Highlight text={clause} query={query} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
