"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";
import { NICKNAME_MAX } from "@/lib/wish/limits";

/**
 * 블랙리스트 조회 (규정집 첫 화면의 작은 상자).
 * 명단은 어디에도 없고, 무엇을 넣어도 "등재 기록 없음"이 나온다.
 * 입력한 닉네임은 화면에만 보이고 저장하지 않는다.
 */
export function BlacklistLookup({
  t,
}: {
  t: Dictionary["rules"]["blacklist"];
}) {
  const [nickname, setNickname] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = nickname.trim();
    setMissing(name === "");
    setChecked(name === "" ? null : name);
  }

  return (
    <section
      id="blacklist"
      aria-labelledby="blacklist-title"
      className="scroll-mt-4 border border-ink/15 bg-ink p-6 text-ivory"
    >
      <h2 id="blacklist-title" className="text-lg font-bold">
        {t.title}
      </h2>
      <p className="mt-1 text-sm text-ivory/60">{t.lead}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-4 flex gap-2">
        <label htmlFor="blacklist-nickname" className="sr-only">
          {t.label}
        </label>
        <input
          id="blacklist-nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          maxLength={NICKNAME_MAX}
          placeholder={t.placeholder}
          autoComplete="off"
          aria-invalid={missing}
          aria-describedby={missing ? "blacklist-error" : undefined}
          className="min-w-0 flex-1 border border-ivory/20 bg-ivory/5 px-3 py-2.5 text-sm text-ivory outline-none placeholder:text-ivory/40 focus:border-gold aria-invalid:border-santa-red"
        />
        <button
          type="submit"
          className="shrink-0 bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
        >
          {t.submit}
        </button>
      </form>
      {missing && (
        <p id="blacklist-error" className="mt-2 text-sm text-gold">
          {t.required}
        </p>
      )}

      <div aria-live="polite">
        {checked !== null && (
          <div className="mt-4 border border-gold/50 p-4">
            <p data-testid="blacklist-result" className="text-lg font-semibold">
              {t.resultTitle}
            </p>
            <p className="mt-1 text-sm text-ivory/70">
              {fillTemplate(t.resultBody, { name: checked })}
            </p>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-ivory/40">{t.notice}</p>
    </section>
  );
}
