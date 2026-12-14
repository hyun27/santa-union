import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

type Item = { title: string; body: string };

function CardGrid({ items, columns }: { items: Item[]; columns: string }) {
  return (
    <ul className={`mt-12 grid gap-6 ${columns}`}>
      {items.map((item) => (
        <li key={item.title} className="border-t-2 border-santa-red pt-5">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** 인재상 */
export function TalentSection({ t }: { t: Dictionary["careers"]["talent"] }) {
  return (
    <section id="talent" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <CardGrid items={t.items} columns="md:grid-cols-3" />
      </div>
    </section>
  );
}

/** 복리후생 */
export function BenefitsSection({
  t,
}: {
  t: Dictionary["careers"]["benefits"];
}) {
  return (
    <section id="benefits" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <CardGrid items={t.items} columns="sm:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>
  );
}
