"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { isOnOrAfter } from "@/lib/season/season";
import { useContentDate } from "@/lib/season/use-today";

type DisclosureCopy = Dictionary["ir"]["disclosures"];

const TH = "border-b-2 border-ink px-4 py-3 text-left font-semibold";
const TD = "border-b border-ink/10 px-4 py-3 align-top";

/**
 * 공시 목록과 IR 일정. 공시는 공시일이 되어야 목록에 나타나고,
 * 일정은 날짜가 지나면 '완료'로 표시된다.
 */
export function IrDisclosures({
  t,
  locale,
}: {
  t: DisclosureCopy;
  locale: string;
}) {
  const today = useContentDate();
  const published = t.items.filter((item) => isOnOrAfter(today, item.date));

  return (
    <section id="disclosures" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-sm">
              <thead>
                <tr>
                  <th scope="col" className={`${TH} w-28`}>
                    {t.dateHeader}
                  </th>
                  <th scope="col" className={`${TH} w-32`}>
                    {t.typeHeader}
                  </th>
                  <th scope="col" className={TH}>
                    {t.titleHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                {published.map((item) => (
                  <tr key={`${item.date}-${item.title}`}>
                    <td
                      className={`${TD} whitespace-nowrap text-ink/60 tabular-nums`}
                    >
                      {item.date}
                    </td>
                    <td className={`${TD} text-ink/60`}>{item.type}</td>
                    <td className={TD}>
                      {item.path ? (
                        <Link
                          href={`/${locale}${item.path}`}
                          className="text-ink hover:text-santa-red hover:underline"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        item.title
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <IrCalendar t={t} today={today} />
      </div>
    </section>
  );
}

function IrCalendar({ t, today }: { t: DisclosureCopy; today: string }) {
  return (
    <div>
      <h3 className="font-serif text-2xl font-semibold">{t.calendarTitle}</h3>
      <ol className="mt-6 space-y-5 border-l border-gold pl-6">
        {t.calendar.map((event) => {
          const isDone = !isOnOrAfter(event.date, today);
          return (
            <li key={event.date} className="relative">
              <span
                aria-hidden
                className={`absolute top-1.5 -left-[29px] size-2.5 rounded-full ${isDone ? "bg-ink/25" : "bg-santa-red"}`}
              />
              <p className="flex items-center gap-2 text-sm text-ink/50 tabular-nums">
                {event.date}
                {isDone && (
                  <span className="rounded-sm bg-ink/8 px-1.5 py-0.5 text-xs text-ink/60">
                    {t.doneLabel}
                  </span>
                )}
              </p>
              <p
                className={`mt-1 font-semibold ${isDone ? "text-ink/50" : ""}`}
              >
                {event.title}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
