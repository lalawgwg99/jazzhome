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
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8C6438] bg-[#F7F3EE] px-3 py-1 rounded-full border border-[#A67C52]/30 shadow-2xs">
              <span>✦</span>
              <span className="font-semibold">
                透明可信 · 最後核實 {SITE_VERIFICATION.lastVerifiedDate}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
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
        {/* Current Pending Verification Watchlist */}
        <section className="rounded-xl border border-[#A67C52]/30 bg-[#F7F3EE] p-5 sm:p-6">
          <p className="font-mono text-xs font-bold text-[#8C6438] tracking-wider">
            目前追蹤中的待核實項目
          </p>
          <ul className="mt-3 space-y-2 text-base text-[#333333]">
            <li className="flex items-start gap-2">
              <span className="text-[#A67C52] font-bold">•</span>
              <span>
                <strong>冷氣安裝加價行情：</strong>
                {AC_INSTALL_FEES.pendingRetailNote}（目前全站統一採用 {SITE_VERIFICATION.lastVerifiedDate} 核實之台灣市場區間）。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#A67C52] font-bold">•</span>
              <span>
                <strong>每坪冷房基準 kcal/h 對照：</strong>
                經濟部能源署每坪 450 kcal/h 與站內 500 kcal/h（0.58 kW）換算基準差異待核實，未確認官方原文前不擅改現有算式。
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#A67C52] font-bold">•</span>
              <span>
                <strong>補助期限動態監控：</strong>
                汰舊換新購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}（申請至 {SCRAP_SUBSIDY.applyDeadline}）；貨物稅退稅政策至 {TAX_REFUND.policyDeadline}。
              </span>
            </li>
          </ul>
        </section>

        {/* Timeline */}
        <section className="space-y-5">
          {CHANGELOG_ENTRIES.map((entry, idx) => (
            <article
              key={`${entry.date}-${idx}`}
              className="skm-card bg-white p-6 sm:p-7 border border-black/[0.08]"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <time
                  dateTime={entry.date}
                  className="font-mono text-sm font-bold text-[#111111]"
                >
                  {entry.date}
                </time>
                <span className="rounded-full bg-[#F7F3EE] px-2.5 py-0.5 text-xs font-semibold text-[#8C6438] border border-[#A67C52]/30">
                  {entry.tag}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-[#111111]">
                {entry.title}
              </h2>

              <p className="mt-2 text-base leading-relaxed text-[#555555]">
                {entry.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-base text-[#333333]">
                {entry.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#A67C52] font-bold">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {entry.sources && (
                <p className="mt-4 text-sm text-[#777777]">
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
            className="skm-btn inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#111111] border border-black/[0.1] hover:border-[#A67C52]/60 hover:text-[#A67C52]"
          >
            <span>開啟冷氣安裝報價試算器</span>
            <span>→</span>
          </Link>
          <Link
            href="/tools"
            className="skm-btn inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#111111] border border-black/[0.1] hover:border-[#A67C52]/60 hover:text-[#A67C52]"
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
