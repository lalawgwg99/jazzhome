import type { CategorySlug } from "./categories";
import { COMBINED_SUBSIDY_MAX, formatTwd } from "./site-data";

export interface Tool {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: CategorySlug;
  icon: string;
  badge?: string;
  summary: string;
}

export const tools: Tool[] = [
  {
    slug: "ac-calculator",
    name: "冷氣坪數與噸數計算器",
    shortName: "冷氣噸數",
    description: `輸入房間幾坪、會不會西曬或頂樓，算出該買多大的冷氣（kW 是冷氣大小的單位，數字越大吹的坪數越多），順便算補助加退稅能領回多少，最高 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元。`,
    category: "air-conditioner",
    icon: "❄️",
    badge: "熱門工具",
    summary: "幾坪買多大＋能領多少補助",
  },
  {
    slug: "ac-install-checklist",
    name: "冷氣安裝與加價檢核表",
    shortName: "安裝檢核",
    description: "裝冷氣前先看這張表：銅管太長、洗洞、鐵架這些常被另外收錢的項目，行情大概多少，施工當天逐項對。",
    category: "air-conditioner",
    icon: "🔧",
    badge: "裝機前先看",
    summary: "常加收的項目＋行情對照",
  },
  {
    slug: "ac-install-cost-estimator",
    name: "冷氣安裝加價預判器",
    shortName: "安裝加價",
    description: "先把你家現場條件填進去：銅管多長、要不要鐵架和洗洞。算出裝機那天大概會被多收多少，心裡先有個底。",
    category: "air-conditioner",
    icon: "🧾",
    badge: "先估再裝",
    summary: "填現場條件，估多收金額",
  },
  {
    slug: "ac-brand-matrix",
    name: "台灣十大冷氣品牌與型態選型庫",
    shortName: "品牌型態",
    description: "大金、國際牌、日立等 10 個品牌攤開來比：分離式還是窗型、保固幾年、省不省電（CSPF 數字越高越省電）。",
    category: "air-conditioner",
    icon: "🏷️",
    badge: "10大品牌",
    summary: "10 品牌規格與保固對照",
  },
  {
    slug: "refrigerator-calculator",
    name: "冰箱容量與格局試算器",
    shortName: "冰箱容量",
    description: "幾個人住、常不常去好市多囤貨、廚房留了多寬，算出冰箱要買幾公升，還有搬進門要注意什麼。",
    category: "refrigerator",
    icon: "🧊",
    badge: "囤貨族先看",
    summary: "人數與囤貨量換算公升數",
  },
  {
    slug: "washing-machine-calculator",
    name: "洗衣機容量與選型決策器",
    shortName: "洗衣機決策",
    description: "幾個人洗、常不常洗被單、陽台通不通風，算出要買幾公斤，再幫你看直立式和洗脫烘哪種適合你家。",
    category: "washing-machine",
    icon: "🫧",
    badge: "先算公斤數",
    summary: "公斤數＋直立或洗脫烘",
  },
  {
    slug: "tv-distance",
    name: "電視觀看距離與尺寸計算器",
    shortName: "電視距離",
    description: "量一下沙發到電視牆幾公尺，算出買幾吋看起來剛好，不會太小看不清字幕，也不會大到要轉頭。",
    category: "tv",
    icon: "📺",
    summary: "沙發距離換算電視吋數",
  },
  {
    slug: "dehumidifier-calculator",
    name: "除濕機坪數與公升數試算器",
    shortName: "除濕機公升數",
    description: "房間幾坪、潮不潮濕，算出除濕機要買每天幾公升的。2026 年能效分級換新制，買之前先確認等級，退稅才不會算錯。",
    category: "dehumidifier",
    icon: "💧",
    badge: "2026 新制",
    summary: "坪數換算公升數＋新制等級",
  },
  {
    slug: "air-purifier-calculator",
    name: "空氣清淨機坪數與 CADR 試算器",
    shortName: "清淨機 CADR",
    description: "房間幾坪、家裡有沒有人過敏或養寵物，算出清淨機要多強（CADR 是每小時能處理多少空氣，數字越大越強），再算濾網每年要花多少。清淨機沒有補助也沒有退稅。",
    category: "air-purifier",
    icon: "🌬️",
    summary: "坪數換算強度＋濾網花費",
  },
  {
    slug: "heater-calculator",
    name: "電暖器坪數與瓦數試算器",
    shortName: "電暖器瓦數",
    description: "房間幾坪、要暖整間還是暖人就好，算出電暖器要買幾瓦、一晚電費多少。電暖器沒有補助也沒有退稅。",
    category: "heater",
    icon: "🔥",
    badge: "新上線",
    summary: "坪數換算瓦數＋一晚電費",
  },
  {
    slug: "ac-not-cooling-check",
    name: "冷氣有風不冷自我檢測",
    shortName: "冷氣不冷檢測",
    description: "冷氣有風卻不冷，先別急著叫修。3 分鐘查模式溫度、濾網、室外機遮擋與運轉，分出自己處理、先觀察、停手叫師傅，最後產生一頁摘要傳給師傅。",
    category: "air-conditioner",
    icon: "🩺",
    badge: "壞了先查",
    summary: "有風不冷先自己查 6 步",
  },
  {
    slug: "repair-or-replace",
    name: "家電修還是換決策器",
    shortName: "修還是換",
    description: "家電壞了先別急著換新的。把用了幾年、修理要多少錢、新機多少錢填進去，看這次修理划不划算。",
    category: "air-conditioner",
    icon: "🛠️",
    badge: "壞了先算",
    summary: "修理費和新機價一起算",
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: CategorySlug): Tool[] {
  return tools.filter((t) => t.category === category);
}
