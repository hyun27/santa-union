export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
}) {
  const titleColor = tone === "dark" ? "text-ivory" : "text-ink";
  const leadColor = tone === "dark" ? "text-ivory/70" : "text-ink/60";

  return (
    <div>
      <p className="text-xs font-medium tracking-[0.3em] text-gold">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl font-semibold md:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      {lead && <p className={`mt-4 max-w-2xl ${leadColor}`}>{lead}</p>}
    </div>
  );
}
