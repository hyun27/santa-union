import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { landDots, MAP_HEIGHT, MAP_WIDTH } from "@/lib/branches/world-map";
import { BranchMap } from "./branch-map";

/**
 * 점 지도 바탕. 점 2,400여 개를 원 하나씩 그리지 않고, 길이 0인 선에 둥근 끝을 줘서
 * path 하나로 그린다. 빌드할 때 한 번 계산된다.
 */
function DotLayer() {
  const d = landDots(2.5)
    .map(({ x, y }) => `M${x.toFixed(2)} ${y.toFixed(2)}h0`)
    .join("");
  return (
    <path
      d={d}
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className="text-ink/15"
    />
  );
}

/** 지부 안내의 세계 지부 지도 섹션 */
export function BranchMapSection({ t }: { t: Dictionary["branches"]["map"] }) {
  return (
    <section id="map" className="scroll-mt-4 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <BranchMap
          t={t}
          background={
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              aria-hidden
              className="absolute inset-0 size-full"
            >
              <DotLayer />
            </svg>
          }
        />
      </div>
    </section>
  );
}
