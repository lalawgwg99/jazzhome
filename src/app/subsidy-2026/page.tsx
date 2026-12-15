import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import {
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  TAX_REFUND,
  formatTwd,
} from "@/lib/site-data";
import { CountdownDays } from "./CountdownDays";

export const metadata = buildMetadata({
  title: "2026 冷氣冰箱汰舊換新只到 12/31：3,000 元補助 + 貨物稅退稅怎麼領、剩幾天",
  description: `2026 汰舊換新補助：1 級冷氣、冰箱每台補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，加貨物稅退稅最高 ${formatTwd(TAX_REFUND.maxAmount)} 元，合計最高 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元。購買與舊機回收須在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，申請至 ${SCRAP_SUBSIDY.applyDeadline}。申請條件、文件、廢四機回收聯單與試算入口整理。`,
  path: "/subsidy-2026",
  keywords: [
    "2026 汰舊換新補助",
    "冷氣補助到什麼時候",
    "冰箱補助 2026",
    "冷氣補助 3000",
    "貨物稅退稅 冷氣",
    "廢四機回收聯單",
    "節能家電補助申請",
  ],
});

const CALC_LINKS = [
  {
    href: "/tools/ac-calculator",
    name: "冷氣坪數與噸數計算器",
    hint: "先算幾坪該買幾 kW，含補助試算",
  },
  {
    href: "/tools/refrigerator-calculator",
    name: "冰箱容量與門寬試算器",
    hint: "公升數、進門通道與退稅級距",
  },
  {
    href: "/models",
    name: "型號庫：1 級機售價與總持有成本",
    hint: "售價扣補助退稅後的淨價對照",
  },
  {
    href: "/tools/ac-install-cost-estimator",
    name: "安裝加價預判器",
    hint: "銅管、鐵架、洗洞等現場加價區間估算",
  },
  {
    href: "/blog/ac-quote-redline-breakdown",
    name: "報價單怎麼看：常見加價項目與確認重點",
    hint: "下單前先確認標準安裝包含項目",
  },
];

