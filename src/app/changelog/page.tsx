import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LineCta } from "@/components/LineCta";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import {
  AC_INSTALL_FEES,
  CHANGELOG_ENTRIES,
  SCRAP_SUBSIDY,
  SITE_VERIFICATION,
  TAX_REFUND,
} from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "數據核實與更正紀錄（透明更新日誌）",
  description:
    "JazzHome 公開全站補助期限、冷房公式、品牌保固與安裝行情的核實日期、官方來源與更正紀錄。錯了就認、有變就改。",
  path: "/changelog",
  keywords: [
    "JazzHome 更新紀錄",
    "家電補助核實",
    "冷氣公式更正",
    "家電數據來源",
  ],
});

export default function ChangelogPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "核實與更正紀錄", path: "/changelog" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Header Banner */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
            <Link href="/" className="hover:text-[#A67C52] transition-colors">
              首頁
            </Link>
            <span>/</span>
            <span className="text-[#111111] font-semibold">核實與更正紀錄</span>
          </nav>

          <div className="mt-4">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              ✦ 透明可信 · 最後核實 {SITE_VERIFICATION.lastVerifiedDate}
            </p>

            <h1 className="mt-3 font-serif text-[32px] font-bold leading-[1.3] text-[#111111] sm:text-[40px]">
              全站數據核實與更正紀錄
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              JazzHome 堅持「數字有來源、算式公開、錯了就認」。本站所有補助金額、法規期限、品牌保固與施工行情皆集中管理於單一資料源，任何修正或更新均完整公開於此頁。
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 space-y-10">
        {/* Current Pending Verification Watchlist — color block */}
        <section className="-mx-4 bg-[#F7F3EE] px-4 py-6 sm:-mx-6 sm:px-6">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
            目前追蹤中的待核實項目
          </p>
          <ul className="mt-3">
            <li className="flex items-start gap-2.5 border-b border-[#A67C52]/15 py-2.5 text-base text-[#333333]">
              <span className="font-bold text-[#A67C52]">•</span>
              <span className="leading-[1.7]">
                <strong>冷氣安裝加價行情：</strong>
                {AC_INSTALL_FEES.pendingRetailNote}（目前全站統一採用 {SITE_VERIFICATION.lastVerifiedDate} 核實之台灣市場區間）。
              </span>
            </li>
            <li className="flex items-start gap-2.5 border-b border-[#A67C52]/15 py-2.5 text-base text-[#333333]">
              <span className="font-bold text-[#A67C52]">•</span>
              <span className="leading-[1.7]">
                <strong>每坪冷房基準 kcal/h 對照：</strong>
                經濟部能源署每坪 450 kcal/h 與站內 500 kcal/h（0.58 kW）換算基準差異待核實，未確認官方原文前不擅改現有算式。
              </span>
            </li>
            <li className="flex items-start gap-2.5 py-2.5 text-base text-[#333333]">
              <span className="font-bold text-[#A67C52]">•</span>
              <span className="leading-[1.7]">
                <strong>補助期限動態監控：</strong>
                汰舊換新購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}（申請至 {SCRAP_SUBSIDY.applyDeadline}）；貨物稅退稅政策至 {TAX_REFUND.policyDeadline}。
              </span>
            </li>
          </ul>
        </section>

        {/* Timeline */}
        <section className="border-t border-black/[0.08]">
          {CHANGELOG_ENTRIES.map((entry, idx) => (
            <article
              key={`${entry.date}-${idx}`}
              className="border-b border-black/[0.06] py-7"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <time
                  dateTime={entry.date}
                  className="font-mono text-base font-bold text-[#111111]"
                >
                  {entry.date}
                </time>
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#8C6438]">
                  {entry.tag}
                </span>
              </div>

              <h2 className="mt-2 font-serif text-[22px] font-bold text-[#111111]">
                {entry.title}
              </h2>

              <p className="mt-2 text-base leading-[1.8] text-[#555555]">
                {entry.summary}
              </p>

              <ul className="mt-3">
                {entry.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 py-1.5 text-base text-[#333333]">
                    <span className="font-bold text-[#A67C52]">✓</span>
                    <span className="leading-[1.7]">{item}</span>
                  </li>
                ))}
              </ul>

              {entry.sources && (
                <p className="mt-3 text-sm text-[#777777]">
                  核實來源：{entry.sources}
                </p>
              )}
            </article>
          ))}
        </section>

        {/* Back to tools + LINE CTA */}
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tools/ac-install-checklist"
            className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-bold text-[#111111] hover:text-[#A67C52]"
          >
            <span>開啟冷氣安裝報價試算器</span>
            <span>→</span>
          </Link>
          <Link
            href="/tools"
            className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-bold text-[#111111] hover:text-[#A67C52]"
          >
            <span>查看全部 6 支選購計算器</span>
            <span>→</span>
          </Link>
        </div>

        <LineCta
          variant="banner"
          title="發現站內數字有誤，或想對照現場報價單？"
          description="歡迎直接傳至官方 LINE 回報或附圖詢問；一經核實，我們會公開修正並記錄於此頁。"
        />
      </div>
    </>
  );
}
