import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";
import { listDistricts } from "@/lib/address/districts";
import { AddressChangeDesk } from "./address-change-desk";

/** 주소 변경 신고 섹션: 트렁크 보관 현황 + 신고서 */
export function AddressChange({
  t,
  directory,
  locale,
}: {
  t: Dictionary["branches"]["address"];
  directory: Dictionary["branches"]["directory"];
  locale: Locale;
}) {
  return (
    <section id="address" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[22rem_1fr]">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <div className="mt-10 bg-ink p-8 text-ivory">
            <p className="font-serif text-5xl font-semibold text-gold lining-nums">
              {t.trunkValue}
            </p>
            <p className="mt-3 text-sm text-ivory/70">{t.trunkLabel}</p>
            <p className="mt-6 border-t border-ivory/10 pt-4 text-xs text-ivory/50">
              {t.trunkFootnote}
            </p>
          </div>
        </div>
        <AddressChangeDesk
          t={t}
          locale={locale}
          groups={listDistricts(directory.branches)}
        />
      </div>
    </section>
  );
}
