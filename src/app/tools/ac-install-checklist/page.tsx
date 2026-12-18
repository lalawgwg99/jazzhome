import Link from "next/link";
import { AcInstallChecklist } from "@/components/tools/AcInstallChecklist";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "冷氣安裝施工檢核表",
  description:
    "冷氣購買前、安裝當日、完工驗收的施工檢核清單，可逐項確認並一鍵複製。加價行情僅供參考，各賣場／通路報價不同，實際以現場報價為準。",
  path: "/tools/ac-install-checklist",
  keywords: ["冷氣安裝檢核表", "冷氣施工注意事項", "冷氣抽真空", "冷氣排水測試", "冷氣保固核對"],
});

export default function AcInstallChecklistPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "冷氣安裝施工檢核表", path: "/tools/ac-install-checklist" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("ac-install-checklist")!.name,
            description: getToolBySlug("ac-install-checklist")!.description,
            path: "/tools/ac-install-checklist",
          }),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">
            計算器
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">冷氣安裝檢核</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 2026 冷氣安裝檢核</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            冷氣安裝施工與加價檢核表
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            裝冷氣常被另外收錢的項目都在這裡：銅管太長、洗洞、鐵架，行情大概多少先看，施工當天逐項對。標準安裝通常含銅管 5 米，超長每米約 $300–$600，是最常另外收錢的一項。各通路報價不同，實際以現場報價為準。
          </p>
        </div>

        <div className="mt-8">
          <AcInstallChecklist />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/ac-install-pitfalls"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冷氣安裝 10 大注意事項指南：室外機、排水、管線與驗收清單 →
          </Link>
          <Link
            href="/tools/ac-install-cost-estimator"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            安裝加價預判器 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-install-checklist" />
      </div>
    </>
  );
}
