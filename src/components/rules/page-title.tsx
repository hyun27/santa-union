import Link from "next/link";

/** 규정집 하위 페이지 머리: 이동 경로(홈 > 규정정보 > …)와 제목 */
export function PageTitle({
  locale,
  homeLabel,
  trail,
  title,
}: {
  locale: string;
  homeLabel: string;
  trail: ReadonlyArray<{ label: string; path?: string }>;
  title: string;
}) {
  return (
    <div className="border-b border-ink/10 bg-ivory">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <nav aria-label="breadcrumb" className="text-xs text-ink/50">
          <ol className="flex flex-wrap gap-1">
            <li>
              <Link href={`/${locale}/rules`} className="hover:text-pine">
                {homeLabel}
              </Link>
            </li>
            {trail.map(({ label, path }) => (
              <li key={label} className="before:mx-1 before:content-['>']">
                {path ? (
                  <Link href={`/${locale}${path}`} className="hover:text-pine">
                    {label}
                  </Link>
                ) : (
                  <span aria-current="page">{label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-3 text-2xl font-bold md:text-3xl">{title}</h1>
      </div>
    </div>
  );
}
