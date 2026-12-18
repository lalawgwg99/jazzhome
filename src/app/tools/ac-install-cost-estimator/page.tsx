import Link from "next/link";
import { AcInstallCostEstimator } from "@/components/tools/AcInstallCostEstimator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "冷氣安裝加價預判器：安裝費用先估算",
  description:
    "輸入冷氣大小、銅管長度、鐵架、洗洞等現場條件，估算安裝加價區間。一般標準安裝含銅管 5 米，超出另計；行情僅供參考，各賣場／通路報價不同，實際以現場報價為準。",
  path: "/tools/ac-install-cost-estimator",
  keywords: ["冷氣安裝費用", "裝冷氣加價", "銅管超長費用", "冷氣安裝加價", "室外機鐵架費用", "冷氣洗洞費用"],
});

export default function AcInstallCostEstimatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "冷氣安裝加價預判器", path: "/tools/ac-install-cost-estimator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("ac-install-cost-estimator")!.name,
            description: getToolBySlug("ac-install-cost-estimator")!.description,
            path: "/tools/ac-install-cost-estimator",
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
          <span className="text-[#111111] font-semibold">安裝加價預判</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 冷氣安裝加價預判</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            冷氣安裝加價預判器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            把你家現場條件填進去，先估裝機那天大概會被多收多少。銅管只算超過標準 5 米的部分，逐項加總成一個區間。行情僅供參考，各通路報價不同，實際以現場報價為準。
          </p>
        </div>

        <div className="mt-8">
          <AcInstallCostEstimator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#636366]">
          <span>延伸閱讀：</span>
          <Link
            href="/blog/ac-install-pitfalls"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冷氣安裝 10 大注意事項指南 →
          </Link>
          <Link
            href="/tools/ac-install-checklist"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            安裝施工檢核表 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-install-cost-estimator" />
      </div>
    </>
  );
}
