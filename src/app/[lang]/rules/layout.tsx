import { PortalFooter } from "@/components/rules/portal-footer";
import { PortalHeader } from "@/components/rules/portal-header";

/** 규정집은 회사 홈페이지 메뉴에 없는 별도 시스템처럼 보이게 따로 머리글·바닥글을 둔다. */
export default function RulesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PortalHeader />
      <main className="flex flex-1 flex-col bg-white">{children}</main>
      <PortalFooter />
    </>
  );
}
