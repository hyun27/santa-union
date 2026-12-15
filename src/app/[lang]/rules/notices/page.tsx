import { NoticeList } from "@/components/rules/notice-list";
import { PageTitle } from "@/components/rules/page-title";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NoticesPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules;

  return (
    <>
      <PageTitle
        locale={locale}
        homeLabel={t.portal.breadcrumbHome}
        trail={[{ label: t.noticesPage.title }]}
        title={t.noticesPage.title}
      />
      <div className="mx-auto w-full max-w-4xl px-6 py-12">
        <NoticeList notices={t.notices} />
      </div>
    </>
  );
}
