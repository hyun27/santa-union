"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { FormField as Field } from "@/components/form-field";
import { NICKNAME_MAX, WISH_MAX } from "@/lib/wish/limits";
import { fillTemplate } from "@/lib/fill-template";
import { fromDateKey, getSeason } from "@/lib/season/season";
import { useContentDate } from "@/lib/season/use-today";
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
    receiptNumber: createReceiptNumber(getSeason(now).acceptingYear, (size) =>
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
      <SeasonNotice t={t.season} />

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

/** 지금 보내는 편지가 몇 년 시즌으로 접수되는지 알린다. 12월 25일부터는 다음 해 시즌. */
function SeasonNotice({ t }: { t: WishCopy["season"] }) {
  const season = getSeason(fromDateKey(useContentDate()));
  const isClosed = season.acceptingYear > season.year;
  const text = isClosed
    ? fillTemplate(t.closed, {
        year: String(season.year),
        next: String(season.acceptingYear),
      })
    : fillTemplate(t.open, { year: String(season.year) });

  return (
    <p
      className={`mt-4 border-l-4 px-4 py-2 text-sm ${isClosed ? "border-santa-red bg-santa-red/5 text-ink" : "border-gold bg-gold/10 text-ink/75"}`}
    >
      {text}
    </p>
  );
}
