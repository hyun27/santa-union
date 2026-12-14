/** 기업 인장 느낌의 원형 엠블럼 (장식용) */
export function Seal({ top, bottom }: { top: string; bottom: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      className="size-full text-gold motion-safe:animate-[spin_120s_linear_infinite]"
    >
      <defs>
        <path id="seal-top" d="M 30 100 A 70 70 0 0 1 170 100" />
        <path id="seal-bottom" d="M 38 100 A 62 62 0 0 0 162 100" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" />
      <circle
        cx="100"
        cy="100"
        r="88"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="2 4"
      />
      <circle
        cx="100"
        cy="100"
        r="52"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <text
        fill="currentColor"
        fontSize="11"
        letterSpacing="3"
        className="font-sans"
      >
        <textPath href="#seal-top" startOffset="50%" textAnchor="middle">
          {top}
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="10"
        letterSpacing="3"
        className="font-sans"
      >
        <textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">
          {bottom}
        </textPath>
      </text>
      <text
        x="100"
        y="114"
        fill="currentColor"
        fontSize="40"
        textAnchor="middle"
        className="font-[family-name:var(--font-playfair)]"
      >
        SU
      </text>
      <path
        d="M100 58 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z"
        fill="currentColor"
      />
    </svg>
  );
}
