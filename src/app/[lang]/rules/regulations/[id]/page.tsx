import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/rules/page-title";
import { RegulationTree } from "@/components/rules/regulation-tree";
import { RegulationView } from "@/components/rules/regulation-view";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { findRegulation } from "@/lib/rules/catalog";
import ko from "@/messages/ko.json";

export const dynamicParams = false;

/** 규정 id는 언어와 상관없이 같다 (단위 테스트로 확인). */
export function generateStaticParams() {
  return ko.rules.regulations.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/rules/regulations/[id]">): Promise<Metadata> {
  const [{ id }, dict] = await Promise.all([params, getDictionary()]);
  const regulation = findRegulation(dict.rules.regulations, id);
  return regulation
    ? { title: `${regulation.title} · ${dict.rules.home.title}` }
    : {};
}

export default async function RegulationPage({
  params,
}: PageProps<"/[lang]/rules/regulations/[id]">) {
  const [{ id }, locale, dict] = await Promise.all([
    params,
    getLocale(),
    getDictionary(),
  ]);
  const t = dict.rules;
  const regulation = findRegulation(t.regulations, id);
  if (!regulation) notFound();

  return (
    <>
      <PageTitle
        locale={locale}
        homeLabel={t.portal.breadcrumbHome}
        trail={[
          { label: t.regulationsPage.title, path: "/rules/regulations" },
          { label: regulation.title },
        ]}
        title={regulation.title}
      />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="order-last lg:order-first print:hidden">
          <RegulationTree t={t} locale={locale} currentId={regulation.id} />
        </div>
        <RegulationView t={t} regulation={regulation} locale={locale} />
      </div>
    </>
  );
}
