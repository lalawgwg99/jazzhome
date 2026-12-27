import Link from "next/link";
import { RefrigeratorCalculator } from "@/components/tools/RefrigeratorCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "冰箱容量與格局試算器",
  description:
    "依家庭人數、開伙囤貨習慣與廚房門寬動線，精準試算建議冰箱公升數（L）與多門/對開款式推薦。",
  path: "/tools/refrigerator-calculator",
  keywords: ["冰箱容量計算", "冰箱公升數", "冰箱推薦", "對開冰箱", "日系多門冰箱", "廚房搬運動線"],
});

export default function RefrigeratorCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "冰箱容量與格局試算器", path: "/tools/refrigerator-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("refrigerator-calculator")!.name,
            description: getToolBySlug("refrigerator-calculator")!.description,
            path: "/tools/refrigerator-calculator",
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
          <span className="text-[#111111] font-semibold">冰箱容量試算</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 科學容量公式 · 門寬動線注意事項</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            冰箱容量與格局試算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            幾個人住、常不常囤貨、廚房留了多寬，算出冰箱要買幾公升，也提醒你搬進門要注意什麼。抓法約每人 70 公升再加 100 公升備用，4 人家庭約 380 公升起。
          </p>
        </div>

        <div className="mt-8">
          <RefrigeratorCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/refrigerator-capacity-guide"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冰箱容量怎麼選？依家庭人數與生活習慣對照表 →
          </Link>
          <Link
            href="/blog/refrigerator-japanese-vs-french-door"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            對開、多門、雙門優缺點全解析 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="refrigerator-calculator" />
      </div>
    </>
  );
}
