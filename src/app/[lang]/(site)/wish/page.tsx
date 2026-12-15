import { PageHero } from "@/components/page-hero";
import { WishLetterDesk } from "@/components/wish/wish-letter-desk";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function WishPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.wish;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_20rem]">
          <WishLetterDesk t={t} locale={locale} />
          <aside className="h-fit border-t-2 border-ink pt-6">
            <h2 className="font-semibold">{t.guide.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/70">
              {t.guide.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-gold">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
