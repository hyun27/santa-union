import { Suspense } from "react";
import { PageTitle } from "@/components/rules/page-title";
import { RuleSearch } from "@/components/rules/rule-search";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function SearchPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules;

  return (
    <>
      <PageTitle
        locale={locale}
        homeLabel={t.portal.breadcrumbHome}
        trail={[{ label: t.searchPage.title }]}
        title={t.searchPage.title}
      />
      <div className="mx-auto w-full max-w-4xl px-6 py-12">
        {/* 검색어는 주소(?q=)에서 읽으므로 브라우저에서만 그린다. */}
        <Suspense
          fallback={<p className="text-ink/50">{t.searchPage.loading}</p>}
        >
          <RuleSearch
            t={t.searchPage}
            regulations={t.regulations}
            locale={locale}
          />
        </Suspense>
      </div>
    </>
  );
}
