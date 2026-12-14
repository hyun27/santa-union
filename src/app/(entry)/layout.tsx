import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";

export const metadata: Metadata = {
  title: "산타연합 Santa Union",
};

/** 언어를 고르기 전 첫 화면(/)만 쓰는 레이아웃. 사이트 본문은 app/[lang]에 있다. */
export default function EntryLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
