"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import type { NavSection } from "./nav-items";

/**
 * 모바일 전용 메뉴. 그룹 이름 아래에 하위 메뉴를 펼쳐 보여 준다.
 * 페이지가 바뀌면 key가 바뀌어 자동으로 닫히고, 같은 페이지의 #링크
 * (예: 엘프 적성검사)를 눌러도 닫는다.
 */
export function MobileMenu({
  label,
  sections,
}: {
  label: string;
  sections: ReadonlyArray<NavSection>;
}) {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <details key={pathname} ref={detailsRef} className="group lg:hidden">
      <summary
        aria-label={label}
        className="flex size-9 cursor-pointer list-none items-center justify-center text-ink [&::-webkit-details-marker]:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
          <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
        </svg>
      </summary>
      <nav className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink/10 bg-ivory shadow-lg">
        <div className="mx-auto max-w-6xl px-6 py-2">
          {sections.map((section, index) => (
            <div
              key={section.title ?? index}
              className="border-b border-ink/10 py-3 last:border-0"
            >
              {section.title && (
                <p className="py-1 text-xs font-semibold text-gold">
                  {section.title}
                </p>
              )}
              <ul className={section.title ? "grid grid-cols-2" : undefined}>
                {section.items.map(({ href, text }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={close}
                      className="block py-2.5 text-ink hover:text-santa-red"
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </details>
  );
}
