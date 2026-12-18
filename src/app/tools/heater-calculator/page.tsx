import Link from "next/link";
import { HeaterCalculator } from "@/components/tools/HeaterCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "電暖器坪數與瓦數試算器",
  description:
    "房間幾坪、要暖整間還是暖人就好，算出電暖器要買幾瓦、一晚電費多少。暖整間約每坪 100–150W（本站假設），1500W 開滿一晚 8 小時電費約 54 元。台灣沒有官方每坪瓦數公式，本站假設 100–150W/坪並明示依據；電暖器無補助、無退稅。",
  path: "/tools/heater-calculator",
  keywords: ["電暖器坪數", "電暖器瓦數", "電暖器推薦", "葉片式電暖器", "陶瓷電暖器", "浴室電暖器", "電暖器電費"],
});

export default function HeaterCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "電暖器坪數與瓦數試算器", path: "/tools/heater-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("heater-calculator")!.name,
            description: getToolBySlug("heater-calculator")!.description,
            path: "/tools/heater-calculator",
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
          <span className="text-[#111111] font-semibold">電暖器瓦數試算</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            電暖器坪數與瓦數試算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            房間幾坪、要暖整間還是暖人就好，算出電暖器要買幾瓦、一晚電費多少。電暖器沒有補助也沒有退稅。
          </p>
        </div>

        <div className="mt-8">
          <HeaterCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/heater-buying-guide"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            電暖器怎麼選：幾坪要幾瓦、陶瓷葉片碳素差在哪、一晚電費多少 →
          </Link>
          <Link
            href="/models"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            電暖器型號庫：8 台對照與總持有成本 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="heater-calculator" />
      </div>
    </>
  );
}
