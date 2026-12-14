import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

export function CompanyOverview({ t }: { t: Dictionary["about"]["overview"] }) {
  return (
    <section id="overview" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <dl className="mt-12 border-t-2 border-ink">
          {t.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-b border-ink/10 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6"
            >
              <dt className="text-sm font-semibold text-ink/60">{row.label}</dt>
              <dd className="text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
