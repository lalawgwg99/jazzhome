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
    question: "2026 年買節能冷氣與冰箱，最高可以領多少政府補助與退稅？",
    answer: `一級能效冷氣與冰箱最高可領 NT$ ${formatTwd(COMBINED_SUBSIDY_MAX)} 元（汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)}，${SCRAP_SUBSIDY.conditionShort}＋貨物稅退稅最高 $${formatTwd(TAX_REFUND.maxAmount)}；冷氣 ≥${TAX_REFUND.ac.thresholdKw}kW 退 $${formatTwd(TAX_REFUND.ac.highAmount)}、<${TAX_REFUND.ac.thresholdKw}kW 退 $${formatTwd(TAX_REFUND.ac.lowAmount)}；冰箱 <${TAX_REFUND.fridge.smallMaxLiters}L 退 $${formatTwd(TAX_REFUND.fridge.smallAmount)}、${TAX_REFUND.fridge.smallMaxLiters}~${TAX_REFUND.fridge.largeMinLiters - 1}L 退 $${formatTwd(TAX_REFUND.fridge.midAmount)}、≥${TAX_REFUND.fridge.largeMinLiters}L 退 $${formatTwd(TAX_REFUND.fridge.largeAmount)}）。汰舊補助購買與回收須於 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成、申請至 ${SCRAP_SUBSIDY.applyDeadline}（${SCRAP_SUBSIDY.quotaNote}）；貨物稅退稅須於購後 ${TAX_REFUND.applyWindowMonths} 個月內申請，政策延長至 ${TAX_REFUND.policyDeadline}。`,
    toolHref: "/tools/ac-calculator",
    toolLabel: "試算冷氣與補助金額 →",
  },
  {
    question: "冷氣冷房能力（kW）與坪數怎麼算？西曬或頂樓要加成多少？",
    answer: `無熱源標準室內每坪基準約 ${AC_FORMULA.baseKwPerPing} kW（約 ${AC_FORMULA.baseKcalPerPing} kcal/h），市售慣用約 ${AC_FORMULA.kwPerTaiwanTon} kW ≈ 1 噸。頂樓或西曬各 +${AC_FORMULA.heatFactors.topFloor * 100}%、開放格局或挑高超過 3.2 米各 +${AC_FORMULA.heatFactors.openSpace * 100}%，多項熱源合計上限 +${AC_FORMULA.maxHeatPercent}%；選購一律以額定 kW 為準。`,
    toolHref: "/tools/ac-calculator",
    toolLabel: "開啟冷氣坪數計算器 →",
  },
  {
    question: "冷氣安裝當天，最常見的現場額外加價項目有哪些？",
    answer: `標準安裝通常僅含 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管。常見加價行情：超長銅管 2分3分 $300~$450/米、2分4分/5分 $450~$600/米；鐵架鍍鋅 $1,000~$1,500、不鏽鋼 $2,500~$3,500；RC 洗洞 $800~$1,500/洞；排水泵浦 $1,500~$2,500；拆舊機 $1,500~$3,500/次；外牆危險施工 $1,000~$4,000/次（施工前請索取明細並確認抽真空滿 15 分鐘）。`,
    toolHref: "/tools/ac-install-checklist",
    toolLabel: "查看完整安裝加價與檢核表 →",
  },
  {
    question: "購買多門或對開冰箱前，進門通道淨寬要預留多少才不會退貨？",
    answer:
      "下單前必量三大關卡：電梯門與內部對角線、住家大門框（扣把手）、廚房門與走道轉角。所有通道淨寬至少須大於冰箱最小寬／深 5~8 公分（老舊公寓樓梯轉角預留 10~15 公分）。",
    toolHref: "/tools/refrigerator-calculator",
    toolLabel: "開啟冰箱容量與門寬試算 →",
  },
  {
    question: "客廳沙發到電視牆 2.5~3 公尺，買 65 吋還是 75 吋電視？",
    answer:
      "依 THX 40° 沉浸視角（對角線 × 1.2）與 SMPTE 30° 日常視角（× 1.6），2.4 公尺約適合 65 吋；若淨距離達 2.8~3.2 公尺，建議直上 75 吋或 85 吋，4K 細膩度近看無顆粒感。",
    toolHref: "/tools/tv-distance",
    toolLabel: "開啟電視距離計算器 →",
  },
];
