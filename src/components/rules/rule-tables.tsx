import type { Dictionary } from "@/i18n/dictionaries";

type RulesCopy = Dictionary["rules"];

const CAPTION = "mb-3 text-left text-sm font-semibold text-ink";
const TH = "border-b-2 border-ink px-4 py-3 text-left font-semibold";
const TD = "border-b border-ink/10 px-4 py-3 align-top";

/** 제4조: 연장 수령 당첨 확률 */
export function OddsTable({ t }: { t: RulesCopy["odds"] }) {
  return (
    <div className="mt-5 max-w-md">
      <table className="w-full text-sm">
        <caption className={CAPTION}>{t.caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={TH}>
              {t.ageHeader}
            </th>
            <th scope="col" className={`${TH} text-right`}>
              {t.oddsHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.age}>
              <th scope="row" className={`${TD} text-left font-normal`}>
                {row.age}
              </th>
              <td
                className={`${TD} text-right font-semibold text-santa-red tabular-nums`}
              >
                {row.odds}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-ink/50">{t.note}</p>
    </div>
  );
}

/** 제6조: 제재 등급. 좁은 화면에서는 옆으로 밀어서 본다. */
export function SanctionsTable({ t }: { t: RulesCopy["sanctions"] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[40rem] text-sm">
        <caption className={CAPTION}>{t.caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={`${TH} w-16`}>
              {t.levelHeader}
            </th>
            <th scope="col" className={`${TH} w-36`}>
              {t.nameHeader}
            </th>
            <th scope="col" className={TH}>
              {t.examplesHeader}
            </th>
            <th scope="col" className={TH}>
              {t.effectHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row, index) => {
            const isLast = index === t.rows.length - 1;
            return (
              <tr key={row.level} className={isLast ? "bg-santa-red/5" : ""}>
                <td
                  className={`${TD} font-serif text-lg text-gold lining-nums`}
                >
                  {row.level}
                </td>
                <th
                  scope="row"
                  className={`${TD} text-left font-semibold ${isLast ? "text-santa-red" : ""}`}
                >
                  {row.name}
                </th>
                <td className={`${TD} text-ink/70`}>{row.examples}</td>
                <td className={`${TD} text-ink/70`}>{row.effect}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
