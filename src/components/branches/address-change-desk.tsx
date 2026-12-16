"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { FormField } from "@/components/form-field";
import {
  parseAddressForm,
  type AddressFieldErrors,
} from "@/lib/address/schema";
import type { DistrictGroup } from "@/lib/address/districts";
import { NICKNAME_MAX } from "@/lib/wish/limits";
import { getSeason } from "@/lib/season/season";
import { createReceiptNumber } from "@/lib/wish/receipt";
import { AddressReceipt, type AddressFiling } from "./address-receipt";

type AddressCopy = Dictionary["branches"]["address"];

/**
 * 주소 변경 신고 창구. 실제 주소는 받지 않고 지역구만 고른다.
 * 소원 편지처럼 브라우저 안에서만 처리하고 어디에도 저장하지 않는다.
 */
export function AddressChangeDesk({
  t,
  locale,
  groups,
}: {
  t: AddressCopy;
  locale: Locale;
  groups: ReadonlyArray<DistrictGroup>;
}) {
  const [filing, setFiling] = useState<AddressFiling | null>(null);

  if (filing) {
    return (
      <AddressReceipt
        t={t.success}
        filing={filing}
        fileName={t.fileName}
        onFileAnother={() => setFiling(null)}
      />
    );
  }
  return (
    <AddressForm t={t} locale={locale} groups={groups} onFiled={setFiling} />
  );
}

function AddressForm({
  t,
  locale,
  groups,
  onFiled,
}: {
  t: AddressCopy;
  locale: Locale;
  groups: ReadonlyArray<DistrictGroup>;
  onFiled: (filing: AddressFiling) => void;
}) {
  const [nickname, setNickname] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AddressFieldErrors>({});

  const options = groups.flatMap((group) => group.districts);
  const labelOf = (id: string) =>
    options.find((option) => option.id === id)?.label ?? id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseAddressForm(
      { nickname, from, to },
      options.map((option) => option.id),
    );
    if (!result.success) {
      setFieldErrors(result.errors);
      return;
    }
    const now = new Date();
    const season = getSeason(now).acceptingYear;
    onFiled({
      nickname: result.data.nickname,
      from: labelOf(result.data.from),
      to: labelOf(result.data.to),
      season,
      receiptNumber: createReceiptNumber(
        season,
        (size) => crypto.getRandomValues(new Uint8Array(size)),
        "MV",
      ),
      date: now.toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
  }

  const districtSelect = (
    id: string,
    value: string,
    onChange: (next: string) => void,
    describedBy: string,
    invalid: boolean,
  ) => (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className="w-full border border-ink/20 bg-ivory/40 px-4 py-3 outline-none focus:border-santa-red aria-invalid:border-santa-red"
    >
      <option value="">{t.form.selectPlaceholder}</option>
      {groups.map((group) => (
        <optgroup key={group.branch} label={group.branch}>
          {group.districts.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-ink/10 bg-white p-8 md:p-10"
    >
      <h3 className="font-serif text-2xl font-semibold">{t.form.title}</h3>

      <FormField
        id="address-nickname"
        label={t.form.nicknameLabel}
        hint={t.form.nicknameHint}
        error={fieldErrors.nickname && t.errors[fieldErrors.nickname]}
      >
        {(describedBy) => (
          <input
            id="address-nickname"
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
      </FormField>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <FormField
          id="address-from"
          label={t.form.fromLabel}
          error={fieldErrors.from && t.errors[fieldErrors.from]}
        >
          {(describedBy) =>
            districtSelect(
              "address-from",
              from,
              setFrom,
              describedBy,
              Boolean(fieldErrors.from),
            )
          }
        </FormField>
        <FormField
          id="address-to"
          label={t.form.toLabel}
          error={fieldErrors.to && t.errors[fieldErrors.to]}
        >
          {(describedBy) =>
            districtSelect(
              "address-to",
              to,
              setTo,
              describedBy,
              Boolean(fieldErrors.to),
            )
          }
        </FormField>
      </div>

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
