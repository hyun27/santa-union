"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** 모바일 전용 메뉴. 페이지가 바뀌면 key가 바뀌어 자동으로 닫힌다. */
export function MobileMenu({
  label,
  items,
}: {
  label: string;
  items: ReadonlyArray<{ href: string; text: string }>;
}) {
  const pathname = usePathname();

  return (
    <details key={pathname} className="group lg:hidden">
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
      <nav className="absolute inset-x-0 top-16 border-b border-ink/10 bg-ivory shadow-lg">
        <ul className="mx-auto flex max-w-6xl flex-col px-6 py-2">
          {items.map(({ href, text }) => (
            <li key={href}>
              <Link
                href={href}
                className="block border-b border-ink/5 py-4 text-ink last:border-0 hover:text-santa-red"
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
