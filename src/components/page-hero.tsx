/** 하위 페이지(회사소개, 사업영역 등) 상단의 붉은 제목 영역 */
export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="bg-santa-red bg-snow text-ivory">
      <div className="mx-auto max-w-6xl px-6 py-24 motion-safe:animate-fade-up md:py-32">
        <p className="text-xs tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="mt-5 font-serif text-4xl leading-tight font-semibold whitespace-pre-line md:text-5xl md:leading-tight">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ivory/80">{lead}</p>
      </div>
    </section>
  );
}
