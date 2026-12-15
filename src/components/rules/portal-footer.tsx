import { getDictionary } from "@/i18n/dictionaries";

export async function PortalFooter() {
  const dict = await getDictionary();
  const t = dict.rules.portal;

  return (
    <footer className="mt-auto border-t border-ink/15 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-8 text-xs text-ink/50">
        <p className="text-sm font-semibold text-ink/70">
          {t.orgName} {t.siteName}
        </p>
        <p>{t.footerAddress}</p>
        <p>{t.footerContact}</p>
        <p className="mt-2">{t.footerCopyright}</p>
      </div>
    </footer>
  );
}
