"use client";

import { useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";
import { HEADQUARTERS, REGIONS, type RegionKey } from "@/lib/branches/network";
import { MAP_HEIGHT, MAP_WIDTH, project } from "@/lib/branches/world-map";

type MapCopy = Dictionary["branches"]["map"];
type Selection = RegionKey | "all";

/** 지도 좌표를 지도 상자 안의 % 위치로 */
function position(at: readonly [number, number]) {
  const { x, y } = project(at);
  return {
    left: `${(x / MAP_WIDTH) * 100}%`,
    top: `${(y / MAP_HEIGHT) * 100}%`,
  };
}

/** 본사에서 대륙 본부로 가는 휘어진 항로 */
function routePath(to: readonly [number, number]) {
  const a = project(HEADQUARTERS);
  const b = project(to);
  const midX = (a.x + b.x) / 2;
  const midY = Math.min(a.y, b.y) - 12;
  return `M${a.x} ${a.y} Q${midX} ${midY} ${b.x} ${b.y}`;
}

/**
 * 세계 지부 지도. 대륙 본부를 고르면 그 본부와 주요 국가 지부를 강조하고,
 * 아래에 설명을 보여 준다. 지도 위 표시는 장식이고, 같은 내용을 글로도 보여 준다.
 */
export function BranchMap({
  t,
  background,
}: {
  t: MapCopy;
  background: ReactNode;
}) {
  const [selected, setSelected] = useState<Selection>("all");
  const total = t.regions.reduce((sum, r) => sum + Number(r.count), 0);
  const options: Array<{ key: Selection; label: string }> = [
    { key: "all", label: t.all },
    ...t.regions.map((r) => ({ key: r.key as RegionKey, label: r.name })),
  ];

  return (
    <div className="mt-12">
      <div
        role="group"
        aria-label={t.regionsLabel}
        className="flex flex-wrap gap-2"
      >
        {options.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            onClick={() => setSelected(key)}
            className="border border-ink/15 px-4 py-2 text-sm transition-colors hover:border-santa-red hover:text-santa-red aria-pressed:border-santa-red aria-pressed:bg-santa-red aria-pressed:text-ivory"
          >
            {label}
          </button>
        ))}
      </div>

      <div
        role="img"
        aria-label={t.mapLabel}
        className="relative mt-6 aspect-[360/142] w-full bg-ivory"
      >
        {background}
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          aria-hidden
          className="absolute inset-0 size-full overflow-visible"
        >
          {REGIONS.map((region) => {
            const active = selected === "all" || selected === region.key;
            return (
              <path
                key={region.key}
                d={routePath(region.office)}
                fill="none"
                strokeDasharray="2 2"
                vectorEffect="non-scaling-stroke"
                className={`transition-opacity ${active ? "stroke-gold opacity-90" : "stroke-ink/20 opacity-40"}`}
                strokeWidth={1.5}
              />
            );
          })}
        </svg>

        {REGIONS.map((region) => {
          const regionCopy = t.regions.find((r) => r.key === region.key);
          const focused = selected === region.key;
          const dimmed = selected !== "all" && !focused;
          return (
            <div
              key={region.key}
              aria-hidden
              className={`transition-opacity ${dimmed ? "opacity-30" : ""}`}
            >
              {region.branches.map((branch) => (
                <span
                  key={branch.key}
                  title={t.countries[branch.key]}
                  className="absolute -translate-1/2"
                  style={position(branch.at)}
                >
                  <span
                    className={`block rounded-full ${focused ? "size-2.5 bg-santa-red" : "size-1.5 bg-santa-red/70 sm:size-2"}`}
                  />
                  {focused && (
                    <span className="absolute top-full left-1/2 mt-0.5 hidden -translate-x-1/2 text-[11px] whitespace-nowrap text-ink sm:block">
                      {t.countries[branch.key]}
                    </span>
                  )}
                </span>
              ))}
              <span
                title={regionCopy?.name}
                className="absolute -translate-1/2"
                style={position(region.office)}
              >
                <span
                  className={`block rounded-full border-2 border-santa-red bg-white ${focused ? "size-5" : "size-3 sm:size-4"}`}
                />
                {!dimmed && (
                  <span className="absolute bottom-full left-1/2 mb-1 hidden -translate-x-1/2 bg-ink px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-ivory sm:block">
                    {regionCopy?.name}
                  </span>
                )}
              </span>
            </div>
          );
        })}

        <span
          aria-hidden
          title={t.hqTitle}
          className="absolute -translate-1/2 text-gold"
          style={position(HEADQUARTERS)}
        >
          <svg viewBox="0 0 24 24" className="size-5 sm:size-7">
            <path
              fill="currentColor"
              stroke="white"
              strokeWidth="1.2"
              d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"
            />
          </svg>
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink/60">
        <li className="flex items-center gap-2">
          <span aria-hidden className="text-gold">
            ★
          </span>
          {t.legend.hq}
        </li>
        <li className="flex items-center gap-2">
          <span
            aria-hidden
            className="size-3 rounded-full border-2 border-santa-red bg-white"
          />
          {t.legend.regional}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-santa-red/70" />
          {t.legend.branch}
        </li>
      </ul>

      <div aria-live="polite" className="mt-8">
        {selected === "all" ? (
          <AllRegions t={t} total={total} onSelect={setSelected} />
        ) : (
          <RegionDetail t={t} regionKey={selected} />
        )}
      </div>
    </div>
  );
}

