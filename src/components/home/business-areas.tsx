import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { BUSINESS_AREAS } from "@/components/business-area-list";
import { SectionHeading } from "@/components/section-heading";

type BusinessCopy = Dictionary["home"]["business"];

export function BusinessAreas({
  t,
  locale,
}: {
  t: BusinessCopy;
  locale: Locale;
}) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {BUSINESS_AREAS.map(({ key, Icon }, index) => (
            <li key={key}>
              <Link
                href={`/${locale}/business#${key}`}
                className="group flex h-full flex-col border border-ink/10 bg-ivory p-8 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-lg"
              >
                <div className="flex items-start justify-between text-santa-red">
                  <Icon />
                  <span className="font-serif text-sm text-gold lining-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">
                  {t[`${key}Title`]}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                  {t[`${key}Body`]}
                </p>
                <span className="mt-8 text-sm text-santa-red">
                  {t.more}{" "}
                  <span
                    aria-hidden
                    className="inline-block transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
