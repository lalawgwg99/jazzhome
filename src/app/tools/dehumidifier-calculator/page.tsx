import Link from "next/link";
import { DehumidifierCalculator } from "@/components/tools/DehumidifierCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "除濕機坪數與公升數試算器",
  description:
    "依房間坪數與潮濕環境，用能源署公式算建議每日除濕公升數，再對 2026 新制能效分級與貨物稅退稅：幾坪用幾公升、舊 1 級與新制差異一次看懂。",
  path: "/tools/dehumidifier-calculator",
  keywords: ["除濕機坪數", "除濕機公升數", "除濕機推薦", "除濕機退稅", "除濕機一級能效", "除濕機 2026 新制"],
});

export default function DehumidifierCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "除濕機坪數與公升數試算器", path: "/tools/dehumidifier-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("dehumidifier-calculator")!.name,
            description: getToolBySlug("dehumidifier-calculator")!.description,
            path: "/tools/dehumidifier-calculator",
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
          <span className="text-[#111111] font-semibold">除濕機公升數試算</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">✦ 能源署坪數公式 · 2026 新制分級 · 退稅試算</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            除濕機坪數與公升數試算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            房間幾坪、潮不潮濕，算出除濕機要買每天幾公升的。抓法是坪數 × 3.3 × 0.24，10 坪約需每天 8 公升。2026 年能效分級換新制，等級看新制，退稅才不會算錯。
          </p>
        </div>

        <div className="mt-8">
          <DehumidifierCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/dehumidifier-buying-guide-2026"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            除濕機怎麼選：坪數對公升數、2026 新制分級差異、退稅一次算清 →
          </Link>
          <Link
            href="/models"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            除濕機型號庫：8 台對照與總持有成本 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="dehumidifier-calculator" />
      </div>
    </>
  );
}
