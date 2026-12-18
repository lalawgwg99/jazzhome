import Link from "next/link";
import { AcCalculator } from "@/components/tools/AcCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";
import { AC_FORMULA } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "冷氣坪數與噸數計算器",
  description:
    "免費線上冷氣坪數計算器。輸入房間坪數、頂樓、西曬、挑高開放條件，精準試算建議冷房能力（kW / 噸數）與 CSPF 能效選購指引。",
  path: "/tools/ac-calculator",
  keywords: ["冷氣坪數計算", "冷氣噸數", "1坪幾噸冷氣", "冷氣容量計算", "變頻冷氣噸數", "冷房能力kW"],
});

export default function AcCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "冷氣坪數與噸數計算器", path: "/tools/ac-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("ac-calculator")!.name,
            description: getToolBySlug("ac-calculator")!.description,
            path: "/tools/ac-calculator",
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
          <span className="text-[#111111] font-semibold">冷氣坪數與噸數</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 2026 冷氣坪數試算</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            冷氣坪數與噸數計算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            輸入房間幾坪、會不會西曬或頂樓，算出該買多大的冷氣。一般房間每坪約需要 {AC_FORMULA.baseKwPerPing} kW，熱源越多要買越大。舉例：5 坪西曬房約需 3.5 kW；買 1 級再加補助與退稅，最高領回 NT$ 5,000。
          </p>
        </div>

        <div className="mt-8">
          <AcCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/air-conditioner-tonnage-guide"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冷氣坪數怎麼算？1 坪要幾噸冷氣一次搞懂（完整對照表） →
          </Link>
          <Link
            href="/blog/inverter-vs-fixed-ac"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            變頻冷氣 vs 定頻冷氣：省電差多少？ →
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-calculator" />
      </div>
    </>
  );
}
