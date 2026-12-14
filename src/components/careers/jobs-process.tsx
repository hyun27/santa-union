import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

/** 채용 중인 포지션 */
export function JobList({ t }: { t: Dictionary["careers"]["jobs"] }) {
  return (
    <section id="jobs" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-12 border-t-2 border-ink">
          {t.items.map((job) => (
            <li
              key={job.title}
              className="grid gap-3 border-b border-ink/10 py-6 md:grid-cols-[12rem_1fr_14rem] md:gap-8"
            >
              <p className="text-sm font-medium text-santa-red">{job.team}</p>
              <div>
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{job.body}</p>
              </div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-ink/50">{t.locationLabel}</dt>
                <dd>{job.location}</dd>
                <dt className="text-ink/50">{t.typeLabel}</dt>
                <dd>{job.type}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 채용 절차 */
export function HiringProcess({ t }: { t: Dictionary["careers"]["process"] }) {
  return (
    <section id="process" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-4 border border-ink/10 bg-ivory px-5 py-4 lg:flex-col lg:items-start"
            >
              <span className="font-serif text-2xl text-gold lining-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-medium">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
