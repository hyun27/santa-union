import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** 회사 홈페이지 쪽 페이지들의 머리글·바닥글. 규정집(/rules)은 따로 둔다. */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  );
}
