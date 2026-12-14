import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function WishCta({
  t,
  locale,
}: {
  t: Dictionary["home"]["wishCta"];
  locale: Locale;
}) {
  return (
    <section className="bg-santa-red bg-snow py-20 text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <h2 className="font-serif text-3xl font-semibold">{t.title}</h2>
          <p className="mt-3 text-ivory/80">{t.body}</p>
        </div>
        <Link
          href={`/${locale}/wish`}
          className="shrink-0 bg-gold px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
        >
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
