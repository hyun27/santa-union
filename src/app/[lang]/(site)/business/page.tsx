import { BUSINESS_AREAS } from "@/components/business-area-list";
import { BusinessDetail } from "@/components/business/business-detail";
import { WishCta } from "@/components/home/wish-cta";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function BusinessPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.business;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      {BUSINESS_AREAS.map(({ key, Icon, lead }, index) => (
        <BusinessDetail
          key={key}
          id={key}
          Icon={Icon}
          t={t.areas[key]}
          index={index}
          lead={{ key: lead, copy: dict.people[lead] }}
          leadLabel={t.leadLabel}
          action={
            key === "nicelist"
              ? { href: `/${locale}/nice`, label: t.nicelistAction }
              : undefined
          }
        />
      ))}
      <WishCta t={dict.home.wishCta} locale={locale} />
    </>
  );
}
