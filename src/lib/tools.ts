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
    description: `輸入房間實坪或長寬公尺、頂樓西曬加成，試算建議 kW 與 2026 補助退稅（汰舊＋退稅最高 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元，須舊機回收）。`,
    category: "air-conditioner",
    icon: "❄️",
    badge: "熱門工具",
    summary: "實坪/公尺換算 × 熱源加成 × 補助試算",
  },
  {
    slug: "ac-install-checklist",
    name: "冷氣安裝與加價檢核表",
    shortName: "安裝檢核",
    description: "施工檢核清單 + 常見安裝加價項目行情參考（銅管超長/洗洞/鐵架），實際以現場報價為準。",
    category: "air-conditioner",
    icon: "🔧",
    badge: "必備行情",
    summary: "10大查核 × 現場加價行情表",
  },
  {
    slug: "ac-install-cost-estimator",
    name: "冷氣安裝加價預判器",
    shortName: "安裝加價",
    description: "輸入冷氣大小與現場條件（銅管長度、鐵架、洗洞、拆舊機），算出裝機當天師傅可能加收的總區間，逐項行情公開。",
    category: "air-conditioner",
    icon: "🧾",
    badge: "防加價",
    summary: "現場條件 × 安裝行情 = 加價總區間",
  },
  {
    slug: "ac-brand-matrix",
    name: "台灣十大冷氣品牌與型態選型庫",
    shortName: "品牌型態",
    description: "大金、國際、日立、富士通、LG、禾聯、東元、聲寶、三菱重工、奇美 10 大品牌分離式與窗型深度對照。",
    category: "air-conditioner",
    icon: "🏷️",
    badge: "10大品牌",
    summary: "分離式 vs 窗型 × 10大品牌規格速查",
  },
  {
    slug: "refrigerator-calculator",
    name: "冰箱容量與格局試算器",
    shortName: "冰箱容量",
    description: "依同住人數、好市多 Costco 大採購囤貨、廚房預留寬度，計算公升數與進門通道注意事項。",
    category: "refrigerator",
    icon: "🧊",
    badge: "好市多必備",
    summary: "人口數 × Costco大冷凍 × 搬運動線",
  },
  {
    slug: "washing-machine-calculator",
    name: "洗衣機容量與選型決策器",
    shortName: "洗衣機決策",
    description: "依家庭人數、被單清洗頻率、陽台通風環境，評估建議公斤數（kg）及直立變頻 vs 滾筒洗脫烘選擇。",
    category: "washing-machine",
    icon: "🫧",
    badge: "公斤數試算",
    summary: "洗量公斤數 × 洗脫烘 vs 直立式",
  },
  {
    slug: "tv-distance",
    name: "電視觀看距離與尺寸計算器",
    shortName: "電視距離",
    description: "依客廳沙發深度或預計購買尺寸，計算 4K UHD 最佳沈浸觀賞距離（40° 視野）與日常視角範圍。",
    category: "tv",
    icon: "📺",
    summary: "客廳深度與 4K 最佳吋數對照",
  },
  {
    slug: "dehumidifier-calculator",
    name: "除濕機坪數與公升數試算器",
    shortName: "除濕機公升數",
    description: "依房間坪數與潮濕環境（一般／一樓頂樓地下室／常室內晾衣），用能源署公式算建議公升數，再對 2026 新制能效分級與貨物稅退稅。",
    category: "dehumidifier",
    icon: "💧",
    badge: "2026 新制",
    summary: "坪數 × 3.3 × 0.24 × 新制分級 × 退稅試算",
  },
  {
    slug: "air-purifier-calculator",
    name: "空氣清淨機坪數與 CADR 試算器",
    shortName: "清淨機 CADR",
    description: "依房間坪數與需求（一般／過敏／寵物），用換氣次數算建議 CADR 區間，再對濾網年成本與 5 年總持有成本。空氣清淨機無補助、無退稅。",
    category: "air-purifier",
    icon: "🌬️",
    badge: "新品類",
    summary: "坪數 × 換氣次數 × 濾網年成本",
  },
  {
    slug: "repair-or-replace",
    name: "家電修還是換決策器",
    shortName: "修還是換",
    description: "輸入家電種類、已使用年數、維修報價與同級新機價格，用維修費占比與參考使用年限評估傾向維修或更換。",
    category: "air-conditioner",
    icon: "🛠️",
    badge: "新工具",
    summary: "維修費占比 × 參考年限 = 修換傾向",
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: CategorySlug): Tool[] {
  return tools.filter((t) => t.category === category);
}
