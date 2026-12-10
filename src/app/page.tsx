import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LineCta } from "@/components/LineCta";
import { HeroMiniCalculator } from "@/components/tools/HeroMiniCalculator";
import { SubsidyCountdown } from "@/components/tools/SubsidyCountdown";
import { getLatestArticles } from "@/lib/articles";
import { categories } from "@/lib/categories";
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
  {
    n: "01",
    name: "冷氣坪數與噸數計算器",
    hint: "實坪／長寬換算、西曬頂樓加成與 2026 補助試算",
    slug: "ac-calculator",
  },
  {
    n: "02",
    name: "冷氣安裝報價試算與避坑檢核",
    hint: "銅管超長、鐵架、洗洞合理加價區間與 10 大監工清單",
    slug: "ac-install-checklist",
  },
  {
    n: "03",
    name: "十大冷氣品牌選型庫",
    hint: "大金、國際、日立、三菱重工等 10 品牌分離式／窗型對照",
    slug: "ac-brand-matrix",
  },
  {
    n: "04",
    name: "冰箱容量與門寬試算器",
    hint: "人口數、好市多囤貨公升數與貨物稅退稅試算",
    slug: "refrigerator-calculator",
  },
  {
    n: "05",
    name: "洗衣機容量與洗脫烘決策器",
    hint: "洗被單公斤數評估、滾筒洗脫烘 vs 直立變頻決策",
    slug: "washing-machine-calculator",
  },
  {
    n: "06",
    name: "電視觀看距離與 4K 吋數計算器",
    hint: "THX 40° 沉浸視角與 SMPTE 30° 日常距離精準換算",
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
      <JsonLd data={buildFaqJsonLd(faqs)} />

      {/* Hero：編輯雜誌式雙欄 — 左襯線巨標＋補助倒數，右黑曜石即時試算儀表 */}
      <section className="border-b border-black/[0.08] bg-[#FDFCF9] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                ✦ 家電研究室 — 數字有來源 · 算式公開 · 錯了就認
              </p>

              <h1 className="mt-5 font-serif text-[42px] font-bold leading-[1.15] tracking-[0.01em] text-[#111111] sm:text-[54px] md:text-[60px]">
                買家電，
                <br />
                先算清楚。
              </h1>

              <div className="mt-6 h-[2px] w-16 bg-[#A67C52]" />

              <p className="mt-5 max-w-[560px] text-base leading-[1.8] text-[#555555]">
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

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/tools"
                  className="skm-btn inline-flex min-h-[48px] items-center gap-2 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
                >
                  <span>開啟 6 支選購計算器</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/tools/ac-install-checklist"
                  className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-semibold text-[#111111] hover:text-[#A67C52]"
                >
                  <span>現場安裝加價試算</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroMiniCalculator />
            </div>
          </div>

          <div className="anim-fade-up mt-10 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-living-room.webp"
              alt="客廳裡的冷氣、電視與冰箱，窗邊午後光線"
              width={1600}
              height={900}
              className="anim-hero-drift w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 品類入口：圖標＋名稱，連到各品類手帳 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-4 gap-2 sm:gap-6">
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
                  className="anim-float h-[76px] w-[76px] object-cover sm:h-24 sm:w-24"
                  style={{ animationDelay: `${i * 0.7}s` }}
                />
                <span className="text-sm font-bold text-[#111111] transition-colors group-hover:text-[#A67C52] sm:text-base">
                  {c.shortName}
                </span>
                <span className="hidden text-xs text-[#777777] sm:block">選購手帳 →</span>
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
            <span className="text-xs text-[#777777]">吸力、拖地、基座一次看懂 →</span>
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
                      className="mb-5 aspect-[16/9] w-full object-cover"
                    />
                  )}
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6438]">
                    本期專欄 · {CATEGORY_SHORT[featured.category] ?? "家電"}
                  </p>
                  <h2 className="mt-3 font-serif text-[26px] font-bold leading-[1.4] text-[#111111] group-hover:text-[#A67C52] sm:text-[30px] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-[580px] text-base leading-[1.8] text-[#555555]">
                    {featured.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#777777]">
                    閱讀 {featured.readingMinutes} 分鐘 · 核實於{" "}
                    {featured.verification?.lastVerified ?? featured.publishedAt}
                  </p>
                  <p className="mt-4 text-base font-bold text-[#8C6438] group-hover:text-[#A67C52]">
                    繼續讀專欄 →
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
                          className="mb-3 aspect-[16/9] w-full object-cover"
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
                  決策工具索引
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

      {/* 敢講真話：3 個我們常勸退客人的真相 */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6438]">
                只說真話 · 買前先勸退
              </p>
              <h2 className="mt-1 font-serif text-[26px] font-bold text-[#111111] sm:text-[32px]">
                賣場業務不會主動告訴你的 3 件事
              </h2>
            </div>
            <Link
              href="/tools/ac-install-checklist"
              className="text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
            >
              直接對照安裝加價報價試算器 ↗
            </Link>
          </div>

          <div className="mt-8 grid gap-x-10 md:grid-cols-3">
            {[
              {
                n: "01",
                tag: "報價單紅線",
                title: "「標準安裝免費」常被現場加價 $8,000+",
                desc: "忘扣標配 5 米銅管、不寫鐵架材質、把免費廢四機回收混成拆機費——簽約前先對過這 6 條紅線。",
                href: "/blog/ac-quote-redline-breakdown",
                cta: "看報價單紅線拆解 →",
              },
              {
                n: "02",
                tag: "冷氣勸退",
                title: "陽台放得下，就別硬裝「一對多」冷氣",
                desc: "共用室外機只要夏天一壞全屋停擺，遠端拉管超長加價與單開一房低頻效率都容易吃虧。",
                href: "/blog/why-avoid-multi-split-ac",
                cta: "看一對一 vs 一對多拆解 →",
              },
              {
                n: "03",
                tag: "洗衣機勸退",
                title: "這 3 種陽台別買「洗脫烘一體」",
                desc: "烘乾容量通常只有洗衣量 6 成，4 人家庭塞滿照洗保證烘不乾；先對照人數與 220V 電壓再下單。",
                href: "/blog/who-should-not-buy-washer-dryer",
                cta: "看 3 大地雷與替代解 →",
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
            <span className="font-semibold text-[#111111]">冷氣品牌索引</span> —{" "}
            {BRAND_INDEX.join(" · ")}
            <Link
              href="/tools/ac-brand-matrix"
              className="ml-3 font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline whitespace-nowrap"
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
