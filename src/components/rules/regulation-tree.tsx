import Link from "next/link";
import { groupByCategory, type RulesCopy } from "@/lib/rules/catalog";

/**
 * 왼쪽 규정 분류 트리. 보고 있는 규정의 분류는 펼쳐 두고 그 규정을 표시한다.
 * currentId가 없으면(규정정보 첫 화면) 모든 분류를 펼친다.
 */
export function RegulationTree({
  t,
  locale,
  currentId,
}: {
  t: RulesCopy;
  locale: string;
  currentId?: string;
}) {
  const groups = groupByCategory(t);

  return (
    <nav aria-label={t.regulationsPage.treeLabel} className="text-sm">
      <p className="bg-pine px-4 py-3 font-semibold text-ivory">
        {t.regulationsPage.treeLabel}
      </p>
      <ul className="border border-t-0 border-ink/15">
        {groups.map((group) => {
          const isOpen =
            currentId === undefined ||
            group.regulations.some((r) => r.id === currentId);
          return (
            <li key={group.id} className="border-b border-ink/10 last:border-0">
              <details open={isOpen} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-medium hover:bg-ivory [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-2 text-ink/40 tabular-nums">
                      {group.id}
                    </span>
                    {group.name}
                  </span>
                  <span
                    aria-hidden
                    className="text-ink/40 transition-transform group-open:rotate-90"
                  >
                    ›
                  </span>
                </summary>
                <ul className="pb-2">
                  {group.regulations.map((regulation) => {
                    const isCurrent = regulation.id === currentId;
                    return (
                      <li key={regulation.id}>
                        <Link
                          href={`/${locale}/rules/regulations/${regulation.id}`}
                          aria-current={isCurrent ? "page" : undefined}
                          className="flex gap-2 py-1.5 pr-4 pl-8 text-ink/70 hover:text-pine aria-[current=page]:font-semibold aria-[current=page]:text-pine"
                        >
                          <span className="shrink-0 text-ink/40 tabular-nums">
                            {regulation.code}
                          </span>
                          <span>{regulation.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
