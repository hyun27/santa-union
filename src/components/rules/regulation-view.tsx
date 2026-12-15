import type { Locale } from "@/i18n/config";
import {
  toDotDate,
  type Article,
  type Regulation,
  type RulesCopy,
} from "@/lib/rules/catalog";
import { PrintButton } from "./print-button";
import { OddsTable, SanctionsTable } from "./rule-tables";

const CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"];

/** 한국어 규정은 ①②③, 영어는 (1)(2)(3)으로 항을 매긴다. */
function clauseMarker(locale: Locale, index: number) {
  return locale === "ko" ? CIRCLED[index] : `(${index + 1})`;
}

/** 규정 한 건의 전문: 머리 정보, 조문, 부칙 */
export function RegulationView({
  t,
  regulation,
  locale,
}: {
  t: RulesCopy;
  regulation: Regulation;
  locale: Locale;
}) {
  const meta = [
    { label: t.detail.code, value: regulation.code },
    { label: t.detail.enacted, value: toDotDate(regulation.enacted) },
    { label: t.detail.amended, value: toDotDate(regulation.amended) },
    { label: t.detail.department, value: regulation.department },
    { label: t.detail.contact, value: regulation.contact },
  ];

  return (
    <article className="min-w-0">
      <div className="flex justify-end print:hidden">
        <PrintButton label={t.detail.print} />
      </div>
      <dl className="mt-4 grid border-t-2 border-ink text-sm sm:grid-cols-2">
        {meta.map(({ label, value }) => (
          <div key={label} className="flex border-b border-ink/10">
            <dt className="w-28 shrink-0 bg-ivory px-4 py-2.5 font-medium text-ink/60">
              {label}
            </dt>
            <dd className="px-4 py-2.5">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 space-y-8">
        {regulation.articles.map((article) => (
          <ArticleBlock
            key={article.id}
            t={t}
            article={article}
            locale={locale}
          />
        ))}
      </div>

      <section className="mt-12 border-t border-ink/15 pt-8">
        <h2 className="text-lg font-bold">{t.detail.addendaTitle}</h2>
        <div className="mt-4 space-y-4">
          {regulation.addenda.map((addendum) => (
            <div key={addendum.title}>
              <h3 className="font-semibold">{addendum.title}</h3>
              <p className="mt-1 text-ink/70">{addendum.body}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

function ArticleBlock({
  t,
  article,
  locale,
}: {
  t: RulesCopy;
  article: Article;
  locale: Locale;
}) {
  const numbered = article.clauses.length > 1;
  const table = "table" in article ? article.table : undefined;
  const history = "history" in article ? article.history : undefined;

  return (
    <section id={article.id} className="scroll-mt-8">
      <h2 className="font-bold">
        {article.number} ({article.title})
      </h2>
      <ol className="mt-2 space-y-1.5 leading-relaxed text-ink/80">
        {article.clauses.map((clause, index) => (
          <li key={clause} className={numbered ? "flex gap-2" : undefined}>
            {numbered && (
              <span className="shrink-0 text-ink/50">
                {clauseMarker(locale, index)}
              </span>
            )}
            <span>{clause}</span>
          </li>
        ))}
      </ol>
      {history && <p className="mt-1 text-xs text-pine">{history}</p>}
      {table === "odds" && <OddsTable t={t.odds} />}
      {table === "sanctions" && <SanctionsTable t={t.sanctions} />}
    </section>
  );
}
