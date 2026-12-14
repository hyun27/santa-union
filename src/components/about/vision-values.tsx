import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

export function VisionValues({ t }: { t: Dictionary["about"]["vision"] }) {
  return (
    <section id="vision" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <p className="mt-12 font-serif text-3xl leading-snug font-semibold whitespace-pre-line text-santa-red md:text-4xl md:leading-snug">
          {t.statement}
        </p>
        <ul className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.values.map((value) => (
            <li key={value.label} className="bg-white p-8">
              <p className="text-[11px] tracking-[0.25em] text-gold">
                {value.label}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{value.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                {value.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
