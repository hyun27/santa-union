import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

type NiceCopy = Dictionary["nice"];

/** 데이터센터가 지수를 만들 때 지키는 세 가지 */
export function NicePrinciples({ t }: { t: NiceCopy["principles"] }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {t.items.map((item, index) => (
            <li key={item.title} className="border-t-2 border-ink pt-6">
              <p className="font-serif text-3xl text-gold lining-nums">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-ink/70">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 지수 산정 방식 공개 */
export function NiceMethod({ t }: { t: NiceCopy["method"] }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <dl className="mt-10 border-t-2 border-ink">
          {t.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="font-semibold">{row.label}</dt>
              <dd className="text-ink/70">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-ink/50">{t.note}</p>
      </div>
    </section>
  );
}
