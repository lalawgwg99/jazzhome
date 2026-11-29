import Link from "next/link";
import { TvDistanceCalculator } from "@/components/tools/TvDistanceCalculator";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "電視觀看距離與 4K 最佳吋數計算器",
  description:
    "依沙發距離或預計購買電視尺寸，科學計算 4K UHD 最佳視角（THX 40° 劇院沉浸 / SMPTE 30° 日常視野），告別頭暈與買太小後悔。",
  path: "/tools/tv-distance",
  keywords: ["電視觀看距離", "電視尺寸計算", "65吋電視距離", "75吋電視距離", "4K最佳視野", "電視吋數推薦"],
});

export default function TvDistancePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "選購計算器總覽", path: "/tools" },
    { name: "電視觀看距離計算器", path: "/tools/tv-distance" },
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
          <span className="text-[#111111] font-semibold">電視觀看距離</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8C6438] bg-[#F7F3EE] px-3 py-1 rounded-full border border-[#A67C52]/30 shadow-2xs">
            <span>✦</span>
            <span className="font-semibold">THX & SMPTE 國際視野標準算式</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
            電視觀看距離與尺寸計算器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            依客廳沙發淨距離科學試算黃金吋數，提供 4K 劇院沉浸感（40° 視角）與日常通用（30° 視角）精確對照。
          </p>
        </div>

        <div className="mt-8">
          <TvDistanceCalculator />
        </div>

        <div className="mt-10 border-t border-black/[0.06] pt-6 flex flex-wrap gap-4 text-sm text-[#636366]">
          <span>延伸閱讀指南：</span>
          <Link
            href="/blog/tv-size-distance-guide"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            電視幾吋才適合？客廳觀看距離對照表 →
          </Link>
          <Link
            href="/blog/tv-oled-vs-qled"
            className="text-[#8C6438] font-semibold hover:text-[#A67C52] hover:underline"
          >
            OLED vs QLED vs Mini-LED 面板選購全指南 →
          </Link>
        </div>
        <ToolFooterNav currentSlug="tv-distance" />
      </div>
    </>
  );
}
