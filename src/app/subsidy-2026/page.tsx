import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import {
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  TAX_REFUND,
  formatTwd,
} from "@/lib/site-data";
import { CountdownDays } from "./CountdownDays";
import { SubsidyFlow } from "@/components/PlainCharts";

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
    "補助最後幾天還來得及嗎",
    "汰舊換新發票日期認定",
  ],
});

const CALC_LINKS = [
  {
    href: "/tools/ac-calculator",
    name: "冷氣坪數與噸數計算器",
    hint: "幾坪該買多大，順便算能領多少",
  },
  {
    href: "/tools/refrigerator-calculator",
    name: "冰箱容量與門寬試算器",
    hint: "要買幾公升、門寬夠不夠、能退多少",
  },
  {
    href: "/models",
    name: "型號庫：78 台價格攤開比",
    hint: "每台扣掉補助退稅後，實際付多少",
  },
  {
    href: "/tools/ac-install-cost-estimator",
    name: "安裝會多收多少，先估",
    hint: "銅管、鐵架、洗洞，裝機那天大概多付多少",
  },
  {
    href: "/blog/ac-quote-redline-breakdown",
    name: "報價單怎麼看：常見加價項目與確認重點",
    hint: "下單前先問清楚標準安裝含什麼",
  },
];

export default function Subsidy2026Page() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "2026 汰舊換新補助與貨物稅退稅", path: "/subsidy-2026" },
  ]);
  const faq = buildFaqJsonLd([
    {
      question: "2026 年換 1 級冷氣、冰箱，最多能領回多少？",
      answer: `最多 NT$ ${formatTwd(COMBINED_SUBSIDY_MAX)} 元：汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)}（買 1 級新機、舊機要回收）＋貨物稅退稅最高 $${formatTwd(TAX_REFUND.maxAmount)}。退稅看大小：冷氣 ${TAX_REFUND.ac.thresholdKw}kW 以上退 $${formatTwd(TAX_REFUND.ac.highAmount)}、未滿退 $${formatTwd(TAX_REFUND.ac.lowAmount)}；冰箱 ${TAX_REFUND.fridge.largeMinLiters} 公升以上退 $${formatTwd(TAX_REFUND.fridge.largeAmount)}、${TAX_REFUND.fridge.smallMaxLiters}–${TAX_REFUND.fridge.largeMinLiters - 1} 公升退 $${formatTwd(TAX_REFUND.fridge.midAmount)}、未滿 ${TAX_REFUND.fridge.smallMaxLiters} 公升退 $${formatTwd(TAX_REFUND.fridge.smallAmount)}。`,
    },
    {
      question: "補助和退稅的期限到什麼時候？",
      answer: `補助的發票日期和舊機回收日期都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前，申請最晚 ${SCRAP_SUBSIDY.applyDeadline} 送出，${SCRAP_SUBSIDY.quotaNote}。貨物稅退稅買後 ${TAX_REFUND.applyWindowMonths} 個月內申請，政策到 ${TAX_REFUND.policyDeadline}。`,
    },
    {
      question: "申請補助要準備哪些文件？",
      answer:
        "發票（品名或備註寫完整品牌和型號，冷氣含室內外機型號）、回收聯單第三聯、保證書或保固卡（蓋經銷商或安裝店章）、機身序號標籤照片、申請人身分證、存摺封面、最近一期電費單。",
    },
    {
      question: "補助最後幾天，現在買還來得及嗎？",
      answer: `來不來得及，看兩個日期有沒有都壓在 ${SCRAP_SUBSIDY.purchaseDeadline} 前：一是發票日期（認發票、不認下單日，預購或缺貨調貨要先問清楚開票時間），二是舊機回收日期（廢四機回收聯單第三聯上的日期）。兩個都趕得上、買的是 1 級冷氣或冰箱，就還來得及；申請最晚 ${SCRAP_SUBSIDY.applyDeadline} 送出，${SCRAP_SUBSIDY.quotaNote}，買好就盡快送件，不要拖到最後一天。`,
    },
    {
      question: "安裝排到 1 月，補助還領得到嗎？",
      answer: `關鍵不在安裝日，在發票日期和舊機回收日期：兩者都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前。實務上舊機回收多半跟新機安裝同一天進行，安裝排不進年底、舊機就回收不了，補助那 $${formatTwd(SCRAP_SUBSIDY.amount)} 就領不到；貨物稅退稅不受影響，買後 ${TAX_REFUND.applyWindowMonths} 個月內申請即可。下單前先跟通路確認安裝與回收能不能排進 ${SCRAP_SUBSIDY.purchaseDeadline} 前，再決定要不要買。`,
    },
    {
      question: "發票開公司統編，可以申請補助嗎？",
      answer: `不行。補助對象是自然人、新機要安裝在表燈非營業用的住宅，作業要點明定發票上應無買受人營利事業統一編號，載有統編的發票不予補助。要報帳還是要領這 $${formatTwd(SCRAP_SUBSIDY.amount)}，下單前先決定、跟通路講好開票名義；貨物稅退稅規則不同，申請人與發票買受人一致即可。`,
    },
    {
      question: "買 2 級冷氣或冰箱可以領補助嗎？",
      answer: `補助只給能源效率 1 級的冷氣和冰箱；買 2 級只能申請貨物稅退稅。兩筆可以同時申請，但要分開送：補助向能源署專站，退稅向財政部稅務入口網。`,
    },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, faq]} />
      {/* 首屏：期限與金額主訊息，剩餘天數即時計算 */}
      <section className="bg-[#FDFCF9]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="max-w-[900px] font-serif text-[30px] font-normal leading-[1.35] text-[#111111] lg:text-[44px]">
            2026 汰舊換新補助只到 12/31：能領多少、怎麼領、剩幾天
          </h1>
          <div className="mt-6 h-[2px] w-16 bg-[#A67C52]" />
          <p className="mt-6 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            換 1 級冷氣或冰箱，每台補助 NT$ {formatTwd(SCRAP_SUBSIDY.amount)}，再加貨物稅退稅最高 NT${" "}
            {formatTwd(TAX_REFUND.maxAmount)}，兩筆加起來最高領回 NT${" "}
            {formatTwd(COMBINED_SUBSIDY_MAX)}。記住兩個日子：{SCRAP_SUBSIDY.purchaseDeadline}{" "}
            前要買好、舊機也要回收完；申請最晚 {SCRAP_SUBSIDY.applyDeadline}，{SCRAP_SUBSIDY.quotaNote}。
          </p>
          <div className="mt-8">
            <CountdownDays />
          </div>
          <p className="mt-4 max-w-[760px] text-sm leading-[1.9] text-[#777777]">
            截至 2026-12-23 查證，補助網站仍在受理、沒看到經費用完的公告；但官方明定經費用完就提前截止，不保證一定領得到，實際以能源署公告為準。年底安裝和回收都排得滿，想換就早點訂。
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/tools/ac-calculator"
              className="skm-btn inline-flex min-h-[48px] items-center gap-2 bg-[#111111] px-5 text-base font-semibold text-[#D4AF37] hover:bg-black"
            >
              <span>先算我家要買多大</span>
              <span>→</span>
            </Link>
            <Link
              href="/blog/ac-2026-subsidies-and-tax-refund"
              className="skm-btn inline-flex min-h-[48px] items-center gap-1.5 bg-[#F3EFE9] px-5 text-base font-semibold text-[#111111] hover:text-[#A67C52]"
            >
              <span>申請步驟看全文</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 最後幾天還來得及嗎：時刻問答 */}
      <section className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">最後幾天還來得及嗎？先看這兩個日期</h2>
          <p className="mt-4 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            來不來得及，不看你哪天決定買，看兩個日期有沒有都壓在 {SCRAP_SUBSIDY.purchaseDeadline} 前。兩個都趕得上、買的是 1 級冷氣或冰箱，就還來得及；少一個，補助那 NT$ {formatTwd(SCRAP_SUBSIDY.amount)} 就領不到。
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-[#111111]">一、發票日期要在 {SCRAP_SUBSIDY.purchaseDeadline} 前</h3>
              <p className="mt-2 text-base leading-[1.9] text-[#555555]">
                認的是發票日期，不是下單日。年底預購、缺貨調貨的機種，出貨和開票常常拖過年底，下單前先問清楚發票能不能在 {SCRAP_SUBSIDY.purchaseDeadline} 前開出來；發票品名或備註要寫完整品牌和型號，冷氣含室內外機型號。還有一個常被漏掉的：發票上不能有買受人營利事業統一編號，也就是不能開公司統編——補助對象是自然人、新機要裝在自家住宅，發票開了統編，這筆補助就申請不了。要報帳還是要領補助，下單前先想清楚、跟通路講好開票名義。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#111111]">二、舊機回收也要在 {SCRAP_SUBSIDY.purchaseDeadline} 前</h3>
              <p className="mt-2 text-base leading-[1.9] text-[#555555]">
                廢四機回收聯單第三聯上的回收日期，同樣不能晚於 {SCRAP_SUBSIDY.purchaseDeadline}。舊機回收多半跟新機安裝同一天，安裝排不進年底、舊機就回收不了——所以順序是先確認安裝和回收排得進去，再下單，聯單當場拿好。
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            買好之後，補助申請最晚 {SCRAP_SUBSIDY.applyDeadline} 送出，{SCRAP_SUBSIDY.quotaNote}，文件齊了就盡快送，不要拖到最後一天。貨物稅退稅是另一筆：買後 {TAX_REFUND.applyWindowMonths} 個月內向國稅局申請，政策到 {TAX_REFUND.policyDeadline}，就算補助沒趕上，退稅還領得到。補助是加分，不是選機的理由——本來就打算換、又排得進去，才值得趕這一波。
          </p>
        </div>
      </section>

      {/* 申請流程圖：四步看懂 */}
      <section className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">怎麼領：四步就好</h2>
          <p className="mt-3 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            最容易漏掉的是第二步的回收聯單——舊機被載走之後才想起來，就補不回來了。
          </p>
          <div className="mt-8">
            <SubsidyFlow />
          </div>
        </div>
      </section>

      {/* 申請條件 */}
      <section className="border-t border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <h2 className="font-serif text-[26px] text-[#111111]">誰可以領</h2>
            <ul className="mt-5 space-y-3 text-base leading-[1.9] text-[#555555]">
              <li>
                補助 NT$ {formatTwd(SCRAP_SUBSIDY.amount)}／台：新機要是能源效率 1 級的冷氣或冰箱，舊機要回收（{SCRAP_SUBSIDY.conditionShort}）。
              </li>
              <li>
                發票日期和舊機回收日期都要在 {SCRAP_SUBSIDY.purchaseDeadline} 前；申請最晚 {SCRAP_SUBSIDY.applyDeadline} 送出，{SCRAP_SUBSIDY.quotaNote}。
              </li>
              <li>
                貨物稅退稅不用舊機：買 1 級或 2 級冷氣、冰箱就能申請，買後 {TAX_REFUND.applyWindowMonths} 個月內向國稅局送件，政策到 {TAX_REFUND.policyDeadline}。
              </li>
              <li>兩筆可以同時申請，但要分開送：補助向能源署專站，退稅向財政部稅務入口網。</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-[26px] text-[#111111]">要準備哪些文件</h2>
            <ul className="mt-5 space-y-3 text-base leading-[1.9] text-[#555555]">
              <li>
                發票：品名或備註要寫完整品牌和型號（冷氣含室內外機型號），只寫「家電一批」會被退件；發票上不能有買受人營利事業統一編號（不能開公司統編）。
              </li>
              <li>
                回收聯單第三聯：舊機回收當場跟回收人員拿，自己留好。回收地址和日期要跟新機安裝一致。
              </li>
              <li>保證書或保固卡（蓋經銷商或安裝店章）、機身序號標籤拍照。</li>
              <li>申請人身分證、存摺封面、最近一期電費單（電號與裝機地址相符）。</li>
            </ul>
            <Link
              href="/blog/ac-2026-subsidies-and-tax-refund"
              className="mt-5 inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] hover:text-[#A67C52]"
            >
              文件清單和申請步驟看全文 →
            </Link>
          </div>
        </div>
      </section>

      {/* 退稅級距表 */}
      <section className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">能領多少：對照表</h2>
          <p className="mt-4 max-w-[760px] text-base leading-[1.9] text-[#555555]">
            退稅金額看機器大小。買 1 級再加補助 NT$ {formatTwd(SCRAP_SUBSIDY.amount)}，就是你能領回的總數。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-base text-[#333333]">
              <thead>
                <tr className="border-b-2 border-[#111111]">
                  <th className="py-3 pr-4 font-semibold">品項</th>
                  <th className="py-3 pr-4 font-semibold">貨物稅退稅</th>
                  <th className="py-3 font-semibold">加上補助，總共領回</th>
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
            表格裡的總數以買 1 級、舊機有回收為前提；買 2 級只能申請退稅。規定以
            {SCRAP_SUBSIDY.officialName}、{TAX_REFUND.officialName}公告為準。
          </p>
        </div>
      </section>

      {/* 試算與選購入口 */}
      <section className="border-t border-black/[0.08] bg-[#FAF9F8]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="font-serif text-[26px] text-[#111111]">下單前，先算這幾件事</h2>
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
            換新機之後每月電費差多少，可以用{" "}
            <a
              href="https://taicalc.com/tools/electricity-calculator?utm_source=home365&utm_medium=referral&utm_campaign=subsidy2026"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8C6438] underline decoration-[#A67C52]/50 underline-offset-4 hover:text-[#A67C52]"
            >
              TaiCalc 電費試算
            </a>{" "}
            算你家電費級距下的實際金額，再對照型號庫的年耗電量。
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
