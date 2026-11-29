import Link from "next/link";
import { AcBrandSelector } from "@/components/tools/AcBrandSelector";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "台灣十大冷氣品牌與型態選型庫（分離式 vs 窗型全覽）",
  description:
    "大金、國際牌、日立、富士通、LG、禾聯、東元、聲寶、三菱重工、奇美 10 大冷氣品牌分離式與窗型機種優缺點、CSPF 能效與價格定位深度對照。",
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
    { name: "選購計算器總覽", path: "/tools" },
    { name: "十大冷氣品牌與型態選型庫", path: "/tools/ac-brand-matrix" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">
            選購計算器總覽
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">冷氣品牌與型態庫</span>
        </nav>

        <div className="mt-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8C6438] bg-[#F7F3EE] px-3 py-1 rounded-full border border-[#A67C52]/30 shadow-2xs">
            <span>✦</span>
            <span className="font-semibold">10 大主流品牌 · 分離式與窗型規格速查</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
            台灣十大冷氣品牌與型態選型檢索
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            匯整大金、國際牌、日立、富士通、LG、禾聯、東元、聲寶、三菱重工、奇美等 10 大品牌主力系列、產地保固、CSPF 能效與分離式 vs 窗型冷氣全方位對照。價格為未含安裝之市售區間，依 kW 與機型而定。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#777777]">
            提醒：三菱重工（MHI）與三菱電機（ME）為不同品牌，本站品牌庫收錄三菱重工；選購時請以型號與保固卡上的品牌全名為準，勿混淆。
          </p>
        </div>

        <div className="mt-8">
          <AcBrandSelector />
        </div>

        <div className="mt-12 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-base text-[#555555]">
          <span className="font-semibold text-[#111111]">搭配工具與專欄：</span>
          <Link
            href="/tools/ac-calculator"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冷氣坪數與噸數計算器（含 2026 補助試算） →
          </Link>
          <Link
            href="/tools/ac-install-checklist"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            冷氣安裝 10 大避坑與加價行情檢核表 →
          </Link>
          <Link
            href="/blog/ac-brand-comparison-taiwan"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            五大旗艦品牌深度專欄評比 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="ac-brand-matrix" />
      </div>
    </>
  );
}
