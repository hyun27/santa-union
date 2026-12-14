import { EXECUTIVES } from "@/components/people";
import { Portrait } from "@/components/portrait";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

export function Leadership({
  t,
  people,
}: {
  t: Dictionary["about"]["leadership"];
  people: Dictionary["people"];
}) {
  return (
    <section id="leadership" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {EXECUTIVES.map((key) => {
            const person = people[key];
            return (
              <li key={key}>
                <Portrait
                  person={key}
                  copy={person}
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                />
                <p className="mt-5 text-xs font-medium tracking-wide text-gold">
                  {person.title}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{person.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {person.bio}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
