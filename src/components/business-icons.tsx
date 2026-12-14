import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-12"
    >
      {children}
    </svg>
  );
}

export function GiftIcon() {
  return (
    <Icon>
      <rect x="8" y="18" width="32" height="8" />
      <rect x="11" y="26" width="26" height="16" />
      <path d="M24 18v24" />
      <path d="M24 18c-4-8-12-8-11-3s8 3 11 3c3 0 10 2 11-3s-7-5-11 3z" />
    </Icon>
  );
}

export function SleighIcon() {
  return (
    <Icon>
      {/* 앞이 말려 올라간 썰매 날 */}
      <path d="M4 38h32c3 0 5-2 5-5s-3-4-4-2" />
      <path d="M12 38v-5M30 38v-5" />
      {/* 등받이가 높은 썰매 몸체 */}
      <path d="M8 33h28l3-9h-7l-3 4H15l-3-12H7z" />
      {/* 선물 자루 */}
      <path d="M19 28c-2-6 1-10 4-10s6 4 4 10" />
      <path d="M21 18l2-3 2 3" />
    </Icon>
  );
}

export function ChecklistIcon() {
  return (
    <Icon>
      <rect x="10" y="6" width="28" height="36" rx="2" />
      <path d="M16 16l2 2 4-4M16 26l2 2 4-4M16 36l2 2 4-4" />
      <path d="M26 16h6M26 26h6M26 36h6" />
    </Icon>
  );
}
