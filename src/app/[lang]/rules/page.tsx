import Link from "next/link";
import { BlacklistLookup } from "@/components/rules/blacklist-lookup";
import { NoticeList } from "@/components/rules/notice-list";
import { SearchBox } from "@/components/rules/search-box";
import { UpdatesTable } from "@/components/rules/updates-table";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";
import { groupByCategory } from "@/lib/rules/catalog";

const RECENT_UPDATES = 5;

function SectionHeader({
  title,
  more,
  href,
}: {
  title: string;
  more: string;
  href: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <h2 className="text-lg font-bold">{title}</h2>
      <Link href={href} className="text-xs text-ink/50 hover:text-pine">
        {more}
      </Link>
    </div>
  );
}

export default async function RulesHomePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules;
  const h = t.home;

  return (
    <>
      <section className="border-b border-ink/10 bg-ivory">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h1 className="text-3xl font-bold md:text-4xl">{h.title}</h1>
          <p className="mt-3 text-ink/60">{h.lead}</p>
          <div className="mt-8">
            <SearchBox
              locale={locale}
              id="rules-home-search"
              label={h.searchLabel}
              placeholder={h.searchPlaceholder}
              submit={h.searchSubmit}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-14">
          <section>
            <SectionHeader
              title={h.regulationsTitle}
              more={h.more}
              href={`/${locale}/rules/regulations`}
            />
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {groupByCategory(t).map((group) => (
                <li key={group.id}>
                  <Link
                    href={`/${locale}/rules/regulations/${group.regulations[0].id}`}
                    className="block h-full border border-ink/15 p-5 transition-colors hover:border-pine"
                  >
                    <span className="text-xs text-ink/40 tabular-nums">
                      {group.id}
                    </span>
                    <span className="mt-1 block font-semibold">
                      {group.name}
                    </span>
                    <span className="mt-2 block text-xs text-pine">
                      {fillTemplate(h.regulationCountFormat, {
                        count: String(group.regulations.length),
                      })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeader
              title={h.updatesTitle}
              more={h.more}
              href={`/${locale}/rules/updates`}
            />
            <UpdatesTable t={t} locale={locale} limit={RECENT_UPDATES} />
          </section>
        </div>

        <aside className="space-y-10">
          <section>
            <SectionHeader
              title={h.noticesTitle}
              more={h.more}
              href={`/${locale}/rules/notices`}
            />
            <NoticeList notices={t.notices} />
          </section>
          <BlacklistLookup t={t.blacklist} />
          <section>
            <h2 className="mb-3 text-lg font-bold">{h.shortcutsTitle}</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {h.shortcuts.map((shortcut) => (
                <li key={shortcut.label}>
                  <Link
                    href={`/${locale}${shortcut.path}`}
                    className="block border border-ink/15 px-3 py-2.5 text-ink/70 hover:border-pine hover:text-pine"
                  >
                    {shortcut.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
