import {
  IrCfoMessage,
  IrFinancials,
  IrHighlights,
  IrPerformance,
  IrShareholders,
} from "@/components/ir/ir-sections";
import { IrDisclosures } from "@/components/ir/ir-disclosures";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function IrPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.ir;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <IrHighlights t={t.highlights} />
      <IrCfoMessage t={t.cfo} cfo={dict.people.elf4} />
      <IrPerformance t={t} />
      <IrFinancials t={t.financials} />
      <IrShareholders t={t.shareholders} />
      <IrDisclosures t={t.disclosures} locale={locale} />
    </>
  );
}
