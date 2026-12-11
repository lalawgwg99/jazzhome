/**
 * Home365 全站單一資料源（Single Source of Truth）
 * 所有補助日期／金額、貨物稅退稅級距、冷氣熱源公式、安裝行情統一由此匯出。
 * 數值以 src/lib/faq.ts 與官方公告為準；改動數字前必須對照官方來源並同步更新核實日。
 */

export const SITE_VERIFICATION = {
  lastVerifiedDate: "2026-12-12",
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
  conditionShort: "需回收舊機並取得廢四機聯單第三聯",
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
  pendingRetailNote: "安裝行情為市場訪價區間，實際報價以現場估價為準",
  items: [
    {
      id: "copper-23",
      item: "超出標準銅管 (2分3分)",
      spec: "適用 2.2kW ~ 3.6kW，標準安裝含 5 米",
      price: "約 $300 ～ $450 / 米",
      minPrice: 300,
      maxPrice: 450,
      unit: "米",
    },
    {
      id: "copper-245",
      item: "超出標準銅管 (2分4分/5分)",
      spec: "適用 4.1kW ~ 7.1kW+",
      price: "約 $450 ～ $600 / 米",
      minPrice: 450,
      maxPrice: 600,
      unit: "米",
    },
    {
      id: "bracket-galvanized",
      item: "室外機安裝架 (鍍鋅 A 架)",
      spec: "標準 A 架",
      price: "約 $1,000 ～ $1,500 / 組",
      minPrice: 1000,
      maxPrice: 1500,
      unit: "組",
    },
    {
      id: "bracket-stainless",
      item: "室外機安裝架 (不鏽鋼)",
      spec: "豪華懸臂架，耐用不易鏽",
      price: "約 $2,500 ～ $3,500 / 組",
      minPrice: 2500,
      maxPrice: 3500,
      unit: "組",
    },
    {
      id: "rc-drilling",
      item: "RC 鋼筋水泥洗洞",
      spec: "厚度 15~20cm 內",
      price: "約 $800 ～ $1,500 / 洞",
      minPrice: 800,
      maxPrice: 1500,
      unit: "洞",
    },
    {
      id: "drain-pump",
      item: "加裝微電腦排水泵浦",
      spec: "含電源線與排水軟管",
      price: "約 $1,500 ～ $2,500 / 台",
      minPrice: 1500,
      maxPrice: 2500,
      unit: "台",
    },
    {
      id: "power-cable",
      item: "電源線延長",
      spec: "視線徑粗細而定",
      price: "約 $80 ～ $150 / 米",
      minPrice: 80,
      maxPrice: 150,
      unit: "米",
    },
    {
      id: "drain-pipe",
      item: "排水管延長",
      spec: "軟管",
      price: "約 $50 ～ $100 / 米",
      minPrice: 50,
      maxPrice: 100,
      unit: "米",
    },
    {
      id: "pipe-trunking",
      item: "化妝管槽 (管路飾蓋)",
      spec: "保護管線、美觀防風化",
      price: "約 $500 ～ $1,000 / 米",
      minPrice: 500,
      maxPrice: 1000,
      unit: "米",
    },
    {
      id: "remove-old-ac",
      item: "拆舊機",
      spec: "舊分離式拆除工資，非回收費",
      price: "約 $1,500 ～ $3,500 / 次",
      minPrice: 1500,
      maxPrice: 3500,
      unit: "次",
    },
    {
      id: "hazard-install",
      item: "外牆危險施工費",
      spec: "外牆無站立點/需吊掛",
      price: "約 $1,000 ～ $4,000 / 次",
      minPrice: 1000,
      maxPrice: 4000,
      unit: "次",
    },
  ] satisfies AcInstallFeeItem[],
} as const;

