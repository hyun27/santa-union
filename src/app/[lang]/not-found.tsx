import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NotFound() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <section className="mx-auto w-full max-w-6xl px-6 py-24">
          <p className="font-serif text-6xl text-gold">404</p>
          <h1 className="mt-4 text-2xl font-semibold">{dict.notFound.title}</h1>
          <p className="mt-2 text-ink/70">{dict.notFound.body}</p>
          <Link
            href={`/${locale}`}
            className="mt-8 inline-block text-santa-red underline"
          >
            {dict.notFound.back}
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
