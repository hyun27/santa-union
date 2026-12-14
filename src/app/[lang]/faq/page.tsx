import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function FaqPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.faq;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-6">
          <ul className="border-t-2 border-ink">
            {t.items.map((item, index) => (
              <li key={item.question} className="border-b border-ink/10">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-4 py-6 [&::-webkit-details-marker]:hidden">
                    <span className="font-serif text-lg text-gold lining-nums">
                      Q{index + 1}
                    </span>
                    <span className="flex-1 text-lg font-semibold group-open:text-santa-red">
                      {item.question}
                    </span>
                    <span
                      aria-hidden
                      className="mt-1 text-xl leading-none text-ink/40 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-6 pl-10 leading-relaxed text-ink/70">
                    <p>{item.answer}</p>
                    {item.link && (
                      <Link
                        href={`/${locale}${item.link.path}`}
                        className="mt-3 inline-block text-sm text-santa-red underline-offset-4 hover:underline"
                      >
                        {item.link.label} →
                      </Link>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-ink/10 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">{t.moreTitle}</h2>
              <p className="mt-1 text-sm text-ink/70">{t.moreBody}</p>
            </div>
            <Link
              href={`/${locale}/wish`}
              className="shrink-0 bg-santa-red px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ink"
            >
              {t.moreCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
