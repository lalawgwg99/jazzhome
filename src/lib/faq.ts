import {
  AC_FORMULA,
  AC_INSTALL_FEES,
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  TAX_REFUND,
  formatTwd,
} from "./site-data";

export interface FaqItem {
  question: string;
  answer: string;
  toolHref: string;
  toolLabel: string;
}

/** 畫面與 FAQPage JSON-LD 必須使用同一份文字；首頁精簡為 5 題短答，細節導向對應工具頁。 */
export const faqs: FaqItem[] = [
  {
    question: "2026 年換節能冷氣、冰箱，最多能領回多少錢？",
    answer: `最多 NT$ ${formatTwd(COMBINED_SUBSIDY_MAX)} 元，兩筆分開領：汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)}（買 1 級新機、舊機要回收）＋貨物稅退稅最高 $${formatTwd(TAX_REFUND.maxAmount)}。退稅看大小：冷氣 ${TAX_REFUND.ac.thresholdKw}kW 以上退 $${formatTwd(TAX_REFUND.ac.highAmount)}、未滿退 $${formatTwd(TAX_REFUND.ac.lowAmount)}；冰箱 ${TAX_REFUND.fridge.largeMinLiters} 公升以上退 $${formatTwd(TAX_REFUND.fridge.largeAmount)}、${TAX_REFUND.fridge.smallMaxLiters}–${TAX_REFUND.fridge.largeMinLiters - 1} 公升退 $${formatTwd(TAX_REFUND.fridge.midAmount)}、未滿 ${TAX_REFUND.fridge.smallMaxLiters} 公升退 $${formatTwd(TAX_REFUND.fridge.smallAmount)}。補助要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前買好並完成舊機回收，${SCRAP_SUBSIDY.applyDeadline} 前申請，${SCRAP_SUBSIDY.quotaNote}；退稅買後 ${TAX_REFUND.applyWindowMonths} 個月內申請即可，政策到 ${TAX_REFUND.policyDeadline}。`,
    toolHref: "/tools/ac-calculator",
    toolLabel: "算我家能領多少 →",
  },
  {
    question: "幾坪要買多大的冷氣？西曬、頂樓要買大一點嗎？",
    answer: `一般房間每坪約需要 ${AC_FORMULA.baseKwPerPing} kW（kW 是冷氣大小的單位，數字越大吹的坪數越多）。頂樓、西曬各加 ${AC_FORMULA.heatFactors.topFloor * 100}%，挑高或開放式空間各加 ${AC_FORMULA.heatFactors.openSpace * 100}%，全部加起來最多加 ${AC_FORMULA.maxHeatPercent}%。舉例：5 坪西曬房，5 × ${AC_FORMULA.baseKwPerPing} × 1.2 ≈ 3.5 kW，挑 3.5–3.6 kW 的機種剛好。買的時候看額定 kW，不要只看「幾噸」的俗稱。`,
    toolHref: "/tools/ac-calculator",
    toolLabel: "算我家要買多大 →",
  },
  {
    question: "裝冷氣那天，哪些項目最常被另外收錢？",
    answer: `標準安裝通常只含 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管。最常另外收錢的是：銅管超長（每米約 $300–$600，看管徑）、鐵架（鍍鋅 $1,000–$1,500、不鏽鋼 $2,500–$3,500）、洗洞（$800–$1,500）、拆舊機（$1,500–$3,500）、排水泵浦（$1,500–$2,500）。各通路報價不同，買之前先問清楚標準安裝含什麼、超出怎麼算，裝機當天比較不會有爭議。`,
    toolHref: "/tools/ac-install-checklist",
    toolLabel: "看加收項目與行情 →",
  },
  {
    question: "買大冰箱之前，門要多寬才搬得進去？",
    answer: "先量三個地方：電梯門、家裡大門、廚房門和轉角。每一處的寬度都要比冰箱最窄的那一邊再多 5–8 公分，老公寓樓梯轉角最好多留 10–15 公分。量好再下單，省得送到門口才發現進不去。",
    toolHref: "/tools/refrigerator-calculator",
    toolLabel: "算冰箱大小與門寬 →",
  },
  {
    question: "客廳沙發到電視牆 2.5~3 公尺，買 65 吋還是 75 吋電視？",
    answer: "距離 2.4 公尺左右，65 吋剛好；2.8–3.2 公尺可以直接買 75 吋。4K 畫面細，坐近一點看也不會有顆粒感，所以不用怕買太大，怕的是買太小、字幕看不清。",
    toolHref: "/tools/tv-distance",
    toolLabel: "算我家適合幾吋 →",
  },
];
