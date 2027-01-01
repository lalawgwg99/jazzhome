import { getAcTaxRefund, getDehumidifierTaxRefund, getFridgeTaxRefund } from "@/lib/site-data";
import type { AffiliatePlatform } from "@/lib/monetization";

/**
 * 型號資料庫（2026-12-07 查證建檔）
 * 規格原則：CSPF／級數以經濟部能源署能源效率分級標示登錄為準，
 * 通路文案數字與登錄不一致者不用；未取得登錄明細者標 cspfVerified=false。
 * 售價為查價日通路商品頁實抓價，含安裝與否逐台標明；價格會變，型號頁顯示查價日。
 * 推薦原則：先過規格（kW 不足不推），分潤不影響入選與否。
 */

export type ModelTier = "entry" | "main" | "flagship";

export interface AcModel {
  slug: string;
  brandId: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  indoorModel: string;
  outdoorModel: string;
  kw: number;
  heatingKw?: number;
  cspf: number | null;
  cspfVerified: boolean;
  energyGrade: 1 | 2 | null;
  gradeNote?: string;
  annualKwh: number | null;
  annualKwhSource: "registered" | "estimate" | null;
  price: number;
  priceIncludesInstall: boolean | null;
  priceNote?: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  registrationNo?: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const MODEL_TIER_LABEL: Record<ModelTier, string> = {
  entry: "入門",
  main: "主力",
  flagship: "旗艦",
};

/** 電費估算單價（與冷氣計算器一致：夏季估算每度 4.5 元） */
export const ELECTRICITY_RATE = 4.5;

/** 機器價（安裝另計）型號的安裝估價，僅供跨型號比較與總持有成本估算（市場行情，依現場條件） */
export const INSTALL_ESTIMATE = 4000;

export interface ModelTco {
  price: number;
  installEstimate: number;
  subsidy: number;
  taxRefund: number;
  netPrice: number;
  annualKwh: number | null;
  annualCost: number | null;
  tenYearCost: number | null;
  subsidyEligible: boolean;
}

export function computeTco(m: AcModel): ModelTco {
  const subsidyEligible = m.energyGrade === 1;
  // 申請期口徑（2027-01-01 起）：汰舊換新補助購買與回收期限 2026/12/31 已截止，
  // 現在新買不扣補助（2026/12/31 前買好並回收者申請至 2027/1/31，見補助頁），只扣貨物稅退稅。
  const subsidy = 0;
  const taxRefund =
    m.energyGrade === 1 || m.energyGrade === 2 ? getAcTaxRefund(m.kw) : 0;
  const installEstimate = m.priceIncludesInstall === false ? INSTALL_ESTIMATE : 0;
  const netPrice = m.price + installEstimate - subsidy - taxRefund;
  const annualCost =
    m.annualKwh != null ? Math.round(m.annualKwh * ELECTRICITY_RATE) : null;
  return {
    price: m.price,
    installEstimate,
    subsidy,
    taxRefund,
    netPrice,
    annualKwh: m.annualKwh,
    annualCost,
    tenYearCost: annualCost != null ? netPrice + annualCost * 10 : null,
    subsidyEligible,
  };
}

/**
 * 依建議 kW 挑推薦：先過規格（額定 kW 不低於建議值 0.1 以上不推），
 * 每個價位帶挑 1 台（優先足 kW 者，同級取退稅後淨價最低）。
 * 建議 kW 超出型號庫覆蓋（>5.0）時回傳空陣列，頁面顯示建置中說明。
 */
export function recommendModels(suggestedKw: number): AcModel[] {
  if (suggestedKw > 5.0) return [];
  const tiers: ModelTier[] = ["entry", "main", "flagship"];
  const picks: AcModel[] = [];
  for (const tier of tiers) {
    const inTier = AC_MODELS.filter((m) => m.tier === tier);
    const strict = inTier.filter(
      (m) => m.kw >= suggestedKw && m.kw <= suggestedKw * 1.6,
    );
    const tolerant = inTier.filter(
      (m) => m.kw >= suggestedKw - 0.1 && m.kw <= suggestedKw * 1.6,
    );
    const pool = strict.length > 0 ? strict : tolerant;
    if (pool.length === 0) continue;
    // CSPF 未核實的型號不優先推薦（仍列在型號庫並標示待核實）
    const best = [...pool].sort((a, b) => {
      const av = a.cspf != null && a.cspfVerified ? 0 : 1;
      const bv = b.cspf != null && b.cspfVerified ? 0 : 1;
      if (av !== bv) return av - bv;
      return computeTco(a).netPrice - computeTco(b).netPrice;
    })[0];
    picks.push(best);
  }
  return picks;
}

export function getModelBySlug(slug: string): AcModel | undefined {
  return AC_MODELS.find((m) => m.slug === slug);
}

export const AC_MODELS: AcModel[] = [
  // ── 大金 Daikin ──────────────────────────────
  {
    slug: "daikin-ftxm36zvlt",
    brandId: "daikin",
    brandName: "大金",
    series: "橫綱 Z",
    tier: "flagship",
    indoorModel: "FTXM36ZVLT",
    outdoorModel: "RXM36ZVLT",
    kw: 3.5,
    heatingKw: 3.8,
    cspf: 6.84,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 609,
    annualKwhSource: "registered",
    price: 48780,
    priceIncludesInstall: true,
    priceNote: "PChome 含運＋標準安裝＋舊機回收價；蝦皮另有 $43,902 未明示含安裝",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAF90-A900KIWDK" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-113-4278",
    pros: ["閃流放電空氣清淨，大金旗艦招牌功能", "CSPF 6.84，年耗電約 609 度"],
    cons: ["額定 3.5kW，貨物稅退稅屬 $1,600 級距", "價格是三台大金最高"],
    bestFor: "主臥長時間開機、重視空氣清淨的人",
    sources: "能源署登錄 ACN1-113-4278（清單核實＋標示圖交叉）；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "daikin-ftxv36zvlt",
    brandId: "daikin",
    brandName: "大金",
    series: "大關 Z",
    tier: "main",
    indoorModel: "FTXV36ZVLT",
    outdoorModel: "RXV36ZVLT",
    kw: 3.5,
    heatingKw: 3.5,
    cspf: 6.53,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 637,
    annualKwhSource: "registered",
    price: 41780,
    priceIncludesInstall: true,
    priceNote: "含運＋標準安裝＋舊機回收",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAF90-A900KIVW6" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-113-7799",
    pros: ["同樣有閃流放電清淨，價格比橫綱低約 $7,000", "已列入汰舊換新補助產品查詢"],
    cons: ["額定 3.5kW，貨物稅退稅屬 $1,600 級距"],
    bestFor: "想要大金旗艦清淨功能、預算收斂一點的人",
    sources: "能源署登錄 ACN1-113-7799；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "daikin-fthf40vavlt",
    brandId: "daikin",
    brandName: "大金",
    series: "經典 V",
    tier: "entry",
    indoorModel: "FTHF40VAVLT",
    outdoorModel: "RHF40VAVLT",
    kw: 4.1,
    cspf: 5.96,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 817,
    annualKwhSource: "registered",
    price: 35853,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $35,475（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $35,853 為 2026-12-29 查價，含標準安裝＋舊機回收；能源署登錄 4.1kW（通路多標 4.0）",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/22856841590", affiliateUrl: "https://afflnk.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F22856841590" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-115-0729",
    pros: ["4.1kW 坪數覆蓋比 3.6 級距大一號", "大金三台中入手價最低"],
    cons: ["CSPF 5.96，年耗電 817 度是三台大金中最耗電"],
    bestFor: "7–8 坪空間、預算優先買大金的人",
    sources: "能源署登錄 ACN1-115-0729（明細頁已核）；蝦皮直營商品頁 2026-12-09 查價",
  },
  // ── 國際牌 Panasonic ─────────────────────────
  {
    slug: "panasonic-cs-vx36fa2",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "VX 系列",
    tier: "flagship",
    indoorModel: "CS-VX36FA2",
    outdoorModel: "CU-UX36FHA2",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 8.25,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 518,
    annualKwhSource: "registered",
    price: 45310,
    priceIncludesInstall: true,
    priceNote: "PChome 驚喜優惠折扣價 $45,310（網路價 $50,400，2026-12-25 查），含運＋標準安裝＋舊機回收",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAFGV-A900JQH6I" },
    priceCheckedAt: "2026-12-25",
    registrationNo: "ACN1-115-0086",
    pros: ["CSPF 8.25 全型號庫最高，年耗電約 518 度", "nanoeX 健康科技、濕度控制完整"],
    cons: ["網路價偏高，折扣檔期結束後價格可能回升"],
    bestFor: "每天開機 10 小時以上、電費最敏感的人",
    sources: "原廠能源標示圖 ACN1-115-0086＋能源署補助登錄佐證；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "panasonic-cs-uj36ba2",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "UJ 精緻",
    tier: "main",
    indoorModel: "CS-UJ36BA2",
    outdoorModel: "CU-UJ36BHA2",
    kw: 3.6,
    cspf: 6.71,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 637,
    annualKwhSource: "registered",
    price: 36720,
    priceIncludesInstall: true,
    priceNote: "momo 限時折後價 $36,720（促銷價 $43,200，2026-12-19 查；特惠商品不適用折價券），含標準安裝",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/13636964" },
    priceCheckedAt: "2026-12-19",
    registrationNo: "ACN1-115-1434",
    pros: ["CSPF 6.71 省電與價格最均衡的國際牌主力", "台灣維修據點與料件充足"],
    cons: ["促銷價波動大，下單前再比一次價"],
    bestFor: "客廳、主臥都適用的均衡主力選",
    sources: "能源署登錄 ACN1-115-1434（明細頁已核）；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "panasonic-cs-k36fa2",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "K 標準",
    tier: "entry",
    indoorModel: "CS-K36FA2",
    outdoorModel: "CU-K36FHA2",
    kw: 3.6,
    cspf: 6.42,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 666,
    annualKwhSource: "registered",
    price: 29100,
    priceIncludesInstall: false,
    priceNote: "蝦皮一般賣家空機價（安裝另計），需先私訊確認價格與庫存；原蝦皮直營 $27,810 已售完（2026-12-08），PChome／momo 查無此型號。下單前確認室外機型號為 CU-K36FHA2（冷暖）",
    channel: { platform: "shopee", name: "蝦皮購物（奇異果家電）", url: "https://shopee.tw/product/15573921/25569795211" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-113-3754",
    pros: ["能效與現行 UK 相同（CSPF 6.42、年耗電 666 度）", "台灣製、全機 7 年／壓縮機 10 年保固"],
    cons: ["前代系列，功能較陽春（氣流自動控制、乾燥防霉、自體淨）", "蝦皮直營已售完，現僅一般賣家空機價：安裝另計、安裝地區有限（雲嘉南＋北部），下單前私訊確認價格、庫存與室外機型號"],
    bestFor: "預算型買國際牌的人",
    sources: "能源署登錄 ACN1-113-3754（114 基準、明細核實 1 級）；蝦皮直營已售完、蝦皮一般賣家商品頁 2026-12-08 查價",
  },
  // ── 日立 Hitachi ─────────────────────────────
  {
    slug: "hitachi-ras-36ntb",
    brandId: "hitachi",
    brandName: "日立",
    series: "尊榮 NTB",
    tier: "flagship",
    indoorModel: "RAS-36NTB",
    outdoorModel: "RAC-36NP",
    kw: 3.6,
    cspf: 8.08,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 529,
    annualKwhSource: "registered",
    price: 44286,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $43,819（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $44,286 為 2026-12-29 查價，含標準安裝＋舊機回收；PChome 含裝 $47,961（2026-12-19 查）",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/27627275400", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F27627275400" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-113-2315",
    pros: ["CSPF 8.08，年耗電約 529 度，省電第一梯隊", "內建雲端模組，凍結洗淨"],
    cons: ["通路券後價波動大，定價 $55,980"],
    bestFor: "在意省電和智慧控制的人",
    sources: "能源署登錄 ACN1-113-2315；PChome／蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "hitachi-ras-36njp1",
    brandId: "hitachi",
    brandName: "日立",
    series: "頂級 N/JP1",
    tier: "main",
    indoorModel: "RAS-36NJP1",
    outdoorModel: "RAC-36NP",
    kw: 3.6,
    cspf: 8.08,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 529,
    annualKwhSource: "registered",
    price: 48155,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $43,463（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $48,155 為 2026-12-29 查價，含運＋標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/56107375733", affiliateUrl: "https://affclkr.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F56107375733" },
    priceCheckedAt: "2026-12-29",
    pros: ["與尊榮共用室外機，CSPF 同為 8.08，省電同級", "頂級系列面板自動開啟、凍結洗淨 3.0"],
    cons: ["雲端模組需另購，不像尊榮內建"],
    bestFor: "省電優先、不需要雲端控制的人",
    sources: "能源署登錄（與尊榮共用室外機 RAC-36NP）；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "hitachi-ras-36ysp1",
    brandId: "hitachi",
    brandName: "日立",
    series: "精品 Y/SP1",
    tier: "entry",
    indoorModel: "RAS-36YSP1",
    outdoorModel: "RAC-36YP",
    kw: 3.6,
    cspf: 6.68,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 640,
    annualKwhSource: "registered",
    price: 36541,
    priceIncludesInstall: true,
    priceNote: "限時折後價含標準安裝；momo 日立年終特惠 12/09–01/04（2026-12-29 查）（促銷價 $42,490）；momo 北區速配、庫存低於 1 組（2026-12-10），下單前確認區域",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=15285759" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-115-0512",
    pros: ["日立入門最低價，已列入補助產品查詢", "CSPF 6.68 入門帶中段"],
    cons: ["momo 為北區速配且庫存低，南部下單前先確認"],
    bestFor: "預算買日立的人",
    sources: "能源署登錄 ACN1-115-0512（明細頁已核）；momo 商品頁 2026-12-10 查價",
  },
  // ── 三菱重工 ─────────────────────────────────
  {
    slug: "mitsubishi-heavy-dxk35zsxt2-w",
    brandId: "mitsubishi_heavy",
    brandName: "三菱重工",
    series: "未來 ZSXT2",
    tier: "flagship",
    indoorModel: "DXK35ZSXT2-W",
    outdoorModel: "DXC35ZSXT2-W",
    kw: 3.5,
    heatingKw: 4.3,
    cspf: 7.3,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 569,
    annualKwhSource: "registered",
    price: 44900,
    priceIncludesInstall: true,
    priceNote: "含標準安裝；蝦皮官方旗艦店 2026-12-16 查價 $44,900（8.2 折，原價 $54,900；12/15 曾回 $54,900）",
    channel: { platform: "shopee", name: "蝦皮商城（官方旗艦店）", url: "https://shopee.tw/product/1063013298/26978767211", affiliateUrl: "https://affsrc.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F1063013298%252F26978767211" },
    priceCheckedAt: "2026-12-16",
    registrationNo: "ACN1-113-6210",
    pros: ["CSPF 7.30，年耗電約 569 度", "暖房 4.3kW，冬天暖氣出力強"],
    cons: ["額定 3.5kW，貨物稅退稅屬 $1,600 級距"],
    bestFor: "冬天暖氣需求高、重視耐用度的人",
    sources: "能源署登錄 ACN1-113-6210（清單核實＋官方旗艦店規格交叉）；蝦皮官方旗艦店 2026-12-08 查價",
  },
  {
    slug: "mitsubishi-heavy-dxk35zst2-w",
    brandId: "mitsubishi_heavy",
    brandName: "三菱重工",
    series: "晴空 ZST2",
    tier: "main",
    indoorModel: "DXK35ZST2-W",
    outdoorModel: "DXC35ZST2-W",
    kw: 3.5,
    heatingKw: 4.0,
    cspf: 6.52,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 638,
    annualKwhSource: "registered",
    price: 38900,
    priceIncludesInstall: true,
    priceNote: "含標準安裝",
    channel: { platform: "shopee", name: "蝦皮商城（官方旗艦店）", url: "https://shopee.tw/product/1063013298/26078337902", affiliateUrl: "https://afflnk.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F1063013298%252F26078337902" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-113-1038",
    pros: ["三菱重工主力均衡款，官方旗艦店直營", "暖房 4.0kW 冬季夠用"],
    cons: ["額定 3.5kW，貨物稅退稅屬 $1,600 級距"],
    bestFor: "三菱重工均衡選",
    sources: "能源署登錄 ACN1-113-1038（清單核實）；蝦皮官方旗艦店 2026-12-08 查價",
  },
  {
    slug: "mitsubishi-heavy-dxk36ztlt2-w",
    brandId: "mitsubishi_heavy",
    brandName: "三菱重工",
    series: "朝日 ZTLT2",
    tier: "entry",
    indoorModel: "DXK36ZTLT2-W",
    outdoorModel: "DXC36ZTLT2-W",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.24,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 686,
    annualKwhSource: "registered",
    price: 36900,
    priceIncludesInstall: true,
    priceNote: "含標準安裝；通路型號後綴標 -WA，下單前確認與 -W 同機",
    channel: { platform: "shopee", name: "蝦皮商城", url: "https://shopee.tw/%E4%B8%89%E8%8F%B1%E9%87%8D%E5%B7%A5%E3%80%90DXC36ZTLT2-WA-DXK36ZTLT2-WA%E3%80%91%E8%AE%8A%E9%A0%BB%E5%86%B7%E6%9A%96%E6%9C%9D%E6%97%A5%E5%88%86%E9%9B%A2%E5%BC%8F%E5%86%B7%E6%B0%A35%E5%9D%AA%28%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D%29-i.513318354.47369729666", affiliateUrl: "https://afflnk.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E4%2525B8%252589%2525E8%25258F%2525B1%2525E9%252587%25258D%2525E5%2525B7%2525A5%2525E3%252580%252590DXC36ZTLT2-WA-DXK36ZTLT2-WA%2525E3%252580%252591%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E5%252586%2525B7%2525E6%25259A%252596%2525E6%25259C%25259D%2525E6%252597%2525A5%2525E5%252588%252586%2525E9%25259B%2525A2%2525E5%2525BC%25258F%2525E5%252586%2525B7%2525E6%2525B0%2525A35%2525E5%25259D%2525AA%252528%2525E5%252590%2525AB%2525E6%2525A8%252599%2525E6%2525BA%252596%2525E5%2525AE%252589%2525E8%2525A3%25259D%252529-i.513318354.47369729666" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-114-0896",
    pros: ["3.6kW 退稅 $2,000 級距，三菱三台中退稅最高", "三菱重工最低入手價"],
    cons: ["CSPF 6.24 僅略高於 1 級門檻 6.23"],
    bestFor: "預算買三菱重工的人",
    sources: "能源署登錄 ACN1-114-0896（明細頁已核）；蝦皮商城商品頁 2026-12-08 查價",
  },
  // ── 富士通 GENERAL ───────────────────────────
  {
    slug: "fujitsu-ascg036kzta",
    brandId: "fujitsu",
    brandName: "富士通",
    series: "nocria Z",
    tier: "flagship",
    indoorModel: "ASCG036KZTA",
    outdoorModel: "AOCG036KZTA",
    kw: 3.6,
    heatingKw: 4.6,
    cspf: 7.4,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 584,
    annualKwhSource: "estimate",
    price: 31872,
    priceIncludesInstall: true,
    priceNote: "PChome 廠商出貨促銷價 $31,872 送基本安裝（頁面另一價格 $41,900，2026-12-26 查）；GENERAL 台灣銷售 2026 年底結束、保固持續，庫存下單前複查",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAFEX-A900KJB1S" },
    priceCheckedAt: "2026-12-26",
    registrationNo: "ACN1-113-2119",
    pros: ["CSPF 7.40，自動濾網打掃機器人", "促銷價比同級旗艦低一大截"],
    cons: ["台灣銷售業務 2026 年底結束，之後庫存與補貨不確定（保固持續）", "促銷價不穩定，下單前複查"],
    bestFor: "搶出清價、能接受售後走保固管道的人",
    sources: "能源署登錄 ACN1-113-2119；PChome 商品頁 2026-12-08 查價；GENERAL 2026-11-13 官方聲明",
  },
  {
    slug: "fujitsu-ascg036kgtb",
    brandId: "fujitsu",
    brandName: "富士通",
    series: "高級・新高級",
    tier: "main",
    indoorModel: "ASCG036KGTB",
    outdoorModel: "AOCG036KGTB",
    kw: 3.6,
    cspf: 6.28,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 688,
    annualKwhSource: "estimate",
    price: 39900,
    priceIncludesInstall: null,
    priceNote: "蝦皮商城價（安裝條件未明示，下單前確認）；PChome 另有含基本安裝價 $43,735",
    channel: { platform: "shopee", name: "蝦皮商城（日本將軍空調）", url: "https://shopee.tw/Fujitsu富士通-變頻空調(新高級系列-冷暖)-AOCG036KGTB-ASCG036KGTB-送象印鐵板萬用鍋-i.1198914229.28377387193", affiliateUrl: "https://affone.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252FFujitsu%25E5%25AF%258C%25E5%25A3%25AB%25E9%2580%259A-%25E8%25AE%258A%25E9%25A0%25BB%25E7%25A9%25BA%25E8%25AA%25BF%2528%25E6%2596%25B0%25E9%25AB%2598%25E7%25B4%259A%25E7%25B3%25BB%25E5%2588%2597-%25E5%2586%25B7%25E6%259A%2596%2529-AOCG036KGTB-ASCG036KGTB-%25E9%2580%2581%25E8%25B1%25A1%25E5%258D%25B0%25E9%2590%25B5%25E6%259D%25BF%25E8%2590%25AC%25E7%2594%25A8%25E9%258D%258B-i.1198914229.28377387193" },
    priceCheckedAt: "2026-12-14",
    pros: ["新高級現行線，美型機身", "登錄全機 7 年保固（2027 年底前購買登錄）"],
    cons: ["台灣銷售 2026 年底結束，庫存深度不明"],
    bestFor: "富士通主力選",
    sources: "能源署 114 基準登錄開放資料（1 級、CSPF 6.28）；通路商品頁 2026-12-08 查價",
  },
  {
    slug: "fujitsu-ascg036kmtc",
    brandId: "fujitsu",
    brandName: "富士通",
    series: "優級",
    tier: "entry",
    indoorModel: "ASCG036KMTC",
    outdoorModel: "AOCG036KMTC",
    kw: 3.6,
    cspf: 6.28,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 688,
    annualKwhSource: "estimate",
    price: 29899,
    priceIncludesInstall: null,
    priceNote: "蝦皮直營券後價（安裝條件未明示、備貨 2–30 工作日）；全聯全電商另有含標準安裝價 $32,129",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/41402553404", affiliateUrl: "https://affckr.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F41402553404" },
    priceCheckedAt: "2026-12-14",
    pros: ["標配家用 APP 控制", "富士通最低入手價"],
    cons: ["備貨時間長，急著裝不適合", "台灣銷售 2026 年底結束"],
    bestFor: "不急著裝、預算優先的人",
    sources: "能源署 114 基準登錄開放資料（1 級、CSPF 6.28）；通路商品頁 2026-12-08 查價",
  },
  // ── LG ───────────────────────────────────────
  {
    slug: "lg-ls-50rhst",
    brandId: "lg",
    brandName: "LG",
    series: "極智 2.0",
    tier: "flagship",
    indoorModel: "LSN50RHST（待核實）",
    outdoorModel: "LSU50DHST",
    kw: 5.0,
    cspf: 6.0,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 1000,
    annualKwhSource: "estimate",
    price: 46085,
    priceIncludesInstall: null,
    priceNote: "蝦皮商城主價 $48,510，低消 $0 即享 9.5 折券後約 $46,085（2026-12-26 查，以結帳試算為準；安裝條件未明示）；LG 官網同主價含基本安裝。極智 2.0 無 3.6kW 機種，本台為 5.0kW（約 6–9 坪）",
    channel: { platform: "shopee", name: "蝦皮商城（LG 樂金）", url: "https://shopee.tw/%E3%80%90LG-%E6%A8%82%E9%87%91%E3%80%91WiFi-%E9%9B%99%E8%BF%B4%E8%BD%89%E8%AE%8A%E9%A0%BB%E7%A9%BA%E8%AA%BF%EF%BD%9C%E6%A5%B5%E6%99%BA2.0%E7%B3%BB%E5%88%97%EF%BD%9C%E5%BB%BA%E8%AD%B06-9%E5%9D%AA%EF%BD%9CAI-%E6%B0%A3%E6%B5%81-%E4%BA%BA%E9%AB%94%E6%84%9F%E7%9F%A5-LS-50RHST-i.1928907797.46418750229", affiliateUrl: "https://afftck.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E3%252580%252590LG-%2525E6%2525A8%252582%2525E9%252587%252591%2525E3%252580%252591WiFi-%2525E9%25259B%252599%2525E8%2525BF%2525B4%2525E8%2525BD%252589%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E7%2525A9%2525BA%2525E8%2525AA%2525BF%2525EF%2525BD%25259C%2525E6%2525A5%2525B5%2525E6%252599%2525BA2.0%2525E7%2525B3%2525BB%2525E5%252588%252597%2525EF%2525BD%25259C%2525E5%2525BB%2525BA%2525E8%2525AD%2525B06-9%2525E5%25259D%2525AA%2525EF%2525BD%25259CAI-%2525E6%2525B0%2525A3%2525E6%2525B5%252581-%2525E4%2525BA%2525BA%2525E9%2525AB%252594%2525E6%252584%25259F%2525E7%25259F%2525A5-LS-50RHST-i.1928907797.46418750229" },
    priceCheckedAt: "2026-12-26",
    registrationNo: "ACN1-114-2653",
    pros: ["AI 氣流＋人體感知，雙迴轉變頻壓縮機", "5.0kW 大坪數客廳一台搞定"],
    cons: ["沒有 3.6kW 版本，小坪數別硬裝", "室內機型號待官網逐字核實"],
    bestFor: "6–9 坪客廳、想要 AI 智慧氣流的人",
    sources: "能源署登錄 ACN1-114-2653；LG 台灣官網規格頁；蝦皮商城商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-lsn36idhst",
    brandId: "lg",
    brandName: "LG",
    series: "極適 2.0",
    tier: "main",
    indoorModel: "LSN36IDHST",
    outdoorModel: "LSU36DHST",
    kw: 3.6,
    cspf: 6.39,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 676,
    annualKwhSource: "estimate",
    price: 38200,
    priceIncludesInstall: true,
    priceNote: "含標準安裝；momo 促銷價 $38,200（市售價 $42,490，2027-01-01 查），庫存低於 4 組",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=15334400" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "ACN1-114-2651",
    pros: ["舒適風間接氣流，避免冷風直吹", "ThinQ App 雲端操控"],
    cons: ["momo 庫存低，下單前確認"],
    bestFor: "怕冷氣直吹、臥室長時間開的人",
    sources: "能源署登錄 ACN1-114-2651；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-lsn36dst",
    brandId: "lg",
    brandName: "LG",
    series: "極效 2.0",
    tier: "entry",
    indoorModel: "LSN36DST",
    outdoorModel: "LSU36DST",
    kw: 3.6,
    cspf: 6.24,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 692,
    annualKwhSource: "estimate",
    price: 35200,
    priceIncludesInstall: true,
    priceNote: "含標準安裝；momo 促銷價 $35,200（市售價 $37,490，2027-01-01 查），庫存低於 1 組",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/15334407" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "ACN1-114-2647",
    pros: ["LG 現行入門 1 級，價格最低", "全系列標配 WiFi"],
    cons: ["CSPF 6.24 壓線 1 級", "momo 庫存極低"],
    bestFor: "LG 入門選",
    sources: "能源署登錄 ACN1-114-2647；momo 商品頁 2026-12-08 查價",
  },
  // ── 禾聯 Heran ───────────────────────────────
  {
    slug: "heran-hi-sl36h",
    brandId: "heran",
    brandName: "禾聯",
    series: "SL 尊榮",
    tier: "flagship",
    indoorModel: "HI-SL36H",
    outdoorModel: "HO-SL36H",
    kw: 3.6,
    cspf: 6.75,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 640,
    annualKwhSource: "estimate",
    price: 28249,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營顯示價 $28,249（2026-12-29 查；券低消 $60,000 回饋 3% 蝦幣、非現折，單買以顯示價為準、結帳試算確認），含標準安裝＋舊機回收；特力屋同型號 $40,000，通路價差大，下單前比價",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/25471337615", affiliateUrl: "https://affsrc.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F25471337615" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-113-0327",
    pros: ["CSPF 6.75 台系品牌中最高", "高效沼氣防護 2.0，排水管硫化氫腐蝕對策"],
    cons: ["通路價差逾 $10,000，要比價"],
    bestFor: "想買台系品牌、在意省電的人",
    sources: "能源署登錄 ACN1-113-0327；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "heran-hi-bt36h",
    brandId: "heran",
    brandName: "禾聯",
    series: "BT 新線",
    tier: "main",
    indoorModel: "HI-BT36H",
    outdoorModel: "HO-BT36H",
    kw: 3.7,
    heatingKw: 4.0,
    cspf: 6.50,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 676,
    annualKwhSource: "registered",
    price: 27062,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營顯示價 $27,062（2026-12-29 查；券改低消 $60,000 回饋 3% 蝦幣、非現折，單買以顯示價為準），含標準安裝＋舊機回收；momo／PChome $33,000",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/49508854734", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F49508854734" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-114-1897",
    pros: ["2025 新線，暖房 4.0kW 比 AT 強", "蝦皮券後價仍低於 momo／PChome 約 $5,000"],
    cons: ["通路價差大（momo／PChome $33,000），下單前比價"],
    bestFor: "禾聯主力選",
    sources: "能源署登錄 ACN1-114-1897（114 開放資料核實 CSPF 6.50、1 級）＋節能標章合約 1140958（年耗電 676 度）；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "heran-hi-la36bh",
    brandId: "heran",
    brandName: "禾聯",
    series: "LA 耀金典雅",
    tier: "entry",
    indoorModel: "HI-LA36BH",
    outdoorModel: "HO-LA36BH",
    kw: 3.7,
    cspf: 6.23,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 713,
    annualKwhSource: "estimate",
    price: 28015,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $27,490（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $28,015 為 2026-12-29 查價，含基本安裝（銅管 5 米）＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/48066423142", affiliateUrl: "https://afftck.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F48066423142" },
    priceCheckedAt: "2026-12-29",
    pros: ["全型號庫最低價帶，1 級補助資格齊全", "禾聯現行入門 1 級冷暖線"],
    cons: ["CSPF 6.23 壓線 1 級，年耗電估算偏高"],
    bestFor: "租屋、預算極限優先的人",
    sources: "能源署 114 基準登錄開放資料（1 級、CSPF 6.23）；蝦皮直營商品頁 2026-12-09 查價",
  },
  // ── 東元 TECO ────────────────────────────────
  {
    slug: "teco-ms36ih-hs8",
    brandId: "teco",
    brandName: "東元",
    series: "HS8 旗艦",
    tier: "flagship",
    indoorModel: "MS36IH-HS8",
    outdoorModel: "MA36IH-HS8",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.65,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 643,
    annualKwhSource: "registered",
    price: 27455,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $26,900（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $27,455 為 2026-12-29 查價，含標準安裝＋舊機回收，產地台灣",
    channel: { platform: "shopee", name: "蝦皮商城", url: "https://shopee.tw/product/116309859/28508741920", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F28508741920" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-113-2147",
    pros: ["關機防霉 2.0 加熱送風，東元旗艦功能", "台灣製造"],
    cons: ["東元三帶價差不到 $2,000，買的是功能差異不是價差"],
    bestFor: "重視防霉、東元旗艦功能的人",
    sources: "能源署登錄 ACN1-113-2147（明細已核）；蝦皮商城商品頁 2026-12-09 查價",
  },
  {
    slug: "teco-ms36ih-gat6",
    brandId: "teco",
    brandName: "東元",
    series: "GAT6 精品",
    tier: "main",
    indoorModel: "MS36IH-GAT6",
    outdoorModel: "MA36IH-GAT6",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.65,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 643,
    annualKwhSource: "registered",
    price: 26900,
    priceIncludesInstall: true,
    priceNote: "含基本安裝＋舊機回收；產地特力屋標示泰國",
    channel: { platform: "shopee", name: "蝦皮購物", url: "https://shopee.tw/東元TECO-MA36IH-GAT6-MS36IH-GAT6-沉浸式變頻冷暖分離式冷氣5-6坪-含基本安裝-舊機回收-i.1011806742.41436931634", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%25E6%259D%25B1%25E5%2585%2583TECO-MA36IH-GAT6-MS36IH-GAT6-%25E6%25B2%2589%25E6%25B5%25B8%25E5%25BC%258F%25E8%25AE%258A%25E9%25A0%25BB%25E5%2586%25B7%25E6%259A%2596%25E5%2588%2586%25E9%259B%25A2%25E5%25BC%258F%25E5%2586%25B7%25E6%25B0%25A35-6%25E5%259D%25AA-%25E5%2590%25AB%25E5%259F%25BA%25E6%259C%25AC%25E5%25AE%2589%25E8%25A3%259D-%25E8%2588%258A%25E6%25A9%259F%25E5%259B%259E%25E6%2594%25B6-i.1011806742.41436931634" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "ACN1-115-0396",
    pros: ["GA 家族現行精品，銅管強化防護", "已列入補助產品查詢"],
    cons: ["產地非台灣（特力屋標示泰國）"],
    bestFor: "東元主力選",
    sources: "能源署登錄 ACN1-115-0396（明細核實 CSPF 6.65、1 級）；蝦皮商品頁 2026-12-08 查價",
  },
  {
    slug: "teco-ms36ih-ga5",
    brandId: "teco",
    brandName: "東元",
    series: "GA5 精品",
    tier: "entry",
    indoorModel: "MS36IH-GA5",
    outdoorModel: "MA36IH-GA5",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.65,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 643,
    annualKwhSource: "estimate",
    price: 26505,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $25,947（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $26,505 為 2026-12-29 查價，含標準安裝＋舊機回收，產地台灣",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/27483470046", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F27483470046" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-114-0071",
    pros: ["台灣製造，東元三台最低價", "已列入補助產品查詢"],
    cons: ["前代精品，出清價成分高", "CSPF 待能源署明細複核"],
    bestFor: "東元入門、台灣製造優先的人",
    sources: "能源署登錄 ACN1-114-0071（清單核實 1 級）；蝦皮直營商品頁 2026-12-09 查價",
  },
  // ── 聲寶 Sampo ───────────────────────────────
  {
    slug: "sampo-am-vf36dc1",
    brandId: "sampo",
    brandName: "聲寶",
    series: "VF 新經典",
    tier: "flagship",
    indoorModel: "AM-VF36DC1",
    outdoorModel: "AU-VF36DC1",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.43,
    cspfVerified: true,
    energyGrade: 1,
    gradeNote: "能源署登錄明細核實（ACN1-114-1636）：CSPF 6.43、第 1 級、年耗電 665 度",
    annualKwh: 665,
    annualKwhSource: "registered",
    price: 20700,
    priceIncludesInstall: false,
    priceNote: "賣場價 $20,700，頁面未明示含安裝（運費另計 $500），試算含安裝估價；下單前向賣家確認基本安裝費用",
    channel: { platform: "shopee", name: "蝦皮購物（財多多電器）", url: "https://shopee.tw/SAMPO聲寶-6-7坪-R32一級變頻冷暖分離式冷氣-AU-VF36DC1-AM-VF36DC1-i.385871880.53808706847", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252FSAMPO%25E8%2581%25B2%25E5%25AF%25B6-6-7%25E5%259D%25AA-R32%25E4%25B8%2580%25E7%25B4%259A%25E8%25AE%258A%25E9%25A0%25BB%25E5%2586%25B7%25E6%259A%2596%25E5%2588%2586%25E9%259B%25A2%25E5%25BC%258F%25E5%2586%25B7%25E6%25B0%25A3-AU-VF36DC1-AM-VF36DC1-i.385871880.53808706847" },
    priceCheckedAt: "2026-12-13",
    registrationNo: "ACN1-114-1636",
    pros: ["聲寶新經典新款，1 級補助資格已核實", "台灣製造、急凍雙洗淨 Lite"],
    cons: ["賣場未明示安裝條款（運費另計 $500），下單前確認基本安裝費用"],
    bestFor: "想要聲寶新款、能接受安裝另計的人",
    sources: "聲寶官網產品頁；能源署登錄明細 ACN1-114-1636（CSPF 6.43、年耗電 665 度）；蝦皮商品頁 2026-12-08 查價",
  },
  {
    slug: "sampo-am-pf36dc",
    brandId: "sampo",
    brandName: "聲寶",
    series: "PF 頂級",
    tier: "main",
    indoorModel: "AM-PF36DC",
    outdoorModel: "AU-PF36DC",
    kw: 3.6,
    heatingKw: 3.9,
    cspf: 6.5,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 658,
    annualKwhSource: "registered",
    price: 32400,
    priceIncludesInstall: true,
    priceNote: "含基本安裝（銅管五米內）＋舊機回收",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAF9R-A900J0YA5" },
    priceCheckedAt: "2026-12-13",
    registrationNo: "ACN1-113-3333",
    pros: ["PICO PURE 水離子抑菌", "能源標示 CSPF 6.50 已核"],
    cons: ["與入門 NF 能效相同，價差買的是功能不是省電"],
    bestFor: "重視抑菌功能的人",
    sources: "能源標示登錄 ACN1-113-3333；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "sampo-am-nf36dc",
    brandId: "sampo",
    brandName: "聲寶",
    series: "NF 時尚",
    tier: "entry",
    indoorModel: "AM-NF36DC",
    outdoorModel: "AU-NF36DC",
    kw: 3.6,
    heatingKw: 3.9,
    cspf: 6.5,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 658,
    annualKwhSource: "registered",
    price: 31050,
    priceIncludesInstall: true,
    priceNote: "含基本安裝（銅管五米內）＋舊機回收（蝦皮官方直營店主價 $31,050，2026-12-26 查；先前 9.3 折券頁面未見，券後價不再成立，以結帳試算為準）",
    channel: { platform: "shopee", name: "蝦皮商城（SAMPO 官方直營店）", url: "https://shopee.tw/product/83898940/20632589337", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F83898940%252F20632589337" },
    priceCheckedAt: "2026-12-26",
    registrationNo: "ACN1-113-3332",
    pros: ["與 PF 同 CSPF 6.50、同年耗電，券後價格低 $3,834", "官方直營店出貨"],
    cons: ["少了 PF 的 PICO PURE 等功能"],
    bestFor: "聲寶均衡選，省電不打折",
    sources: "能源標示登錄 ACN1-113-3332；蝦皮官方直營店商品頁 2026-12-08 查價",
  },
  // ── 奇美 CHIMEI ──────────────────────────────
  {
    slug: "chimei-rb-s36hk1",
    brandId: "chimei",
    brandName: "奇美",
    series: "星揚 HK1",
    tier: "flagship",
    indoorModel: "RB-S36HK1",
    outdoorModel: "RC-S36HK1",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.34,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 675,
    annualKwhSource: "registered",
    price: 25490,
    priceIncludesInstall: true,
    priceNote: "含標準安裝",
    channel: { platform: "shopee", name: "蝦皮商城（小蔡電器商城）", url: "https://shopee.tw/%E5%A5%87%E7%BE%8E%E3%80%90RB-S36HK1-RC-S36HK1%E3%80%91%E8%AE%8A%E9%A0%BB%E5%86%B7%E6%9A%96%E5%88%86%E9%9B%A2%E5%BC%8F%E5%86%B7%E6%B0%A35%E5%9D%AA%28%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D%29-i.513318354.40101965783", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E5%2525A5%252587%2525E7%2525BE%25258E%2525E3%252580%252590RB-S36HK1-RC-S36HK1%2525E3%252580%252591%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E5%252586%2525B7%2525E6%25259A%252596%2525E5%252588%252586%2525E9%25259B%2525A2%2525E5%2525BC%25258F%2525E5%252586%2525B7%2525E6%2525B0%2525A35%2525E5%25259D%2525AA%252528%2525E5%252590%2525AB%2525E6%2525A8%252599%2525E6%2525BA%252596%2525E5%2525AE%252589%2525E8%2525A3%25259D%252529-i.513318354.40101965783" },
    priceCheckedAt: "2026-12-13",
    registrationNo: "ACN1-114-1017",
    pros: ["台灣製造，3D 進風＋雙導風板＋UV 殺菌", "奇美現行旗艦，官網標 NEW"],
    cons: ["CSPF 6.34 屬中段"],
    bestFor: "奇美旗艦、台灣製造優先的人",
    sources: "奇美官網產品頁；能源署登錄 ACN1-114-1017；蝦皮商城商品頁 2026-12-08 查價",
  },
  {
    slug: "chimei-rb-s36ha1",
    brandId: "chimei",
    brandName: "奇美",
    series: "星雅 HA1",
    tier: "main",
    indoorModel: "RB-S36HA1",
    outdoorModel: "RC-S36HA1",
    kw: 3.6,
    heatingKw: 4.1,
    cspf: 6.24,
    cspfVerified: true,
    energyGrade: 1,
    annualKwh: 686,
    annualKwhSource: "registered",
    price: 26240,
    priceIncludesInstall: true,
    priceNote: "含運送＋五米銅管基本安裝＋回收舊機",
    channel: { platform: "pchome", name: "PChome 24h（南紡購物中心）", url: "https://24h.pchome.com.tw/prod/DPAFGC-A900K0EGT" },
    priceCheckedAt: "2026-12-13",
    registrationNo: "ACN1-113-0038",
    pros: ["暖房 4.1kW，奇美三台中暖氣最強", "自凍清洗"],
    cons: ["中國製造（通路規格標示）", "CSPF 6.24 僅略高於 1 級門檻"],
    bestFor: "暖氣需求高的人",
    sources: "奇美官網產品頁；能源署登錄 ACN1-113-0038；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "chimei-rb-s36ht5",
    brandId: "chimei",
    brandName: "奇美",
    series: "星爵 HT5",
    tier: "entry",
    indoorModel: "RB-S36HT5",
    outdoorModel: "RC-S36HT5",
    kw: 3.6,
    heatingKw: 3.8,
    cspf: 6.27,
    cspfVerified: true,
    energyGrade: 1,
    gradeNote: "能源署登錄明細核實（ACN1-113-0085）：CSPF 6.27、第 1 級、年耗電 682 度",
    annualKwh: 682,
    annualKwhSource: "registered",
    price: 26046,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $25,497（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $26,046 為 2026-12-29 查價，含標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/%E3%80%90%E8%9D%A6%E7%9A%AE%E7%9B%B4%E7%87%9F%E3%80%91%E5%A5%87%E7%BE%8E%E8%AE%8A%E9%A0%BB%E5%86%B7%E6%9A%96%E5%88%86%E9%9B%A2%E5%BC%8F%E5%86%B7%E6%B0%A3RB-S36HT5-RC-S36HT5%28%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D%E4%B8%89%E5%B9%B4%E5%AE%89%E8%A3%9D%E4%BF%9D%E5%9B%BA%E5%8A%A0%29-%E5%A4%A7%E5%9E%8D%E9%85%8D%E9%80%81-i.116309859.23767512476", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E3%252580%252590%2525E8%25259D%2525A6%2525E7%25259A%2525AE%2525E7%25259B%2525B4%2525E7%252587%25259F%2525E3%252580%252591%2525E5%2525A5%252587%2525E7%2525BE%25258E%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E5%252586%2525B7%2525E6%25259A%252596%2525E5%252588%252586%2525E9%25259B%2525A2%2525E5%2525BC%25258F%2525E5%252586%2525B7%2525E6%2525B0%2525A3RB-S36HT5-RC-S36HT5%252528%2525E5%252590%2525AB%2525E6%2525A8%252599%2525E6%2525BA%252596%2525E5%2525AE%252589%2525E8%2525A3%25259D%2525E4%2525B8%252589%2525E5%2525B9%2525B4%2525E5%2525AE%252589%2525E8%2525A3%25259D%2525E4%2525BF%25259D%2525E5%25259B%2525BA%2525E5%25258A%2525A0%252529-%2525E5%2525A4%2525A7%2525E5%25259E%25258D%2525E9%252585%25258D%2525E9%252580%252581-i.116309859.23767512476" },
    priceCheckedAt: "2026-12-29",
    registrationNo: "ACN1-113-0085",
    pros: ["台灣製造"],
    cons: ["星爵系列定位低於星雅、星揚"],
    bestFor: "預算優先、要奇美台灣製 1 級機的人",
    sources: "奇美官網產品頁；能源署登錄明細 ACN1-113-0085（CSPF 6.27、年耗電 682 度）；蝦皮直營商品頁 2026-12-09 查價",
  },
];

// ---------------------------------------------------------------------------
// 冰箱型號庫（2026-12-07 查證，~/workspace/jazzhome-models/fridge.md）
// 能效以能源署登錄或原廠標示圖為準；三星三台年耗電登錄明細已補齊（252／300／420 度，2026-12-13 ea03 明細頁複核一致）。
// ---------------------------------------------------------------------------

export interface FridgeModel {
  slug: string;
  brandId: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  model: string;
  liters: number;
  doorType: string;
  energyGrade: number | null;
  gradeNote?: string;
  annualKwh: number | null;
  annualKwhVerified: boolean;
  price: number;
  priceIncludesInstall: boolean | null;
  priceNote: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  registrationNo?: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const FRIDGE_MODELS: FridgeModel[] = [
  {
    slug: "panasonic-nr-b301vg-x1",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "鏡面雙門",
    tier: "entry",
    model: "NR-B301VG-X1",
    liters: 300,
    doorType: "雙門（上冷藏下冷凍）",
    energyGrade: 1,
    annualKwh: 288,
    annualKwhVerified: false,
    price: 20270,
    priceIncludesInstall: true,
    priceNote: "原 momo 通路 2026-12-16 查已下架（頁面顯示查無商品資料），$20,270 為 2026-12-08 最後查價；下單前先找其他通路並確認舊機回收排程",
    channel: { platform: "momo", name: "momo 購物網（皓藝家電）", url: "https://www.momoshop.com.tw/TP/TP0007894/goodsDetail/TP00078940000239" },
    priceCheckedAt: "2026-12-16",
    registrationNo: "RFN-112-0031",
    pros: ["-3°C 微凍結，肉品免解凍", "窄身 601mm，小宅友善"],
    cons: ["能源署明細頁待補（年耗電取自授權經銷商標示圖）", "原 momo 通路已下架（2026-12-16 查），購買前先確認其他通路與舊機回收"],
    bestFor: "1–2 人小家庭、廚房寬度有限的人",
    sources: "國際牌官網產品頁；能源署登錄 RFN-112-0031（經銷商標示圖）；momo 商品頁 2026-12-08 查價（蝦皮直營已下架）",
  },
  {
    slug: "panasonic-nr-b493tv",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "雙門",
    tier: "main",
    model: "NR-B493TV",
    liters: 498,
    doorType: "雙門",
    energyGrade: 1,
    annualKwh: 300,
    annualKwhVerified: true,
    price: 22111,
    priceIncludesInstall: true,
    priceNote: "PChome 折扣價 $22,111（網路價 $26,590，2026-12-15 查；12/05–12/14 活動價 $21,111 已結束），含拆箱定位＋舊機回收；晶漾銀 NR-B493TV-S（原蝦皮賣場已售完）",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAC1T-A900FLZS4" },
    priceCheckedAt: "2026-12-15",
    registrationNo: "RFN-111-0095",
    pros: ["498L 雙門大容量，年耗電僅 300 度", "能源署登錄明細已核實"],
    cons: ["雙門無自動製冰", "活動價已結束，售價以通路為準"],
    bestFor: "3–4 人家庭、要大容量雙門的人",
    sources: "國際牌官網商城；能源署登錄 RFN-111-0095 明細核實；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "panasonic-nr-f653wx",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "六門",
    tier: "flagship",
    model: "NR-F653WX",
    liters: 650,
    doorType: "六門",
    energyGrade: 1,
    gradeNote: "已以 116 新基準登錄 1 級（RFN1-115-0533），2027 年新基準下仍為 1 級",
    annualKwh: 312,
    annualKwhVerified: true,
    price: 84940,
    priceIncludesInstall: true,
    priceNote: "momo 含標準安裝＋舊機回收；PChome 12/08 活動價 $84,568（88 折至 12/08，網路價 $96,100）。寬 750mm、深 745mm，下單前量門寬與電梯（原蝦皮直營已售完）",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/TP/TP0007894/goodsDetail/TP00078940003004" },
    priceCheckedAt: "2026-12-08",
    registrationNo: "RFN1-115-0533",
    pros: ["650L 日製六門，自動製冰＋微凍結", "116 新基準仍 1 級"],
    cons: ["機身大，門寬/電梯/散熱都要先量", "價格帶高"],
    bestFor: "大家庭、要日製六門旗艦的人",
    sources: "國際牌官網產品頁；能源署登錄 RFN1-115-0533（116 新基準）；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "hitachi-rv36c",
    brandId: "hitachi",
    brandName: "日立",
    series: "三門",
    tier: "entry",
    model: "RV36C",
    liters: 331,
    doorType: "三門",
    energyGrade: 1,
    gradeNote: "116 新基準登錄 1 級（RFN1-115-0164）",
    annualKwh: 264,
    annualKwhVerified: true,
    price: 33400,
    priceIncludesInstall: true,
    priceNote: "PChome 售價 $33,400（2027-01-01 查，先前折扣價 $30,728 已結束、回網路價），含運送＋定位＋舊機回收",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DPAC95-A900G9427" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "RFN1-115-0164",
    pros: ["自動製冰，年耗電 264 度為同級低", "116 新基準 1 級"],
    cons: ["冷凍室僅 69L，囤貨族不夠", "泰國製"],
    bestFor: "2–3 人、重視製冰與省電的人",
    sources: "日立官網產品頁；能源署登錄 RFN1-115-0164；PChome 商品頁 2026-12-08 查價",
  },
  {
    slug: "hitachi-r-hsf54yj",
    brandId: "hitachi",
    brandName: "日立",
    series: "六門",
    tier: "main",
    model: "R-HSF54YJ",
    liters: 537,
    doorType: "六門（上層對開）",
    energyGrade: 1,
    gradeNote: "官網載符合 2027 新 1 級",
    annualKwh: 276,
    annualKwhVerified: true,
    price: 57408,
    priceIncludesInstall: true,
    priceNote: "含標準安裝",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/15573636" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "RFN-115-0082",
    pros: ["65cm 窄身六門，後方散熱 0mm 貼牆放", "年耗電 276 度，537L 中很省"],
    cons: ["價格高於同容量雙門約一倍"],
    bestFor: "廚房深度有限、要六門分類的人",
    sources: "日立官網產品頁；能源署登錄 RFN-115-0082；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "hitachi-r-gg670yj",
    brandId: "hitachi",
    brandName: "日立",
    series: "六門琉璃",
    tier: "flagship",
    model: "R-GG670YJ",
    liters: 662,
    doorType: "六門琉璃（上層對開）",
    energyGrade: 1,
    gradeNote: "116 新基準登錄 1 級（RFN1-115-0618，明細已核實）",
    annualKwh: 300,
    annualKwhVerified: true,
    price: 89608,
    priceIncludesInstall: true,
    priceNote: "蝦皮旗艦館 9.2 折價 $89,608（原價 $97,400，2027-01-01 查；券低消 $14,500 回饋 2% 蝦幣、非現折），含配送基本安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（HITACHI 品牌旗艦館）", url: "https://shopee.tw/HITACHI-日立-662L-一級能效-日製六門琉璃變頻冰箱-RGG670YJ-i.81844674.48718857584", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252FHITACHI-%25E6%2597%25A5%25E7%25AB%258B-662L-%25E4%25B8%2580%25E7%25B4%259A%25E8%2583%25BD%25E6%2595%2588-%25E6%2597%25A5%25E8%25A3%25BD%25E5%2585%25AD%25E9%2596%2580%25E7%2590%2589%25E7%2592%2583%25E8%25AE%258A%25E9%25A0%25BB%25E5%2586%25B0%25E7%25AE%25B1-RGG670YJ-i.81844674.48718857584" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "RFN1-115-0618",
    pros: ["真空冰溫室＋自動製冰，日製琉璃門面", "662L 年耗電僅 300 度"],
    cons: ["旗艦價格", "機身大，先量進門動線"],
    bestFor: "大家庭、要日製旗艦六門的人",
    sources: "日立官網產品頁；能源署登錄 RFN1-115-0618 明細核實；蝦皮旗艦館商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-gn-hl392bsn",
    brandId: "lg",
    brandName: "LG",
    series: "雙門",
    tier: "entry",
    model: "GN-HL392BSN",
    liters: 395,
    doorType: "雙門（上冷凍）",
    energyGrade: 1,
    gradeNote: "已以 116 新基準登錄 1 級（RFN1-115-0422），2027 年新基準下仍為 1 級",
    annualKwh: 264,
    annualKwhVerified: true,
    price: 19811,
    priceIncludesInstall: true,
    priceNote: "momo 限時折後價 $19,811（促銷價 $24,900，01/01–01/03 滿 1 件折 $5,089，2027-01-01 查）含標準安裝；舊機回收口徑未明示，下單前確認",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/12197006" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "RFN-112-0114",
    pros: ["395L 入門帶最低淨價", "年耗電 264 度已核實"],
    cons: ["上冷凍設計，冷藏取物要彎腰", "395L 退稅落 $1,200 級距（非 $2,000）"],
    bestFor: "預算優先的 2–3 人家庭",
    sources: "LG 官網產品頁；能源署登錄 RFN-112-0114＋116 新基準 RFN1-115-0422（1 級）明細核實；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-gn-hl567svn",
    brandId: "lg",
    brandName: "LG",
    series: "雙門",
    tier: "main",
    model: "GN-HL567SVN",
    liters: 525,
    doorType: "雙門（上冷凍）",
    energyGrade: 1,
    gradeNote: "2026 年為 1 級（RFN-112-0135）；116 新基準登錄為 2 級（RFN1-115-0561），2027-01-01 起為 2 級，退稅仍適用（1–2 級）",
    annualKwh: 300,
    annualKwhVerified: true,
    price: 25900,
    priceIncludesInstall: true,
    priceNote: "含標準安裝＋舊機回收",
    channel: { platform: "momo", name: "myfone 購物", url: "https://www.myfone.com.tw/mbuy/prod/P0000203622929-LG%20%E6%A8%82%E9%87%91" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "RFN-112-0135",
    pros: ["525L 雙門主力帶最低價", "退稅 $2,000（400L 以上級距）"],
    cons: ["2027 新基準降 2 級，退稅仍在 1–2 級範圍", "上冷凍設計"],
    bestFor: "要大容量低價的人",
    sources: "LG 官網產品頁；能源署登錄 RFN-112-0135＋116 新基準 RFN1-115-0561（2 級）；myfone 商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-gv-nb61bg",
    brandId: "lg",
    brandName: "LG",
    series: "四門鏡面",
    tier: "flagship",
    model: "GV-NB61BG",
    liters: 619,
    doorType: "四門（法式對開，鏡面）",
    energyGrade: 1,
    gradeNote: "2026 年為 1 級（RFN-114-0065）；116 新基準登錄為 2 級（RFN1-115-0476），2027-01-01 起為 2 級，退稅仍適用（1–2 級）",
    annualKwh: 336,
    annualKwhVerified: true,
    price: 49460,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營顯示價 $49,460（2027-01-01 查，頁面未標券後價）含標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/28442555389", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F28442555389" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "RFN-114-0065",
    pros: ["619L 四門鏡面，自動製冰＋隨選變溫", "旗艦帶價格約日製六門的六成"],
    cons: ["無 InstaView 門中門", "年耗電 336 度為旗艦帶最高", "2027 新基準降 2 級，跨年買補助資格變"],
    bestFor: "要四門大容量、預算中段的人",
    sources: "LG 官網產品頁；能源署登錄 RFN-114-0065＋116 新基準 RFN1-115-0476（2 級）；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "samsung-rt35cg562cb1tw",
    brandId: "samsung",
    brandName: "三星",
    series: "雙門",
    tier: "entry",
    model: "RT35CG562CB1TW",
    liters: 351,
    doorType: "雙門",
    energyGrade: 1,
    gradeNote: "登錄 RFN-112-0064 第 1 級；年耗電 252 度/年（節能標章開放資料核實）",
    annualKwh: 252,
    annualKwhVerified: true,
    price: 21900,
    priceIncludesInstall: true,
    priceNote: "momo 含標準安裝；庫存低於 3 組，舊機回收未明示，下單前確認（原蝦皮賣場已下架）",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/TP/TP0007894/goodsDetail/TP00078940001371" },
    priceCheckedAt: "2026-12-08",
    registrationNo: "RFN-112-0064",
    pros: ["351L 雙門，1 級補助資格已確認"],
    cons: ["momo 庫存低於 3 組，舊機回收未明示"],
    bestFor: "2–3 人、偏好三星的人",
    sources: "三星官網規格頁；能源署登錄 RFN-112-0064＋節能標章開放資料（年耗電 252 度）；momo 商品頁 2026-12-08 查價",
  },
  {
    slug: "samsung-rt53dg7a1cs9tw",
    brandId: "samsung",
    brandName: "三星",
    series: "雙門",
    tier: "main",
    model: "RT53DG7A1CS9TW",
    liters: 532,
    doorType: "雙門",
    energyGrade: 1,
    gradeNote: "登錄 RFN-113-0152 第 1 級；年耗電 300 度/年（ea03 登錄明細核實）",
    annualKwh: 300,
    annualKwhVerified: true,
    price: 32900,
    priceIncludesInstall: null,
    priceNote: "神腦售價，配裝與回收條款未明示，下單前確認",
    channel: { platform: "momo", name: "神腦生活", url: "https://online.senao.com.tw/mart/1370843" },
    priceCheckedAt: "2026-12-14",
    registrationNo: "RFN-113-0152",
    pros: ["532L 雙門大容量"],
    cons: ["安裝回收條款未明示"],
    bestFor: "要三星大容量雙門的人",
    sources: "三星官網規格頁；能源署登錄明細 RFN-113-0152（1 級、年耗電 300 度）；神腦商品頁 2026-12-08 查價",
  },
  {
    slug: "samsung-rm90f64e1wtw",
    brandId: "samsung",
    brandName: "三星",
    series: "Bespoke AI 四門",
    tier: "flagship",
    model: "RM90F64E1WTW",
    liters: 631,
    doorType: "四門（Bespoke AI Hybrid）",
    energyGrade: 3,
    gradeNote: "第 3 級（登錄 RFN-114-0172，EF 23.50、核准 2025/08/28）：不適用汰舊換新 $3,000 與貨物稅退稅，總持有成本不扣補助",
    annualKwh: 420,
    annualKwhVerified: true,
    price: 86900,
    priceIncludesInstall: null,
    priceNote: "蝦皮賣家價，安裝口徑未明示；官方通路價帶約 $116,910–149,900",
    channel: { platform: "shopee", name: "蝦皮購物（麥麥賣家電）", url: "https://shopee.tw/SAMSUNG三星-631L-AI™-Hybrid-四門旗艦冰箱-冰峰白-RM90F64E1WTW-i.5778573.50862146413", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252FSAMSUNG%25E4%25B8%2589%25E6%2598%259F-631L-AI%25E2%2584%25A2-Hybrid-%25E5%259B%259B%25E9%2596%2580%25E6%2597%2597%25E8%2589%25A6%25E5%2586%25B0%25E7%25AE%25B1-%25E5%2586%25B0%25E5%25B3%25B0%25E7%2599%25BD-RM90F64E1WTW-i.5778573.50862146413" },
    priceCheckedAt: "2026-12-13",
    registrationNo: "RFN-114-0172",
    pros: ["AI 食材偵測、自動製冰，功能旗艦"],
    cons: ["第 3 級：無退稅，比同價 1–2 級機少退最高 $2,000", "年耗電 420 度為旗艦帶最高"],
    bestFor: "功能優先、不在意退稅的人（先看同價 1–2 級機再決定）",
    sources: "三星官網產品頁（第 3 級）；能源署登錄明細 RFN-114-0172（EF 23.50、第 3 級、年耗電 420 度）；蝦皮商品頁 2026-12-08 查價",
  },
];

export interface FridgeTco {
  price: number;
  subsidy: number;
  taxRefund: number;
  netPrice: number;
  yearlyPowerCost: number | null;
  tenYearTotal: number | null;
}

export function computeFridgeTco(m: FridgeModel): FridgeTco {
  // 申請期口徑同冷氣：新買不扣汰舊換新補助，只扣貨物稅退稅。
  const subsidy = 0;
  const taxRefund =
    m.energyGrade != null && m.energyGrade <= 2 ? getFridgeTaxRefund(m.liters) : 0;
  const netPrice = m.price - subsidy - taxRefund;
  const yearlyPowerCost =
    m.annualKwh != null ? Math.round(m.annualKwh * ELECTRICITY_RATE) : null;
  const tenYearTotal =
    yearlyPowerCost != null ? netPrice + yearlyPowerCost * 10 : null;
  return { price: m.price, subsidy, taxRefund, netPrice, yearlyPowerCost, tenYearTotal };
}

/** 依計算器建議容量推薦：容量先過規格（≥95% 建議值、≤1.5 倍），同帶 1 級優先、淨價最低 */
export function recommendFridgeModels(targetLiters: number): { tier: ModelTier; model: FridgeModel }[] {
  if (targetLiters > 700) return [];
  const picks: { tier: ModelTier; model: FridgeModel }[] = [];
  for (const tier of ["entry", "main", "flagship"] as ModelTier[]) {
    const pool = FRIDGE_MODELS.filter(
      (m) => m.tier === tier && m.liters >= targetLiters * 0.95 && m.liters <= targetLiters * 1.5,
    );
    const fallback = FRIDGE_MODELS.filter(
      (m) => m.tier === tier && m.liters >= targetLiters * 0.85,
    );
    const use = pool.length > 0 ? pool : fallback;
    if (use.length === 0) continue;
    const best = [...use].sort((a, b) => {
      const ag = a.energyGrade === 1 ? 0 : 1;
      const bg = b.energyGrade === 1 ? 0 : 1;
      if (ag !== bg) return ag - bg;
      return computeFridgeTco(a).netPrice - computeFridgeTco(b).netPrice;
    })[0];
    picks.push({ tier, model: best });
  }
  return picks;
}

// ---------------------------------------------------------------------------
// 洗衣機型號庫（2026-12-07 查證，~/workspace/jazzhome-models/washer.md）
// 台灣洗衣機無 1–5 級分級：以省水標章（金級/普級）＋節能標章有無呈現。
// 洗衣機不在汰舊換新補助與貨物稅退稅範圍，總持有成本不扣補助。
// ---------------------------------------------------------------------------

export interface WasherModel {
  slug: string;
  brandId: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  model: string;
  kg: number;
  formFactor: string;
  dryKg: number | null;
  waterLabel: string;
  energyLabel: string;
  annualKwh: number | null;
  annualKwhNote?: string;
  price: number;
  priceIncludesInstall: boolean | null;
  priceNote: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const WASHER_MODELS: WasherModel[] = [
  {
    slug: "panasonic-na-v105ndh",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "強效抑菌溫水滾筒",
    tier: "entry",
    model: "NA-V105NDH-W",
    kg: 10.5,
    formFactor: "滾筒式",
    dryKg: 6,
    waterLabel: "金級省水標章",
    energyLabel: "節能標章有效（證書 1120588續1，效期至 2027/08/14，實測 0.0066 kWh/kg）",
    annualKwh: 14.4,
    annualKwhNote: "ea03 實測值換算（不含烘乾）",
    price: 20805,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營顯示價 $20,805（2026-12-28 查；券改低消 $60,000 回饋 3% 蝦幣、非現折，單買以顯示價為準）含標準安裝",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/24511709750", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F24511709750" },
    priceCheckedAt: "2026-12-28",
    pros: ["5 段溫水洗衣、DD 變頻", "10.5kg 洗脫烘入門價"],
    cons: ["烘乾為溫風加熱式（非熱泵），烘乾電費較高", "中國製，全機保固 1 年"],
    bestFor: "1–2 人、要溫水洗與烘乾功能的人",
    sources: "國際牌官網產品頁；能源署節能標章 ea03 獲證證書 1120588續1；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "panasonic-na-v120hdh",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "溫水滾筒",
    tier: "main",
    model: "NA-V120HDH-G",
    kg: 12,
    formFactor: "滾筒式",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "未取得節能標章（官網明標「－」），耗電量官網未公布",
    annualKwh: null,
    price: 22652,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $22,175（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $22,652 為 2026-12-29 查價，含標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/classid-i.116309859.16681991111", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fclassid-i.116309859.16681991111" },
    priceCheckedAt: "2026-12-29",
    pros: ["機深僅 595mm，淺陽台友善", "12kg／烘 8kg 主力規格"],
    cons: ["無節能標章，年耗電無官方數據", "與入門價差約 $2,600"],
    bestFor: "3–4 人、陽台深度有限的人",
    sources: "國際牌官網產品頁；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "panasonic-na-v170rph",
    brandId: "panasonic",
    brandName: "國際牌",
    series: "智慧聯網熱泵",
    tier: "flagship",
    model: "NA-V170RPH",
    kg: 17,
    formFactor: "滾筒式",
    dryKg: 10,
    waterLabel: "金級省水標章",
    energyLabel: "節能標章有效（證書 1130662續1，效期至 2028/07/22，實測 0.0069 kWh/kg）",
    annualKwh: 24.4,
    annualKwhNote: "ea03 實測值換算（不含烘乾）",
    price: 59760,
    priceIncludesInstall: true,
    priceNote: "momo 限時折後價 $59,760（促銷價 $66,400，2026-12-30 查；12/28–12/29 限時下殺 $58,432 已結束）含標準安裝；需 15A 專用插座與接地（接地施工費另計）",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/14091600" },
    priceCheckedAt: "2026-12-30",
    pros: ["Heat Pump 熱泵烘乾（原廠宣稱較加熱式省電 55%）", "洗劑自動投入、nanoe X、台灣製"],
    cons: ["烘 10kg 小於洗 17kg，滿載需分批烘", "機重 105kg，安裝條件要先確認"],
    bestFor: "5 人以上大家庭、常烘衣的人",
    sources: "國際牌官網產品頁；能源署節能標章 ea03 獲證證書 1130662續1；momo 商品頁 2026-12-09 查價",
  },
  {
    slug: "hitachi-bd-1054hvo",
    brandId: "hitachi",
    brandName: "日立",
    series: "變頻蒸氣滾筒",
    tier: "entry",
    model: "BD-1054HVO",
    kg: 10.5,
    formFactor: "滾筒式",
    dryKg: null,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 查無節能標章登錄（2026-12-09 查）",
    annualKwh: null,
    price: 15264,
    priceIncludesInstall: true,
    priceNote: "蝦皮旗艦館 9.6 折價 $15,264（原價 $15,900，2026-12-16 查）含配送＋基本安裝（偏遠/無電梯另加價）；現折券需領取後套用，結帳前確認",
    channel: { platform: "shopee", name: "蝦皮商城（HITACHI 品牌旗艦館）", url: "https://shopee.tw/lp/meta/81844674/49608023950?__mobile__=1", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Flp%252Fmeta%252F81844674%252F49608023950%253F__mobile__%253D1" },
    priceCheckedAt: "2026-12-16",
    pros: ["入門帶最低價滾筒", "變頻蒸氣洗"],
    cons: ["無烘乾功能（洗脫烘姊妹型 BD-D1054HVO 另價）", "產地與保固待原廠複核"],
    bestFor: "預算優先、不需要烘乾的人",
    sources: "日立官網產品頁；蝦皮旗艦館商品頁 2026-12-10 查價",
  },
  {
    slug: "hitachi-bd-sx120hj",
    brandId: "hitachi",
    brandName: "日立",
    series: "日製滾筒洗脫烘",
    tier: "main",
    model: "BD-SX120HJ",
    kg: 12,
    formFactor: "滾筒式（日本製）",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 查無節能標章登錄（2026-12-09 查）",
    annualKwh: null,
    price: 64886,
    priceIncludesInstall: true,
    priceNote: "含標準安裝；蝦皮頁面 2026-12-09 標示「未上架」（momo／PChome 查無在售），下單前向賣家確認是否恢復上架",
    channel: { platform: "shopee", name: "蝦皮商城", url: "https://shopee.tw/%E6%97%A5%E7%AB%8B%E5%AE%B6%E9%9B%BB%E3%80%90BDSX120HJ-W%E3%80%91%E6%97%A5%E8%A3%BD%E5%B7%A6%E9%96%8B12%E5%85%AC%E6%96%A4%E6%BB%BE%E7%AD%92%E6%B4%97%E8%84%AB%E7%83%98%E6%B4%97%E8%A1%A3%E6%A9%9F-%E6%98%9F%E7%87%A6%E7%99%BD%28%E5%90%AB%E6%A8%99%E6%BA%89%E5%AE%89%E8%A3%9D%29-i.4318615.26955717353", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E6%252597%2525A5%2525E7%2525AB%25258B%2525E5%2525AE%2525B6%2525E9%25259B%2525BB%2525E3%252580%252590BDSX120HJ-W%2525E3%252580%252591%2525E6%252597%2525A5%2525E8%2525A3%2525BD%2525E5%2525B7%2525A6%2525E9%252596%25258B12%2525E5%252585%2525AC%2525E6%252596%2525A4%2525E6%2525BB%2525BE%2525E7%2525AD%252592%2525E6%2525B4%252597%2525E8%252584%2525AB%2525E7%252583%252598%2525E6%2525B4%252597%2525E8%2525A1%2525A3%2525E6%2525A9%25259F-%2525E6%252598%25259F%2525E7%252587%2525A6%2525E7%252599%2525BD%252528%2525E5%252590%2525AB%2525E6%2525A8%252599%2525E6%2525BA%252589%2525E5%2525AE%252589%2525E8%2525A3%25259D%252529-i.4318615.26955717353" },
    priceCheckedAt: "2026-12-09",
    pros: ["日本製、AI 智能感測、洗劑自動投入", "風熨斗烘衣 65°C 低溫護衣"],
    cons: ["價格約同規格台廠機 3 倍", "烘衣容量通路有 6kg 說法，以官網 8kg 為準"],
    bestFor: "預算充足、要日製品質的人",
    sources: "日立官網產品頁（烘衣 8kg）；蝦皮商城商品頁 2026-12-08 查價",
  },
  {
    slug: "hitachi-bd-sx150jj",
    brandId: "hitachi",
    brandName: "日立",
    series: "日製熱泵滾筒",
    tier: "flagship",
    model: "BD-SX150JJ",
    kg: 15,
    formFactor: "滾筒式（日本製熱泵）",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 查無節能標章登錄（2026-12-09 查）",
    annualKwh: null,
    price: 75008,
    priceIncludesInstall: true,
    priceNote: "區間價 $75,008–$75,928（起價 $75,008，劃線原價 $79,900–$80,900，2026-12-17 查，頁面未顯示券後價；下單前確認規格選項），含配送＋基本安裝；需 15A 以上單獨插座與接地",
    channel: { platform: "shopee", name: "蝦皮商城（HITACHI 品牌旗艦館）", url: "https://shopee.tw/lp/meta/81844674/25437928798?__mobile__=1", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Flp%252Fmeta%252F81844674%252F25437928798%253F__mobile__%253D1" },
    priceCheckedAt: "2026-12-17",
    pros: ["熱泵除濕式烘衣、無烘乾濾盒", "15kg 日製旗艦"],
    cons: ["旗艦帶最高價", "烘 8kg 小於洗 15kg"],
    bestFor: "預算充足、常烘衣的大家庭",
    sources: "日立官網產品頁；蝦皮旗艦館商品頁 2026-12-10 查價",
  },
  {
    slug: "lg-wd-s90vdw",
    brandId: "lg",
    brandName: "LG",
    series: "AI DD 滾筒",
    tier: "entry",
    model: "WD-S90VDW",
    kg: 9,
    formFactor: "滾筒式",
    dryKg: 6,
    waterLabel: "普級省水標章",
    energyLabel: "ea03 查無節能標章登錄",
    annualKwh: null,
    price: 20377,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $19,948（券低消 $30,000 現折 $1,600，單買未達低消、主價頁面未明示待核實）；站內 $20,377 為 2026-12-29 查價，含標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/17007827650", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F17007827650" },
    priceCheckedAt: "2026-12-29",
    pros: ["AI DD 直驅變頻，馬達保固 10 年", "蒸洗脫烘＋TurboWash"],
    cons: ["9kg 為 LG 滾筒最小容量，3 人以上偏小", "省水僅普級"],
    bestFor: "1–2 人小家庭",
    sources: "LG 官網產品頁；ea03 查無登錄；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "lg-wd-s13vdw",
    brandId: "lg",
    brandName: "LG",
    series: "AI DD 滾筒",
    tier: "main",
    model: "WD-S13VDW",
    kg: 13,
    formFactor: "滾筒式",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "節能標章證書已於 2023/08/31 失效且不得展期，現行不得宣稱（通路舊文案勿信）",
    annualKwh: null,
    price: 31266,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $30,912（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $31,266 為 2026-12-29 查價，含標準安裝＋舊機回收",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/product/116309859/16842041832", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252Fproduct%252F116309859%252F16842041832" },
    priceCheckedAt: "2026-12-29",
    pros: ["13kg／烘 8kg 主力規格", "AI DD 直驅變頻"],
    cons: ["節能標章已失效，無現行官方耗電數據", "冷凝式烘乾（非熱泵）"],
    bestFor: "3–4 人、要 LG 主力規格的人",
    sources: "LG 官網產品頁；ea03 失效清單（證書 2023/08/31 失效）；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "lg-wd-s15ndb",
    brandId: "lg",
    brandName: "LG",
    series: "蒸氣變頻滾筒",
    tier: "flagship",
    model: "WD-S15NDB",
    kg: 15,
    formFactor: "滾筒式",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "節能標章有效（證書 1150730，實測 0.0065 kWh/kg，優於基準約 16%）",
    annualKwh: 20.3,
    annualKwhNote: "ea03 實測值換算（不含烘乾）",
    price: 40375,
    priceIncludesInstall: true,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $39,950（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $40,375 為 2026-12-29 查價，含配送＋基本安裝",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/%E3%80%90%E8%9D%A6%E7%9A%AE%E7%9B%B4%E7%87%9F%E3%80%91LG%E6%A8%82%E9%87%9115%E5%85%AC%E6%96%A4%E8%92%B8%E6%B0%A3%E8%AE%8A%E9%A0%BB%E6%BB%BE%E7%AD%92%E6%B4%97%E8%A1%A3%E6%A9%9F-%28%E8%92%B8%E6%B4%97%E8%84%AB%E7%83%98%29WD-S15NDB-%E5%A4%A7%E5%9E%8D%E9%85%8D%E9%80%81-i.116309859.43774465281", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E3%252580%252590%2525E8%25259D%2525A6%2525E7%25259A%2525AE%2525E7%25259B%2525B4%2525E7%252587%25259F%2525E3%252580%252591LG%2525E6%2525A8%252582%2525E9%252587%25259115%2525E5%252585%2525AC%2525E6%252596%2525A4%2525E8%252592%2525B8%2525E6%2525B0%2525A3%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E6%2525BB%2525BE%2525E7%2525AD%252592%2525E6%2525B4%252597%2525E8%2525A1%2525A3%2525E6%2525A9%25259F-%252528%2525E8%252592%2525B8%2525E6%2525B4%252597%2525E8%252584%2525AB%2525E7%252583%252598%252529WD-S15NDB-%2525E5%2525A4%2525A7%2525E5%25259E%25258D%2525E9%252585%25258D%2525E9%252580%252581-i.116309859.43774465281" },
    priceCheckedAt: "2026-12-29",
    pros: ["12 台中唯一現行有效節能標章，有官方實測耗電", "15kg 大容量"],
    cons: ["水冷凝式烘乾（非熱泵）", "機寬 650mm、開門總深 1,145mm"],
    bestFor: "重視官方省電數據的大家庭",
    sources: "LG 官網產品頁；ea03 獲證頁（證書 1150730）；蝦皮直營商品頁 2026-12-09 查價",
  },
  {
    slug: "toshiba-aw-m1150pta",
    brandId: "toshiba",
    brandName: "東芝",
    series: "直立定頻",
    tier: "entry",
    model: "AW-M1150PTA(WW)",
    kg: 10.5,
    formFactor: "直立式（定頻）",
    dryKg: null,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 未列節能標章",
    annualKwh: null,
    price: 10390,
    priceIncludesInstall: true,
    priceNote: "蝦皮 2027-01-01 改標券後價 $10,290（券低消 $20,000 現折 $200，單買未達低消、主價頁面未明示待核實）；站內 $10,390 為 2026-12-26 查價，含配送＋安裝",
    channel: { platform: "shopee", name: "蝦皮商城（愛買）", url: "https://shopee.tw/TOSHIBA%E6%9D%B1%E8%8A%9D10.5KG%E5%AE%9A%E9%A0%BB%E6%B4%97%E8%A1%A3%E6%A9%9FAW-M1150PTA%28WW%29_%E5%90%AB%E9%85%8D%E9%80%81-%E5%AE%89%E8%A3%9D%E3%80%90%E6%84%9B%E8%B2%B7%E3%80%91-i.19788054.54660889608", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252FTOSHIBA%2525E6%25259D%2525B1%2525E8%25258A%25259D10.5KG%2525E5%2525AE%25259A%2525E9%2525A0%2525BB%2525E6%2525B4%252597%2525E8%2525A1%2525A3%2525E6%2525A9%25259FAW-M1150PTA%252528WW%252529_%2525E5%252590%2525AB%2525E9%252585%25258D%2525E9%252580%252581-%2525E5%2525AE%252589%2525E8%2525A3%25259D%2525E3%252580%252590%2525E6%252584%25259B%2525E8%2525B2%2525B7%2525E3%252580%252591-i.19788054.54660889608" },
    priceCheckedAt: "2026-12-26",
    pros: ["全庫最低價，萬元有找", "直立式免彎腰、維修便宜"],
    cons: ["定頻非變頻，衣物磨損較高", "無烘乾功能"],
    bestFor: "預算極限優先、租屋族",
    sources: "蝦皮商城商品頁 2026-12-08 查價（momo $9,990 交叉）",
  },
  {
    slug: "toshiba-twd-t33b135uwta",
    brandId: "toshiba",
    brandName: "東芝",
    series: "變頻滾筒洗脫烘",
    tier: "main",
    model: "TWD-T33B135UWTA(WS)",
    kg: 12.5,
    formFactor: "滾筒式（變頻）",
    dryKg: 8,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 未列節能標章",
    annualKwh: null,
    price: 19902,
    priceIncludesInstall: null,
    priceNote: "蝦皮直營顯示價 $19,902（2027-01-01 查，頁面未標券後價）；安裝條件頁面未明示，下單前確認",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/%E3%80%90%E8%9D%A6%E7%9A%AE%E7%9B%B4%E7%87%9F%E3%80%91TOSHIBA%E6%9D%B1%E8%8A%9D12.5kg%E8%AE%8A%E9%A0%BB%E6%BB%BE%E7%AD%92%E6%B4%97%E8%84%AB%E7%83%98%E6%B4%97%E8%A1%A3%E6%A9%9FTWD-T33B135UWTA%28WS%29-%E5%A4%A7%E5%9E%8B%E9%85%8D%E9%80%81-i.116309859.48971254130", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E3%252580%252590%2525E8%25259D%2525A6%2525E7%25259A%2525AE%2525E7%25259B%2525B4%2525E7%252587%25259F%2525E3%252580%252591TOSHIBA%2525E6%25259D%2525B1%2525E8%25258A%25259D12.5kg%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E6%2525BB%2525BE%2525E7%2525AD%252592%2525E6%2525B4%252597%2525E8%252584%2525AB%2525E7%252583%252598%2525E6%2525B4%252597%2525E8%2525A1%2525A3%2525E6%2525A9%25259FTWD-T33B135UWTA%252528WS%252529-%2525E5%2525A4%2525A7%2525E5%25259E%25258B%2525E9%252585%25258D%2525E9%252580%252581-i.116309859.48971254130" },
    priceCheckedAt: "2027-01-01",
    pros: ["主力帶最低價洗脫烘", "BLDC 變頻，馬達保固 10 年"],
    cons: ["安裝條件未明示，下單前確認", "無官方耗電數據"],
    bestFor: "3–4 人、預算優先要洗脫烘的人",
    sources: "蝦皮直營商品頁 2026-12-09 查價（PChome 原廠直營交叉）",
  },
  {
    slug: "toshiba-twd-t37bp160mwta",
    brandId: "toshiba",
    brandName: "東芝",
    series: "JAPANDi 原色洗",
    tier: "flagship",
    model: "TWD-T37BP160MWTA(WT)",
    kg: 15,
    formFactor: "滾筒式（變頻）",
    dryKg: 9,
    waterLabel: "金級省水標章",
    energyLabel: "ea03 未列節能標章",
    annualKwh: null,
    price: 28880,
    priceIncludesInstall: null,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $28,400（券低消 $50,000 即享 9 折，單買未達低消、主價頁面未明示待核實）；站內 $28,880 為 2026-12-29 查價；安裝條件頁面未明示，下單前確認",
    channel: { platform: "shopee", name: "蝦皮商城（蝦皮直營）", url: "https://shopee.tw/%E3%80%90%E8%9D%A6%E7%9A%AE%E7%9B%B4%E7%87%9F%E3%80%91TOSHIBA%E6%9D%B1%E8%8A%9D15kg%E8%AE%8A%E9%A0%BB%E6%BB%BE%E7%AD%92%E6%B4%97%E8%84%AB%E7%83%98%E6%B4%97%E8%A1%A3%E6%A9%9FTWD-T37BP160MWTA%28WT%29-%E5%A4%A7%E5%9E%8D%E9%85%8D%E9%80%81-i.116309859.45621235372", affiliateUrl: "https://afftck.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%2525E3%252580%252590%2525E8%25259D%2525A6%2525E7%25259A%2525AE%2525E7%25259B%2525B4%2525E7%252587%25259F%2525E3%252580%252591TOSHIBA%2525E6%25259D%2525B1%2525E8%25258A%25259D15kg%2525E8%2525AE%25258A%2525E9%2525A0%2525BB%2525E6%2525BB%2525BE%2525E7%2525AD%252592%2525E6%2525B4%252597%2525E8%252584%2525AB%2525E7%252583%252598%2525E6%2525B4%252597%2525E8%2525A1%2525A3%2525E6%2525A9%25259FTWD-T37BP160MWTA%252528WT%252529-%2525E5%2525A4%2525A7%2525E5%25259E%25258D%2525E9%252585%25258D%2525E9%252580%252581-i.116309859.45621235372" },
    priceCheckedAt: "2026-12-29",
    pros: ["15kg／烘 9kg，旗艦帶最低價", "紅點設計獎、蒸氣、IoT"],
    cons: ["安裝條件未明示", "無官方耗電數據"],
    bestFor: "大家庭、要大容量低價洗脫烘的人",
    sources: "蝦皮直營商品頁 2026-12-09 查價（PChome 原廠直營交叉）",
  },
];

export interface WasherTco {
  price: number;
  installEstimate: number;
  netPrice: number;
  yearlyPowerCost: number | null;
  tenYearTotal: number | null;
}

export function computeWasherTco(m: WasherModel): WasherTco {
  const installEstimate = m.priceIncludesInstall === false ? INSTALL_ESTIMATE : 0;
  const netPrice = m.price + installEstimate;
  const yearlyPowerCost =
    m.annualKwh != null ? Math.round(m.annualKwh * ELECTRICITY_RATE) : null;
  const tenYearTotal =
    yearlyPowerCost != null ? netPrice + yearlyPowerCost * 10 : null;
  return { price: m.price, installEstimate, netPrice, yearlyPowerCost, tenYearTotal };
}

/** 依計算器建議公斤數推薦：容量先過規格（≥建議值 −0.5kg、≤建議值 +4kg），同帶淨價最低 */
export function recommendWasherModels(targetKg: number): { tier: ModelTier; model: WasherModel }[] {
  if (targetKg > 17) return [];
  const picks: { tier: ModelTier; model: WasherModel }[] = [];
  for (const tier of ["entry", "main", "flagship"] as ModelTier[]) {
    const pool = WASHER_MODELS.filter(
      (m) => m.tier === tier && m.kg >= targetKg - 0.5 && m.kg <= targetKg + 4,
    );
    const fallback = WASHER_MODELS.filter((m) => m.tier === tier && m.kg >= targetKg - 1.5);
    const use = pool.length > 0 ? pool : fallback;
    if (use.length === 0) continue;
    const best = [...use].sort(
      (a, b) => computeWasherTco(a).netPrice - computeWasherTco(b).netPrice,
    )[0];
    picks.push({ tier, model: best });
  }
  return picks;
}

export type ModelCategory = "ac" | "fridge" | "washer" | "dehumidifier" | "air-purifier" | "heater";

export function getModelCategory(slug: string): ModelCategory | null {
  if (AC_MODELS.some((m) => m.slug === slug)) return "ac";
  if (FRIDGE_MODELS.some((m) => m.slug === slug)) return "fridge";
  if (WASHER_MODELS.some((m) => m.slug === slug)) return "washer";
  if (DEHUMIDIFIER_MODELS.some((m) => m.slug === slug)) return "dehumidifier";
  if (AIR_PURIFIER_MODELS.some((m) => m.slug === slug)) return "air-purifier";
  if (HEATER_MODELS.some((m) => m.slug === slug)) return "heater";
  return null;
}

export function getFridgeBySlug(slug: string): FridgeModel | undefined {
  return FRIDGE_MODELS.find((m) => m.slug === slug);
}

export function getWasherBySlug(slug: string): WasherModel | undefined {
  return WASHER_MODELS.find((m) => m.slug === slug);
}

// ---------------------------------------------------------------------------
// 除濕機型號庫（2026-12-10 查證，~/workspace/jazzhome-models/dehumidifier-20261210.md）
// EF／等級／年耗電皆對過能源署 ea03「除濕機115年新基準」開放資料 CSV。
// 除濕機沒有住宅家電汰舊換新 $3,000 補助：TCO 只扣貨物稅退稅（1/2 級），3 級 0。
// 2026 新制分級門檻（經濟部 112.11.24 公告，2026/01/01 生效）：
//   6L 以下 1 級 ≥2.24；>6–9L ≥2.60；>9–12L ≥2.74；>12L ≥2.98。
// ---------------------------------------------------------------------------

export interface DehumidifierModel {
  slug: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  model: string;
  litersPerDay: number;
  ef: number;
  efVerified: boolean;
  energyGrade: number;
  gradeNote?: string;
  annualKwh: number;
  annualKwhSource: "registered";
  price: number;
  priceNote: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  registrationNo?: string;
  tankLiters: number | null;
  warranty: string;
  applicablePing: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const DEHUMIDIFIER_MODELS: DehumidifierModel[] = [
  {
    slug: "panasonic-f-y12qs",
    brandName: "國際牌",
    series: "薄型一鍵除濕",
    tier: "entry",
    model: "F-Y12QS",
    litersPerDay: 6,
    ef: 2.29,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 59,
    annualKwhSource: "registered",
    price: 4911,
    priceNote: "momo 獨家販售、限時折後價 $4,911（促銷價 $5,190，01/01–01/03 滿 1 件折 $279，2027-01-01 查）、市售價 $5,690；運費未註明",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=15724089" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "HDN1-115-0068",
    tankLiters: null,
    warranty: "全機 3 年",
    applicablePing: "8 坪（momo 商品頁）",
    pros: ["6L 帶唯一 1 級、年耗電僅 59 度", "薄型化設計、一鍵除濕，放床邊不像機器"],
    cons: ["水箱容量待核實（momo 頁只寫側拉水箱、未標容量）", "只有一鍵除濕，無定時、無乾衣模式"],
    bestFor: "單人套房、一間臥室、想要 1 級省電的小除濕機的人",
    sources: "能源署 ea03 開放資料 CSV（除濕機115年新基準）；ea03 已核准產品頁 HDN1-115-0068；momo 商品頁 2026-12-04 查價",
  },
  {
    slug: "electrolux-ed1031wd",
    brandName: "伊萊克斯",
    series: "極適家居 300",
    tier: "entry",
    model: "ED1031WD",
    litersPerDay: 10,
    ef: 2.74,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 82,
    annualKwhSource: "registered",
    price: 7990,
    priceNote: "蝦皮伊萊克斯旗艦館區間 $7,990–$12,900 下限（2027-01-01 查，劃線 $12,900；先前券後價 $7,436 已不成立，券改低消 $3,500 回饋 5% 蝦幣、非現折；區間下限是否為整機單買規格頁面未分列，下單前確認規格，以結帳試算為準）；官網商城標價 $9,900",
    channel: { platform: "shopee", name: "蝦皮商城（伊萊克斯家電旗艦館）", url: "https://shopee.tw/product/494140905/44500922876", affiliateUrl: "https://shopee.tw/product/494140905/44500922876" },
    priceCheckedAt: "2027-01-01",
    registrationNo: "HDN1-114-0390",
    tankLiters: 4.8,
    warranty: "主機 3 年、壓縮機 5 年（蝦皮伊萊克斯旗艦館商品頁標示，以保證書為準）",
    applicablePing: "13 坪（伊萊克斯台灣官網）",
    pros: ["10L 帶 EF 2.74 剛好壓線拿新制 1 級", "前置濾網＋抗菌負離子，清淨除濕二合一"],
    cons: ["同系列 ED1031WC 為新制 3 級、不可退稅，下單勿混用", "壓縮機 5 年以購買時保證書為準"],
    bestFor: "一間臥室、13 坪內、想兼顧清淨的人",
    sources: "能源署 ea03 開放資料 CSV；ea03 已核准產品頁 HDN1-114-0390；伊萊克斯台灣官網；蝦皮商城 2026-12-05 查價",
  },
  {
    slug: "sharp-dw-l10ft-w",
    brandName: "夏普",
    series: "空氣清淨除濕機",
    tier: "entry",
    model: "DW-L10FT-W",
    litersPerDay: 10.5,
    ef: 2.47,
    efVerified: true,
    energyGrade: 3,
    gradeNote: "舊制 1 級／新制 3 級，不可退稅。賣場文案寫的「一級能效」是舊基準（舊制 >6–12L 一級門檻僅 2.40）；新制下 EF 2.47 落在 3 級（2.27–2.49），不可申請貨物稅退稅。",
    annualKwh: 96,
    annualKwhSource: "registered",
    price: 12900,
    priceNote: "2026-12-15 查無現行整機商品頁，疑停產／已下架（無原廠停產公告）；$12,900 為 2026-11 飛比價，下單前先確認在售，後繼型號 DW-LT10FT-W",
    channel: { platform: "shopee", name: "蝦皮商城（搜尋此型號）", url: "https://shopee.tw/search?keyword=DW-L10FT-W" },
    priceCheckedAt: "2026-11",
    tankLiters: 3,
    warranty: "全機 3 年（台灣原廠公司貨、可官網登錄保固）",
    applicablePing: "除濕約 13 坪；空氣清淨約 6 坪（原廠規格）",
    pros: ["HEPA＋脫臭濾網，清淨除濕二合一", "空氣清淨分級另為第 4 級（CASR 2.80），與除濕等級無關"],
    cons: ["新制 3 級不可退稅，淨價比同價 1–2 級機種貴 $1,200", "查無在售頁面，疑停產待確認"],
    bestFor: "想要一台兼顧清淨、能接受無退稅的人",
    sources: "能源署 ea03 開放資料 CSV（EF 2.47、3 級、10.50L）；myfeel-tw 規格頁；酷澎商品頁；飛比 2026-11 查價",
  },
  {
    slug: "lg-dd121mwe0",
    brandName: "LG",
    series: "PuriCare 雙變頻",
    tier: "main",
    model: "DD121MWE0",
    litersPerDay: 12.2,
    ef: 2.72,
    efVerified: true,
    energyGrade: 2,
    annualKwh: 101,
    annualKwhSource: "registered",
    price: 14900,
    priceNote: "蝦皮 LG 旗艦館起價 $14,900（商品選項 $14,900–$17,900，2027-01-01 查）；各通路報價不同，實際以通路為準",
    channel: { platform: "shopee", name: "蝦皮商城（LG 旗艦館）", url: "https://shopee.tw/product/108078562/24487509172", affiliateUrl: "https://shopee.tw/product/108078562/24487509172" },
    priceCheckedAt: "2027-01-01",
    tankLiters: 5,
    warranty: "全機 3 年、變頻壓縮機與馬達 10 年",
    applicablePing: "LG 官方未標示（經驗法則約 12 坪，勿作官方數字）",
    pros: ["雙變頻壓縮機，運轉安靜", "2 級仍可退稅 $1,200（12.2L 屬 ≥12L 級距）"],
    cons: ["EF 2.72 剛好壓 2 級下限（2.72–2.97），非 1 級", "適用坪數官方未標示"],
    bestFor: "12 坪左右客廳、重視安靜與長保固的人",
    sources: "能源署 ea03 開放資料 CSV；蝦皮 2026-11-12 查價",
  },
  {
    slug: "nwt-wdh-16en",
    brandName: "威技",
    series: "WiFi 智慧款",
    tier: "main",
    model: "WDH-16EN",
    litersPerDay: 16,
    ef: 2.98,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 121,
    annualKwhSource: "registered",
    price: 6999,
    priceNote: "蝦皮顯示價 $6,999（原價 $8,990，2027-01-01 查；另有低消 $20,000 現折 $1,288 券，單買未達低消；兩種選項價格未分列，以結帳試算為準）",
    channel: { platform: "shopee", name: "蝦皮商城（NWT 威技台灣官方旗艦館）", url: "https://shopee.tw/product/151301900/25774264373", affiliateUrl: "https://shopee.tw/product/151301900/25774264373" },
    priceCheckedAt: "2027-01-01",
    tankLiters: 5.5,
    warranty: "全機 3 年、壓縮機 10 年（待核實：威技官網查無此型號，保固以購買時保證書為準）",
    applicablePing: "4–18 坪（賣場標示；規格欄另寫 16–19 坪）",
    pros: ["16L 新制 1 級，為 16L 帶價格較低的 1 級機（售價見上方查價）", "WiFi 智慧控制、可接管連續排水"],
    cons: ["保固待核實（官網查無此型號）", "同賣場 WDH-16EF 為新制 3 級、不可退稅，下單勿誤選"],
    bestFor: "預算優先、全家共用一台 16L 的人",
    sources: "能源署 ea03 開放資料 CSV；TopCP 推薦文（ea03 逐台查核）；蝦皮商品頁 2026-12-08 前後查價",
  },
  {
    slug: "philips-de3306-81",
    brandName: "飛利浦",
    series: "3000 系列高效抗敏",
    tier: "main",
    model: "DE3306/81",
    litersPerDay: 16.5,
    ef: 3.18,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 117,
    annualKwhSource: "registered",
    price: 8999,
    priceNote: "蝦皮標價 $8,999（2026-12-29 查，限時特賣；券低消 $3,888 回饋 3% 蝦幣、非現折，以結帳試算為準）",
    channel: { platform: "shopee", name: "蝦皮商城（Philips 飛利浦家電旗艦館）", url: "https://shopee.tw/product/647705152/18850215087", affiliateUrl: "https://shopee.tw/product/647705152/18850215087" },
    priceCheckedAt: "2026-12-29",
    tankLiters: 4,
    warranty: "2 年到府維修保固（momo／PChome 商品頁；非 3 年）",
    applicablePing: "20 坪（飛利浦官網／蝦皮；PChome 規格欄寫 15–17 坪，兩說並存）",
    pros: ["EF 3.18 為 8 台最高（與三菱並列前段）", "16.5L 大容量、年耗電僅 117 度"],
    cons: ["保固只有 2 年，比多數同級機種短 1 年", "適用坪數兩說並存（官網 20 坪 vs PChome 15–17 坪）"],
    bestFor: "同樣 16L 想更省電、要乾衣模式的人",
    sources: "能源署 ea03 開放資料 CSV；台灣飛利浦家電官網；momo／PChome 商品頁 2026-12-09 查價",
  },
  {
    slug: "haier-h18t",
    brandName: "海爾",
    series: "大水箱全家用",
    tier: "flagship",
    model: "H18T",
    litersPerDay: 18,
    ef: 2.98,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 136,
    annualKwhSource: "registered",
    price: 7990,
    priceNote: "蝦皮海爾智能家電旗艦館標價 $7,990，momo 促銷價同價；各通路報價不同，實際以通路為準",
    channel: { platform: "shopee", name: "蝦皮商城（海爾智能家電旗艦館）", url: "https://shopee.tw/product/5260306/50759144924", affiliateUrl: "https://shopee.tw/product/5260306/50759144924" },
    priceCheckedAt: "2026-12-14",
    tankLiters: 7,
    warranty: "全機 3 年（海爾台灣官網商品頁明示，2026-12-14 核實；官網目前標示售完）",
    applicablePing: "18–23 坪（原廠／賣場標示）",
    pros: ["7L 水箱為 8 台最大，最少倒水", "18L 新制 1 級只要 $7,990"],
    cons: ["海爾官網目前標示售完，下單前先確認庫存", "蝦皮賣場文案 EF 寫 2.99，與登錄值 2.98 差 0.01，以登錄值為準"],
    bestFor: "不想常倒水、大坪數或常室內晾衣的人",
    sources: "能源署 ea03 開放資料 CSV；TopCP 推薦文；蝦皮商城商品頁／momo 商品頁 2026-12-06 查價",
  },
  {
    slug: "mitsubishi-mj-ev220kx-tw",
    brandName: "三菱電機",
    series: "日製變頻清淨除濕機",
    tier: "flagship",
    model: "MJ-EV220KX-TW",
    litersPerDay: 22.5,
    ef: 3.56,
    efVerified: true,
    energyGrade: 1,
    annualKwh: 142,
    annualKwhSource: "registered",
    price: 25110,
    priceNote: "PChome 24h 價 $25,110（2026-12-12 查，網路價 $28,900）；蝦皮區間 $25,110–$27,900",
    channel: { platform: "pchome", name: "PChome 24h", url: "https://24h.pchome.com.tw/prod/DMBQ02-A900KESXM" },
    priceCheckedAt: "2026-12-14",
    tankLiters: 5.5,
    warranty: "全機 3 年（PChome 24h 商品規格明示保固 3 年，2026-12-14 核實；個別賣場仍有寫 12 個月，以保證書為準）",
    applicablePing: "除濕 14–28 坪（原廠規格；另有欄位寫 15–24 坪、個別賣場寫 35 坪，以原廠 14–28 坪為準）",
    pros: ["EF 3.56 為 8 台最高，日製變頻", "22.5L 全庫最大容量"],
    cons: ["價格全庫最高（$25,110 起）", "個別賣場保固標示不一（12 個月 vs 3 年），下單前確認"],
    bestFor: "大坪數、每天室內晾衣、預算充足的人",
    sources: "能源署 ea03 開放資料 CSV；PChome 24h 商品頁；蝦皮直營商品頁 2026-11-23 前後查價",
  },
];

export interface DehumidifierTco {
  price: number;
  taxRefund: number;
  netPrice: number;
  annualKwh: number;
  annualCost: number;
  tenYearCost: number;
  refundEligible: boolean;
}

export function computeDehumidifierTco(m: DehumidifierModel): DehumidifierTco {
  const refundEligible = m.energyGrade === 1 || m.energyGrade === 2;
  const taxRefund = refundEligible ? getDehumidifierTaxRefund(m.litersPerDay) : 0;
  const netPrice = m.price - taxRefund;
  const annualCost = Math.round(m.annualKwh * ELECTRICITY_RATE);
  return {
    price: m.price,
    taxRefund,
    netPrice,
    annualKwh: m.annualKwh,
    annualCost,
    tenYearCost: netPrice + annualCost * 10,
    refundEligible,
  };
}

/** 依計算器建議公升數推薦：容量 ≥ 建議值且 ≤ 1.5 倍者入選，1 級優先再按淨價排序；無入選時 fallback 容量 ≥ 建議值 − 2L。最多回 3 台。 */
export function recommendDehumidifierModels(suggestedLiters: number): DehumidifierModel[] {
  if (suggestedLiters > 22.5) return [];
  const rank = (list: DehumidifierModel[]) =>
    [...list].sort((a, b) => {
      const ag = a.energyGrade === 1 ? 0 : 1;
      const bg = b.energyGrade === 1 ? 0 : 1;
      if (ag !== bg) return ag - bg;
      return computeDehumidifierTco(a).netPrice - computeDehumidifierTco(b).netPrice;
    });
  const pool = rank(
    DEHUMIDIFIER_MODELS.filter(
      (m) => m.litersPerDay >= suggestedLiters && m.litersPerDay <= suggestedLiters * 1.5,
    ),
  );
  if (pool.length > 0) return pool.slice(0, 3);
  const fallback = rank(
    DEHUMIDIFIER_MODELS.filter((m) => m.litersPerDay >= suggestedLiters - 2),
  );
  return fallback.slice(0, 3);
}

export function getDehumidifierBySlug(slug: string): DehumidifierModel | undefined {
  return DEHUMIDIFIER_MODELS.find((m) => m.slug === slug);
}

// ---------------------------------------------------------------------------
// 空氣清淨機型號庫（2026-12-15 查證）
// 規格以品牌台灣官網／總代理官方頁為準，通路文案與官方不一致者不用。
// 台灣法定指標為 CASR（cmm，CNS 16098）；CADR（m³/h）為品牌標示值，
// 兩者測試方法不同，CASR × 60 僅為單位換算估計。
// 空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍：TCO 不扣補助退稅，
// 計售價＋濾網年成本＋年電費，5 年總持有。
// 年電費假設：標示耗電（多為最高風速）× 每日 12 小時 × 365 天 × 4.5 元/度，
// 實際自動／低速運轉通常較低，頁面明示。
// ---------------------------------------------------------------------------

export const PURIFIER_HOURS_PER_DAY = 12;

export interface AirPurifierModel {
  slug: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  model: string;
  cadr: number | null; // m³/h 官方標示；null＝官方未標示
  casr: number | null; // cmm 官方／登錄標示；null＝查不到
  applicablePing: string;
  watts: number; // 標示耗電（多為最高風速／額定）
  wattsNote: string;
  noiseDb: string;
  filterType: string;
  filterCycleNote: string;
  filterAnnualCost: number | null; // 濾網價 ÷ 更換年數；null＝售價或週期查不到
  filterNote: string;
  price: number;
  priceNote: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  warranty: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const AIR_PURIFIER_MODELS: AirPurifierModel[] = [
  {
    slug: "xiaomi-air-purifier-4-lite",
    brandName: "小米",
    series: "空氣淨化器 4 Lite",
    tier: "entry",
    model: "AC-M17-SC",
    cadr: 360,
    casr: null,
    applicablePing: "有效覆蓋 25–43 m²（約 7–13 坪，官方標示）",
    watts: 33,
    wattsNote: "額定／最大 33W",
    noiseDb: "夜間模式 33.4 dB(A)，最大 ≤61 dB(A)",
    filterType: "三合一複合濾網（主要濾網＋高效濾網＋活性碳；官方 FAQ 稱抗菌塗層 E12，非 H13）",
    filterCycleNote: "官方建議 6–12 個月（同一 FAQ 另有 3–6 個月說法，依使用環境）",
    filterAnnualCost: 795,
    filterNote: "小米官方旗艦店濾網 $795（原價 $895），以 12 個月計年成本 $795；若 6 個月更換，年成本約 $1,590",
    price: 3172,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $3,139（券低消 $4,000 即享 9.3 折，單買未達低消、主價頁面未明示待核實）；站內 $3,172 為 2026-12-29 查價",
    channel: { platform: "shopee", name: "蝦皮直營", url: "https://shopee.tw/product/116309859/24160789239", affiliateUrl: "https://shopee.tw/product/116309859/24160789239" },
    priceCheckedAt: "2026-12-29",
    warranty: "原廠保固 12 個月（蝦皮直營頁標示）",
    pros: ["CADR 360 m³/h、券後價 $3,272，為 8 台入手價最低", "濾網官方售價 $795，更換成本低"],
    cons: ["官方旗艦店無整機頁，整機為蝦皮直營聯強貨，下單前確認保固方式", "濾網官方未標 H13（E12 抗菌塗層），勿與 H13 機種直接比較"],
    bestFor: "預算優先、臥室或小客廳先求有感淨化的人",
    sources: "小米台灣官網 FAQ 與產品規格頁；蝦皮直營商品頁 2026-12-15 查價",
  },
  {
    slug: "honeywell-hpa710wtwv1",
    brandName: "Honeywell",
    series: "抗敏負離子（小敏）",
    tier: "entry",
    model: "HPA710WTWV1",
    cadr: 199,
    casr: 3.4,
    applicablePing: "5–10 坪（總代理官方標示）",
    watts: 23,
    wattsNote: "23W（未分檔位）",
    noiseDb: "36–58 dBA",
    filterType: "可水洗前置濾網＋True HEPA（HRF-Q710V1，官方稱超越 H13 級）＋顆粒活性碳（HRF-L710）",
    filterCycleNote: "HEPA 與活性碳官方建議均約 12 個月更換",
    filterAnnualCost: 2310,
    filterNote: "總代理恆隆行線上購物 HEPA 與活性碳各 $1,155（原價各 $1,500），兩片一年合計 $2,310",
    price: 7990,
    priceNote: "總代理恆隆行官方商城單機價 $7,990（2026-12-17 查）；各通路報價不同，實際以通路為準",
    channel: { platform: "official", name: "恆隆行官方商城", url: "https://shop.hengstyle.com/SalePage/Index/8168011" },
    priceCheckedAt: "2026-12-17",
    warranty: "全機 2 年、馬達 5 年（總代理官方規格）",
    pros: ["CASR 3.40 cmm 有能源署登錄（第 2 級），規格可查證", "全機 2 年、馬達 5 年保固，8 台中保固較長"],
    cons: ["CADR 199 m³/h 為 8 台最低，依本站算式約對應 5 坪一般情境", "濾網兩片一年合計 $2,310，年成本相對售價偏高"],
    bestFor: "臥室、書房等小空間，想要官方登錄規格與長保固的人",
    sources: "總代理恆隆行官方商城規格與售價；能源署 ea03 已核准產品頁（CASR 3.40、第 2 級）2026-12-15 查",
  },
  {
    slug: "panasonic-f-p50lh",
    brandName: "國際牌",
    series: "nanoe™ X",
    tier: "main",
    model: "F-P50LH",
    cadr: 288,
    casr: 4.8,
    applicablePing: "基準 10 坪，適用 6–13 坪（官方標示）",
    watts: 22,
    wattsNote: "強／中／弱 22／13／6W",
    noiseDb: "強／中／弱 48／42／23 dBA",
    filterType: "圓筒一體式 HEPA 高密度濾網＋活性碳脫臭濾網（F-ZMUS50W；官方規格頁未標 HEPA 等級）",
    filterCycleNote: "2 年更換",
    filterAnnualCost: 1075,
    filterNote: "台灣松下官方購物商城濾網會員優惠價 $2,150 ÷ 2 年 ＝ 年成本約 $1,075",
    price: 8443,
    priceNote: "蝦皮直營 2027-01-01 改標券後價 $8,265（券低消 $10,000 即享 9.4 折，單買未達低消、主價頁面未明示待核實）；站內 $8,443 為 2026-12-29 查價",
    channel: { platform: "shopee", name: "蝦皮直營", url: "https://shopee.tw/product/116309859/18354075931", affiliateUrl: "https://shopee.tw/product/116309859/18354075931" },
    priceCheckedAt: "2026-12-29",
    warranty: "全機 1 年（通路規格與蝦皮直營頁標示；官方規格頁未列保固）",
    pros: ["弱段噪音 23 dBA、耗電 6W，臥室夜間運轉安靜省電", "濾網 2 年更換，年成本約 $1,075"],
    cons: ["保固僅 1 年", "官方未標 HEPA 等級，通路文案的 H13 說法未經官方證實"],
    bestFor: "臥室或中小型客廳，重視夜間安靜與低耗電的人",
    sources: "Panasonic 台灣官網規格頁；台灣松下官方購物商城濾網價；蝦皮直營商品頁 2026-12-08 查價",
  },
  {
    slug: "lg-as601hwg0",
    brandName: "LG",
    series: "PuriCare 超淨化大白",
    tier: "main",
    model: "AS601HWG0",
    cadr: 480,
    casr: 8.5,
    applicablePing: "18 坪（LG 台灣官網標示；以 CNS 公式 CASR 8.5 × 5.19 換算約 13.3 坪）",
    watts: 41,
    wattsNote: "額定功耗 41W",
    noiseDb: "高／低 53／25 dB",
    filterType: "毛髮濾網＋HEPA H13＋活性碳（官方濾網 ADQ30041401）",
    filterCycleNote: "LG 台灣官方未標示更換週期，依機身更換提醒燈號",
    filterAnnualCost: 1780,
    filterNote: "官方濾網售價 $1,780（LG 台灣官網）；LG 台灣官網 PuriCare 保養指南建議約每年更換一次（或指示燈亮起時，非本型號專屬明文），年成本以 $1,780 估算，實際依使用手冊與環境",
    price: 7611,
    priceNote: "蝦皮限時特賣區間 $7,611–$16,380 下限（2027-01-01 查，多規格區間，下單前確認整機特賣規格）；濾網 $1,780、更換週期頁面未標示待核實",
    channel: { platform: "shopee", name: "蝦皮商城（LG 旗艦館）", url: "https://shopee.tw/product/108078562/22967886079", affiliateUrl: "https://shopee.tw/product/108078562/22967886079" },
    priceCheckedAt: "2027-01-01",
    warranty: "全機 2 年、馬達 2 年（蝦皮 LG 旗艦館標示）",
    pros: ["CADR 480 m³/h、CASR 8.5 cmm，特賣區間下限 $6,912 的規格價格比高", "低段噪音 25 dB"],
    cons: ["官方未標濾網更換週期，年成本無法事先算準", "官網適用 18 坪與 CNS 公式換算約 13.3 坪有落差，購買前以 CADR／CASR 對照坪數"],
    bestFor: "客廳約 13 坪內、想用中階預算買大 CADR 的人",
    sources: "LG 台灣官網規格與濾網售價；蝦皮 LG 旗艦館 2026-12-15 查價",
  },
  {
    slug: "philips-ac3033-86",
    brandName: "飛利浦",
    series: "抗敏奈米級",
    tier: "main",
    model: "AC3033/86",
    cadr: 460,
    casr: null,
    applicablePing: "19–22 坪（官方標示）",
    watts: 55,
    wattsNote: "55W",
    noiseDb: "15–66 dB(A)",
    filterType: "前置濾網＋NanoProtect HEPA＋活性碳複合濾網 FY3430/30（官方未標 HEPA 等級）",
    filterCycleNote: "約 36 個月（3 年，視污染程度）",
    filterAnnualCost: 1330,
    filterNote: "台灣飛利浦家電官網濾網 $3,990（原價 $5,590）÷ 3 年 ＝ 年成本約 $1,330",
    price: 14990,
    priceNote: "參考售價 $14,990（2026-12-15 查）；蝦皮 Philips 飛利浦家電旗艦館多規格區間 $9,912–$15,990（原價 $18,990），下單前確認規格選項；各通路報價不同，實際以通路為準",
    channel: { platform: "shopee", name: "蝦皮商城（Philips 飛利浦家電旗艦館）", url: "https://shopee.tw/product/647705152/17903172357", affiliateUrl: "https://shopee.tw/product/647705152/17903172357" },
    priceCheckedAt: "2026-12-15",
    warranty: "全球 2 年（旗艦館標 24 個月）",
    pros: ["濾網約 3 年更換，年成本約 $1,330", "最低噪音標示 15 dB(A)"],
    cons: ["最高風速噪音 66 dB(A) 為 8 台最高標示", "部分通路文案寫 CADR 520 m³/h 與官方 460 不一致，以官方為準"],
    bestFor: "大客廳、想拉長濾網更換間隔的人",
    sources: "台灣飛利浦家電官網規格與濾網售價；蝦皮 Philips 旗艦館 2026-12-15 查價",
  },
  {
    slug: "coway-ap-1924a",
    brandName: "Coway",
    series: "龍捲高效疾風",
    tier: "flagship",
    model: "AP-1924A",
    cadr: 639,
    casr: 10.51,
    applicablePing: "15–25 坪（官方標示）",
    watts: 61,
    wattsNote: "額定 61.0W，待機 1.00W",
    noiseDb: "靜音模式 21 dB（台灣官方標示）；最大噪音台灣官方資料查不到",
    filterType: "三合一複合濾網（Green HEPA H13＋前置＋除臭／活性碳層）",
    filterCycleNote: "12 個月更換",
    filterAnnualCost: 2980,
    filterNote: "Coway 台灣官方商店 Green HEPA 三合一一年份濾網 $2,980，年成本 $2,980",
    price: 12027,
    priceNote: "蝦皮售價 $12,027（2027-01-01 查，頁面未顯示原價與先前低消券）",
    channel: { platform: "shopee", name: "蝦皮商城（Coway 台灣官方商店）", url: "https://shopee.tw/product/58337056/40125111720", affiliateUrl: "https://shopee.tw/product/58337056/40125111720" },
    priceCheckedAt: "2027-01-01",
    warranty: "1 年（官方商店標示 12 個月原廠保固）",
    pros: ["粉塵 CADR 639 m³/h、CASR 10.51 cmm，為 8 台標示最高", "靜音模式 21 dB"],
    cons: ["濾網一年 $2,980，年成本為 8 台前段", "保固僅 1 年；最大噪音台灣官方未標示"],
    bestFor: "大坪數客廳、養寵物需要高換氣次數的人",
    sources: "Coway 台灣官方商店與官方規格頁；蝦皮官方商店 2026-12-01 查價",
  },
  {
    slug: "sharp-fp-s90t-h",
    brandName: "夏普",
    series: "Purefit 淨大方 AIoT",
    tier: "flagship",
    model: "FP-S90T-H",
    cadr: 609,
    casr: 10.16,
    applicablePing: "約 27 坪（官方標示，推薦房間約 89 m²）",
    watts: 56.4,
    wattsNote: "強／中／靜音 56.4／18.0／5.3W",
    noiseDb: "強／中／靜音 53／41／24 dBA",
    filterType: "雙向吸入 3+3 濾網；集塵 HEPA FZ-G75H2E（官方稱等同 H13 規格）＋蜂巢狀活性碳脫臭濾網 FZ-S70D2E",
    filterCycleNote: "HEPA 與活性碳官方標示壽命均 10 年（視使用環境可能提早）",
    filterAnnualCost: null,
    filterNote: "Sharp 台灣官方商城查不到濾網售價，年成本待核實、不估算；官方壽命 10 年為集塵除臭能力減半的時間點，實際更換時機依環境而異",
    price: 17900,
    priceNote: "蝦皮 SHARP 夏普旗艦館 2027-01-01 查恢復有貨，但頁面標題與選項仍僅 FP-S90T-W 奶油白、檀木黑 H 未見在售，區間 $16,900–$28,900（原價 $28,900）；$17,900 為 2026-12-15 檀木黑參考價，下單前確認規格；各通路報價不同，實際以通路為準",
    channel: { platform: "shopee", name: "蝦皮商城（SHARP 夏普旗艦館）", url: "https://shopee.tw/product/509679117/25205709286", affiliateUrl: "https://shopee.tw/product/509679117/25205709286" },
    priceCheckedAt: "2027-01-01",
    warranty: "1 年（旗艦館標 12 個月原廠保固）",
    pros: ["CADR 約 609 m³/h、CASR 10.16 cmm，大坪數規格", "濾網官方壽命標示 10 年，更換頻率低"],
    cons: ["官方濾網售價查不到，長期成本無法事先算準", "保固僅 1 年"],
    bestFor: "大客廳、想減少濾網更換次數的人",
    sources: "夏普台灣官網 Purefit 規格頁；蝦皮 SHARP 旗艦館 2026-12-15 查價",
  },
  {
    slug: "dyson-bp04",
    brandName: "Dyson",
    series: "Purifier Big+Quiet Formaldehyde",
    tier: "flagship",
    model: "BP04",
    cadr: null,
    casr: null,
    applicablePing: "高達 30 坪（官方以 CFD 模型模擬宣稱，非 CADR 換算）",
    watts: 50,
    wattsNote: "最小風速 20W／最大風速 50W（總代理規格）",
    noiseDb: "轉速 2 最大 39.8 dB(A)、轉速 10 最大 56 dB(A)；轉速 1 官方未公布",
    filterType: "HEPA H13＋富鉀碳濾網＋催化濾網，全機密封",
    filterCycleNote: "HEPA H13 長達 5 年；富鉀碳長達 2 年；催化濾網官方稱無需更換",
    filterAnnualCost: 3200,
    filterNote: "Dyson 台灣商城原價 HEPA $6,000 ÷ 5 年 ＋ 富鉀碳 $4,000 ÷ 2 年 ＝ 年成本約 $3,200（活動特價浮動，以原價計）",
    price: 27900,
    priceNote: "Dyson 台灣商城特價 $27,900（原價 $37,900，2026-12-17 查）；各通路報價不同，實際以通路為準",
    channel: { platform: "official", name: "Dyson 台灣商城", url: "https://shop.dyson.tw/promotions/dyson-purifier-big-quiet-formaldehyde" },
    priceCheckedAt: "2026-12-17",
    warranty: "2 年（旗艦館標 24 個月原廠保固）",
    pros: ["全機密封＋HEPA H13，甲醛催化濾網官方稱無需更換", "轉速 2 噪音 39.8 dB(A)，大風量下相對安靜"],
    cons: ["官方未標示 CADR／CASR，無法用本站算式對照坪數，30 坪為模擬宣稱值", "售價與濾網年成本均為 8 台最高"],
    bestFor: "預算充足、重視密封與甲醛處理，且接受官方未標 CADR 的人",
    sources: "Dyson 台灣商城與總代理恆隆行規格；蝦皮 dyson 官方旗艦館 2026-12-15 查價",
  },
];

export interface AirPurifierTco {
  price: number;
  filterAnnualCost: number | null;
  annualKwh: number;
  annualElecCost: number;
  fiveYearCost: number | null; // 濾網年成本查不到時不估算
}

export function computeAirPurifierTco(m: AirPurifierModel): AirPurifierTco {
  const annualKwh = Math.round((m.watts / 1000) * PURIFIER_HOURS_PER_DAY * 365);
  const annualElecCost = Math.round(annualKwh * ELECTRICITY_RATE);
  const fiveYearCost =
    m.filterAnnualCost != null
      ? m.price + (m.filterAnnualCost + annualElecCost) * 5
      : null;
  return { price: m.price, filterAnnualCost: m.filterAnnualCost, annualKwh, annualElecCost, fiveYearCost };
}

/** 有效 CADR：官方 CADR 優先；只有 CASR 時以 CASR × 60 單位換算估計；兩者皆無回 null。 */
export function effectiveCadr(m: AirPurifierModel): number | null {
  if (m.cadr != null) return m.cadr;
  if (m.casr != null) return Math.round(m.casr * 60);
  return null;
}

/** 依計算器建議 CADR 下限推薦：CADR 達下限者入選，5 年總持有成本低者優先（查不到濾網成本者排後），最多 3 台。 */
export function recommendAirPurifierModels(cadrLow: number): AirPurifierModel[] {
  const pool = AIR_PURIFIER_MODELS.filter((m) => {
    const c = effectiveCadr(m);
    return c != null && c >= cadrLow;
  });
  const rank = (list: AirPurifierModel[]) =>
    [...list].sort((a, b) => {
      const ta = computeAirPurifierTco(a).fiveYearCost;
      const tb = computeAirPurifierTco(b).fiveYearCost;
      if (ta != null && tb != null) return ta - tb;
      if (ta != null) return -1;
      if (tb != null) return 1;
      return a.price - b.price;
    });
  if (pool.length > 0) return rank(pool).slice(0, 3);
  const fallback = AIR_PURIFIER_MODELS.filter((m) => {
    const c = effectiveCadr(m);
    return c != null && c >= cadrLow * 0.75;
  });
  return rank(fallback).slice(0, 3);
}

export function getAirPurifierBySlug(slug: string): AirPurifierModel | undefined {
  return AIR_PURIFIER_MODELS.find((m) => m.slug === slug);
}

// ---------------------------------------------------------------------------
// 電暖器型號庫（2026-12-16 查價，~/workspace/jazzhome-models/heater-20261216-brief.md）
// 台灣官方沒有「電暖器每坪幾瓦」的標準公式。計算器用本站假設：
// 建議瓦數＝坪數 × 100–150W（民間常見抓法＋品牌標示坪數反推約 115–167W/坪），
// 頁面明示非官方標準；原廠標示坪數上限是最大值、不是舒適值。
// 陶瓷／碳素／鹵素是暖人不是暖整間，坪數公式主要適用葉片式與對流式。
// 電暖器不在住宅家電汰舊換新補助（只涵蓋 1 級冷氣與冰箱）與貨物稅退稅
// （貨物稅條例第 11-1 條只列冰箱、冷暖氣機、除濕機）範圍：TCO 不扣補助退稅，
// 計售價＋冬季電費，5 年總持有。
// 電費假設：最高瓦數開滿 × 每日 8 小時 × 冬季 90 天 × 4.5 元/度（本站假設，
// 恆溫降載後實際通常較低，頁面明示為開滿上限）。
// ---------------------------------------------------------------------------

export const HEATER_HOURS_PER_DAY = 8;
export const HEATER_WINTER_DAYS = 90;

export type HeaterType = "ceramic" | "convection" | "oil" | "halogen" | "carbon" | "fan";

export const HEATER_TYPE_LABEL: Record<HeaterType, string> = {
  ceramic: "陶瓷式（PTC）",
  convection: "對流式",
  oil: "葉片式（油汀）",
  halogen: "鹵素式",
  carbon: "碳素式",
  fan: "涼暖風扇",
};

export interface HeaterModel {
  slug: string;
  brandName: string;
  series: string;
  tier: ModelTier;
  model: string;
  heaterType: HeaterType;
  wattsMax: number; // 最高瓦數（暖風模式）
  wattsNote: string; // 檔位瓦數標示
  applicablePing: string; // 廠商標示；未標示明寫
  safetyFeatures: string; // 傾倒斷電／過熱保護等（商品頁標示）
  timerNote: string;
  ipRating: string | null; // 防水等級標示；null＝未標示（不要放浴室）
  price: number;
  priceNote: string;
  channel: { platform: AffiliatePlatform; name: string; url: string; affiliateUrl?: string };
  priceCheckedAt: string;
  warranty: string;
  bsmi: string; // 商品檢驗標識字號（商品頁標示）
  pros: string[];
  cons: string[];
  bestFor: string;
  sources: string;
}

export const HEATER_MODELS: HeaterModel[] = [
  {
    slug: "sampo-hx-fr12p",
    brandName: "聲寶",
    series: "PTC 陶瓷定時",
    tier: "entry",
    model: "HX-FR12P",
    heaterType: "ceramic",
    wattsMax: 1200,
    wattsNote: "600W／1200W 二段",
    applicablePing: "廠商未標示適用坪數（陶瓷式是暖人不是暖整間，靠近才有感）",
    safetyFeatures: "傾倒斷電、過熱停止、超溫斷電、電流保護、阻燃材質",
    timerNote: "連續＋3 小時定時",
    ipRating: null,
    price: 1475,
    priceNote: "蝦皮直營券後顯示 $1,440（2027-01-01 查，券低消 $1,500 即享 9 折，單買未達低消、主價未明示待核實，以結帳試算為準）；站內 $1,475 為 2026-12-29 券後顯示價",
    channel: { platform: "shopee", name: "蝦皮直營", url: "https://shopee.tw/product/116309859/51771185204", affiliateUrl: "https://shopee.tw/product/116309859/51771185204" },
    priceCheckedAt: "2026-12-29",
    warranty: "1 年（商品頁標示）",
    bsmi: "R63830",
    pros: ["安全功能標示齊全：傾倒、過熱、超溫、電流保護都有", "600W 低段開一晚 8 小時電費約 $22（開滿估算，4.5 元/度）"],
    cons: ["陶瓷式出風口小、要靠近才有感，不適合暖整間房", "售價為券後價，結帳金額受優惠券門檻影響"],
    bestFor: "書桌下、床邊暖腳邊，小空間短時間用的人",
    sources: "蝦皮直營商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "chimei-ht-crz188",
    brandName: "奇美",
    series: "冷暖兩用 PTC 擺頭陶瓷",
    tier: "entry",
    model: "HT-CRZ188",
    heaterType: "ceramic",
    wattsMax: 1300,
    wattsNote: "850W／1300W，涼冷溫熱 4 段（未逐段標瓦數）",
    applicablePing: "廠商未標示適用坪數（陶瓷式是暖人不是暖整間，靠近才有感）",
    safetyFeatures: "傾倒斷電、超溫斷電、防火材質",
    timerNote: "定時 2／4／8 小時",
    ipRating: null,
    price: 1567,
    priceNote: "蝦皮直營券後顯示 $1,438（券低消 $1,500 即享 9 折，2027-01-01 查；單買未達低消，主價頁面未明示、站內約 $1,567 為 2026-12-26 依券後反推待核實，以結帳試算為準）",
    channel: { platform: "shopee", name: "蝦皮直營", url: "https://shopee.tw/product/116309859/27772116341", affiliateUrl: "https://shopee.tw/product/116309859/27772116341" },
    priceCheckedAt: "2026-12-26",
    warranty: "1 年（商品頁標示）",
    bsmi: "R63298",
    pros: ["冷暖兩用，夏天可當涼風扇用，不用收起來", "定時最長 8 小時，睡前開著不用起來關"],
    cons: ["陶瓷式暖的是人不是整間房，大坪數效果有限", "售價為券後價，結帳金額受優惠券門檻影響"],
    bestFor: "想要一台冬夏都能用、放床邊或書桌旁的人",
    sources: "蝦皮直營商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "heran-hch-10ah011",
    brandName: "禾聯",
    series: "鏡面對流式（浴室／臥室兩用）",
    tier: "main",
    model: "HCH-10AH011",
    heaterType: "convection",
    wattsMax: 1000,
    wattsNote: "1000W，3 模式（未標各模式瓦數）",
    applicablePing: "廠商未標示適用坪數；依本站假設 100–150W/坪，1000W 約對應 7–10 坪（本站估算，非廠商標示）",
    safetyFeatures: "過熱斷電、傾倒斷電",
    timerNote: "24 小時定時",
    ipRating: "IP24",
    price: 2567,
    priceNote: "蝦皮券後顯示 $2,440（券低消 $3,000 即享 9.4 折，2027-01-01 查；單買未達低消，主價頁面未明示、站內約 $2,567 為 2026-12-26 依券後反推待核實，以結帳試算為準）",
    channel: { platform: "shopee", name: "蝦皮官方直營", url: "https://shopee.tw/product/50662979/49417875900", affiliateUrl: "https://shopee.tw/product/50662979/49417875900" },
    priceCheckedAt: "2026-12-26",
    warranty: "1 年公司貨（商品頁標示）",
    bsmi: "R41208",
    pros: ["IP24 防潑水，8 台中唯一標示可進浴室的機種（浴室使用須壁掛 1.8 公尺以上）", "對流式無風扇，靠空氣自然循環暖整間、安靜"],
    cons: ["1000W 上限，超過約 10 坪單台暖不滿整間", "售價為券後價，實際結帳金額依優惠券條件"],
    bestFor: "洗澡前想先暖浴室、或臥室整晚安靜暖房的人",
    sources: "蝦皮官方直營商品頁 2026-12-16 查價；PChome 同型號規格交叉核對",
  },
  {
    slug: "northern-cf1-11",
    brandName: "北方",
    series: "11 葉片恆溫",
    tier: "main",
    model: "CF1-11",
    heaterType: "oil",
    wattsMax: 1500,
    wattsNote: "1500W，3 段（各段瓦數未標示）",
    applicablePing: "約 3–11 坪（廠商標示；上限是最大值、不是舒適值）",
    safetyFeatures: "傾倒斷電、異常高溫斷電",
    timerNote: "恆溫裝置（定時功能未標示）",
    ipRating: null,
    price: 4280,
    priceNote: "蝦皮商城「北方電器-官方旗艦店」原廠直營 $4,280（2026-12-16 查）；各通路報價不同，實際以通路為準",
    channel: { platform: "shopee", name: "蝦皮商城（北方電器-官方旗艦店）", url: "https://shopee.tw/product/537910548/12430691968", affiliateUrl: "https://shopee.tw/product/537910548/12430691968" },
    priceCheckedAt: "2026-12-16",
    warranty: "1 年，官網登錄再延長半年（商品頁標示）",
    bsmi: "R33246",
    pros: ["葉片式安靜均溫、不吹風，適合整晚開", "附烘衣架（使用時與可燃物保持 1 公尺以上，不可烘衣物棉被——消防署提醒，烘衣架用法請依說明書）"],
    cons: ["升溫慢，約 10–20 分鐘才感覺暖；機身重", "1500W 開滿一晚 8 小時電費約 $54（開滿上限，恆溫降載後較低）"],
    bestFor: "臥室整晚暖房、怕吵怕吹風的人",
    sources: "蝦皮商城北方電器-官方旗艦店商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "heran-hoh-15crb6y",
    brandName: "禾聯",
    series: "11 片智能恆溫葉片（附速暖送風機）",
    tier: "main",
    model: "HOH-15CRB6Y",
    heaterType: "oil",
    wattsMax: 1500,
    wattsNote: "1500W（檔位瓦數未標示）",
    applicablePing: "約 3–11 坪（廠商標示；上限是最大值、不是舒適值）",
    safetyFeatures: "傾倒斷電、限溫器過熱保護、UL94V0 阻燃",
    timerNote: "定時功能未標示",
    ipRating: null,
    price: 3990,
    priceNote: "momo 促銷價 $3,990（市售價 $4,990，2026-12-16 查）；各通路報價不同，實際以通路為準",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/14944879" },
    priceCheckedAt: "2026-12-16",
    warranty: "1 年（商品頁標示）",
    bsmi: "R41208",
    pros: ["附速暖送風機，葉片升溫慢的等待時間有熱風先頂著", "同為 11 片 1500W，查價日售價低於北方 CF1-11"],
    cons: ["升溫慢、機身重，房門沒關效果打折", "1500W 開滿一晚 8 小時電費約 $54（開滿上限，恆溫降載後較低）"],
    bestFor: "想要葉片整晚均溫、又不想等它慢慢熱的人",
    sources: "momo 商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "teco-xyfyn1405",
    brandName: "東元",
    series: "14 吋鹵素（遠紅外線鹵素燈管）",
    tier: "entry",
    model: "XYFYN1405",
    heaterType: "halogen",
    wattsMax: 800,
    wattsNote: "450W／800W 二段",
    applicablePing: "廠商未標示適用坪數（鹵素式是照人取暖，半局部範圍）",
    safetyFeatures: "過熱停止、超溫斷電、傾倒斷電、防燃、植絨前網",
    timerNote: "定時最長 3 小時",
    ipRating: null,
    price: 1750,
    priceNote: "蝦皮東元家電館 2027-01-01 查仍顯示銷售一空（頁面標價 $2,038）；$1,750 為 2026-12-26 最後可購查價，下單前先確認是否補貨",
    channel: { platform: "shopee", name: "蝦皮商城（東元家電館）", url: "https://shopee.tw/product/98281446/41727569409", affiliateUrl: "https://shopee.tw/product/98281446/41727569409" },
    priceCheckedAt: "2027-01-01",
    warranty: "12 個月（商品頁標示）",
    bsmi: "R63830",
    pros: ["開機馬上照到熱，不用等升溫", "450W 低段開一晚 8 小時電費約 $16（開滿估算，4.5 元/度）"],
    cons: ["鹵素燈管會發亮，睡覺開著可能影響睡眠；不能近距離照射", "暖的是照到的範圍，不是整間房"],
    bestFor: "客廳看電視、書房久坐，短時間照人取暖的人",
    sources: "蝦皮商城東元家電館商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "sampo-hx-fh14c",
    brandName: "聲寶",
    series: "14 吋負離子遠紅外線碳素",
    tier: "main",
    model: "HX-FH14C",
    heaterType: "carbon",
    wattsMax: 800,
    wattsNote: "弱 350W／強 800W",
    applicablePing: "廠商未標示適用坪數（碳素式是照人取暖，半局部範圍）",
    safetyFeatures: "傾倒斷電、過熱停止、超溫斷電、電流保護、植絨防燙、阻燃",
    timerNote: "連續＋3 小時定時",
    ipRating: null,
    price: 2488,
    priceNote: "momo 促銷價 $2,488（市售價 $2,990，2026-12-18 查；頁面另有限時折後價 $2,239，滿 1 件享 9 折，站內以促銷價為準）；各通路報價不同，實際以通路為準",
    channel: { platform: "momo", name: "momo 購物網", url: "https://www.momoshop.com.tw/product/10610630" },
    priceCheckedAt: "2026-12-18",
    warranty: "1 年（商品頁標示）",
    bsmi: "R63830",
    pros: ["弱段 350W，開一晚 8 小時電費約 $13（開滿估算，4.5 元/度）", "安全功能標示齊全，植絨前網防燙"],
    cons: ["暖的是照到的範圍，不是整間房；不能近距離照射", "定時最長 3 小時，整晚開要手動重設"],
    bestFor: "久坐書桌、沙發旁低瓦數長時間照人取暖的人",
    sources: "momo 商品頁 2026-12-16 查價與規格標示",
  },
  {
    slug: "dyson-hf1-am15",
    brandName: "Dyson",
    series: "Hot+Cool 無葉涼暖風扇",
    tier: "flagship",
    model: "HF1 AM15",
    heaterType: "fan",
    wattsMax: 1200,
    wattsNote: "暖風 1200W／涼風 <30W，風速 10 段",
    applicablePing: "廠商未標示適用坪數（官方僅提 35m³ 房間暖房測試）",
    safetyFeatures: "翻倒自動關機、兒童安全鎖、無外露加熱元件",
    timerNote: "定時關機",
    ipRating: null,
    price: 15900,
    priceNote: "蝦皮售價 $15,900（原價 $19,900，2026-12-30 查；券為低消 $10,000 現折 $588，12-26 查到的回饋 5% 蝦幣已不見）",
    channel: { platform: "shopee", name: "蝦皮商城（dyson 恆隆行官方旗艦館）", url: "https://shopee.tw/product/31171487/51750836529", affiliateUrl: "https://shopee.tw/product/31171487/51750836529" },
    priceCheckedAt: "2026-12-30",
    warranty: "2 年（商品頁標示）",
    bsmi: "R31692",
    pros: ["無外露加熱元件，家裡有小孩相對安心；涼暖兩用全年可用", "保固 2 年，為 8 台最長"],
    cons: ["售價為 8 台最高，暖房瓦數 1200W 並不比葉片式大", "廠商未標示適用坪數，暖整間效果請依本站瓦數假設對照"],
    bestFor: "預算充足、重視安全設計與涼暖兩用的人",
    sources: "蝦皮 dyson 恆隆行官方旗艦館與 Dyson 台灣官方商城 2026-12-16 查價",
  },
];

export interface HeaterTco {
  price: number;
  annualKwh: number;
  annualElecCost: number;
  fiveYearCost: number;
}

/** 冬季電費估算：最高瓦數開滿 × 每日 8 小時 × 冬季 90 天（本站假設，開滿上限）。 */
export function computeHeaterTco(m: HeaterModel): HeaterTco {
  const annualKwh = Math.round((m.wattsMax / 1000) * HEATER_HOURS_PER_DAY * HEATER_WINTER_DAYS);
  const annualElecCost = Math.round(annualKwh * ELECTRICITY_RATE);
  return {
    price: m.price,
    annualKwh,
    annualElecCost,
    fiveYearCost: m.price + annualElecCost * 5,
  };
}

export type HeaterScenario = "room" | "person" | "bathroom";

/**
 * 依情境推薦：暖整間優先葉片／對流（瓦數達建議下限、5 年總花費低者優先）；
 * 暖人就好挑陶瓷／鹵素／碳素／涼暖風扇；浴室用只挑有防水等級標示的。
 * 最多 3 台。
 */
export function recommendHeaterModels(wattsLow: number, scenario: HeaterScenario): HeaterModel[] {
  const rank = (list: HeaterModel[]) =>
    [...list].sort((a, b) => computeHeaterTco(a).fiveYearCost - computeHeaterTco(b).fiveYearCost);
  if (scenario === "bathroom") {
    return rank(HEATER_MODELS.filter((m) => m.ipRating != null)).slice(0, 3);
  }
  if (scenario === "person") {
    return rank(
      HEATER_MODELS.filter((m) =>
        ["ceramic", "halogen", "carbon", "fan"].includes(m.heaterType),
      ),
    ).slice(0, 3);
  }
  const roomTypes: HeaterType[] = ["oil", "convection"];
  const pool = HEATER_MODELS.filter(
    (m) => roomTypes.includes(m.heaterType) && m.wattsMax >= wattsLow,
  );
  if (pool.length > 0) return rank(pool).slice(0, 3);
  const fallback = HEATER_MODELS.filter(
    (m) => roomTypes.includes(m.heaterType) && m.wattsMax >= wattsLow * 0.75,
  );
  return rank(fallback).slice(0, 3);
}

export function getHeaterBySlug(slug: string): HeaterModel | undefined {
  return HEATER_MODELS.find((m) => m.slug === slug);
}
