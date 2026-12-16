import type { Dictionary } from "@/i18n/dictionaries";
import { OnOrAfter } from "@/components/on-or-after";
import { ANNUAL_DELIVERIES, COST_SHARES } from "@/lib/ir/data";
import { RESULTS_DATE } from "@/lib/season/schedule";

type IrCopy = Dictionary["ir"];

const Y_MAX = 25;
const Y_TICKS = [0, 5, 10, 15, 20, 25];

/**
 * 연간 배송 실적 막대 차트 (한 계열이라 범례 없음).
 * 막대에 마우스를 올리거나 키보드로 고르면 값이 뜨고, 표로도 볼 수 있다.
 * 0부터 그려서 "크게 늘지 않는" 모습이 그대로 보이게 한다.
 */
export function DeliveriesChart({ t }: { t: IrCopy["deliveries"] }) {
  const last = ANNUAL_DELIVERIES.length - 1;

  return (
    <figure>
      <figcaption className="text-sm font-semibold">{t.caption}</figcaption>
      <div className="mt-6 grid grid-cols-[2rem_1fr] gap-2">
        <div
          aria-hidden
          className="relative h-64 text-right text-[11px] text-ink/40 tabular-nums"
        >
          {Y_TICKS.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2"
              style={{ bottom: `${(tick / Y_MAX) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
        <div className="relative h-64">
          {Y_TICKS.map((tick) => (
            <span
              key={tick}
              aria-hidden
              className={`absolute inset-x-0 border-t ${tick === 0 ? "border-ink/40" : "border-ink/8"}`}
              style={{ bottom: `${(tick / Y_MAX) * 100}%` }}
            />
          ))}
          <ol className="absolute inset-0 flex items-end gap-[2px] px-1">
            {ANNUAL_DELIVERIES.map(({ year, value }, index) => {
              const provisional = index === last;
              const label = `${year}: ${value.toFixed(1)}${t.unit}${provisional ? ` (${t.provisional})` : ""}`;
              return (
                <li
                  key={year}
                  tabIndex={0}
                  aria-label={label}
                  className="group relative flex h-full flex-1 items-end justify-center outline-none"
                >
                  <span
                    className={`w-full max-w-10 rounded-t-[4px] transition-opacity group-hover:opacity-80 group-focus-visible:ring-2 group-focus-visible:ring-gold ${provisional ? "bg-[repeating-linear-gradient(135deg,var(--color-santa-red)_0_4px,color-mix(in_oklab,var(--color-santa-red)_55%,white)_4px_8px)]" : "bg-santa-red"}`}
                    style={{ height: `${(value / Y_MAX) * 100}%` }}
                  />
                  {(index === 0 || provisional) && (
                    <span
                      aria-hidden
                      className="absolute text-xs font-semibold text-ink tabular-nums"
                      style={{
                        bottom: `calc(${(value / Y_MAX) * 100}% + 6px)`,
                      }}
                    >
                      {value.toFixed(1)}
                    </span>
                  )}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full z-10 mb-1 hidden bg-ink px-2 py-1 text-xs whitespace-nowrap text-ivory group-hover:block group-focus-visible:block"
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <div />
        <div
          aria-hidden
          className="flex gap-[2px] px-1 text-center text-[11px] text-ink/50 tabular-nums"
        >
          {ANNUAL_DELIVERIES.map(({ year }) => (
            <span key={year} className="flex-1">
              <span className="hidden sm:inline">{year}</span>
              <span className="sm:hidden">’{String(year).slice(2)}</span>
            </span>
          ))}
        </div>
      </div>

      <details className="mt-6 text-sm">
        <summary className="cursor-pointer text-ink/60 hover:text-santa-red">
          {t.tableToggle}
        </summary>
        <table className="mt-3 w-full max-w-sm">
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="py-2 text-left font-semibold">
                {t.yearHeader}
              </th>
              <th scope="col" className="py-2 text-right font-semibold">
                {t.valueHeader}
              </th>
            </tr>
          </thead>
          <tbody>
            {ANNUAL_DELIVERIES.map(({ year, value }, index) => (
              <tr key={year} className="border-b border-ink/10">
                <th scope="row" className="py-2 text-left font-normal">
                  {year}
                  {index === last && ` (${t.provisional})`}
                </th>
                <td className="py-2 text-right tabular-nums">
                  {value.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="mt-4 text-xs text-ink/50">
        <OnOrAfter date={RESULTS_DATE} before={t.note} after={t.noteFinal} />
      </p>
    </figure>
  );
}

/** 부문별 비용 비중 가로 막대. 항목이 다섯 개뿐이라 값을 막대 옆에 바로 적는다. */
export function CostChart({ t }: { t: IrCopy["costs"] }) {
  const largest = Math.max(...COST_SHARES.map((c) => c.share));

  return (
    <figure>
      <h3 className="text-sm font-semibold">{t.title}</h3>
      <figcaption className="sr-only">{t.caption}</figcaption>
      <dl className="mt-6 space-y-4">
        {COST_SHARES.map(({ key, share }) => (
          <div key={key}>
            <dt className="text-sm text-ink/70">{t.labels[key]}</dt>
            <dd className="mt-1 flex items-center gap-3">
              <span
                aria-hidden
                className="h-3 rounded-r-[4px] bg-santa-red"
                style={{ width: `${(share / largest) * 80}%` }}
              />
              <span className="text-sm font-semibold tabular-nums">
                {share}%
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-ink/50">{t.note}</p>
    </figure>
  );
}
