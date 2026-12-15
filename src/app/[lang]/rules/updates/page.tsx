import { PageTitle } from "@/components/rules/page-title";
import { UpdatesTable } from "@/components/rules/updates-table";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";

export default async function UpdatesPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules;

  return (
    <>
      <PageTitle
        locale={locale}
        homeLabel={t.portal.breadcrumbHome}
        trail={[{ label: t.updatesPage.title }]}
        title={t.updatesPage.title}
      />
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <p className="mb-4 text-sm text-ink/60">
          {fillTemplate(t.updatesPage.totalFormat, {
            count: String(t.updates.length),
          })}
        </p>
        <UpdatesTable t={t} locale={locale} />
      </div>
    </>
  );
}
