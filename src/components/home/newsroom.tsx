"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";
import { isOnOrAfter } from "@/lib/season/season";
import { useContentDate } from "@/lib/season/use-today";

type NewsCopy = Dictionary["home"]["news"];

const VISIBLE_COUNT = 3;

/** 최신 소식 3건. 게시일이 아직 안 된 소식은 그날이 되면 맨 위에 나타난다. */
export function Newsroom({ t }: { t: NewsCopy }) {
  const today = useContentDate();
  const items = t.items
    .filter((item) => isOnOrAfter(today, item.publishedOn))
    .slice(0, VISIBLE_COUNT);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item) => (
            <li
              key={item.publishedOn}
              className="grid gap-2 py-6 md:grid-cols-[8rem_8rem_1fr] md:items-baseline md:gap-6"
            >
              <time
                dateTime={item.publishedOn}
                className="text-sm text-ink/50 tabular-nums"
              >
                {item.date}
              </time>
              <span className="text-xs font-medium tracking-wide text-santa-red">
                {item.category}
              </span>
              <p className="text-ink md:text-lg">{item.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
