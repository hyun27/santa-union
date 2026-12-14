import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

type FiguresCopy = Dictionary["home"]["figures"];

const FIGURE_KEYS = ["deliveries", "countries", "regions", "accuracy"] as const;

export function KeyFigures({ t }: { t: FiguresCopy }) {
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-ink/10 bg-ink/10 lg:grid-cols-4">
          {FIGURE_KEYS.map((key) => (
            <div key={key} className="flex flex-col-reverse bg-ivory p-8">
              <dt className="mt-2 text-sm text-ink/60">{t[`${key}Label`]}</dt>
              <dd className="font-serif text-4xl font-semibold text-santa-red lining-nums tabular-nums md:text-5xl">
                {t[`${key}Value`]}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-ink/50">{t.footnote}</p>
      </div>
    </section>
  );
}
