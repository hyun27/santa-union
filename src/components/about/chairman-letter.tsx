import Image from "next/image";
import santaSignature from "@/assets/signature/santa-claus.png";
import { Portrait } from "@/components/portrait";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";

export function ChairmanLetter({
  t,
  photo,
}: {
  t: Dictionary["about"]["message"];
  photo: Dictionary["people"]["santa"];
}) {
  return (
    <section id="message" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[16rem_1fr]">
        <div>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
          <Portrait
            person="santa"
            copy={photo}
            sizes="(min-width: 768px) 256px, 60vw"
            className="mt-8 w-56 md:w-full"
          />
        </div>
        <div className="max-w-2xl">
          <div className="space-y-6 text-lg leading-relaxed text-ink/80">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-8">
            <p className="flex items-baseline gap-4">
              <span className="text-sm text-ink/60">{t.signRole}</span>
              <span className="font-serif text-2xl font-semibold text-santa-red italic">
                {t.signName}
              </span>
            </p>
            {/* 이름은 바로 옆 글자로 읽히므로 서명 이미지는 장식으로 둔다 */}
            <Image
              src={santaSignature}
              alt=""
              sizes="180px"
              className="h-auto w-36 -rotate-3 md:w-44"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
