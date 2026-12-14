import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./config";
import type ko from "@/messages/ko.json";

export type Dictionary = typeof ko;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ko: () => import("@/messages/ko.json").then((module) => module.default),
  en: () => import("@/messages/en.json").then((module) => module.default),
};

/** 현재 URL의 언어(/ko, /en)를 읽는다. 지원하지 않는 언어면 404. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

/** 현재 언어의 문구 사전을 불러온다. 서버 컴포넌트에서만 사용. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
