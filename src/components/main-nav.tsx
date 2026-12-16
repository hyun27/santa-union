"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentSection, type NavSection } from "./nav-items";

/**
 * 넓은 화면의 그룹 메뉴. 그룹에 마우스를 올리거나 키보드로 들어가면(focus-within)
 * 하위 메뉴가 펼쳐진다. 지금 보고 있는 페이지의 그룹은 밑줄로 표시한다.
 */
export function MainNav({
  label,
  sections,
}: {
  label: string;
  sections: ReadonlyArray<NavSection>;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="hidden h-full lg:block">
      <ul className="flex h-full text-[15px] whitespace-nowrap">
        {sections.map((section) => {
          const isCurrent = isCurrentSection(section, pathname);
          return (
            <li key={section.title} className="group relative flex h-full">
              <Link
                href={section.href ?? section.items[0].href}
                aria-current={isCurrent ? "true" : undefined}
                className="flex items-center border-b-2 border-transparent px-4 font-medium text-ink/80 transition-colors group-hover:text-santa-red aria-[current=true]:border-santa-red aria-[current=true]:text-santa-red xl:px-5"
              >
                {section.title}
              </Link>
              <ul className="invisible absolute top-full left-1/2 z-30 min-w-44 -translate-x-1/2 border-t-2 border-santa-red bg-white py-2 opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block px-5 py-2.5 text-sm text-ink/75 hover:bg-ivory hover:text-santa-red focus-visible:bg-ivory focus-visible:text-santa-red"
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
