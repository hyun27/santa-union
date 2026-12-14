import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { PEOPLE_PHOTOS, type PersonKey } from "./people";

type PersonCopy = Dictionary["people"][PersonKey];

/** 인물 사진 (3:4). 원본은 images/ 폴더, 사이트용 축소본은 src/assets/people/ */
export function Portrait({
  person,
  copy,
  sizes,
  className = "",
}: {
  person: PersonKey;
  copy: PersonCopy;
  /** 화면 폭별 표시 크기 (next/image가 알맞은 해상도를 고른다) */
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden border border-gold/40 bg-ivory ${className}`}
    >
      <Image
        src={PEOPLE_PHOTOS[person]}
        alt={`${copy.name} · ${copy.title}`}
        fill
        sizes={sizes}
        placeholder="blur"
        className="object-cover object-top"
      />
    </div>
  );
}
