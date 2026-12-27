import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { HeroVideo } from "@/components/HeroVideo";
import { HeroCalcStrip } from "@/components/tools/HeroCalcStrip";
import { SubsidyCountdown } from "@/components/tools/SubsidyCountdown";
import { getLatestArticles } from "@/lib/articles";
import { categories } from "@/lib/categories";
import { faqs } from "@/lib/faq";
import { monetization } from "@/lib/monetization";
import { buildFaqJsonLd, buildMetadata, buildWebSiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools";
import {
  COMBINED_SUBSIDY_MAX,
  formatTwd,
} from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "冷氣坪數噸數、安裝加價估算、冰箱容量生活決策",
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
  dehumidifier: "除濕機",
  "air-purifier": "清淨機",
  heater: "電暖器",
  cleaning: "智慧清潔",
};

// 決策工具索引（編號清單，點了進工具頁）
const TOOL_INDEX = [
  {
    n: "01",
    name: "冷氣坪數與噸數計算器",
    hint: "幾坪該買多大，西曬頂樓怎麼加，補助能領多少",
    slug: "ac-calculator",
  },
  {
    n: "02",
    name: "冷氣安裝檢核表",
    hint: "裝機常被多收的項目，行情先看，施工當天逐項對",
    slug: "ac-install-checklist",
  },
  {
    n: "03",
    name: "十大冷氣品牌對照",
    hint: "10 個品牌攤開比：型式、保固、省不省電",
    slug: "ac-brand-matrix",
  },
  {
    n: "04",
    name: "冰箱要買幾公升",
    hint: "人數與囤貨量換算公升數，門寬先量好",
    slug: "refrigerator-calculator",
  },
  {
    n: "05",
    name: "洗衣機要買幾公斤",
    hint: "人數與被單換算公斤數，直立式還是洗脫烘",
    slug: "washing-machine-calculator",
  },
  {
    n: "06",
    name: "電視要買幾吋",
    hint: "量沙發到電視牆的距離，算適合的吋數",
    slug: "tv-distance",
  },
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
  const latestArticles = getLatestArticles(3);
  const featured = latestArticles[0];
  const secondaryArticles = latestArticles.slice(1, 3);

  return (
    <>
      <JsonLd data={[buildWebSiteJsonLd(), buildFaqJsonLd(faqs)]} />

      {/* Hero A 版「大標主角・編輯書頁」（2026-12-14 定版）：左文右圖，試算收成底部入口列 */}
      <section className="bg-[#FDFCF9]">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <div className="px-4 py-12 sm:px-6 lg:col-span-6 lg:self-center lg:py-20 lg:pl-16 lg:pr-10 xl:pl-24">
            <h1 className="font-serif text-[54px] font-normal leading-[1.12] tracking-[0.01em] text-[#111111] lg:text-[88px]">
              買家電，
              <br />
              先算清楚。
            </h1>

            <div className="mt-8 h-[2px] w-16 bg-[#A67C52]" />

            <p className="mt-6 max-w-[520px] text-base leading-[1.9] text-[#555555]">
              買冷氣怕買錯大小、裝機被多收錢？先在這裡算一遍。
            </p>

            <div className="mt-6 border-t border-black/[0.08] pt-5">
              <p className="text-lg font-bold leading-relaxed text-[#111111]">
                換 1 級冷氣或冰箱，補助加退稅最高領回 NT$ {formatTwd(COMBINED_SUBSIDY_MAX)}。
              </p>
              <p className="mt-1 text-base leading-relaxed text-[#555555]">
                現在買還來得及嗎？購買和舊機回收都要在 12/31 前完成，先排安裝再下單。
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-base">
                <SubsidyCountdown />
                <Link
                  href="/subsidy-2026"
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 hover:text-[#A67C52]"
                >
                  最後幾天還來得及嗎 →
                </Link>
                <Link
                  href="/blog/subsidy-last-two-weeks-schedule-guide"
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 hover:text-[#A67C52]"
                >
                  最後兩週怎麼排 →
                </Link>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/tools"
                className="skm-btn inline-flex min-h-[48px] items-center gap-2 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
              >
                <span>看全部 {tools.length} 支計算器</span>
                <span>→</span>
              </Link>
              <Link
                href="/tools/ac-install-cost-estimator"
                className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-semibold text-[#111111] hover:text-[#A67C52]"
              >
                <span>先估安裝會多收多少</span>
                <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="anim-fade-up relative lg:col-span-6 lg:min-h-[640px]">
            <HeroVideo />
          </div>
        </div>

        <HeroCalcStrip />
      </section>

      {/* 品類入口：圖標＋名稱，連到各品類手帳 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-7 sm:gap-6">
            {categories
              .filter((c) => c.slug !== "cleaning")
              .map((c, i) => (
              <Link
                key={c.slug}
                href={`/topics/${c.slug}`}
                className="cat-icon-link group flex flex-col items-center gap-1 text-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.iconImage}
                  alt={`${c.name}圖標`}
                  width={640}
                  height={640}
                  className="anim-float h-[60px] w-[60px] object-cover sm:h-24 sm:w-24"
                  style={{ animationDelay: `${i * 0.7}s` }}
                />
                <span className="text-sm font-bold text-[#111111] transition-colors group-hover:text-[#A67C52] sm:text-base">
                  {c.shortName}
                </span>
                <span className="hidden text-xs text-[#777777] sm:block">怎麼挑 →</span>
              </Link>
            ))}
          </div>
          <Link
            href="/topics/cleaning"
            className="cat-icon-link mt-6 flex items-center gap-3 border-t border-black/[0.06] pt-5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/categories/cleaning.webp"
              alt="智慧清潔圖標"
              width={640}
              height={640}
              className="anim-float h-11 w-11 object-cover"
            />
            <span className="text-sm font-bold text-[#111111]">
              智慧清潔 · 掃地機器人選購指南
            </span>
            <span className="text-xs text-[#777777]">吸力、拖地、基座怎麼挑 →</span>
          </Link>
        </div>
      </section>

      {/* 主區：左右不對稱兩欄 — 左最新專欄（1 篇主打 + 2 篇次推），右決策工具編號索引 */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12">
            {/* 本期專欄 */}
            <div className="py-10 sm:py-12 lg:col-span-7 lg:border-r lg:border-black/[0.08] lg:pr-10">
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="group block">
                  {featured.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.image}
                      alt={featured.imageAlt ?? featured.title}
                      width={1280}
                      height={720}
                      className={`mb-5 aspect-[16/9] w-full ${featured.imagePortrait ? "bg-[#FAF6EE] object-contain" : "object-cover"}`}
                    />
                  )}
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6438]">
                    最新專欄 · {CATEGORY_SHORT[featured.category] ?? "家電"}
                  </p>
                  <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.4] text-[#111111] group-hover:text-[#A67C52] sm:text-[30px] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-[580px] text-base leading-[1.8] text-[#555555]">
                    {featured.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#777777]">
                    閱讀 {featured.readingMinutes} 分鐘
                  </p>
                  <p className="mt-4 text-base font-bold text-[#8C6438] group-hover:text-[#A67C52]">
                    讀這篇 →
                  </p>
                </Link>
              )}

              {secondaryArticles.length > 0 && (
                <div className="mt-8 grid gap-x-8 border-t border-black/[0.08] sm:grid-cols-2">
                  {secondaryArticles.map((art) => (
                    <Link
                      key={art.slug}
                      href={`/blog/${art.slug}`}
                      className="group block border-b border-black/[0.06] py-5 sm:border-b-0"
                    >
                      {art.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={art.image}
                          alt={art.imageAlt ?? art.title}
                          width={1280}
                          height={720}
                          loading="lazy"
                          className={`mb-3 aspect-[16/9] w-full ${art.imagePortrait ? "bg-[#FAF6EE] object-contain" : "object-cover"}`}
                        />
                      )}
                      <span className="font-mono text-xs font-semibold text-[#8C6438]">
                        {CATEGORY_SHORT[art.category] ?? "家電"} · {art.publishedAt}
                      </span>
                      <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-[#111111] group-hover:text-[#A67C52] transition-colors">
                        {art.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 決策工具索引 */}
            <div className="border-t border-black/[0.08] py-10 sm:py-12 lg:col-span-5 lg:border-t-0 lg:pl-10">
              <div className="flex items-baseline justify-between">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#777777]">
                  計算器
                </p>
                <Link
                  href="/tools"
                  className="text-xs font-semibold text-[#8C6438] hover:underline"
                >
                  全部總覽 →
                </Link>
              </div>
              <div className="mt-3">
                {TOOL_INDEX.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex items-start gap-3 border-b border-black/[0.06] py-3.5 last:border-b-0"
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#A67C52]">
                      {tool.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold text-[#111111] group-hover:text-[#A67C52] transition-colors">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-sm text-[#666666] leading-snug">
                        {tool.hint}
                      </p>
                    </div>
                    <span className="mt-0.5 text-base text-[#BBBBBB] transition-transform group-hover:translate-x-0.5 group-hover:text-[#A67C52]">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 購買前先了解的 3 件事 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h2 className="font-serif text-[26px] font-bold text-[#111111] sm:text-[32px]">
                購買前先了解的 3 件事
              </h2>
            </div>
            <Link
              href="/tools/ac-install-checklist"
              className="text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
            >
              安裝加價估算工具 ↗
            </Link>
          </div>

          <div className="mt-8 grid gap-x-10 md:grid-cols-3">
            {[
              {
                n: "01",
                tag: "報價單確認",
                title: "「標準安裝」包含哪些項目，先確認",
                desc: "標準安裝通常只含 5 米銅管。鐵架、拆舊機、回收都是另外算的，各通路內容不同，買之前逐項問清楚。",
                href: "/blog/ac-quote-redline-breakdown",
                cta: "看報價單項目說明 →",
              },
              {
                n: "02",
                tag: "冷氣選擇",
                title: "陽台放得下，就別硬裝「一對多」冷氣",
                desc: "一台室外機管全屋，夏天一壞全家沒冷氣。拉管太長還會被多收錢，陽台放得下就分開裝。",
                href: "/blog/why-avoid-multi-split-ac",
                cta: "看一對一 vs 一對多拆解 →",
              },
              {
                n: "03",
                tag: "洗衣機選擇",
                title: "這 3 種陽台別買「洗脫烘一體」",
                desc: "烘乾容量通常只有洗衣量的六成，衣服多就烘不乾。先看人數、陽台和電壓，再決定買不買。",
                href: "/blog/who-should-not-buy-washer-dryer",
                cta: "看 3 種情況與替代方案 →",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block border-t-2 border-[#111111] py-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-sm font-bold text-[#A67C52]">
                    {item.n}
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#8C6438]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#111111] group-hover:text-[#A67C52] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-[1.8] text-[#555555]">
                  {item.desc}
                </p>
                <p className="mt-4 text-base font-bold text-[#8C6438] group-hover:text-[#A67C52]">
                  {item.cta}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 品牌索引：一行清楚導覽 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
          <p className="text-sm leading-relaxed tracking-[0.02em] text-[#666666]">
            <span className="font-semibold text-[#111111]">冷氣品牌</span> —{" "}
            {BRAND_INDEX.join(" · ")}
            <Link
              href="/tools/ac-brand-matrix"
              className="ml-3 font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline whitespace-nowrap"
            >
              看 10 個品牌怎麼比 ↗
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />
    </>
  );
}
