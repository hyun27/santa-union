"use client";

import { useSyncExternalStore } from "react";
import { getDeliveryStatus } from "@/lib/delivery-countdown";

const REFRESH_MS = 60_000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, REFRESH_MS);
  return () => clearInterval(id);
}

/** 날짜가 바뀔 때만 값이 달라지도록 '연-월-일' 문자열을 스냅샷으로 사용 */
function getDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function getServerDateKey() {
  return null;
}

/** 방문자 현지 날짜 기준 D-day 배지. 서버 렌더 때는 자리만 잡아 두고 브라우저에서 채운다. */
export function DeliveryCountdown({
  beforeLabel,
  liveLabel,
}: {
  beforeLabel: string;
  liveLabel: string;
}) {
  const dateKey = useSyncExternalStore(subscribe, getDateKey, getServerDateKey);
  const status = dateKey ? getDeliveryStatus(new Date()) : null;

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
          <span className="text-ivory/80">{beforeLabel}</span>
          <span className="font-semibold text-gold tabular-nums">
            D-{status.days}
          </span>
        </>
      )}
    </div>
  );
}
