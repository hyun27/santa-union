import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function SiteFooter() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <footer className="mt-auto border-t border-ink/10 bg-ink text-ivory/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-xs">
        <p className="font-serif text-base text-ivory">{dict.brand.name}</p>
        <p>{dict.footer.address}</p>
        <p>
          <Link
            href={`/${locale}/rules`}
            className="underline-offset-2 hover:text-ivory hover:underline"
          >
            {dict.nav.rules}
          </Link>
        </p>
        <p>{dict.footer.copyright}</p>
        <p>{dict.footer.imageCredit}</p>
      </div>
    </footer>
  );
}
