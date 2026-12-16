"use client";

import { getDeliveryStatus } from "@/lib/delivery-countdown";
import { fillTemplate } from "@/lib/fill-template";
import { fromDateKey, getSeason } from "@/lib/season/season";
import { useToday } from "@/lib/season/use-today";

/**
 * 방문자 현지 날짜 기준 D-day 배지. 서버 렌더 때는 자리만 잡아 두고 브라우저에서 채운다.
 * 12월 26일부터는 그해 시즌 배송 완료를 알리고 다음 배송까지 센다.
 */
export function DeliveryCountdown({
  beforeLabel,
  liveLabel,
  doneLabel,
}: {
  beforeLabel: string;
  liveLabel: string;
  doneLabel: string;
}) {
  const today = useToday();
  const now = today ? fromDateKey(today) : null;
  const status = now ? getDeliveryStatus(now) : null;
  const season = now ? getSeason(now) : null;
  const label =
    season?.phase === "closed"
      ? fillTemplate(doneLabel, { year: String(season.year) })
      : beforeLabel;

  return (
    <div
      className="inline-flex min-h-9 items-center gap-3 rounded-full border border-gold/40 bg-ink/20 px-4 py-1.5 text-sm"
      aria-live="polite"
    >
      <span
        aria-hidden
        className="size-2 rounded-full bg-gold motion-safe:animate-pulse"
      />
      {status?.phase === "live" && <span>{liveLabel}</span>}
      {status?.phase === "before" && (
        <>
          <span className="text-ivory/80">{label}</span>
          <span className="font-semibold text-gold tabular-nums">
            D-{status.days}
          </span>
        </>
      )}
    </div>
  );
}