export interface ChangelogEntry {
  date: string;
  tag: "數據更正" | "單一資料源" | "功能升級" | "品牌升級";
  title: string;
  summary: string;
  items: string[];
  sources?: string;
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    date: "2026-12-12",
    tag: "數據更正",
    title: "62 台售價複查：蝦皮券檔更換 22 台價格異動；補助倒數 19 天額度仍夠",
    summary:
      "每日異動檢查逐台實開商品頁（50 台讀到即時價格）：蝦皮直營賣場券由 9.8 折換檔（低消 $25,000 享 9.4 折、低消 $50,000 現折 $2,000 等），多台券後價下降，22 台價格同步更新；汰舊換新補助每台 $3,000、購買至 2026/12/31、申請至 2027/01/31，能源署官網未公告提前截止，貨物稅退稅級距與品牌保固、安裝行情無異動。",
    items: [
      "價格異動（22 台）：冷氣 9 台——大金 FTHF40VAVLT $36,985→$35,475、日立 RAS-36NTB $45,684→$43,819、RAS-36NJP1 $49,676→$47,690、禾聯 HI-SL36H $29,141→$27,951、HI-BT36H $27,917→$26,777、HI-LA36BH $28,900→$27,720、東元 MS36IH-HS8 $28,322→$27,166、聲寶 AM-NF36DC $31,050→$27,945、奇美 RB-S36HT5 $28,892→$27,713。冰箱 3 台——日立 R-GG670YJ $92,608→$97,400、RV36C $30,728→$33,400、LG GV-NB61BG $52,390→$50,460。洗衣機 8 台——國際牌 NA-V105NDH-W $20,805→$19,764、NA-V120HDH-G $23,368→$22,652、LG WD-S90VDW $21,021→$20,377、WD-S13VDW $32,253→$30,937、WD-S15NDB $41,650→$39,950、東芝 AW-M1150PTA $10,390→$10,290、TWD-T33B135UWTA $20,972→$20,330、TWD-T37BP160MWTA $29,792→$36,900（蝦皮頁面價上漲，PChome 原廠直營 $29,900 含基本安裝＋回收，下單前比價）。除濕機 2 台——飛利浦 DE3306/81 $8,999→$7,919（momo 限時 88 折至 12/14 08:00）、三菱 MJ-EV220KX-TW $25,179→$25,110。券後價皆為商品頁顯示試算，低消條件未達時以結帳為準，型號頁已註明。",
      "今日無法讀到即時價格（12 台，維持前次查價）：國際牌 NR-B301VG-X1、NR-F653WX、三星 RT35CG562CB1TW（momo 原廠控價私訊頁不顯示價格）；日立 BD-1054HVO、BD-SX120HJ（蝦皮頁面無可擷取文字，BD-SX120HJ 是否恢復上架仍未確認）；東元 MS36IH-GA5、BD-SX150JJ（頁面擷取為 12/07 舊檔，不採信）；除濕機 ED1031WD、DW-L10FT-W、DD121MWE0、WDH-16EN（通路連結為搜尋頁）、海爾 H18T（momo 頁僅回傳標題）。皆無售罄證據，待明日重查。",
      "庫存警示：日立 RAS-36YSP1、LG LSN36DST momo 庫存低於 1 組，LSN36IDHST 低於 4 組；富士通 3 台皆仍可下單（KZTA $31,872、KGTB $39,900、KMTC $29,899 備貨 2–30 工作日），台灣銷售 2026 年底結束、保固持續，續盯庫存。",
      "汰舊換新補助（每台 $3,000，發票 112/01/01–115/12/31、申請至 116/01/31，經費用罄提前結束；能源署 save3000 官網本日查無提前截止公告，媒體報導預算仍可補助 30–40 萬台以上）、貨物稅退稅（1–2 級、每台 $500–$2,000、政策至 2029/12/31、購買次日起 6 個月內申請）、品牌保固（富士通全機 7 年登錄制維持）與安裝行情（銅管市場報價 $400–$700／米、拆舊機 $1,500–$3,000，與站內區間大致重疊）本日複查無異動。待核實維持：奇美 HT5／聲寶 VF／禾聯 BT 年耗電與 CSPF 站內已為能源署登錄值（ACN1-113-0085 年耗電 682 度、ACN1-114-1636 年耗電 665 度、ACN1-114-1897 CSPF 6.50），三星／LG 冰箱登錄明細已於 12-08 補齊；除濕機 WDH-16EN、H18T、MJ-EV220KX-TW 保固標示仍待核實。",
    ],
    sources: "蝦皮／PChome／momo／myfone／神腦商品頁 2026-12-12 實查；經濟部能源署 save3000 補助官網、財政部稅務入口網節能電器退稅專區（2026-12-12 核實）",
  },
  {
    date: "2026-12-10",
    tag: "功能升級",
    title: "新增除濕機品類：坪數計算器＋8 台型號庫＋選購專欄上線",
    summary:
      "除濕機是 Home365 第六個品類：坪數 × 3.3 × 0.24 算建議公升數、2026 新制 EF 分級逐台對能源署 ea03 開放資料 CSV、貨物稅退稅 $500–$1,200（限 1–2 級新機）。除濕機沒有汰舊換新 $3,000 補助，TCO 只扣退稅。",
    items: [
      "計算器：除濕機坪數與公升數試算器（環境加成＋新制分級門檻表＋退稅試算）。",
      "型號庫 8 台（6L–22.5L）：國際 F-Y12QS、伊萊克斯 ED1031WD、夏普 DW-L10FT-W、LG DD121MWE0、威技 WDH-16EN、飛利浦 DE3306/81、海爾 H18T、三菱 MJ-EV220KX-TW。",
      "夏普 DW-L10FT-W 明示舊 1 級／新制 3 級、不可退稅；WDH-16EN、H18T、MJ-EV220KX-TW 保固標示待核實。",
    ],
  },
  {
    date: "2026-12-10",
    tag: "功能升級",
    title: "新增智慧清潔主題：掃地機器人選購指南上線，Dreame 三款蝦皮連結接線",
    summary:
      "Dreame 追覓直連連結實點驗證落地美國站、無法服務台灣讀者，改走蝦皮 Dreame 追覓台灣官方旗艦店（活動 3205，6.17%）產生三款在售機種追蹤連結並寫入選購指南；新增智慧清潔品類頁與品類圖標。",
    items: [
      "選購指南：掃地機器人吸力、拖地方式、基座與避障一次看懂，附 X60 Ultra Extreme、X60 Track、Aqua 10 Roller 三台對照。",
      "Dreame 直連（6979，11%）三條連結實點皆落地美國／全球站（X50 Ultra 999.99 美元、L40 Ultra 售完、H14 Pro 無售價），不採用；台灣官網僅 X50 Ultra 在售（NT$24,980）。",
      "蝦皮在售三款（2026-12-10 官方旗艦店實查）：X60 Ultra Extreme $30,688、X60 Track $33,688、Aqua 10 Roller $18,688，皆為台灣公司貨。",
    ],
  },
  {
    date: "2026-12-10",
    tag: "數據更正",
    title: "54 台售價複查：日立冷氣降 $1,700、日立洗衣漲 $2,472；Dreame 追覓審核通過",
    summary:
      "每日異動檢查逐台實開 54 台商品頁：2 台價格異動同步更新；5 台今日無法直讀價格（momo 原廠控價頁不顯示、蝦皮頁無法讀取或快照過期），維持前次查價、待明日重查；補助、退稅、品牌保固與安裝行情無異動。聯盟網 Dreame 追覓（6979）審核通過，已開通合作（CPS、30 天、11%），站內不自行改連結。",
    items: [
      "價格異動（2 台）：日立 RAS-36YSP1 冷氣 $38,241→$36,541（momo 日立年終特惠 12/09–12/28，限時折後價，庫存低於 1 組）；日立 BD-SX150JJ 洗衣機 $77,428→$79,900 起（蝦皮旗艦館區間價 $79,900–$80,900）。",
      "今日無法直讀價格（5 台，維持前次查價）：國際牌 NR-B301VG-X1、NR-F653WX、三星 RT35CG562CB1TW（momo 原廠控價頁不顯示價格）；日立 BD-SX120HJ（蝦皮頁面無法讀取，是否恢復上架未確認）；東芝 TWD-T33B135UWTA（僅 11/25 舊檔券後價 $20,330）。皆無下架證據，待明日重查。",
      "庫存警示：日立 RAS-36YSP1、LG LSN36DST momo 庫存低於 1 組，LG LSN36IDHST 低於 4 組；富士通 3 台皆仍可下單（KMTC 備貨 2–30 工作日最長，續盯）；國際牌 NA-V170RPH 特殺換檔為 12/09 18:00–12/10 09:00，價格仍 $58,432。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，能源署申請入口仍開啟）、貨物稅退稅級距（政策至 2029/12/31）、品牌保固與安裝行情本日複查官方來源與市場報價，無異動；銅管行情 $300–$650 報價未分管徑，站內 $300–$600 區間維持不動。待核實 5 項（三星 RT53 登錄編號、RM90 年耗電、奇美 HT5 年耗電、LG 116 基準登錄、聲寶保固）今日以 ea03 重查仍無官方數字，維持待核實；12-08 已補齊的登錄（RT53 RFN-113-0152、RM90 RFN-114-0172、HT5 ACN1-113-0085）不受影響，奇美 HT5 ea03 舊基準 CSPF 6.12 為舊紀錄、與站內 6.27 無衝突。",
    ],
    sources: "PChome／momo／蝦皮商品頁 2026-12-10 實查；經濟部能源署 save3000 補助官網、財政部稅務入口網、各品牌官方保固頁、聯盟網 Affiliates.One（2026-12-10 核實）",
  },
  {
    date: "2026-12-09",
    tag: "數據更正",
    title: "54 台售價複查：蝦皮券由 9 折變 9.8 折，17 台券後價上修；2 台節能標章待核實解除",
    summary:
      "每日異動檢查逐台實開 54 台商品頁：蝦皮直營賣場券由昨日 9 折改為 9.8 折（低消 $2,000、效期至 2026/12/31），17 台券後價同步上修；國際牌 NA-V105NDH 與 NA-V170RPH 節能標章證書查獲、待核實解除；日立 BD-SX120HJ 蝦皮頁面標示未上架、momo／PChome 查無在售，已加註提醒。補助、退稅、保固與安裝行情無異動。",
    items: [
      "價格異動（17 台，皆蝦皮券後價或限時價）：冷氣 9 台——大金 FTHF40VAVLT $33,966→$36,985、日立 RAS-36NTB $41,955→$45,684、RAS-36NJP1 $45,621→$49,676（券後價已高於尊榮 NTB，型號頁優點同步更正）、禾聯 HI-SL36H $26,762→$29,141、HI-BT36H $25,638→$27,917、HI-LA36BH $26,541→$28,900、東元 MS36IH-HS8 $26,010→$28,322、MS36IH-GA5 $25,110→$27,342、奇美 RB-S36HT5 $26,533→$28,892。冰箱 1 台——LG GV-NB61BG $47,044→$52,390。洗衣機 7 台——國際牌 NA-V120HDH $21,937→$23,368、NA-V170RPH $59,760→$58,432（momo 12/08–12/09 限時特殺）、LG WD-S90VDW $19,734→$21,021、WD-S13VDW $28,962→$32,253、WD-S15NDB $37,400→$41,650、東芝 TWD-T33B135UWTA $19,688→$20,972、TWD-T37BP160MWTA $26,752→$29,792。券後價皆以商品頁「價格優惠試算」預估金額實看為準。",
      "節能標章待核實解除（2 台）：國際牌 NA-V105NDH-W 證書 1120588續1（效期至 2027/08/14，實測 0.0066 kWh/kg）；NA-V170RPH 證書 1130662續1（效期至 2028/07/22，實測 0.0069 kWh/kg）。日立 BD-1054HVO、BD-SX120HJ、BD-SX150JJ 於能源署 ea03 獲證名單查無登錄，標示改為「ea03 查無節能標章登錄」。",
      "庫存警示更新：日立 BD-SX120HJ 蝦皮頁面標示「未上架」（momo／PChome 皆查無在售），型號頁已加註下單前確認；日立 RAS-36YSP1、LG LSN36DST momo 庫存低於 1 組，LG LSN36IDHST 低於 4 組；LG LS-50RHST 仍可下單（剩餘件數頁面未再顯示）。國際牌 NR-B301VG-X1、NR-F653WX 與三星 RT35CG562CB1TW 三台 momo 頁面今日擷取不到價格（無下架證據），維持昨日查價待明日重查；富士通 3 台皆仍可下單。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，能源署申請入口仍開啟）、貨物稅退稅級距（政策至 2029/12/31）、品牌保固與安裝行情本日複查官方來源與市場報價，無異動；聲寶自有冷氣保固年限官網仍未公開，維持待核實。",
    ],
    sources: "蝦皮直營／PChome／momo 商品頁 2026-12-09 實查（含價格優惠試算）；經濟部能源署節能標章 ea03 獲證名單、save3000 補助官網、財政部稅務入口網（2026-12-09 核實）",
  },
  {
    date: "2026-12-08",
    tag: "數據更正",
    title: "54 台售價複查：5 台售罄換通路、8 台價格異動；LG 保固定案、待核實登錄全數補齊",
    summary:
      "每日異動檢查逐台實開 54 台商品頁：5 台原通路售罄／下架已換有貨通路，8 台價格異動同步更新；LG 全機保固由待核實定案為 7 年；三星三台、聲寶 VF、禾聯 BT、奇美 HT5 年耗電與 LG 冰箱 116 新基準等級全數補齊官方登錄證據。補助、退稅與安裝行情無異動。",
    items: [
      "售罄換通路（5 台）：國際牌冷氣 CS-K36FA2 蝦皮直營已售完、PChome／momo 查無，改引蝦皮一般賣家空機價 $29,100（安裝另計、下單前私訊確認）；國際牌冰箱 NR-B301VG-X1 蝦皮下架改 momo $20,270（含標準安裝、庫存低於 1 組）；NR-B493TV 蝦皮售完改 PChome 活動價 $21,111（含拆箱定位＋回收，活動至 12/14）；NR-F653WX 蝦皮售完改 momo $84,940（含標準安裝，PChome 12/08 活動價 $84,568 併列）；三星 RT35CG562CB1TW 蝦皮下架改 momo $21,900（含標準安裝、庫存低於 3 組）。",
      "價格異動（8 台）：聲寶 VF 冷氣 $19,200→$20,700（賣場未明示安裝條款，運費另計 $500）；日立 R-GG670YJ 冰箱 $89,608→$92,608；LG GN-HL392BSN 冰箱 $19,812→$18,623（momo 折後）；日立 BD-1054HVO 洗衣機 $14,628→$15,729（主顯示價未含現折券）；日立 BD-SX150JJ 左開 $73,508→$77,428（右開 $76,508）；LG WD-S90VDW $19,720→$19,734、WD-S13VDW $30,579→$28,962、WD-S15NDB $40,375→$37,400（皆蝦皮券後價）。其餘 41 台價格未變，查價日更新為 2026-12-08。",
      "待核實全數補齊：三星 RT35CG562CB1TW 年耗電 252 度、RT53DG7A1CS9TW 年耗電 300 度與登錄編號 RFN-113-0152、RM90F64E1WTW 年耗電 420 度與登錄編號 RFN-114-0172（第 3 級再證實）；聲寶 AM-VF36DC1 年耗電 665 度；禾聯 HI-BT36H CSPF 6.50 與年耗電 676 度；奇美 RB-S36HT5 年耗電由估算 689 度更正為登錄明細 682 度（ACN1-113-0085）。LG 三台冰箱 116 新基準等級定案：GN-HL392BSN 維持 1 級（RFN1-115-0422）、GN-HL567SVN 降 2 級（RFN1-115-0561）、GV-NB61BG 降 2 級（RFN1-115-0476），跨年購買補助資格已加註記。",
      "LG 保固定案：全機由「待核實」更正為 7 年（2019–2026 年購買，一般 3 年＋延長 4 年）、主機板 7 年、壓縮機 10 年，依 LG 台灣官方保固政策頁。型錄補齊：國際牌 Y 舒適系列、日立超值 N/JL／豪華 VP／優質 YH／定速系列、禾聯 TG／KC 新登錄世代、東元 GAT6／ZRT3、奇美 SA 新登錄型號。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，能源署申請入口仍開啟）、貨物稅退稅級距（政策至 2029/12/31）與安裝行情本日複查官方來源與市場報價，無異動。富士通 3 台庫存複查皆仍可下單。",
    ],
    sources: "PChome／momo／蝦皮商品頁 2026-12-08 實查；經濟部能源署登錄與節能標章開放資料、LG 台灣官方保固政策頁、各品牌官方型錄（2026-12-08 核實）",
  },
  {
    date: "2026-12-07",
    tag: "數據更正",
    title: "型號庫換型三台：國際入門改 K 系列、禾聯主力改 BT 新線、日立旗艦改引蝦皮價",
    summary:
      "型號庫以「同規格挑更划算」為原則換型：國際牌入門由 UK 改為同能效便宜約 $6,000 的 K 系列；禾聯主力由 AT 改為 2025 新線 BT（暖房更強、蝦皮價更低）；日立旗艦 NTB 改引蝦皮直營券後價 $41,955 並標明促銷口徑。三星旗艦維持 RM90F64E1WTW 並持續明示第 3 級無補助——台灣無同級 1 級四門款可換。",
    items: [
      "國際牌入門：CS-UK36BA2（$33,866）→ CS-K36FA2（$27,810，蝦皮直營含安裝）。兩台 CSPF 6.42、年耗電 666 度相同（能源署登錄 ACN1-113-3754 明細核實），淨價由 $28,866 降至 $22,810。",
      "禾聯主力：HI-AT36H（$28,800）→ HI-BT36H（$25,638，蝦皮直營含安裝＋回收）。BT 為 2025/09 新登錄線，暖房 4.0kW 較 AT 強；CSPF 6.50 為官網規格值，能源署明細頁待複核，型號頁已標示。",
      "日立旗艦 RAS-36NTB：售價改引蝦皮直營券後價 $41,955（含標準安裝＋回收），PChome 含裝價 $47,961 併列於型號頁備註，促銷價實際以通路為準。",
      "三星旗艦 RM90F64E1WTW 維持不換：查證三星台灣 600L 以上 1 級僅 RT62N704HS9/TW 雙門款（非四門旗艦級距，且 2027 新基準等級待核實），旗艦帶維持 RM90 並明示第 3 級、無補助無退稅。",
    ],
    sources: "能源署節能標章登錄（ACN1-113-3754、ACN1-114-1897、RFN-108-0127）；蝦皮直營／PChome／momo 商品頁 2026-12-07 查價",
  },
  {
    date: "2026-12-07",
    tag: "品牌升級",
    title: "本站更名為 Home365：365 是每天核實更新的承諾",
    summary:
      "原 JazzHome 更名為 Home365。365 代表本站的日常：每天檢查補助、退稅、保固與行情有沒有變，有變就改、錯了就認。網址與內容不變，所有工具與專欄照常運作。",
    items: [
      "站名由 JazzHome 改為 Home365，標語「買家電，先算清楚」與「數字有來源、算式公開、錯了就認」不變。",
      "網址維持不變，既有書籤與連結皆可正常使用；自有網域規劃中，屆時將以轉址無縫搬移。",
    ],
    sources: "本站公告（2026-12-07）",
  },
  {
    date: "2026-12-07",
    tag: "數據更正",
    title: "奇美型錄世代更正：星鑽／極光退場，現行系列與星光窗型補齊",
    summary:
      "每日異動檢查實開奇美官方型錄：站內奇美「星鑽／極光」已非官網現行系列，改依官網一對一變頻分離式導覽重寫；保固年限不變，2026 活動列名系列與購買期間補齊。補助、退稅、安裝行情與其餘 9 家保固無異動。",
    items: [
      "奇美分離式系列依官網現行導覽更正：星揚 HK1（官網標 NEW，3D 進風、雙導風板、CozyWind 輕柔風、UV 光殺菌）、曜風 HN1／舒活 HQ1（2026/11 新能效核准世代，舒活為通路限定）、星雅 HA1／星緻 HG1（自凍清洗、2025 新能效 1 級）、星爵 HT5／星曜 HR5（快易潔上掀出風口），另註吊隱／落地／嵌入四方吹 HT5 形式與一對多 HA1/HT3。原「星鑽／極光」官網分類已無此系列（舊星鑽網址僅剩空頁），移除。",
      "奇美窗型補齊：官網窗型式變頻分類現行星光變頻 HW 與星光定頻 HV，站內原「無窗型機種」更正，品牌型態改為分離式＋窗型，窗型對照同步納入。",
      "奇美保固年限不變（一般全機 3 年、變頻壓縮機 10 年；2026 活動註冊後全機／主機板 7 年），註記補官方活動細節：購買期間 2026/01/01–2026/12/31、列名系列（HK1、HQ1、HN1、HG1、HA1、HR5、HT5 等壁掛式與窗型 RW）、30 日內註冊、遙控器 1 年，非家庭用戶活動註冊後全機 3 年。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，能源署官網申請入口仍開啟、無提前截止公告）、貨物稅退稅級距（政策至 2029/12/31）與安裝行情本日複查官方來源與市場報價，無異動；LG 2026 購買延保、禾聯 SR 上架（11/26 發表後官網與通路仍無型號售價）、聲寶自有年限仍待官方公告，維持待核實。",
    ],
    sources: "奇美家電官方網站一對一變頻分離式／窗型式變頻分類與保固資訊頁（www.chimei.com.tw）、經濟部能源署、財政部稅務入口網（2026-12-07 核實）",
  },
  {
    date: "2026-12-06",
    tag: "數據更正",
    title: "品牌型錄世代更正與富士通台灣銷售結束加註",
    summary:
      "每日異動檢查逐一對官方型錄頁：保固年限 10 家全數無異動，但五家系列世代標籤過時已更正；富士通官方聲明台灣銷售 2026 年底結束、保固售後持續，站內加註提醒。",
    items: [
      "富士通（日本將軍）：官方 2026-11-13 聲明日本 GENERAL Inc. 與台灣將軍空調決定於 2026 年 12 月底結束台灣銷售業務，原廠保固及售後服務（零件供應、維修）持續提供。保固年限不變（2026–2027 登錄全機 7 年），品牌卡與品牌評比專欄加註，2027 年新購須留意庫存與經銷狀態。型錄依官方產品總表更正：nocria X 未列入總表移除、「美級」改為高級/優級（含美型機）。",
      "日立：尊榮由舊 RAS-NK/PK 世代更正為 NTB/NJF、頂級由 RAS-QK 更正為 N/JP1·N/JK（凍結洗淨 3.0，冷專為 1.0）、旗艦 H/QP1·H/QK 與精品 Y/SP1·Y/SK 補齊；窗型依官網更正為 NR1/HR・N/HV（冷暖）與 JR1/QR・QV（冷專）變頻系列。",
      "大金：和泰 2026/11 型錄新增豪菁 Z（小宅定位）、大關補 SA 系列；經典現行型錄僅 V 系列，站內「經典 Z/V」更正為經典 V。",
      "Panasonic：新增官方 UK/U 標準系列（防霉監控、自體淨、乾燥防霉、銀離子水盤、3D 氣流、R32）。三菱重工：依上洋官網命名更正——ZSXT2 為未來系列、ZST2/ZRT2 同屬晴空系列、新增旭山 ZTNT；2026 特級保固（登錄全機/主機板 7 年、壓縮機 15 年）實開官網複驗一致。",
      "品牌評比專欄同步更正：大金橫綱 V→Z/Y、國際牌 RX→VX/UX、LJ/QX→UJ/UK-U 標準系列，日立與三菱重工系列名同步更新。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，官網申請入口仍開啟）、貨物稅退稅級距（政策至 2029/12/31）與安裝行情本日複查官方來源與市場報價，無異動；LG 2026 購買延保、禾聯 SR 上架、聲寶自有年限仍待官方公告，維持待核實。",
    ],
    sources: "台灣富士通將軍 2026-11-13 聲明與產品總表、和泰興業產品型錄頁、日立官網系列頁、Panasonic 台灣 UK/U 系列頁、上洋產業三菱重工官網、經濟部能源署、財政部稅務入口網（2026-12-06 核實）",
  },
  {
    date: "2026-12-03",
    tag: "數據更正",
    title: "化妝管槽價格核實完成，LG 壓縮機 10 年保固確認",
    summary:
      "11/30 新增的化妝管槽價格已核實：上限 $1,500 無來源支持，依公開市場參考價更正為 $500–1,000／米，試算器同步更新；LG 壓縮機年限由待核實改為官方確認的 10 年。",
    items: [
      "化妝管槽由「約 $500 ～ $1,500 / 米（價格待核實）」更正為「約 $500 ～ $1,000 / 米」，試算器加價區間同步改以新上限計算。",
      "核實依據：靜宜大學空調設備規格及價格參考規範（2025-10-02 修）管槽 500 元/M；找師傅平台冷氣管槽連工帶料每公尺 $800–1,000。$1,500 接近木作包管（假樑）行情，非 PVC 化妝管槽，故不採。",
      "LG 壓縮機保固由「待核實」更正為「10 年」：LG 台灣官方知識中心與官方活動頁均載明雙迴轉變頻壓縮機 10 年保固。全機與主機板年限官方產品頁仍未公開，維持待核實。",
      "聲寶保固補通路規格對照：官網仍未公開年限，現行通路規格普遍標示全機 3 年、壓縮機 10 年、主機板 7 年、登錄升級全機 7 年，標註待聲寶官方確認，不直接採用。",
    ],
    sources: "靜宜大學空調設備規格及價格參考規範、945 找師傅冷氣管槽行情、LG 台灣官方知識中心與活動頁、聲寶現行通路規格（2026-12-02 核實）",
  },
  {
    date: "2026-12-03",
    tag: "數據更正",
    title: "富士通 2026 年 10 月後保固公告補齊、東元未登錄年限與報價專欄來源說法修正",
    summary:
      "每日異動檢查複查補助、退稅、安裝行情與 10 家品牌官方保固頁：富士通 10 月後保固已公告、東元未登錄年限補齊，聲寶年限複查後仍未公開、維持待核實。",
    items: [
      "富士通（日本將軍空調）：官方 2026–2027 保固通知已公告 2026/01/01–2027/12/31 家庭用戶完成保證書登錄享全機 7 年（壓縮機含於全機內、無單獨 10 年），站內原「2026 年 10 月後尚未公告、待核實」更新為已公告；歷年保固表 2026.11.9 版同步確認。",
      "東元：官方公告（2026-07-24）確認完成登錄全機 7 年、主機板 7 年、壓縮機 10 年，未完成登錄全機 3 年；站內補上未登錄年限與適用範圍（2019 年起 R410A／R32 變頻新品，福利品與變頻多聯不適用）。",
      "聲寶：複查官方產品頁、服務頁與兩本說明書，自有冷氣（AM／AU 系列）年限仍未公開，維持「待核實」；官網瑞智 RECHI 頁的「全機 7 年、壓縮機 10 年」為瑞智品牌、非聲寶自有冷氣，站內註明區分，避免誤引。",
      "三菱重工補主機板 7 年；LG 補 2025 年方案細節（一般全機 3 年、註冊後主機板 7 年、指定機型壓縮機 10 年），2026 年方案官方仍未公告、維持待核實。",
      "冷氣安裝報價紅線專欄核實註記移除「對齊全國電子價目表」說法，改為市場訪價區間（與 2026-11-30 更正一致）。",
      "汰舊換新補助（每台 $3,000，購買至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止）、貨物稅退稅級距（政策至 2029/12/31）與安裝行情本日複查官方來源與市場報價，無異動。",
    ],
    sources: "台灣富士通將軍 2026-2027 保固通知、東元家電官方公告、聲寶官網、經濟部能源署、財政部稅務入口網（2026-12-03 核實）",
  },
  {
    date: "2026-12-02",
    tag: "數據更正",
    title: "冷氣品牌保固逐家對官方更正（富士通、聲寶、LG 與登錄條件）",
    summary:
      "每日異動檢查逐一比對 10 家品牌台灣官方保固頁，修正錯誤年限、補上登錄條件，查不到官方數字的標待核實。",
    items: [
      "富士通壓縮機保固更正：原「10年」更正為「7年」——官方歷年保固表 2026/01/01–09/30 購買為全機 7 年保固，壓縮機含於全機內；2026 年 10 月後購買適用保固官方尚未公告，標待核實。",
      "聲寶、LG 保固年限標「待核實」：聲寶官網與官方說明書未公開年限（以隨機保證書為準）；LG 官網僅公告 2025 年購買活動（完成註冊全機延長至 7 年、壓縮機 10 年），2026 年是否續享尚未公告。",
      "大金、日立、禾聯、東元、奇美、三菱重工補登錄條件：多數品牌全機 7 年需完成線上登錄或註冊（大金一般全機 5 年、2026 專案登錄後 7 年；禾聯、奇美一般全機 3 年、登錄後 7 年；三菱重工壓縮機 15 年經官方 2026 特級保固證實）。",
      "品牌卡片改為同時顯示全機與壓縮機年限，展開可見各品牌登錄期限與條件。",
    ],
    sources: "和泰興業、Panasonic 台灣、日立、三菱重工（上洋產業）、LG 台灣、禾聯、東元、聲寶、奇美、富士通 GENERAL 各官方保固頁（2026-12-02 核實）",
  },
  {
    date: "2026-11-30",
    tag: "數據更正",
    title: "修正安裝行情來源說法與化妝管槽標註",
    summary:
      "安裝行情從來不是對齊任何單一通路價目表，公開頁面說法修正為市場訪價區間；新增的化妝管槽價格標註待核實。",
    items: [
      "「對齊全國電子最新官方價目表」說法全站移除，改為「安裝行情為市場訪價區間，實際報價以現場估價為準」。",
      "化妝管槽 $500–1,500／米為本次新增項目，價格尚未核實，試算器與紀錄頁同步標註待核實。",
    ],
    sources: "站內 site-data.ts",
  },
  {
    date: "2026-11-30",
    tag: "功能升級",
    title: "冷氣安裝報價試算器上線與公開核實紀錄頁",
    summary:
      "將靜態冷氣安裝加價行情表升級為可互動試算的現場估價單，並公開全站數據更正與核實時間軸。",
    items: [
      "冷氣安裝檢核頁新增互動報價試算器：自動扣除標準安裝 5 米銅管，依管徑、鐵架材質、洗洞數、排水器、拆舊機與危險施工即時計算合理加價區間。",
      "新增公開 /changelog 核實與更正紀錄頁，全站核實日期皆可點擊查閱。",
    ],
    sources: "站內 site-data.ts（2026-11-29 核實行情；化妝管槽 $500–1,500／米為新增項目，價格待核實）",
  },
  {
    date: "2026-11-29",
    tag: "單一資料源",
    title: "全站補助、公式、安裝行情統一單一資料源與體驗升級",
    summary:
      "將散落於首頁、6 支計算器、FAQ 與專欄的補助日期、退稅級距、冷房公式與安裝行情抽成共用常數 src/lib/site-data.ts，消除跨頁數字落差。",
    items: [
      "統一冷氣安裝避坑專欄與檢核表行情數字（以 src/lib/faq.ts 核實區間為準）。",
      "首頁 FAQ 精簡為 5 題短答並直連工具頁、移除重複 LINE 卡片、全站 15 處英文眉標中文化、手機 390px 內文與表格全面達 16px。",
      "冷氣試算器串連安裝加價檢核表與一鍵複製報告開啟 LINE 審圖；冷氣與冰箱試算器新增手機版黏底即時結果條。",
    ],
    sources: "經濟部能源署 save3000.moeaea.gov.tw、財政部賦稅署、各品牌 2026 原廠型錄",
  },
  {
    date: "2026-11-29",
    tag: "品牌升級",
    title: "品牌定位定稿「買家電，先算清楚。」與汰舊補助即時倒數",
    summary:
      "確立三大原則「數字有來源、算式公開、錯了就認每天更新」，並上線前端日曆日即時倒數元件。",
    items: [
      "首頁新增經濟部汰舊換新 $3,000 補助購買期限（2026/12/31）即時倒數。",
      "6 支工具頁底部補齊互連導覽與核實日、官方來源註記。",
    ],
    sources: "經濟部能源署、財政部賦稅署、標準檢驗局",
  },
  {
    date: "2026-11-29",
    tag: "數據更正",
    title: "全站數據大核實（20 檔同步修正）",
    summary:
      "逐一比對國際標準與官方公告，公開修正既有公式誤差與過時規格，確保全站算式一致。",
    items: [
      "電視觀看距離公式修正：原 3.0 / 3.8 倍率修正為 THX 40°（1.2 倍）與 SMPTE 30°（1.6 倍），一次修正 2.5 倍誤差。",
      "冷氣噸數換算全站統一為市售慣用 2.8 kW ≈ 1 台灣噸，並明載選購以 kW 為準。",
      "電冰箱貨物稅退稅補齊三級距：<200L 退 $500、200~399L 退 $1,200、≥400L 退 $2,000。",
      "富士通 GENERAL 原廠保固年限更正為 7 年。",
    ],
    sources: "THX / SMPTE 國際標準、財政部貨物稅退稅級距、富士通台灣官網",
  },
];
