import type { ComponentType } from "react";
import { ChecklistIcon, GiftIcon, SleighIcon } from "./business-icons";
import type { PersonKey } from "./people";

export type BusinessAreaKey = "workshop" | "logistics" | "nicelist";

/** 사업영역 순서·아이콘. 홈 카드와 사업영역 페이지가 함께 사용하며, key는 페이지 내 앵커(#workshop 등)로도 쓰인다. */
export const BUSINESS_AREAS: ReadonlyArray<{
  key: BusinessAreaKey;
  Icon: ComponentType;
  /** 사업 총괄 엘프 */
  lead: PersonKey;
}> = [
  { key: "workshop", Icon: GiftIcon, lead: "elf1" },
  { key: "logistics", Icon: SleighIcon, lead: "elf2" },
  { key: "nicelist", Icon: ChecklistIcon, lead: "elf3" },
];
