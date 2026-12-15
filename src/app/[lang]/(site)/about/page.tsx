import { ChairmanLetter } from "@/components/about/chairman-letter";
import { CompanyOverview } from "@/components/about/company-overview";
import { GlobalNetwork } from "@/components/about/global-network";
import { HistoryTimeline } from "@/components/about/history-timeline";
import { Leadership } from "@/components/about/leadership";
import { VisionValues } from "@/components/about/vision-values";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function AboutPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.about;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <ChairmanLetter t={t.message} photo={dict.people.santa} />
      <Leadership t={t.leadership} people={dict.people} />
      <VisionValues t={t.vision} />
      <HistoryTimeline t={t.history} />
      <GlobalNetwork t={t.network} locale={locale} />
      <CompanyOverview t={t.overview} />
    </>
  );
}
