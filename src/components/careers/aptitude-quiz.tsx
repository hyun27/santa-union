"use client";

import { useState } from "react";
import { Avatar } from "@/components/avatar";
import type { PersonKey } from "@/components/people";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  DIVISIONS,
  scoreAptitude,
  type Division,
} from "@/lib/careers/aptitude";

type QuizCopy = Dictionary["careers"]["quiz"];

const DIVISION_HEADS: Record<Division, PersonKey> = {
  workshop: "elf1",
  reindeer: "elf2",
  datacenter: "elf3",
  support: "elf4",
};

/** 보기 순서가 매번 같은 자리에 같은 본부로 오지 않도록 문제마다 한 칸씩 돌린다. */
function answerOrder(questionIndex: number): Division[] {
  const shift = questionIndex % DIVISIONS.length;
  return [...DIVISIONS.slice(shift), ...DIVISIONS.slice(0, shift)];
}

/** 엘프 적성검사. 답과 결과는 브라우저 안에서만 계산하고 저장하지 않는다. */
export function AptitudeQuiz({
  t,
  people,
}: {
  t: QuizCopy;
  people: Dictionary["people"];
}) {
  const [answers, setAnswers] = useState<Division[]>([]);
  const total = t.questions.length;
  const finished = answers.length >= total;

  return (
    <section
      id="quiz"
      className="scroll-mt-4 bg-santa-red bg-snow py-24 text-ivory"
    >
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-xs font-medium tracking-[0.3em] text-gold">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-ivory/80">{t.lead}</p>

        <div className="mt-10 bg-ivory p-8 text-ink md:p-10" aria-live="polite">
          {finished ? (
            <QuizResult
              t={t}
              division={scoreAptitude(answers)}
              people={people}
              onRetry={() => setAnswers([])}
            />
          ) : (
            <QuizQuestion
              t={t}
              index={answers.length}
              total={total}
              onAnswer={(division) => setAnswers((prev) => [...prev, division])}
            />
          )}
        </div>
        <p className="mt-4 text-xs text-ivory/60">{t.notice}</p>
      </div>
    </section>
  );
}

function QuizQuestion({
  t,
  index,
  total,
  onAnswer,
}: {
  t: QuizCopy;
  index: number;
  total: number;
  onAnswer: (division: Division) => void;
}) {
  const question = t.questions[index];

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-ink/50">
        <span>
          {t.progress} {index + 1} / {total}
        </span>
        <span aria-hidden className="flex gap-1">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1 w-6 ${i <= index ? "bg-santa-red" : "bg-ink/10"}`}
            />
          ))}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-semibold">{question.question}</h3>
      <ul className="mt-6 grid gap-3">
        {answerOrder(index).map((division) => (
          <li key={division}>
            <button
              type="button"
              onClick={() => onAnswer(division)}
              className="w-full border border-ink/15 bg-white px-5 py-4 text-left transition-colors hover:border-santa-red hover:text-santa-red"
            >
              {question.answers[division]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuizResult({
  t,
  division,
  people,
  onRetry,
}: {
  t: QuizCopy;
  division: Division;
  people: Dictionary["people"];
  onRetry: () => void;
}) {
  const result = t.results[division];
  const headKey = DIVISION_HEADS[division];
  const head = people[headKey];

  return (
    <div className="text-center">
      <p className="text-xs font-medium tracking-[0.3em] text-gold">
        {t.resultEyebrow}
      </p>
      <h3 className="mt-2 text-lg text-ink/70">{t.resultTitle}</h3>
      <p
        data-testid="quiz-result"
        className="mt-4 font-serif text-3xl font-semibold text-santa-red"
      >
        {result.team}
      </p>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink/70">
        {result.body}
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Avatar
          person={headKey}
          alt={`${head.name} · ${head.title}`}
          className="size-20"
          sizes="80px"
        />
        <p className="text-left text-sm">
          <span className="block text-xs text-gold">{t.headLabel}</span>
          <span className="block font-semibold">{head.name}</span>
          <span className="block text-ink/60">{head.title}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="mt-10 border border-ink/20 px-6 py-3 text-sm transition-colors hover:border-santa-red hover:text-santa-red"
      >
        {t.retry}
      </button>
    </div>
  );
}
