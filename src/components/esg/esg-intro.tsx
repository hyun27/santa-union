import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

type EsgCopy = Dictionary["esg"];

/** 회장 ESG 메시지 */
export function EsgMessage({ t }: { t: EsgCopy["message"] }) {
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-xs font-medium tracking-[0.3em] text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-snug font-semibold whitespace-pre-line md:text-4xl md:leading-snug">
            {t.title}
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/75">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-2 text-right text-base font-semibold text-ink">
            {t.signature}
          </p>
        </div>
      </div>
    </section>
  );
}

/** ESG 전략 체계: 비전 + E·S·G 세 기둥 */
export function EsgStrategy({ t }: { t: EsgCopy["strategy"] }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <p className="mt-10 flex flex-col items-center gap-2 border border-gold/60 bg-ivory px-6 py-8 text-center">
          <span className="text-sm font-semibold text-gold">
            {t.visionLabel}
          </span>
          <span className="font-serif text-2xl font-semibold text-santa-red md:text-3xl">
            {t.vision}
          </span>
        </p>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {t.pillars.map((pillar) => (
            <li key={pillar.letter} className="border border-ink/10 p-8">
              <p className="flex items-baseline gap-3">
                <span className="font-serif text-5xl font-semibold text-pine">
                  {pillar.letter}
                </span>
                <span className="text-sm text-ink/50">{pillar.name}</span>
              </p>
              <h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/70">
                {pillar.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="text-gold">
                      ·
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
