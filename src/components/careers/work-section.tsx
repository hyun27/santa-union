import { Avatar } from "@/components/avatar";
import { EXECUTIVES } from "@/components/people";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

/** 본부별로 하는 일. items 순서는 EXECUTIVES(엘프1~4) 순서와 같다. */
export function WorkSection({
  t,
  people,
}: {
  t: Dictionary["careers"]["work"];
  people: Dictionary["people"];
}) {
  return (
    <section id="work" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {t.items.map((item, index) => {
            const head = EXECUTIVES[index];
            const person = people[head];
            return (
              <li
                key={item.team}
                className="flex flex-col border border-ink/10 bg-ivory p-8"
              >
                <h3 className="font-serif text-2xl font-semibold text-santa-red">
                  {item.team}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">
                  {item.body}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <Avatar
                    person={head}
                    alt={`${person.name} · ${person.title}`}
                    className="size-11"
                    sizes="44px"
                  />
                  <p className="text-sm">
                    <span className="block text-xs text-gold">
                      {t.headLabel}
                    </span>
                    {person.name}
                  </p>
                </div>
              </li>
            );
          })}
          <li className="border border-gold/50 bg-ink p-8 text-ivory md:col-span-2">
            <h3 className="font-serif text-2xl font-semibold text-gold">
              {t.branchTitle}
            </h3>
            <p className="mt-3 max-w-3xl leading-relaxed text-ivory/70">
              {t.branchBody}
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
