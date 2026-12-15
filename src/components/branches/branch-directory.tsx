import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHeading } from "@/components/section-heading";
import { fillTemplate } from "@/lib/fill-template";

type DirectoryCopy = Dictionary["branches"]["directory"];
type Branch = DirectoryCopy["branches"][number];
type District = Branch["offices"][number]["districts"][number];
type VehicleKey = keyof DirectoryCopy["vehicles"];

/** 대륙 본부마다 국가 지부 한 곳씩 펼쳐 보는 지부 목록. 첫 지부만 처음부터 펼쳐 둔다. */
export function BranchDirectory({ t }: { t: DirectoryCopy }) {
  return (
    <section id="directory" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="mt-12 border-t-2 border-ink">
          {t.branches.map((branch, index) => (
            <li key={branch.name} className="border-b border-ink/10">
              <BranchItem t={t} branch={branch} open={index === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BranchItem({
  t,
  branch,
  open,
}: {
  t: DirectoryCopy;
  branch: Branch;
  open: boolean;
}) {
  const districtCount = branch.offices.reduce(
    (sum, office) => sum + office.districts.length,
    0,
  );

  return (
    <details open={open} className="group">
      <summary className="flex cursor-pointer list-none items-start gap-6 py-7 [&::-webkit-details-marker]:hidden">
        <div className="flex-1">
          <p className="text-xs tracking-widest text-gold">{branch.region}</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold group-open:text-santa-red">
            {branch.name}
          </h3>
          <p className="mt-2 max-w-2xl text-ink/70">{branch.body}</p>
        </div>
        <p className="hidden shrink-0 pt-6 text-sm text-ink/50 sm:block">
          {t.officesLabel} {branch.offices.length} · {t.districtsLabel}{" "}
          {districtCount}
        </p>
        <span
          aria-hidden
          className="pt-6 text-xl leading-none text-ink/40 transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>

      <div className="grid gap-10 pb-10 lg:grid-cols-2">
        {branch.offices.map((office) => (
          <div key={office.name}>
            <h4 className="border-l-2 border-santa-red pl-3 font-semibold">
              {office.name}
            </h4>
            <p className="mt-2 pl-3.5 text-sm text-ink/60">{office.body}</p>
            <ul className="mt-5 space-y-3">
              {office.districts.map((district) => (
                <li key={district.name}>
                  <DistrictCard t={t} district={district} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

/** "산타 에이노" → "에" */
function initialOf(santa: string) {
  return santa.split(" ").at(-1)?.charAt(0) ?? "";
}

function DistrictCard({
  t,
  district,
}: {
  t: DirectoryCopy;
  district: District;
}) {
  const vehicle = t.vehicles[district.vehicle as VehicleKey];

  return (
    <article className="flex gap-4 border border-ink/10 bg-ivory p-5">
      <span
        aria-hidden
        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold bg-white font-serif text-lg font-semibold text-santa-red"
      >
        {initialOf(district.santa)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-ink/50">{district.name}</p>
        <h5 className="font-semibold">{district.santa}</h5>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
          <div>
            <dt className="text-ink/50">{t.householdsLabel}</dt>
            <dd className="mt-0.5 font-medium tabular-nums">
              {district.households}
            </dd>
          </div>
          <div>
            <dt className="text-ink/50">{t.vehicleLabel}</dt>
            <dd className="mt-0.5 font-medium">{vehicle}</dd>
          </div>
          <div>
            <dt className="text-ink/50">{t.yearsLabel}</dt>
            <dd className="mt-0.5 font-medium tabular-nums">
              {fillTemplate(t.yearsFormat, { years: district.years })}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          {district.note}
        </p>
      </div>
    </article>
  );
}