export default function Subsidy2026Page() {
  return (
    <>
      {/* 首屏：期限與金額主訊息，剩餘天數即時計算 */}
      <section className="bg-[#FDFCF9]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="max-w-[900px] font-serif text-[30px] font-normal leading-[1.35] text-[#111111] lg:text-[44px]">
            2026 冷氣冰箱汰舊換新只到 12/31：3,000 元補助 + 貨物稅退稅怎麼領、剩幾天
          </h1>
          <div className="mt-6 h-[2px] w-16 bg-[#A67C52]" />
          <p className="mt-6 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            換購能源效率 1 級冷氣或冰箱，每台汰舊換新補助 NT${" "}
            {formatTwd(SCRAP_SUBSIDY.amount)}，再加財政部貨物稅退稅最高 NT${" "}
            {formatTwd(TAX_REFUND.maxAmount)}，合計最高 NT${" "}
            {formatTwd(COMBINED_SUBSIDY_MAX)}。購買與舊機回收須在{" "}
            {SCRAP_SUBSIDY.purchaseDeadline} 前完成，補助申請至{" "}
            {SCRAP_SUBSIDY.applyDeadline}；{SCRAP_SUBSIDY.quotaNote}。
          </p>
          <div className="mt-8">
            <CountdownDays />
          </div>
          <p className="mt-4 max-w-[760px] text-sm leading-[1.9] text-[#777777]">
            額度狀態：截至 2026-12-15 查證，{SCRAP_SUBSIDY.officialName}
            補助專站仍在受理期間、未見經費用罄公告；額度還夠，但不保證一定領得到，實際以能源署公告為準，年底安裝與回收排程較滿，建議提早確認。
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/tools/ac-calculator"
              className="skm-btn inline-flex min-h-[48px] items-center gap-2 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
            >
              <span>先算冷氣噸數與補助</span>
              <span>→</span>
            </Link>
            <Link
              href="/blog/ac-2026-subsidies-and-tax-refund"
              className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-semibold text-[#111111] hover:text-[#A67C52]"
            >
              <span>申請教學全文</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 申請條件 */}
      <section className="border-t border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <h2 className="font-serif text-[26px] text-[#111111]">申請條件</h2>
            <ul className="mt-5 space-y-3 text-base leading-[1.9] text-[#555555]">
              <li>
                汰舊換新補助 NT$ {formatTwd(SCRAP_SUBSIDY.amount)}／台：新機須為能源效率
                1 級冷氣或冰箱，且須回收一台舊機（{SCRAP_SUBSIDY.conditionShort}）。
              </li>
              <li>
                購買發票日期與舊機回收日期都須在 {SCRAP_SUBSIDY.purchaseDeadline}{" "}
                前；申請送件至 {SCRAP_SUBSIDY.applyDeadline}，{SCRAP_SUBSIDY.quotaNote}。
              </li>
              <li>
                貨物稅退稅：購買 1 級或 2 級冷氣、冰箱即可申請，不需舊機；購買日起{" "}
                {TAX_REFUND.applyWindowMonths} 個月內向國稅局申請，政策至{" "}
                {TAX_REFUND.policyDeadline}。
              </li>
              <li>兩筆可同時申請、分別送件：補助向能源署專站，退稅向財政部稅務入口網。</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-[26px] text-[#111111]">文件與回收聯單</h2>
            <ul className="mt-5 space-y-3 text-base leading-[1.9] text-[#555555]">
              <li>
                統一發票：品名或備註須載明完整品牌與型號（冷氣含室內外機型號），只寫「家電一批」會被退件。
              </li>
              <li>
                廢四機回收聯單第三聯（消費者留存聯）：舊機回收當場向回收人員索取，回收地址與日期須與新機安裝一致。
              </li>
              <li>保證書或保固卡（蓋經銷商或安裝店章）、機身序號標籤拍照。</li>
              <li>申請人身分證、存摺封面、最近一期電費單（電號與裝機地址相符）。</li>
            </ul>
            <Link
              href="/blog/ac-2026-subsidies-and-tax-refund"
              className="mt-5 inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] hover:text-[#A67C52]"
            >
              文件清單與線上申請步驟全文 →
            </Link>
          </div>
        </div>
      </section>

      {/* 退稅級距表 */}
      <section className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">合併試算：退稅級距</h2>
          <p className="mt-4 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            退稅金額依冷房能力與冰箱容量分級，1 級機再加汰舊換新補助 NT${" "}
            {formatTwd(SCRAP_SUBSIDY.amount)}，就是合計可領回的金額。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-base text-[#333333]">
              <thead>
                <tr className="border-b-2 border-[#111111]">
                  <th className="py-3 pr-4 font-semibold">品項</th>
                  <th className="py-3 pr-4 font-semibold">貨物稅退稅</th>
                  <th className="py-3 font-semibold">加汰舊換新補助後合計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-black/[0.08]">
                  <td className="py-3 pr-4">冷氣（額定冷房能力未滿 {TAX_REFUND.ac.thresholdKw} kW）</td>
                  <td className="py-3 pr-4">NT$ {formatTwd(TAX_REFUND.ac.lowAmount)}</td>
                  <td className="py-3">最高 NT$ {formatTwd(SCRAP_SUBSIDY.amount + TAX_REFUND.ac.lowAmount)}</td>
                </tr>
                <tr className="border-b border-black/[0.08]">
                  <td className="py-3 pr-4">冷氣（額定冷房能力 {TAX_REFUND.ac.thresholdKw} kW 以上）</td>
                  <td className="py-3 pr-4">NT$ {formatTwd(TAX_REFUND.ac.highAmount)}</td>
                  <td className="py-3">最高 NT$ {formatTwd(COMBINED_SUBSIDY_MAX)}</td>
                </tr>
                <tr className="border-b border-black/[0.08]">
                  <td className="py-3 pr-4">冰箱（未滿 {TAX_REFUND.fridge.smallMaxLiters} 公升）</td>
                  <td className="py-3 pr-4">NT$ {formatTwd(TAX_REFUND.fridge.smallAmount)}</td>
                  <td className="py-3">最高 NT$ {formatTwd(SCRAP_SUBSIDY.amount + TAX_REFUND.fridge.smallAmount)}</td>
                </tr>
                <tr className="border-b border-black/[0.08]">
                  <td className="py-3 pr-4">
                    冰箱（{TAX_REFUND.fridge.smallMaxLiters}～{TAX_REFUND.fridge.largeMinLiters - 1} 公升）
                  </td>
                  <td className="py-3 pr-4">NT$ {formatTwd(TAX_REFUND.fridge.midAmount)}</td>
                  <td className="py-3">最高 NT$ {formatTwd(SCRAP_SUBSIDY.amount + TAX_REFUND.fridge.midAmount)}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">冰箱（{TAX_REFUND.fridge.largeMinLiters} 公升以上）</td>
                  <td className="py-3 pr-4">NT$ {formatTwd(TAX_REFUND.fridge.largeAmount)}</td>
                  <td className="py-3">最高 NT$ {formatTwd(COMBINED_SUBSIDY_MAX)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-[1.9] text-[#777777]">
            合計金額以新機為 1 級且完成舊機回收為前提；2 級機僅可申請退稅。補助與退稅規定以
            {SCRAP_SUBSIDY.officialName}、{TAX_REFUND.officialName}公告為準。
          </p>
        </div>
      </section>

      {/* 試算與選購入口 */}
      <section className="border-t border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">下單前先算這幾件事</h2>
          <div className="mt-6 grid gap-x-10 lg:grid-cols-2">
            {CALC_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-h-[44px] items-baseline justify-between gap-4 border-b border-black/[0.08] py-4"
              >
                <span>
                  <span className="block text-base font-semibold text-[#111111] group-hover:text-[#A67C52]">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-sm text-[#777777]">{item.hint}</span>
                </span>
                <span className="text-[#A67C52]">→</span>
              </Link>
            ))}
          </div>
          <p className="mt-8 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            換新機之後每月電費差多少，可用{" "}
            <a
              href="https://taicalc.com/tools/electricity-calculator?utm_source=home365&utm_medium=referral&utm_campaign=subsidy2026"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 hover:text-[#A67C52]"
            >
              TaiCalc 電費試算
            </a>{" "}
            估算累進電價下的實際電費，再對照型號庫的年耗電量。
          </p>
          <p className="mt-6 text-sm leading-[1.9] text-[#777777]">
            官方申請入口：
            <a
              href={SCRAP_SUBSIDY.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 hover:text-[#A67C52]"
            >
              {SCRAP_SUBSIDY.officialName}住宅家電汰舊換新節能補助專站
            </a>
            。各通路售價與安裝收費不同，實際以購買通路報價為準，購買前先確認標準安裝包含項目與自費計算方式。
          </p>
        </div>
      </section>
    </>
  );
}
