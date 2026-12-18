import Link from "next/link";
import { AirPurifierCalculator } from "@/components/tools/AirPurifierCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "空氣清淨機坪數與 CADR 試算器",
  description:
    "依房間坪數與需求情境（一般／過敏／寵物），用換氣次數算建議 CADR 區間，對照 CNS 16098 適用面積公式與 AHAM 基準，再看濾網年成本與 5 年總持有成本。空氣清淨機無補助、無退稅。",
  path: "/tools/air-purifier-calculator",
  keywords: ["空氣清淨機坪數", "CADR 怎麼算", "空氣清淨機推薦", "CASR", "空氣清淨機濾網成本", "寵物空氣清淨機"],
});

export default function AirPurifierCalculatorPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "空氣清淨機坪數與 CADR 試算器", path: "/tools/air-purifier-calculator" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("air-purifier-calculator")!.name,
            description: getToolBySlug("air-purifier-calculator")!.description,
            path: "/tools/air-purifier-calculator",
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
          <span className="text-[#111111] font-semibold">清淨機 CADR 試算</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">CNS 16098 適用面積公式 · AHAM 換氣基準 · 濾網成本試算</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            空氣清淨機坪數與 CADR 試算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            房間幾坪、家裡有沒有人過敏或養寵物，算出清淨機要多強（CADR 是每小時能處理多少空氣，數字越大越強），再算濾網每年花多少。10 坪一般使用，CADR 約 360–430 m³/h 就夠。清淨機沒有補助也沒有退稅。
          </p>
        </div>

        <div className="mt-8">
          <AirPurifierCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/air-purifier-buying-guide"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            空氣清淨機怎麼選：CADR 怎麼看、濾網成本、噪音與擺放 →
          </Link>
          <Link
            href="/models"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            空氣清淨機型號庫：8 台對照與總持有成本 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="air-purifier-calculator" />
      </div>
    </>
  );
}
