import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import en from "@/messages/en.json";
import ko from "@/messages/ko.json";

export const metadata: Metadata = {
  title: "404 · 산타연합 Santa Union",
};

/**
 * 없는 주소로 들어왔을 때의 404 (빌드하면 out/404.html, GitHub Pages가 자동으로 보여 준다).
 * 어느 언어 주소였는지 알 수 없어서 한국어·영어를 함께 보여 준다.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <main className="mx-auto w-full max-w-6xl px-6 py-24">
          <p className="font-serif text-6xl text-gold lining-nums">404</p>
          {[
            { locale: "ko", t: ko.notFound },
            { locale: "en", t: en.notFound },
          ].map(({ locale, t }) => (
            <div key={locale} lang={locale} className="mt-10">
              <h1 className="text-2xl font-semibold">{t.title}</h1>
              <p className="mt-2 text-ink/70">{t.body}</p>
              <Link
                href={`/${locale}`}
                className="mt-4 inline-block text-santa-red underline"
              >
                {t.back}
              </Link>
            </div>
          ))}
        </main>
      </body>
    </html>
  );
}
