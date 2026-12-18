import Link from "next/link";
import { AcBrandSelector } from "@/components/tools/AcBrandSelector";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "台灣 10 個冷氣品牌怎麼比（分離式和窗型）",
  description:
    "大金、國際牌、日立、富士通、LG、禾聯、東元、聲寶、三菱重工、奇美，10 個品牌攤開來比：分離式還是窗型、保固幾年、省不省電、價格大概多少。",
  path: "/tools/ac-brand-matrix",
  keywords: [
    "冷氣品牌比較",
    "大金冷氣",
    "國際牌冷氣",
    "日立冷氣",
    "三菱重工冷氣",
    "禾聯冷氣",
    "東元冷氣",
    "聲寶冷氣",
    "富士通冷氣",
    "LG冷氣",
    "奇美冷氣",
    "窗型冷氣推薦",
    "分離式冷氣推薦",
  ],
});

export default function AcBrandMatrixPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "10 個冷氣品牌怎麼比", path: "/tools/ac-brand-matrix" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("ac-brand-matrix")!.name,
            description: getToolBySlug("ac-brand-matrix")!.description,
            path: "/tools/ac-brand-matrix",
          }),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="inline-flex min-h-[44px] items-center hover:text-[#A67C52] transition-colors">
            計算器
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">冷氣品牌怎麼比</span>
        </nav>

        <div className="mt-4 max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">10 個品牌 · 分離式和窗型一次比</p>
          <h1 className="mt-3 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            台灣 10 個冷氣品牌，攤開來比
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            先看你要分離式（室內機加室外機兩台）還是窗型（一台裝在窗邊），再比保固幾年、省不省電（CSPF 是省電程度，數字越高越省電）。台灣 10 個冷氣品牌一次攤開，其中 6 家有窗型系列。價格是不含安裝的常見區間，僅供參考，實際以購買通路報價為準。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#777777]">
            注意：三菱重工和三菱電機是兩家不同的公司，這裡收的是三菱重工。買的時候看型號和保固卡上的品牌全名，別買錯。
          </p>
        </div>

        <div className="mt-8">
          <AcBrandSelector />
        </div>

        <div className="mt-12 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-base text-[#555555]">
          <span className="font-semibold text-[#111111]">接著看：</span>
          <Link
            href="/tools/ac-calculator"
            className="inline-flex min-h-[44px] items-center text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            你家幾坪，冷氣要買多大（含 2026 補助試算） →
          </Link>
          <Link
            href="/tools/ac-install-checklist"
            className="inline-flex min-h-[44px] items-center text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            安裝會另外收什麼錢：10 項先檢查 →
          </Link>
          <Link
            href="/blog/ac-brand-comparison-taiwan"
            className="inline-flex min-h-[44px] items-center text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            5 個常見品牌怎麼比 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-brand-matrix" />
      </div>
    </>
  );
}
