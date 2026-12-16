import { BusinessAreas } from "@/components/home/business-areas";
import { ChairmanMessage } from "@/components/home/chairman-message";
import { EsgBanner } from "@/components/home/esg-banner";
import { Hero } from "@/components/home/hero";
import { KeyFigures } from "@/components/home/key-figures";
import { Newsroom } from "@/components/home/newsroom";
import { WishCta } from "@/components/home/wish-cta";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function HomePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.home;

  return (
    <>
      <Hero t={t.hero} locale={locale} />
      <KeyFigures t={t.figures} />
      <BusinessAreas t={t.business} locale={locale} />
      <ChairmanMessage
        t={t.chairman}
        photo={dict.people.santa}
        locale={locale}
      />
      <EsgBanner t={t.esg} locale={locale} />
      <Newsroom t={t.news} />
      <WishCta t={t.wishCta} locale={locale} />
    </>
  );
}
