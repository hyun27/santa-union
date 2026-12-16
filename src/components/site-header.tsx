import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";
import { navSections } from "./nav-items";

export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const sections = navSections(locale, dict.nav);
  const wishHref = `/${locale}/wish`;

  return (
    <header className="relative z-20 border-b border-ink/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href={`/${locale}`}
          className="flex items-baseline gap-2 whitespace-nowrap"
        >
          <span className="font-serif text-xl font-semibold text-santa-red">
            {dict.brand.name}
          </span>
          <span className="hidden text-[10px] tracking-widest text-gold uppercase sm:inline">
            {dict.brand.tagline}
          </span>
        </Link>

        <MainNav label={dict.nav.main} sections={sections} />

        <div className="flex items-center gap-3 lg:gap-4">
          <LocaleSwitcher current={locale} label={dict.localeSwitcher.label} />
          <Link
            href={wishHref}
            className="hidden bg-santa-red px-4 py-2 text-sm font-semibold whitespace-nowrap text-ivory transition-colors hover:bg-ink lg:inline-block"
          >
            {dict.nav.wishCta}
          </Link>
          <MobileMenu label={dict.menu.open} sections={sections} />
        </div>
      </div>
    </header>
  );
}
