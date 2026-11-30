import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LineCta } from "@/components/LineCta";
import { SubsidyCountdown } from "@/components/tools/SubsidyCountdown";
import { getLatestArticles } from "@/lib/articles";
import { faqs } from "@/lib/faq";
import { monetization } from "@/lib/monetization";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import {
  COMBINED_SUBSIDY_MAX,
  SITE_VERIFICATION,
  formatTwd,
} from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "冷氣坪數噸數、安裝加價避坑、冰箱容量生活決策",
  description: siteConfig.description,
  keywords: [
    "冷氣推薦",
    "冷氣坪數計算",
    "冷氣補助2026",
    "冷氣安裝費用",
    "冰箱推薦",
    "好市多冰箱",
    "洗衣機推薦",
    "電視觀看距離",
  ],
});

// 專欄分類短稱（本期專欄眉標用）
const CATEGORY_SHORT: Record<string, string> = {
  "air-conditioner": "冷氣",
  refrigerator: "冰箱",
  "washing-machine": "洗衣機",
  tv: "電視",
};

// 決策工具索引（編號清單，點了進工具頁）
const TOOL_INDEX = [
  { n: "01", name: "冷氣坪數與噸數計算器", slug: "ac-calculator" },
  { n: "02", name: "冷氣安裝避坑檢核表", slug: "ac-install-checklist" },
  { n: "03", name: "十大冷氣品牌選型庫", slug: "ac-brand-matrix" },
  { n: "04", name: "冰箱容量試算器", slug: "refrigerator-calculator" },
  { n: "05", name: "洗衣機容量決策器", slug: "washing-machine-calculator" },
  { n: "06", name: "電視觀看距離計算器", slug: "tv-distance" },
];

// 品牌索引行（短名，順序與品牌庫一致）
const BRAND_INDEX = [
  "大金",
  "國際牌",
  "日立",
  "三菱重工",
  "富士通",
  "LG",
  "禾聯",
  "東元",
  "聲寶",
  "奇美",
];

export default function HomePage() {
  const featured = getLatestArticles(1)[0];

  return (
    <>
      <JsonLd data={buildFaqJsonLd(faqs)} />

      {/* Hero：編輯雜誌式 — 眉標＋襯線巨標＋金線＋副標，留白拉大 */}
      <section className="border-b border-black/[0.08] bg-[#FDFCF9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C6438]">
            家電研究室 — 數字有來源 · 算式公開 · 錯了就認
          </p>
          <h1 className="mt-5 font-serif text-[44px] font-bold leading-[1.15] tracking-[0.01em] text-[#111111] sm:text-[56px] md:text-[64px]">
            買家電，
            <br />
            先算清楚。
          </h1>
          <div className="mt-6 h-[2px] w-16 bg-[#A67C52]" />
          <p className="mt-6 max-w-[560px] text-base leading-[1.85] text-[#555555]">
            我們把台灣複雜的家電規格、補助規則與安裝行情，一條一條算給你看。汰舊換新＋退稅，合計最高領回
            NT$ {formatTwd(COMBINED_SUBSIDY_MAX)}。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-base">
            <SubsidyCountdown />
            <Link
              href="/changelog"
              className="font-mono text-xs text-[#777777] hover:text-[#A67C52] underline decoration-black/20 underline-offset-4"
            >
              全站數字核實於 {SITE_VERIFICATION.lastVerifiedDate} · 查看更正紀錄 ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 主區：左右不對稱兩欄 — 左本期專欄主打，右決策工具編號索引 */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12">
            {/* 本期專欄 */}
            <div className="py-10 sm:py-12 lg:col-span-7 lg:border-r lg:border-black/[0.08] lg:pr-10">
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="group block">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8C6438]">
                    本期專欄 · {CATEGORY_SHORT[featured.category] ?? "家電"}
                  </p>
                  <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.4] text-[#111111] group-hover:text-[#A67C52] sm:text-[28px]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-[560px] text-base leading-[1.8] text-[#555555]">
                    {featured.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#999999]">
                    閱讀 {featured.readingMinutes} 分鐘 · 核實於{" "}
                    {featured.verification?.lastVerified ?? featured.publishedAt}
                  </p>
                  <p className="mt-4 text-base font-bold text-[#8C6438]">
                    繼續讀專欄 →
                  </p>
                </Link>
              )}
            </div>

            {/* 決策工具索引 */}
            <div className="border-t border-black/[0.08] py-10 sm:py-12 lg:col-span-5 lg:border-t-0 lg:pl-10">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#999999]">
                決策工具索引
              </p>
              <div className="mt-2">
                {TOOL_INDEX.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex items-baseline gap-3 border-b border-black/[0.06] py-3 last:border-b-0"
                  >
                    <span className="font-mono text-xs text-[#A67C52]">
                      {tool.n}
                    </span>
                    <span className="text-[15px] font-semibold text-[#111111] group-hover:text-[#A67C52]">
                      {tool.name}
                    </span>
                    <span className="ml-auto text-sm text-[#BBBBBB] transition-transform group-hover:translate-x-0.5 group-hover:text-[#A67C52]">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 品牌索引：一行小字，不做卡片、不做三階展示 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
          <p className="text-[13px] leading-relaxed tracking-[0.03em] text-[#999999]">
            品牌索引 — {BRAND_INDEX.join(" · ")}
            <Link
              href="/tools/ac-brand-matrix"
              className="ml-3 font-semibold text-[#111111] hover:text-[#A67C52] hover:underline"
            >
              開啟 10 大品牌規格庫 ↗
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* LINE 導流（全站首頁只留這一處） */}
      <section className="bg-[#FAF9F8] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <LineCta
            variant="banner"
            title={monetization.lineConsultTitle}
            description={monetization.lineConsultDesc}
          />
        </div>
      </section>
    </>
  );
}
