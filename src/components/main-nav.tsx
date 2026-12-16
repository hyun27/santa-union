"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { isCurrentSection, type NavSection } from "./nav-items";

const PANEL_OPEN =
  "group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

/**
 * 넓은 화면의 그룹 메뉴. 그룹에 마우스를 올리거나 키보드로 들어가면(focus-within)
 * 하위 메뉴가 펼쳐진다. 지금 보고 있는 페이지의 그룹은 밑줄로 표시한다.
 *
 * 메뉴를 누르면 마우스가 아직 그 위에 있고 링크에 포커스가 남아서 펼쳐진 채로
 * 있게 된다. 그래서 누른 그룹은 마우스가 그룹 밖으로 나갈 때까지 닫아 둔다.
 */
export function MainNav({
  label,
  sections,
}: {
  label: string;
  sections: ReadonlyArray<NavSection>;
}) {
  const pathname = usePathname();
  const [closed, setClosed] = useState<string | null>(null);

  function closeAfterClick(title: string | undefined) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.currentTarget.blur();
      setClosed(title ?? null);
    };
  }

  return (
    <nav aria-label={label} className="hidden h-full lg:block">
      <ul className="flex h-full text-[15px] whitespace-nowrap">
        {sections.map((section) => {
          const isCurrent = isCurrentSection(section, pathname);
          return (
            <li
              key={section.title}
              onMouseLeave={() => setClosed(null)}
              className="group relative flex h-full"
            >
              <Link
                href={section.href ?? section.items[0].href}
                onClick={closeAfterClick(section.title)}
                aria-current={isCurrent ? "true" : undefined}
                className="flex items-center border-b-2 border-transparent px-4 font-medium text-ink/80 transition-colors group-hover:text-santa-red aria-[current=true]:border-santa-red aria-[current=true]:text-santa-red xl:px-5"
              >
                {section.title}
              </Link>
              <ul
                className={`invisible absolute top-full left-1/2 z-30 min-w-44 -translate-x-1/2 border-t-2 border-santa-red bg-white py-2 opacity-0 shadow-lg transition-opacity ${closed === section.title ? "" : PANEL_OPEN}`}
              >
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAfterClick(section.title)}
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
