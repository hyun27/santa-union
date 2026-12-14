import Link from "next/link";
import { LocaleRedirect } from "@/components/entry/locale-redirect";
import { BASE_PATH } from "@/i18n/paths";

/** 브라우저 언어에 맞춰 곧바로 이동한다. JS가 꺼져 있으면 한국어로 보내고, 직접 고를 수도 있다. */
export default function EntryPage() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${BASE_PATH}/ko/`} />
      </noscript>
      <LocaleRedirect />
      <section className="m-auto px-6 py-24 text-center">
        <p className="font-semibold text-santa-red">산타연합 Santa Union</p>
        <p className="mt-6 flex justify-center gap-6 text-sm">
          <Link href="/ko" className="underline-offset-4 hover:underline">
            한국어
          </Link>
          <Link href="/en" className="underline-offset-4 hover:underline">
            English
          </Link>
        </p>
      </section>
    </>
  );
}
