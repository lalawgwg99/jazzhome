/**
 * Home365 全站單一資料源（Single Source of Truth）
 * 所有補助日期／金額、貨物稅退稅級距、冷氣熱源公式、安裝行情統一由此匯出。
 * 數值以 src/lib/faq.ts 與官方公告為準；改動數字前必須對照官方來源並同步更新核實日。
 */

export const SITE_VERIFICATION = {
  lastVerifiedDate: "2026-12-22",
  sourcesSummary: "經濟部能源署、財政部、各品牌官方保固頁",
} as const;

export const SCRAP_SUBSIDY = {
  amount: 3000,
  purchaseDeadline: "2026/12/31",
  purchaseDeadlineParts: {
    year: 2026,
    monthIndex: 11, // 0-indexed (11 = December)
    day: 31,
  },
  applyDeadline: "2027/01/31",
  officialUrl: "https://save3000.moeaea.gov.tw",
  officialName: "經濟部能源署",
  conditionShort: "需回收舊機並取得廢四機聯單第三聯，發票與回收聯單日期皆須在 2026/12/31 前",
  quotaNote: "經費用罄可能提前截止",
  cnaNote: "中央社 2026-10-10 報導額度剩不到 2 成",
} as const;

export const TAX_REFUND = {
  policyDeadline: "2029/12/31",
  applyWindowMonths: 6,
  officialName: "財政部賦稅署",
  minAmount: 500,
  maxAmount: 2000,
  ac: {
    thresholdKw: 3.6,
    highAmount: 2000,
    lowAmount: 1600,
  },
  fridge: {
    smallMaxLiters: 200,
    largeMinLiters: 400,
    smallAmount: 500,
    midAmount: 1200,
    largeAmount: 2000,
  },
  dehumidifier: {
    // 額定除濕能力（公升/日）級距，依財政部稅額表（2026-12-05 核實）
    midMinLitersPerDay: 9,
    largeMinLitersPerDay: 12,
    smallAmount: 500,
    midAmount: 900,
    largeAmount: 1200,
  },
} as const;

export const COMBINED_SUBSIDY_MAX =
  SCRAP_SUBSIDY.amount + TAX_REFUND.maxAmount; // 5000

export function formatTwd(amount: number): string {
  return amount.toLocaleString("en-US");
}

export function getAcTaxRefund(kw: number): number {
  return kw >= TAX_REFUND.ac.thresholdKw
    ? TAX_REFUND.ac.highAmount
    : TAX_REFUND.ac.lowAmount;
}

export function getFridgeTaxRefund(liters: number): number {
  if (liters < TAX_REFUND.fridge.smallMaxLiters) {
    return TAX_REFUND.fridge.smallAmount;
  }
  if (liters >= TAX_REFUND.fridge.largeMinLiters) {
    return TAX_REFUND.fridge.largeAmount;
  }
  return TAX_REFUND.fridge.midAmount;
}

export function getDehumidifierTaxRefund(litersPerDay: number): number {
  if (litersPerDay < TAX_REFUND.dehumidifier.midMinLitersPerDay) {
    return TAX_REFUND.dehumidifier.smallAmount;
  }
  if (litersPerDay >= TAX_REFUND.dehumidifier.largeMinLitersPerDay) {
    return TAX_REFUND.dehumidifier.largeAmount;
  }
  return TAX_REFUND.dehumidifier.midAmount;
}

export const AC_FORMULA = {
  baseKwPerPing: 0.58,
  baseKcalPerPing: 500,
  kwPerTaiwanTon: 2.8,
  sqMetersPerPing: 3.3058,
  maxHeatMultiplier: 1.4, // 多項熱源合計最多加 40%
  maxHeatPercent: 40,
  heatFactors: {
    topFloor: 0.2,
    westFacing: 0.2,
    openSpace: 0.15,
    highCeiling: 0.15,
    heavyHeat: 0.1,
  },
  standardKwOptions: [2.2, 2.8, 3.6, 4.1, 5.0, 6.3, 7.1, 8.0, 9.0, 10.0] as const,
} as const;

export interface AcCoolingInput {
  pings: number;
  isTopFloor?: boolean;
  isWestFacing?: boolean;
  isOpenSpace?: boolean;
  hasHighCeiling?: boolean;
  hasHeavyHeat?: boolean;
}

export interface AcCoolingResult {
  multiplier: number;
  calculatedKw: number;
  calculatedTons: number;
  suggestedKw: number;
}

