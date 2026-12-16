"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/form-field";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { fillTemplate } from "@/lib/fill-template";
import {
  NICE_ANSWERS,
  NICE_QUESTIONS,
  scoreNice,
  unansweredCount,
  type NiceAnswers,
  type NiceQuestion,
} from "@/lib/nice/score";
import { createReceiptNumber } from "@/lib/wish/receipt";
import { NICKNAME_MAX } from "@/lib/wish/limits";
import { parseNickname, type NicknameErrorCode } from "@/lib/wish/schema";
import { NiceResultCard, type NiceCheckup } from "./nice-result";

type NiceCopy = Dictionary["nice"];

/**
 * 착한아이 지수 조회. 답과 결과는 브라우저 안에서만 계산하고 저장하지 않는다.
 * 닉네임만 받고, 실명·연락처는 막는다.
 */
export function NiceCheck({ t, locale }: { t: NiceCopy; locale: Locale }) {
  const [nickname, setNickname] = useState("");
  const [answers, setAnswers] = useState<NiceAnswers>({});
  const [nicknameError, setNicknameError] = useState<NicknameErrorCode>();
  const [missing, setMissing] = useState(0);
  const [checkup, setCheckup] = useState<NiceCheckup | null>(null);
  const c = t.check;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseNickname(nickname);
    const left = unansweredCount(answers);
    setNicknameError(parsed.success ? undefined : parsed.error);
    setMissing(left);
    if (!parsed.success || left > 0) return;

    const now = new Date();
    setCheckup({
      nickname: parsed.data,
      answers,
      result: scoreNice(answers),
      year: now.getFullYear(),
      number: createReceiptNumber(
        now.getFullYear(),
        (size) => crypto.getRandomValues(new Uint8Array(size)),
        "NQ",
      ),
      date: now.toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
  }

  function choose(key: NiceQuestion, value: NiceAnswers[NiceQuestion]) {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (missing > 0) setMissing(unansweredCount(next));
  }

  function reset() {
    setCheckup(null);
    setAnswers({});
    setMissing(0);
  }

  return (
    <section id="check" className="scroll-mt-4 bg-ivory py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-xs font-medium tracking-[0.3em] text-gold">
          {c.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
          {c.title}
        </h2>
        <p className="mt-4 text-ink/60">{c.lead}</p>

        <div className="mt-10">
          {checkup ? (
            <NiceResultCard t={t} checkup={checkup} onAgain={reset} />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-ink/10 bg-white p-6 md:p-10"
            >
              <FormField
                id="nice-nickname"
                label={c.nicknameLabel}
                hint={c.nicknameHint}
                error={nicknameError && c.errors[nicknameError]}
              >
                {(describedBy) => (
                  <input
                    id="nice-nickname"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    maxLength={NICKNAME_MAX}
                    placeholder={c.nicknamePlaceholder}
                    autoComplete="off"
                    aria-invalid={nicknameError !== undefined}
                    aria-describedby={describedBy || undefined}
                    className="w-full border border-ink/20 px-4 py-3 outline-none focus:border-santa-red aria-invalid:border-santa-red"
                  />
                )}
              </FormField>

              <ol className="mt-10 space-y-6">
                {c.questions.map((question, index) => {
                  const key = NICE_QUESTIONS[index];
                  const unanswered = missing > 0 && !answers[key];
                  return (
                    <li key={question.key}>
                      <fieldset
                        aria-invalid={unanswered || undefined}
                        className="border-b border-ink/10 pb-6"
                      >
                        <legend className="font-semibold">
                          <span className="mr-2 font-serif text-gold lining-nums">
                            {index + 1}.
                          </span>
                          {question.text}
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {NICE_ANSWERS.map((value) => (
                            <label
                              key={value}
                              className="cursor-pointer border border-ink/20 px-4 py-2 text-sm transition-colors hover:border-santa-red has-checked:border-santa-red has-checked:bg-santa-red has-checked:text-ivory has-focus-visible:outline-2 has-focus-visible:outline-santa-red"
                            >
                              <input
                                type="radio"
                                name={`nice-${key}`}
                                value={value}
                                checked={answers[key] === value}
                                onChange={() => choose(key, value)}
                                className="sr-only"
                              />
                              {c.options[value]}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </li>
                  );
                })}
              </ol>

              {missing > 0 && (
                <p role="alert" className="mt-6 text-sm text-santa-red">
                  {fillTemplate(c.errors.answerAll, { count: String(missing) })}
                </p>
              )}

              <button
                type="submit"
                className="mt-8 w-full bg-santa-red px-6 py-4 font-semibold text-ivory transition-colors hover:bg-ink"
              >
                {c.submit}
              </button>
              <p className="mt-4 text-xs text-ink/50">{c.notice}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
