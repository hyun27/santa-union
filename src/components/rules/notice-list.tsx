import type { RulesCopy } from "@/lib/rules/catalog";

/** 공지사항. 제목을 누르면 본문이 펼쳐진다. */
export function NoticeList({ notices }: { notices: RulesCopy["notices"] }) {
  return (
    <ul className="border-t-2 border-ink">
      {notices.map((notice) => (
        <li key={notice.title} className="border-b border-ink/10">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 px-2 py-4 hover:bg-ivory [&::-webkit-details-marker]:hidden">
              <span className="font-medium group-open:text-pine">
                {notice.title}
              </span>
              <span className="shrink-0 text-xs text-ink/50 tabular-nums">
                {notice.date}
              </span>
            </summary>
            <p className="px-2 pb-5 text-sm leading-relaxed text-ink/70">
              {notice.body}
            </p>
          </details>
        </li>
      ))}
    </ul>
  );
}
