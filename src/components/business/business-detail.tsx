import Link from "next/link";
import type { ComponentType } from "react";
import { Avatar } from "@/components/avatar";
import type { PersonKey } from "@/components/people";
import type { Dictionary } from "@/i18n/dictionaries";

type AreaCopy = Dictionary["business"]["areas"]["workshop"];
type Lead = { key: PersonKey; copy: Dictionary["people"][PersonKey] };

/** 사업 하나의 상세 소개. index가 홀수면 배경색을 바꿔 구역을 구분한다. */
export function BusinessDetail({
  id,
  Icon,
  t,
  index,
  lead,
  leadLabel,
  action,
}: {
  id: string;
  Icon: ComponentType;
  t: AreaCopy;
  index: number;
  lead: Lead;
  leadLabel: string;
  /** 사업 소개 아래에 붙는 바로가기 (예: 착한아이 지수 조회) */
  action?: { href: string; label: string };
}) {
  const background = index % 2 === 0 ? "bg-ivory" : "bg-white";

  return (
    <section id={id} className={`scroll-mt-4 py-24 ${background}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <div className="text-santa-red">
            <Icon />
          </div>
          <p className="mt-8 text-xs font-medium tracking-[0.3em] text-gold">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
            {t.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            {t.summary}
          </p>
          {action && (
            <Link
              href={action.href}
              className="mt-6 inline-block bg-santa-red px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ink"
            >
              {action.label} →
            </Link>
          )}
          <LeadCard lead={lead} label={leadLabel} />
        </div>

        <div className="flex flex-col gap-10">
          <dl className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col p-6 ${background}`}
              >
                <dt className="mt-2 text-xs leading-snug text-ink/60">
                  {stat.label}
                </dt>
                <dd className="order-first font-serif text-2xl font-semibold text-santa-red lining-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="text-sm font-semibold text-ink/60">
              {t.stepsTitle}
            </h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.steps.map((step, stepIndex) => (
                <li
                  key={step}
                  className="flex items-center gap-4 border border-ink/10 bg-white/60 px-4 py-3"
                >
                  <span className="font-serif text-sm text-gold lining-nums">
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadCard({ lead, label }: { lead: Lead; label: string }) {
  return (
    <div className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-6">
      <Avatar
        person={lead.key}
        alt={`${lead.copy.name} · ${lead.copy.title}`}
      />
      <div>
        <p className="text-xs tracking-wide text-gold">{label}</p>
        <p className="font-semibold">{lead.copy.name}</p>
        <p className="text-sm text-ink/60">{lead.copy.title}</p>
      </div>
    </div>
  );
}
