"use client";

import type { ReactNode } from "react";
import { isOnOrAfter } from "@/lib/season/season";
import { useContentDate } from "@/lib/season/use-today";

/**
 * 정해진 날짜가 되면 내용을 바꿔 보여 준다 (방문자 현지 날짜, 당일 포함).
 * 정적 사이트라 다시 배포하지 않아도 그날부터 바뀐다.
 */
export function OnOrAfter({
  date,
  before,
  after,
}: {
  date: string;
  before: ReactNode;
  after: ReactNode;
}) {
  const today = useContentDate();
  return <>{isOnOrAfter(today, date) ? after : before}</>;
}
