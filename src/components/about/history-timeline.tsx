import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

export function HistoryTimeline({ t }: { t: Dictionary["about"]["history"] }) {
  return (
    <section id="history" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ol className="mt-14 border-l border-gold/50">
          {t.items.map((item) => (
            <li
              key={item.year}
              className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <span
                aria-hidden
                className="absolute top-2 -left-[5px] size-2.5 rounded-full border border-gold bg-ivory"
              />
              <p className="font-serif text-2xl font-semibold text-santa-red lining-nums">
                {item.year}
              </p>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-ink/70">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
