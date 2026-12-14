"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { NICKNAME_MAX, WISH_MAX } from "@/lib/wish/limits";
import { createReceiptNumber } from "@/lib/wish/receipt";
import { parseWishForm, type WishFieldErrors } from "@/lib/wish/schema";
import { WishReceipt, type Letter } from "./wish-receipt";

type WishCopy = Dictionary["wish"];

/**
 * 소원 편지 접수 창구. 정적 사이트라 서버로 보내지 않고, 브라우저에서 검사한 뒤
 * 접수번호를 만들어 접수증을 보여 준다. 편지는 어디에도 저장되지 않는다.
 */
export function WishLetterDesk({ t, locale }: { t: WishCopy; locale: Locale }) {
  const [letter, setLetter] = useState<Letter | null>(null);

  if (letter) {
    return (
      <WishReceipt
        t={t.success}
        letter={letter}
        fileName={t.fileName}
        onWriteAnother={() => setLetter(null)}
      />
    );
  }
  return <WishForm t={t} locale={locale} onReceived={setLetter} />;
}

function receive(nickname: string, wish: string, locale: Locale): Letter {
  const now = new Date();
  return {
    nickname,
    wish,
    receiptNumber: createReceiptNumber(now.getFullYear(), (size) =>
      crypto.getRandomValues(new Uint8Array(size)),
    ),
    date: now.toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}

function WishForm({
  t,
  locale,
  onReceived,
}: {
  t: WishCopy;
  locale: Locale;
  onReceived: (letter: Letter) => void;
}) {
  const [nickname, setNickname] = useState("");
  const [wish, setWish] = useState("");
  const [fieldErrors, setFieldErrors] = useState<WishFieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseWishForm({ nickname, wish, locale });
    if (!result.success) {
      setFieldErrors(result.errors);
      return;
    }
    onReceived(receive(result.data.nickname, result.data.wish, locale));
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-ink/10 bg-white p-8 md:p-10"
    >
      <h2 className="font-serif text-2xl font-semibold">{t.form.title}</h2>

      <Field
        id="wish-nickname"
        label={t.form.nicknameLabel}
        hint={t.form.nicknameHint}
        error={fieldErrors.nickname && t.errors[fieldErrors.nickname]}
      >
        {(describedBy) => (
          <input
            id="wish-nickname"
            name="nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={NICKNAME_MAX}
            placeholder={t.form.nicknamePlaceholder}
            autoComplete="off"
            aria-invalid={Boolean(fieldErrors.nickname)}
            aria-describedby={describedBy}
            className="w-full border border-ink/20 bg-ivory/40 px-4 py-3 outline-none focus:border-santa-red aria-invalid:border-santa-red"
          />
        )}
      </Field>

      <Field
        id="wish-body"
        label={t.form.wishLabel}
        hint={`${wish.length} / ${WISH_MAX}`}
        error={fieldErrors.wish && t.errors[fieldErrors.wish]}
      >
        {(describedBy) => (
          <textarea
            id="wish-body"
            name="wish"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            maxLength={WISH_MAX}
            rows={7}
            placeholder={t.form.wishPlaceholder}
            aria-invalid={Boolean(fieldErrors.wish)}
            aria-describedby={describedBy}
            className="w-full resize-y border border-ink/20 bg-ivory/40 px-4 py-3 leading-relaxed outline-none focus:border-santa-red aria-invalid:border-santa-red"
          />
        )}
      </Field>

      <p className="mt-6 bg-ivory px-4 py-3 text-sm text-ink/70">
        {t.form.privacyNotice}
      </p>

      <button
        type="submit"
        className="mt-8 w-full bg-santa-red px-6 py-4 font-semibold text-ivory transition-colors hover:bg-ink"
      >
        {t.form.submit}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  error?: string;
  children: (describedBy: string) => React.ReactNode;
}) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = error ? `${hintId} ${errorId}` : hintId;

  return (
    <div className="mt-8">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2">{children(describedBy)}</div>
      <p id={hintId} className="mt-2 text-xs text-ink/50 tabular-nums">
        {hint}
      </p>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-santa-red">
          {error}
        </p>
      )}
    </div>
  );
}