function AllRegions({
  t,
  total,
  onSelect,
}: {
  t: MapCopy;
  total: number;
  onSelect: (key: RegionKey) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <div className="bg-ink p-8 text-ivory">
        <p className="text-sm text-gold">★ {t.hqTitle}</p>
        <p className="mt-3 font-serif text-2xl font-semibold">
          {fillTemplate(t.totalFormat, {
            regions: String(t.regions.length),
            branches: total.toLocaleString(),
          })}
        </p>
        <p className="mt-3 text-sm text-ivory/70">{t.hqBody}</p>
      </div>
      <ul className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
        {t.regions.map((region) => (
          <li key={region.key} className="bg-white sm:last:odd:col-span-2">
            <button
              type="button"
              onClick={() => onSelect(region.key as RegionKey)}
              className="flex w-full items-baseline justify-between gap-4 p-5 text-left hover:bg-ivory"
            >
              <span className="font-semibold">{region.name}</span>
              <span className="text-sm text-santa-red tabular-nums">
                {fillTemplate(t.countFormat, { count: region.count })}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RegionDetail({ t, regionKey }: { t: MapCopy; regionKey: RegionKey }) {
  const copy = t.regions.find((r) => r.key === regionKey);
  const region = REGIONS.find((r) => r.key === regionKey);
  if (!copy || !region) return null;
  const shown = region.branches.map((b) => t.countries[b.key]);
  const rest = Number(copy.count) - shown.length;

  return (
    <article className="grid gap-8 border-t-2 border-santa-red pt-8 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h3 className="font-serif text-3xl font-semibold">{copy.name}</h3>
        <p className="mt-2 text-santa-red">
          {fillTemplate(t.countFormat, { count: copy.count })}
        </p>
        <p className="mt-4 text-ink/70">{copy.body}</p>
      </div>
      <dl className="grid content-start gap-4 text-sm">
        <div>
          <dt className="font-semibold text-gold">{t.hostLabel}</dt>
          <dd className="mt-1">{copy.host}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gold">{t.examplesLabel}</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {shown.map((name) => (
              <span key={name} className="border border-ink/15 px-3 py-1">
                {name}
              </span>
            ))}
            {rest > 0 && (
              <span className="px-1 py-1 text-ink/50">
                {fillTemplate(t.moreFormat, { count: String(rest) })}
              </span>
            )}
          </dd>
        </div>
      </dl>
    </article>
  );
}
