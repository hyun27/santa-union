import type { StaticImageData } from "next/image";
import elf1 from "@/assets/people/elf-1.jpg";
import elf2 from "@/assets/people/elf-2.jpg";
import elf3 from "@/assets/people/elf-3.jpg";
import elf4 from "@/assets/people/elf-4.jpg";
import santa from "@/assets/people/santa.jpg";
import elf1Face from "@/assets/people/faces/elf-1.jpg";
import elf2Face from "@/assets/people/faces/elf-2.jpg";
import elf3Face from "@/assets/people/faces/elf-3.jpg";
import elf4Face from "@/assets/people/faces/elf-4.jpg";
import santaFace from "@/assets/people/faces/santa.jpg";

/** 인물 사진. 이름·직함 문구는 messages/*.json의 people에 같은 키로 있다. */
export const PEOPLE_PHOTOS = {
  santa,
  elf1,
  elf2,
  elf3,
  elf4,
} satisfies Record<string, StaticImageData>;

export type PersonKey = keyof typeof PEOPLE_PHOTOS;

/** 동그란 얼굴용 정사각형 사진 (원본에서 얼굴 부분만 잘라 480×480으로 저장) */
export const PEOPLE_FACES = {
  santa: santaFace,
  elf1: elf1Face,
  elf2: elf2Face,
  elf3: elf3Face,
  elf4: elf4Face,
} satisfies Record<PersonKey, StaticImageData>;

/** 회사소개 경영진 섹션에 나오는 순서 (회장은 인사말에 따로 나온다) */
export const EXECUTIVES: readonly PersonKey[] = [
  "elf1",
  "elf2",
  "elf3",
  "elf4",
];
