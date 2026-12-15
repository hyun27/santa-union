import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MobileMenu } from "@/components/mobile-menu";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { portalLinks } from "./portal-links";

/** 규정집 전용 머리글. 회사 홈페이지와는 다른 "사내 시스템" 느낌으로 둔다. */
export async function PortalHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.rules.portal;
  const links = portalLinks(locale, t.nav);

  return (
    <header className="border-b border-ink/15 bg-white">
      <div className="bg-pine text-xs text-ivory/80">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-6">
          <Link href={`/${locale}`} className="hover:text-ivory">
            ← {t.backHome}
          </Link>
          <div className="[&_a]:text-ivory/60 [&_a[aria-current]]:text-gold">
            <LocaleSwitcher
              current={locale}
              label={dict.localeSwitcher.label}
            />
          </div>
        </div>
      </div>
      <div className="relative z-20">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href={`/${locale}/rules`} className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-semibold text-santa-red">
              {t.orgName}
            </span>
            <span className="text-xl font-bold text-ink">{t.siteName}</span>
          </Link>
          <nav className="hidden gap-8 text-[15px] font-medium lg:flex">
            {links.map(({ href, text }) => (
              <Link
                key={href}
                href={href}
                className="text-ink/80 transition-colors hover:text-pine"
              >
                {text}
              </Link>
            ))}
          </nav>
          <MobileMenu label={t.menuOpen} items={links} />
        </div>
      </div>
    </header>
  );
}
