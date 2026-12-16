"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import { useReceiptSave } from "@/components/receipt/use-receipt-save";
import { Seal } from "@/components/seal";
import { fillTemplate } from "@/lib/fill-template";

/** 접수된 주소 변경 신고. 브라우저 메모리에만 있고, 새로고침하면 사라진다. */
export type AddressFiling = {
  receiptNumber: string;
  nickname: string;
  from: string;
  to: string;
  date: string;
  /** 선물을 인계할 배송 시즌 (12월 25일부터는 다음 해) */
  season: number;
};

/** 주소 변경 접수 완료 화면. 소원 편지 접수증과 같은 양식의 이미지로 저장할 수 있다. */
export function AddressReceipt({
  t,
  filing,
  fileName,
  onFileAnother,
}: {
  t: Dictionary["branches"]["address"]["success"];
  filing: AddressFiling;
  fileName: string;
  onFileAnother: () => void;
}) {
  const { saveState, save } = useReceiptSave("address");
  const body = fillTemplate(t.body, {
    from: filing.from,
    to: filing.to,
    season: String(filing.season),
  });

  function handleSave() {
    void save(
      {
        title: t.image.title,
        rows: [
          { label: t.image.receipt, value: filing.receiptNumber },
          { label: t.image.from, value: filing.nickname },
          { label: t.image.previous, value: filing.from },
          { label: t.image.next, value: filing.to },
          { label: t.image.date, value: filing.date },
        ],
        body,
        stampDate: filing.date,
        signRole: t.image.signRole,
        footer: t.image.footer,
      },
      `${fileName}-${filing.receiptNumber}.png`,
    );
  }

  return (
    <section
      aria-live="polite"
      className="relative overflow-hidden border border-gold bg-white p-8 md:p-10"
    >
      <div className="pointer-events-none absolute -top-6 -right-6 size-36 rotate-12 opacity-30">
        <Seal top="SANTA UNION · RECEIVED" bottom="ADDRESS DESK" />
      </div>
      <p className="text-xs font-medium tracking-[0.3em] text-gold">
        {t.eyebrow}
      </p>
      <h3 className="mt-3 font-serif text-2xl font-semibold">{t.title}</h3>

      <div className="mt-8 border-y border-dashed border-ink/20 py-6">
        <p className="text-sm text-ink/60">{t.receiptLabel}</p>
        <p
          data-testid="address-receipt-number"
          className="mt-2 font-mono text-3xl font-semibold tracking-wider text-santa-red"
        >
          {filing.receiptNumber}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 bg-ivory px-5 py-4 text-sm">
        <dt className="text-ink/50">{t.image.from}</dt>
        <dd>{filing.nickname}</dd>
        <dt className="text-ink/50">{t.image.previous}</dt>
        <dd>{filing.from}</dd>
        <dt className="text-ink/50">{t.image.next}</dt>
        <dd className="font-semibold">{filing.to}</dd>
        <dt className="text-ink/50">{t.image.date}</dt>
        <dd>{filing.date}</dd>
      </dl>

      <p className="mt-6 text-ink/70">{body}</p>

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
          onClick={onFileAnother}
          className="border border-ink/20 px-6 py-3 text-sm transition-colors hover:border-santa-red hover:text-santa-red"
        >
          {t.again}
        </button>
      </div>
    </section>
  );
}
