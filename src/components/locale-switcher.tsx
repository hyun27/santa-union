"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/i18n/config";

const LOCALE_LABELS: Record<Locale, string> = { ko: "KO", en: "EN" };

/** 같은 페이지를 다른 언어로 연다. 예: /ko/about → /en/about */
export function LocaleSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const restOfPath = pathname.replace(/^\/[^/]+/, "");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-xs">
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${restOfPath}`}
          hrefLang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={
            locale === current
              ? "rounded px-2 py-1 font-semibold text-santa-red"
              : "rounded px-2 py-1 text-ink/50 hover:text-ink"
          }
        >
          {LOCALE_LABELS[locale]}
        </Link>
      ))}
    </nav>
  );
}
