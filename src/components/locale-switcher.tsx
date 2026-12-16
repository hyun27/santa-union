"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, type Locale } from "@/i18n/config";

/** 언어 이름은 번역하지 않고 그 언어로 적는다 (영어 화면에서도 "한국어"). */
const LOCALE_NAMES: Record<Locale, string> = { ko: "한국어", en: "English" };
const LOCALE_CODES: Record<Locale, string> = { ko: "KO", en: "EN" };

/** 버튼 글자색. 규정집 머리글처럼 어두운 띠 위에서는 dark */
const TONES = {
  light: "text-ink/70 hover:text-santa-red",
  dark: "text-ivory/80 hover:text-ivory",
} as const;

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}

/**
 * 지구본 버튼을 누르면 언어 목록이 열린다. 고르면 같은 페이지의 다른 언어로 간다.
 * 예: /ko/about → /en/about. 바깥을 누르거나 Esc를 누르면 닫힌다.
 */
export function LocaleSwitcher({
  current,
  label,
  tone = "light",
}: {
  current: Locale;
  label: string;
  tone?: keyof typeof TONES;
}) {
  const pathname = usePathname();
  const restOfPath = pathname.replace(/^\/[^/]+/, "");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label}: ${LOCALE_NAMES[current]}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1.5 px-1 py-1 text-xs font-semibold transition-colors ${TONES[tone]}`}
      >
        <GlobeIcon />
        <span>{LOCALE_CODES[current]}</span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden
          className={`size-2.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      <ul
        id={menuId}
        hidden={!open}
        aria-label={label}
        className="absolute top-full right-0 z-40 mt-2 min-w-36 border border-ink/10 bg-white py-1.5 text-sm text-ink shadow-lg"
      >
        {LOCALES.map((locale) => {
          const isCurrent = locale === current;
          return (
            <li key={locale}>
              <Link
                href={`/${locale}${restOfPath}`}
                hrefLang={locale}
                lang={locale}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-4 px-4 py-2 hover:bg-ivory hover:text-santa-red aria-[current=true]:font-semibold aria-[current=true]:text-santa-red"
              >
                {LOCALE_NAMES[locale]}
                {isCurrent && (
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m3 8.5 3 3 7-7" />
                  </svg>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
