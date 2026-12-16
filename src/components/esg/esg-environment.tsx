import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

type EnvironmentCopy = Dictionary["esg"]["environment"];

/** 환경(E): 로드맵, 순록 은퇴 목장, 자원 순환 */
export function EsgEnvironment({ t }: { t: EnvironmentCopy }) {
  return (
    <section id="environment" className="scroll-mt-4 bg-pine py-24 text-ivory">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          tone="dark"
        />

        <h3 className="mt-16 text-sm font-semibold text-gold">
          {t.roadmapTitle}
        </h3>
        <ol className="mt-6 grid gap-px bg-ivory/15 md:grid-cols-5">
          {t.roadmap.map((step) => {
            const done = step.status === "done";
            return (
              <li key={step.year} className="bg-pine p-6 md:pt-8">
                <p className="flex items-center justify-between gap-2">
                  <span className="font-serif text-3xl font-semibold lining-nums">
                    {step.year}
                  </span>
                  <span
                    className={`border px-2 py-0.5 text-[11px] ${done ? "border-gold text-gold" : "border-ivory/40 text-ivory/60"}`}
                  >
                    {done ? t.statusDone : t.statusPlanned}
                  </span>
                </p>
                <p className="mt-4 font-semibold">{step.title}</p>
                <p className="mt-2 text-sm text-ivory/65">{step.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="self-start border border-ivory/20 p-8">
            <h3 className="font-serif text-2xl font-semibold">
              {t.farm.title}
            </h3>
            <p className="mt-3 text-ivory/70">{t.farm.body}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {t.farm.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-ivory/60">{stat.label}</dt>
                  <dd className="font-serif text-2xl font-semibold text-gold lining-nums md:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold">
              {t.circular.title}
            </h3>
            <ul className="mt-4 divide-y divide-ivory/15">
              {t.circular.items.map((item) => (
                <li
                  key={item.label}
                  className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_1fr]"
                >
                  <p className="font-serif text-3xl font-semibold text-gold lining-nums">
                    {item.value}
                  </p>
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="mt-1 text-sm text-ivory/65">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
