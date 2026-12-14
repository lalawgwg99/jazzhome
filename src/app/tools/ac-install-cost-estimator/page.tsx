import Link from "next/link";
import { AcInstallCostEstimator } from "@/components/tools/AcInstallCostEstimator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "冷氣安裝加價預判器：裝機當天會被加多少先算出來",
  description:
    "輸入冷氣大小、銅管長度、鐵架、洗洞等現場條件，算出師傅到府可能加收的總區間。標準安裝含銅管 5 米，超出才計價，逐項行情公開。",
  path: "/tools/ac-install-cost-estimator",
  keywords: ["冷氣安裝費用", "裝冷氣加價", "銅管超長費用", "冷氣安裝加價", "室外機鐵架費用", "冷氣洗洞費用"],
});

export default function AcInstallCostEstimatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "選購計算器總覽", path: "/tools" },
    { name: "冷氣安裝加價預判器", path: "/tools/ac-install-cost-estimator" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">
            選購計算器總覽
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
            輸入冷氣大小和你家現場條件，算出裝機當天師傅可能加收多少錢。機器價人人會比，安裝加價才是成交後才爆的雷——先算好，現場才有底。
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
            冷氣安裝 10 大避坑指南 →
          </Link>
          <Link
            href="/tools/ac-install-checklist"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            安裝施工檢核表（驗收逐項對）→
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-install-cost-estimator" />
      </div>
    </>
  );
}
