import { NiceCheck } from "@/components/nice/nice-check";
import { NiceMethod, NicePrinciples } from "@/components/nice/nice-sections";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NicePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.nice;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <NicePrinciples t={t.principles} />
      <NiceCheck t={t} locale={locale} />
      <NiceMethod t={t.method} />
    </>
  );
}
