import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { DeliveryCountdown } from "./delivery-countdown";
import { Seal } from "@/components/seal";

export function Hero({
  t,
  locale,
}: {
  t: Dictionary["home"]["hero"];
  locale: Locale;
}) {
  return (
    <section className="relative overflow-hidden bg-santa-red bg-snow text-ivory">
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1fr_auto]">
        <div className="motion-safe:animate-fade-up">
          <DeliveryCountdown
            beforeLabel={t.countdownBefore}
            liveLabel={t.countdownLive}
            doneLabel={t.countdownDone}
          />
          <p className="mt-10 text-xs tracking-[0.3em] text-gold">
            {t.eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight font-semibold whitespace-pre-line md:text-6xl md:leading-tight">
            {t.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/80">{t.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/wish`}
              className="bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
            >
              {t.cta}
            </Link>
            <Link
              href={`/${locale}/about`}
              className="border border-ivory/40 px-6 py-3 text-sm text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
            >
              {t.secondaryCta}
            </Link>
          </div>
        </div>
        <div className="hidden size-72 opacity-80 md:block lg:size-80">
          <Seal top={t.sealTop} bottom={t.sealBottom} />
        </div>
      </div>
    </section>
  );
}
