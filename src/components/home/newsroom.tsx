import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

type NewsCopy = Dictionary["home"]["news"];

const NEWS_ITEMS = ["item1", "item2", "item3"] as const;

export function Newsroom({ t }: { t: NewsCopy }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {NEWS_ITEMS.map((item) => (
            <li
              key={item}
              className="grid gap-2 py-6 md:grid-cols-[8rem_8rem_1fr] md:items-baseline md:gap-6"
            >
              <time className="text-sm text-ink/50 tabular-nums">
                {t[`${item}Date`]}
              </time>
              <span className="text-xs font-medium tracking-wide text-santa-red">
                {t[`${item}Category`]}
              </span>
              <p className="text-ink md:text-lg">{t[`${item}Title`]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
