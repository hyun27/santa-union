import { AddressChange } from "@/components/branches/address-change";
import { AssignmentFlow } from "@/components/branches/assignment-flow";
import { BranchMapSection } from "@/components/branches/branch-map-section";
import { UnionTiers } from "@/components/branches/union-tiers";
import { PageHero } from "@/components/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function BranchesPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.branches;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <UnionTiers t={t.tiers} />
      <AssignmentFlow t={t.flow} />
      <BranchMapSection t={t.map} />
      <AddressChange t={t.address} locale={locale} />
    </>
  );
}
