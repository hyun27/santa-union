import Image from "next/image";
import { PEOPLE_FACES, type PersonKey } from "./people";

/** 동그란 얼굴 사진. 얼굴만 잘라 둔 정사각형 사진을 쓴다. */
export function Avatar({
  person,
  alt,
  className = "size-16",
  sizes = "64px",
}: {
  person: PersonKey;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border border-gold/60 ${className}`}
    >
      <Image
        src={PEOPLE_FACES[person]}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
