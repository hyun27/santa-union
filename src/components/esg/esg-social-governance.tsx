import { OnOrAfter } from "@/components/on-or-after";
import { ESG_REPORT_DATE } from "@/lib/season/schedule";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

type EsgCopy = Dictionary["esg"];

const TH = "border-b-2 border-ink px-4 py-3 text-left font-semibold";
const TD = "border-b border-ink/10 px-4 py-3 align-top";

/** 사회(S): 엘프·산타·어린이·모든 집 */
export function EsgSocial({ t }: { t: EsgCopy["social"] }) {
  return (
    <section id="social" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="whitespace-pre-line">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {t.items.map((item) => (
            <li key={item.title} className="bg-white p-8">
              <p className="flex items-baseline gap-3">
                <span className="font-serif text-4xl font-semibold text-santa-red lining-nums">
                  {item.value}
                </span>
                <span className="text-sm text-ink/50">{item.label}</span>
              </p>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-ink/70">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 지배구조(G): 어린이 자문위원이 있는 이사회 */
export function EsgGovernance({
  t,
  locale,
}: {
  t: EsgCopy["governance"];
  locale: string;
}) {
  return (
    <section id="governance" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] text-sm">
              <caption className="mb-3 text-left font-semibold">
                {t.boardTitle}
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={TH}>
                    {t.roleHeader}
                  </th>
                  <th scope="col" className={`${TH} w-20`}>
                    {t.countHeader}
                  </th>
                  <th scope="col" className={TH}>
                    {t.noteHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.board.map((row, index) => {
                  const isChildren = index === t.board.length - 1;
                  return (
                    <tr
                      key={row.role}
                      className={isChildren ? "bg-gold/10" : undefined}
                    >
                      <th
                        scope="row"
                        className={`${TD} text-left font-semibold`}
                      >
                        {row.role}
                      </th>
                      <td className={`${TD} tabular-nums`}>{row.count}</td>
                      <td className={`${TD} text-ink/70`}>{row.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="space-y-6">
            {t.items.map((item) => (
              <div key={item.title} className="border-l-2 border-gold pl-5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{item.body}</p>
              </div>
            ))}
            <Link
              href={`/${locale}/rules`}
              className="inline-block text-sm font-semibold text-santa-red hover:underline"
            >
              {t.rulesLink} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** ESG 성과 데이터 표 */
export function EsgData({ t }: { t: EsgCopy["data"] }) {
  return (
    <section id="data" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[36rem] bg-white text-sm">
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
                    className={`${TH} w-32 text-right tabular-nums`}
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
                      className={`${TD} text-right tabular-nums ${index === row.values.length - 1 ? "font-semibold text-santa-red" : "text-ink/70"}`}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-ink/50">
          <OnOrAfter
            date={ESG_REPORT_DATE}
            before={t.note}
            after={t.noteFinal}
          />
        </p>
      </div>
    </section>
  );
}
