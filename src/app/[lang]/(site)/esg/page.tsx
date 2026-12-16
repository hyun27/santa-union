import { EsgEnvironment } from "@/components/esg/esg-environment";
import { EsgMessage, EsgStrategy } from "@/components/esg/esg-intro";
import {
  EsgData,
  EsgGovernance,
  EsgSocial,
} from "@/components/esg/esg-social-governance";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function EsgPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.esg;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <EsgMessage t={t.message} />
      <EsgStrategy t={t.strategy} />
      <EsgEnvironment t={t.environment} />
      <EsgSocial t={t.social} />
      <EsgGovernance t={t.governance} locale={locale} />
      <EsgData t={t.data} />
    </>
  );
}
