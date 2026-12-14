import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { NAV_ITEMS } from "./nav-items";

export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const links = NAV_ITEMS.map(({ key, path }) => ({
    href: `/${locale}${path}`,
    text: dict.nav[key],
  }));

  return (
    <header className="relative z-20 border-b border-ink/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href={`/${locale}`} className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold text-santa-red">
            {dict.brand.name}
          </span>
          <span className="hidden text-[10px] tracking-widest text-gold uppercase sm:inline">
            {dict.brand.tagline}
          </span>
        </Link>

        <div className="flex items-center gap-3 lg:gap-6">
          <nav className="hidden gap-6 text-sm lg:flex">
            {links.map(({ href, text }) => (
              <Link
                key={href}
                href={href}
                className="text-ink/70 transition-colors hover:text-santa-red"
              >
                {text}
              </Link>
            ))}
          </nav>
          <LocaleSwitcher current={locale} label={dict.localeSwitcher.label} />
          <MobileMenu label={dict.menu.open} items={links} />
        </div>
      </div>
    </header>
  );
}
