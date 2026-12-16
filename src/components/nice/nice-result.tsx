"use client";

import { useReceiptSave } from "@/components/receipt/use-receipt-save";
import { Seal } from "@/components/seal";
import type { Dictionary } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";
import {
  NICE_QUESTIONS,
  type NiceAnswers,
  type NiceResult,
} from "@/lib/nice/score";

type NiceCopy = Dictionary["nice"];

/** 조회 한 번의 결과. 브라우저 메모리에만 있고 새로고침하면 사라진다. */
export type NiceCheckup = {
  nickname: string;
  answers: NiceAnswers;
  result: NiceResult;
  number: string;
  date: string;
  /** 조회한 해 (지수는 1월 1일에 초기화된다) */
  year: number;
};

/** '자주' 4칸 중 몇 칸을 채울지 */
const FILLED: Record<string, number> = { often: 4, sometimes: 2, notYet: 0 };

export function NiceResultCard({
  t,
  checkup,
  onAgain,
}: {
  t: NiceCopy;
  checkup: NiceCheckup;
  onAgain: () => void;
}) {
  const r = t.result;
  const { result } = checkup;
  const grade = r.grades[result.grade];
  const { saveState, save } = useReceiptSave("nice");
  const indexText = fillTemplate(r.indexFormat, {
    index: String(result.index),
    grade: grade.name,
  });

  function handleSave() {
    void save(
      {
        title: r.image.title,
        rows: [
          { label: r.image.number, value: checkup.number },
          { label: r.image.nickname, value: checkup.nickname },
          { label: r.image.index, value: indexText },
          { label: r.image.date, value: checkup.date },
        ],
        body: grade.comment,
        stampDate: checkup.date,
        stampLabel: "CERTIFIED",
        signRole: r.image.signRole,
        footer: r.image.footer,
      },
      `${r.fileName}-${checkup.number}.png`,
    );
  }

  return (
    <section
      aria-live="polite"
      className="relative overflow-hidden border border-gold bg-white p-6 md:p-10"
    >
      <div className="pointer-events-none absolute -top-6 -right-6 size-36 rotate-12 opacity-30">
        <Seal top="SANTA UNION · NICE LIST" bottom="DATA CENTER" />
      </div>
      <p className="text-xs font-medium tracking-[0.3em] text-gold">
        {r.eyebrow}
      </p>
      <h3 className="mt-3 text-lg font-semibold">
        {fillTemplate(r.title, {
          name: checkup.nickname,
          year: String(checkup.year),
        })}
      </h3>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-dashed border-ink/20 py-6">
        <p
          data-testid="nice-index"
          className="font-serif text-7xl font-semibold text-santa-red lining-nums"
        >
          {result.index}
          <span className="ml-1 text-2xl">{r.unit}</span>
        </p>
        <p className="text-2xl font-semibold">{grade.name}</p>
        <p className="w-full text-ink/70">{grade.comment}</p>
        {result.honestBonus && (
          <p className="w-full text-sm text-pine">{r.honestBonus}</p>
        )}
        {result.weakest === undefined && (
          <p className="w-full text-sm text-pine">{r.perfectNote}</p>
        )}
      </div>

      <h4 className="mt-8 text-sm font-semibold">{r.breakdownTitle}</h4>
      <dl className="mt-3 space-y-2 text-sm">
        {NICE_QUESTIONS.map((key) => {
          const answer = checkup.answers[key] ?? "notYet";
          return (
            <div key={key} className="flex items-center gap-3">
              <dt className="w-32 shrink-0 text-ink/60">{r.categories[key]}</dt>
              <dd className="flex items-center gap-3">
                <span aria-hidden className="flex gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`h-2 w-5 rounded-sm ${i < FILLED[answer] ? "bg-santa-red" : "bg-ink/10"}`}
                    />
                  ))}
                </span>
                <span>{t.check.options[answer]}</span>
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-8 bg-ivory p-5">
        <h4 className="text-sm font-semibold text-pine">{r.nextTitle}</h4>
        <p className="mt-2">
          {result.weakest ? r.suggestions[result.weakest] : r.keepGoing}
        </p>
      </div>

      {saveState === "failed" && (
        <p
          role="alert"
          className="mt-4 border-l-2 border-santa-red pl-4 text-sm text-santa-red"
        >
          {r.saveFailed}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saveState === "saving"}
          className="bg-santa-red px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-60"
        >
          {saveState === "saving" ? r.saving : r.save}
        </button>
        <button
          type="button"
          onClick={onAgain}
          className="border border-ink/20 px-6 py-3 text-sm transition-colors hover:border-santa-red hover:text-santa-red"
        >
          {r.again}
        </button>
      </div>
    </section>
  );
}
