import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

export function EsgBanner({
  t,
  locale,
}: {
  t: Dictionary["home"]["esg"];
  locale: string;
}) {
  return (
    <section className="bg-pine py-24 text-ivory">
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 md:grid-cols-[1fr_auto]">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} tone="dark" />
          <p className="mt-4 max-w-2xl text-ivory/70">{t.body}</p>
        </div>
        <p className="flex items-baseline gap-3 border-l border-gold/50 pl-6">
          <span className="font-serif text-6xl font-semibold text-gold lining-nums">
            0
          </span>
          <span className="max-w-40 text-sm text-ivory/70">{t.stat}</span>
        </p>
        <p className="text-xs text-ivory/50 md:col-span-2">{t.footnote}</p>
        <Link
          href={`/${locale}/esg`}
          className="text-sm font-semibold text-gold hover:text-ivory md:col-span-2"
        >
          {t.more} →
        </Link>
      </div>
    </section>
  );
}