export function calculateAcCooling(input: AcCoolingInput): AcCoolingResult {
  let multiplier = 1.0;
  if (input.isTopFloor) multiplier += AC_FORMULA.heatFactors.topFloor;
  if (input.isWestFacing) multiplier += AC_FORMULA.heatFactors.westFacing;
  if (input.isOpenSpace) multiplier += AC_FORMULA.heatFactors.openSpace;
  if (input.hasHighCeiling) multiplier += AC_FORMULA.heatFactors.highCeiling;
  if (input.hasHeavyHeat) multiplier += AC_FORMULA.heatFactors.heavyHeat;

  multiplier = Math.min(multiplier, AC_FORMULA.maxHeatMultiplier);

  const rawKw = input.pings * AC_FORMULA.baseKwPerPing * multiplier;
  const calculatedKw = Math.round(rawKw * 10) / 10;
  const calculatedTons =
    Math.round((calculatedKw / AC_FORMULA.kwPerTaiwanTon) * 10) / 10;

  const options = AC_FORMULA.standardKwOptions;
  const suggestedKw =
    options.find((s) => s >= calculatedKw) ?? options[options.length - 1];

  return {
    multiplier,
    calculatedKw,
    calculatedTons,
    suggestedKw,
  };
}

export const FRIDGE_FORMULA = {
  litersPerPerson: 70,
  baseReserveLiters: 100,
  eatingOutDeltaLiters: -60,
  costcoDeltaLiters: 140,
  minRecommendedLiters: 160,
} as const;

export interface AcInstallFeeItem {
  id: string;
  item: string;
  spec: string;
  price: string;
  minPrice: number;
  maxPrice: number;
  unit: string;
}

/**
 * 台灣冷氣標準安裝常見額外加價行情（以 src/lib/faq.ts 2026-11-29 核實為準）
 * 安裝行情為市場訪價區間，實際報價以現場估價為準。
 */
export const AC_INSTALL_FEES = {
  standardCopperPipeMeters: 5,
  pendingRetailNote: "市場常見區間、僅供參考，實際收費以購買通路的報價為準，建議購買前先確認標準安裝包含項目與自費項目計算方式",
  items: [
    {
      id: "copper-23",
      item: "銅管超出 5 米（2分3分管）",
      spec: "小台冷氣（2.2～3.6kW）用的管徑，標準安裝含 5 米，超過才算",
      price: "約 $300 ～ $500 / 米",
      minPrice: 300,
      maxPrice: 500,
      unit: "米",
    },
    {
      id: "copper-245",
      item: "銅管超出 5 米（2分4分／5分管）",
      spec: "大台冷氣（4.1kW 以上）用的管徑，超過 5 米才算",
      price: "約 $450 ～ $600 / 米",
      minPrice: 450,
      maxPrice: 600,
      unit: "米",
    },
    {
      id: "bracket-galvanized",
      item: "室外機鐵架（鍍鋅）",
      spec: "室外機沒地方放、要掛在外牆時用",
      price: "約 $1,000 ～ $1,500 / 組",
      minPrice: 1000,
      maxPrice: 1500,
      unit: "組",
    },
    {
      id: "bracket-stainless",
      item: "室外機鐵架（不鏽鋼）",
      spec: "比較不易生鏽，價格比鍍鋅高",
      price: "約 $2,500 ～ $3,500 / 組",
      minPrice: 2500,
      maxPrice: 3500,
      unit: "組",
    },
    {
      id: "rc-drilling",
      item: "牆壁洗洞",
      spec: "在鋼筋水泥牆鑽孔讓管線通過，牆厚 15～20cm 內",
      price: "約 $800 ～ $1,500 / 洞",
      minPrice: 800,
      maxPrice: 1500,
      unit: "洞",
    },
    {
      id: "drain-pump",
      item: "排水泵浦",
      spec: "排水沒辦法自然往下流時，把水打出去的小馬達",
      price: "約 $1,500 ～ $2,500 / 台",
      minPrice: 1500,
      maxPrice: 2500,
      unit: "台",
    },
    {
      id: "power-cable",
      item: "電源線延長",
      spec: "插座離冷氣太遠要拉線，價格看線材粗細",
      price: "約 $80 ～ $150 / 米",
      minPrice: 80,
      maxPrice: 150,
      unit: "米",
    },
    {
      id: "drain-pipe",
      item: "排水管延長",
      spec: "排水軟管要拉比較長時計算",
      price: "約 $50 ～ $100 / 米",
      minPrice: 50,
      maxPrice: 100,
      unit: "米",
    },
    {
      id: "pipe-trunking",
      item: "化妝管槽（管線外蓋）",
      spec: "把外露管線包起來，比較好看也防曬",
      price: "約 $500 ～ $1,000 / 米",
      minPrice: 500,
      maxPrice: 1000,
      unit: "米",
    },
    {
      id: "remove-old-ac",
      item: "拆舊機",
      spec: "把舊冷氣拆下來的工資，和回收是兩回事",
      price: "約 $1,500 ～ $3,500 / 次",
      minPrice: 1500,
      maxPrice: 3500,
      unit: "次",
    },
    {
      id: "hazard-install",
      item: "外牆施工費",
      spec: "外牆沒地方站、需要吊掛施工時計算",
      price: "約 $1,000 ～ $4,000 / 次",
      minPrice: 1000,
      maxPrice: 4000,
      unit: "次",
    },
  ] satisfies AcInstallFeeItem[],
} as const;

