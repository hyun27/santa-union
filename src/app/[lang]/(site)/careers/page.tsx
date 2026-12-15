import { AptitudeQuiz } from "@/components/careers/aptitude-quiz";
import { HiringProcess, JobList } from "@/components/careers/jobs-process";
import {
  BenefitsSection,
  TalentSection,
} from "@/components/careers/talent-benefits";
import { WhySection } from "@/components/careers/why-section";
import { WorkSection } from "@/components/careers/work-section";
import { PageHero } from "@/components/page-hero";
import { getDictionary } from "@/i18n/dictionaries";

export default async function CareersPage() {
  const dict = await getDictionary();
  const t = dict.careers;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <WhySection t={t.why} />
      <WorkSection t={t.work} people={dict.people} />
      <TalentSection t={t.talent} />
      <BenefitsSection t={t.benefits} />
      <JobList t={t.jobs} />
      <HiringProcess t={t.process} />
      <AptitudeQuiz t={t.quiz} people={dict.people} />
    </>
  );
}
