import { PageTitle } from "@/components/rules/page-title";
import { RegulationTree } from "@/components/rules/regulation-tree";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function RegulationsPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules;

  return (
    <>
      <PageTitle
        locale={locale}
        homeLabel={t.portal.breadcrumbHome}
        trail={[{ label: t.regulationsPage.title }]}
        title={t.regulationsPage.title}
      />
      <div className="mx-auto w-full max-w-3xl px-6 py-12">
        <p className="mb-6 text-sm text-ink/60">{t.regulationsPage.lead}</p>
        <RegulationTree t={t} locale={locale} />
      </div>
    </>
  );
}
