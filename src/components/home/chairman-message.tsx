import Link from "next/link";
import { Portrait } from "@/components/portrait";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function ChairmanMessage({
  t,
  photo,
  locale,
}: {
  t: Dictionary["home"]["chairman"];
  photo: Dictionary["people"]["santa"];
  locale: Locale;
}) {
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[18rem_1fr] md:gap-16">
        <Portrait
          person="santa"
          copy={photo}
          sizes="(min-width: 768px) 288px, 70vw"
          className="mx-auto w-64 md:w-full"
        />
        <div>
          <p className="text-xs font-medium tracking-[0.3em] text-gold">
            {t.eyebrow}
          </p>
          <span
            aria-hidden
            className="mt-4 block font-[family-name:var(--font-playfair)] text-7xl leading-none text-santa-red/30"
          >
            “
          </span>
          <blockquote className="font-serif text-2xl leading-relaxed font-medium text-ink md:text-3xl md:leading-relaxed">
            {t.quote}
          </blockquote>
          <p className="mt-8">
            <span className="mb-4 block h-px w-12 bg-gold" />
            <span className="block font-semibold">{t.name}</span>
            <span className="mt-1 block text-sm text-ink/60">{t.role}</span>
          </p>
          <Link
            href={`/${locale}/about#message`}
            className="mt-8 inline-block text-sm text-santa-red underline-offset-4 hover:underline"
          >
            {t.more} →
          </Link>
        </div>
      </div>
    </section>
  );
}
