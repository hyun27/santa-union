import Link from "next/link";
import {
  toUpdateStatus,
  type RulesCopy,
  type UpdateStatus,
} from "@/lib/rules/catalog";

const STATUS_STYLE: Record<UpdateStatus, string> = {
  enacted: "border-pine text-pine",
  amended: "border-gold text-ink",
  repealed: "border-ink/30 text-ink/50",
};

/** 최신 제·개정정보 표. limit을 주면 앞에서부터 그만큼만 보여 준다. */
export function UpdatesTable({
  t,
  locale,
  limit,
}: {
  t: RulesCopy;
  locale: string;
  limit?: number;
}) {
  const p = t.updatesPage;
  const total = t.updates.length;
  const rows = t.updates.slice(0, limit);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[40rem] border-t-2 border-ink text-sm">
        <caption className="sr-only">{p.title}</caption>
        <thead className="bg-ivory">
          <tr>
            <th scope="col" className="w-16 px-3 py-3 font-medium">
              {p.numberHeader}
            </th>
            <th scope="col" className="px-3 py-3 text-left font-medium">
              {p.nameHeader}
            </th>
            <th scope="col" className="w-20 px-3 py-3 font-medium">
              {p.statusHeader}
            </th>
            <th scope="col" className="w-28 px-3 py-3 font-medium">
              {p.dateHeader}
            </th>
            <th scope="col" className="w-32 px-3 py-3 font-medium">
              {p.linkHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((update, index) => {
            const status = toUpdateStatus(update.status);
            return (
              <tr
                key={`${update.title}-${update.date}`}
                className="border-b border-ink/10"
              >
                <td className="px-3 py-3 text-center text-ink/50 tabular-nums">
                  {total - index}
                </td>
                <td className="px-3 py-3">
                  <p className="font-medium">{update.title}</p>
                  <p className="mt-0.5 text-xs text-ink/50">{update.reason}</p>
                </td>
                <td className="px-3 py-3 text-center">
                  <span
                    className={`inline-block border px-2 py-0.5 text-xs ${STATUS_STYLE[status]}`}
                  >
                    {p.statuses[status]}
                  </span>
                </td>
                <td className="px-3 py-3 text-center text-ink/70 tabular-nums">
                  {update.date}
                </td>
                <td className="px-3 py-3 text-center">
                  {update.regulation !== undefined ? (
                    <Link
                      href={`/${locale}/rules/regulations/${update.regulation}`}
                      className="text-pine underline-offset-2 hover:underline"
                    >
                      {p.viewAll}
                    </Link>
                  ) : (
                    <span className="text-ink/40">{p.repealedLink}</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
