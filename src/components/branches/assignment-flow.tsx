import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

/** 리스트 확정부터 지역구 배송까지, 택배처럼 이어지는 다섯 단계 */
export function AssignmentFlow({ t }: { t: Dictionary["branches"]["flow"] }) {
  return (
    <section className="bg-ink py-24 text-ivory">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          tone="dark"
        />
        <ol className="mt-12 grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => (
            <li key={step.title} className="bg-ink p-6">
              <span className="font-serif text-2xl text-gold lining-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
