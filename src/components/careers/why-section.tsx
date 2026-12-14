import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

/** 회사의 장점 */
export function WhySection({ t }: { t: Dictionary["careers"]["why"] }) {
  return (
    <section id="why" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-14 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item) => (
            <li key={item.title} className="bg-ivory p-8">
              <p className="font-serif text-4xl font-semibold text-santa-red lining-nums">
                {item.value}
              </p>
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
