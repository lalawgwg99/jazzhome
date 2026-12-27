import Link from "next/link";
import { WashingMachineCalculator } from "@/components/tools/WashingMachineCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "洗衣機容量與選型決策器",
  description:
    "依同住人數、被單床包清洗頻率與陽台通風環境，評估建議洗衣容量（kg）與滾筒 vs 直立式決策矩陣。",
  path: "/tools/washing-machine-calculator",
  keywords: ["洗衣機公斤數計算", "洗衣機容量", "滾筒洗衣機", "直立洗衣機", "洗脫烘一體", "熱泵乾衣機"],
});

export default function WashingMachineCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "洗衣機容量與選型決策器", path: "/tools/washing-machine-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("washing-machine-calculator")!.name,
            description: getToolBySlug("washing-machine-calculator")!.description,
            path: "/tools/washing-machine-calculator",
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
          <span className="text-[#111111] font-semibold">洗衣機容量與選型</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 公斤數換算 · 滾筒 vs 直立決策</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            洗衣機容量與選型決策器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            幾個人洗、常不常洗被單、陽台通不通風，算出要買幾公斤，再看直立式和洗脫烘哪種適合你家。3–4 人約 11 公斤起，常洗雙人床包至少 12 公斤。
          </p>
        </div>

        <div className="mt-8">
          <WashingMachineCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/washing-machine-drum-vs-top"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            滾筒洗衣機 vs 直立洗衣機：優缺點完整比較 →
          </Link>
          <Link
            href="/blog/washing-machine-winter-blanket-capacity-signs"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            厚被子洗不動？公斤數與行程容量對照 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="washing-machine-calculator" />
      </div>
    </>
  );
}
