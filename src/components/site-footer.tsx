import { getDictionary } from "@/i18n/dictionaries";

export async function SiteFooter() {
  const dict = await getDictionary();

  return (
    <footer className="mt-auto border-t border-ink/10 bg-ink text-ivory/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-xs">
        <p className="font-serif text-base text-ivory">{dict.brand.name}</p>
        <p>{dict.footer.address}</p>
        <p>{dict.footer.copyright}</p>
        <p>{dict.footer.imageCredit}</p>
      </div>
    </footer>
  );
}
