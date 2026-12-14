"use client";

import { useEffect } from "react";
import { pickLocale } from "@/i18n/negotiate";
import { BASE_PATH } from "@/i18n/paths";

/** 첫 화면(/)에서 브라우저 언어를 보고 /ko/ 또는 /en/ 으로 보낸다. 서버가 없어서 브라우저에서 한다. */
export function LocaleRedirect() {
  useEffect(() => {
    const locale = pickLocale(navigator.languages.join(","));
    window.location.replace(`${BASE_PATH}/${locale}/`);
  }, []);
  return null;
}
