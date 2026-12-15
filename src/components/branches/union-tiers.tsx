import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";

// 아래 단계로 갈수록 들여 써서 계단처럼 보이게 한다 (넓은 화면에서만)
const INDENTS = ["", "md:ms-6", "md:ms-12", "md:ms-18", "md:ms-24"];

/** 본사 → 대륙 본부 → 국가 지부 → 지역 지사 → 지역구 산타 */
export function UnionTiers({ t }: { t: Dictionary["branches"]["tiers"] }) {
  return (
    <section id="tiers" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ol className="mt-14 space-y-3">
          {t.items.map((tier, index) => (
            <li
              key={tier.name}
              className={`grid gap-4 border border-ink/10 bg-white p-6 md:grid-cols-[12rem_1fr] md:items-center md:gap-8 ${INDENTS[index] ?? ""}`}
            >
              <div>
                <p className="text-xs tracking-[0.3em] text-gold">
                  LEVEL {index + 1}
                </p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-semibold text-santa-red lining-nums">
                    {tier.count}
                  </span>
                  <span className="text-sm text-ink/60">{tier.unit}</span>
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <p className="mt-1 text-ink/70">{tier.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
