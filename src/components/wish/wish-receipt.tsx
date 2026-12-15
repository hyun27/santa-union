"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import { useReceiptSave } from "@/components/receipt/use-receipt-save";
import { Seal } from "@/components/seal";

/** 접수된 편지. 브라우저 메모리에만 있고, 새로고침하면 사라진다. */
export type Letter = {
  receiptNumber: string;
  nickname: string;
  wish: string;
  date: string;
};

/** 접수 완료 화면. 기업 접수증처럼 인장을 찍고, 같은 모양의 이미지로 저장할 수 있다. */
export function WishReceipt({
  t,
  letter,
  fileName,
  onWriteAnother,
}: {
  t: Dictionary["wish"]["success"];
  letter: Letter;
  fileName: string;
  onWriteAnother: () => void;
}) {
  const { saveState, save } = useReceiptSave("wish");

  function handleSave() {
    void save(
      {
        title: t.image.title,
        rows: [
          { label: t.image.receipt, value: letter.receiptNumber },
          { label: t.image.from, value: letter.nickname },
          { label: t.image.date, value: letter.date },
        ],
        body: letter.wish,
        stampDate: letter.date,
        signRole: t.image.signRole,
        footer: t.image.footer,
      },
      `${fileName}-${letter.receiptNumber}.png`,
    );
  }

  return (
    <section
      aria-live="polite"
      className="relative overflow-hidden border border-gold bg-white p-8 md:p-10"
    >
      <div className="pointer-events-none absolute -top-6 -right-6 size-36 rotate-12 opacity-30">
        <Seal top="SANTA UNION · RECEIVED" bottom="WISH LETTER DESK" />
      </div>
      <p className="text-xs font-medium tracking-[0.3em] text-gold">
        {t.eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-2xl font-semibold">{t.title}</h2>

      <div className="mt-8 border-y border-dashed border-ink/20 py-6">
        <p className="text-sm text-ink/60">{t.receiptLabel}</p>
        <p
          data-testid="receipt-number"
          className="mt-2 font-mono text-3xl font-semibold tracking-wider text-santa-red"
        >
          {letter.receiptNumber}
        </p>
      </div>

      <figure className="mt-6 bg-ivory px-5 py-4">
        <figcaption className="text-xs text-ink/50">
          {t.letterLabel} · {letter.nickname} · {letter.date}
        </figcaption>
        <p className="mt-2 leading-relaxed whitespace-pre-line text-ink/80">
          {letter.wish}
        </p>
      </figure>

      <p className="mt-6 text-ink/70">{t.body}</p>

      {saveState === "failed" && (
        <p
          role="alert"
          className="mt-4 border-l-2 border-santa-red pl-4 text-sm text-santa-red"
        >
          {t.saveFailed}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saveState === "saving"}
          className="bg-santa-red px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-60"
        >
          {saveState === "saving" ? t.saving : t.save}
        </button>
        <button
          type="button"
          onClick={onWriteAnother}
          className="border border-ink/20 px-6 py-3 text-sm transition-colors hover:border-santa-red hover:text-santa-red"
        >
          {t.again}
        </button>
      </div>
    </section>
  );
}
