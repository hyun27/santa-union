import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

/** 북극 본사 → 대륙 본부 5곳 → 국가 지부 195곳. 그 아래 지사·지역구는 지부 안내 페이지에서 보여 준다. */
export function GlobalNetwork({
  t,
  locale,
}: {
  t: Dictionary["about"]["network"];
  locale: Locale;
}) {
  return (
    <section id="network" className="scroll-mt-4 bg-ink py-24 text-ivory">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          tone="dark"
        />

        <div className="mt-14 border border-gold/60 p-8 text-center">
          <p className="font-serif text-2xl font-semibold text-gold">
            {t.hqName}
          </p>
          <p className="mt-3 text-sm text-ivory/70">{t.hqBody}</p>
        </div>

        <div aria-hidden className="mx-auto h-10 w-px bg-gold/40" />

        <ul className="grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-5">
          {t.regions.map((region) => (
            <li key={region.name} className="flex flex-col bg-ink p-6">
              <h3 className="font-semibold text-ivory">{region.name}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-3xl font-semibold text-gold lining-nums">
                  {region.count}
                </span>
                <span className="text-xs text-ivory/60">
                  {t.branchCountLabel}
                </span>
              </p>
              <p className="mt-1 text-xs text-ivory/50">{region.examples}</p>
              <p className="mt-4 border-t border-ivory/10 pt-4 text-sm leading-relaxed text-ivory/60">
                {region.body}
              </p>
            </li>
          ))}
        </ul>

        <Link
          href={`/${locale}/branches`}
          className="mt-10 inline-block text-sm text-gold underline-offset-4 hover:underline"
        >
          {t.more} →
        </Link>
      </div>
    </section>
  );
}
