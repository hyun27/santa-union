"use client";

import { useSyncExternalStore } from "react";
import { toDateKey } from "./season";
import { CONTENT_DATE } from "./schedule";

const REFRESH_MS = 60_000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, REFRESH_MS);
  return () => clearInterval(id);
}

function getClientKey() {
  return toDateKey(new Date());
}

function getServerKey() {
  return null;
}

/**
 * 방문자의 오늘 날짜("2026-12-26"). 서버 렌더 때는 null.
 * 날짜가 바뀔 때만 값이 달라지므로 1분마다 확인해도 다시 그리지 않는다.
 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, getClientKey, getServerKey);
}

/** 서버 렌더 때는 콘텐츠 기준일, 브라우저에서는 방문자의 오늘 날짜 */
export function useContentDate(): string {
  return useToday() ?? CONTENT_DATE;
}
