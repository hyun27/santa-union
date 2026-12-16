import { Avatar } from "@/components/avatar";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { OnOrAfter } from "@/components/on-or-after";
import { RESULTS_DATE } from "@/lib/season/schedule";
import { CostChart, DeliveriesChart } from "./ir-charts";

type IrCopy = Dictionary["ir"];

const TH = "border-b-2 border-ink px-4 py-3 text-left font-semibold";
const TD = "border-b border-ink/10 px-4 py-3 align-top";

export function IrHighlights({ t }: { t: IrCopy["highlights"] }) {
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <OnOrAfter
          date={RESULTS_DATE}
          before={<HighlightList title={t} asOf={t.asOf} items={t.items} />}
          after={
            <HighlightList
              title={t}
              asOf={t.final.asOf}
              items={t.final.items}
            />
          }
        />
      </div>
    </section>
  );
}

/** 핵심 지표. 12월 26일 잠정 실적 발표 전에는 '예정', 뒤에는 '완료' 수치를 보여 준다. */
function HighlightList({
  title,
  asOf,
  items,
}: {
  title: { eyebrow: string; title: string };
  asOf: string;
  items: IrCopy["highlights"]["items"];
}) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={title.eyebrow} title={title.title} />
        <p className="text-xs text-ink/50">{asOf}</p>
      </div>
      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-ink/10 bg-ink/10 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col bg-ivory p-8">
            <dt className="order-2 mt-2 text-sm text-ink/60">{item.label}</dt>
            <dd className="order-1 font-serif text-3xl font-semibold whitespace-nowrap text-santa-red lining-nums tabular-nums md:text-5xl">
              {item.value}
            </dd>
            <dd className="order-3 mt-3 text-xs text-ink/45">{item.note}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function IrCfoMessage({
  t,
  cfo,
}: {
  t: IrCopy["cfo"];
  cfo: Dictionary["people"]["elf4"];
}) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[14rem_1fr]">
        <div className="flex items-center gap-4 md:flex-col md:items-start">
          <Avatar
            person="elf4"
            alt={cfo.name}
            className="size-24 md:size-32"
            sizes="128px"
          />
          <div>
            <p className="font-semibold">{cfo.name}</p>
            <p className="text-sm text-ink/50">{cfo.title}</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.3em] text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
            {t.title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
            <OnOrAfter
              date={RESULTS_DATE}
              before={<Paragraphs items={t.paragraphs} />}
              after={<Paragraphs items={t.paragraphsFinal} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return items.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

export function IrPerformance({ t }: { t: IrCopy }) {
  return (
    <section id="performance" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={t.deliveries.eyebrow}
          title={t.deliveries.title}
          lead={t.deliveries.lead}
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="bg-white p-6 md:p-8">
            <DeliveriesChart t={t.deliveries} />
          </div>
          <div className="bg-white p-6 md:p-8">
            <CostChart t={t.costs} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function IrFinancials({ t }: { t: IrCopy["financials"] }) {
  const last = t.years.length - 1;
  return (
    <section id="financials" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.unitNote} />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="mb-3 text-left text-ink/60">
              {t.caption}
            </caption>
            <thead>
              <tr>
                <th scope="col" className={TH}>
                  {t.metricHeader}
                </th>
                {t.years.map((year) => (
                  <th
                    key={year}
                    scope="col"
                    className={`${TH} w-36 text-right`}
                  >
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.metric}>
                  <th scope="row" className={`${TD} text-left font-normal`}>
                    {row.metric}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={t.years[index]}
                      className={`${TD} text-right tabular-nums ${index === last ? "font-semibold" : "text-ink/70"}`}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-ink/50">{t.note}</p>
      </div>
    </section>
  );
}

export function IrShareholders({ t }: { t: IrCopy["shareholders"] }) {
  return (
    <section className="bg-santa-red bg-snow py-24 text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} tone="dark" />
          <div className="mt-10 flex items-center gap-6">
            <span
              aria-hidden
              className="size-28 shrink-0 rounded-full border-[14px] border-gold"
            />
            <p>
              <span className="block font-serif text-5xl font-semibold text-gold lining-nums">
                {t.share}
              </span>
              <span className="mt-1 block text-lg">{t.holder}</span>
            </p>
          </div>
          <p className="mt-8 text-ivory/75">{t.body}</p>
        </div>
        <div className="bg-ivory p-8 text-ink">
          <h3 className="font-serif text-2xl font-semibold">
            {t.dividendTitle}
          </h3>
          <dl className="mt-6 border-t-2 border-ink">
            {t.dividend.map((row) => (
              <div
                key={row.label}
                className="flex justify-between gap-4 border-b border-ink/10 py-4"
              >
                <dt className="text-ink/60">{row.label}</dt>
                <dd className="font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
