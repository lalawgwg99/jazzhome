import { COMBINED_SUBSIDY_MAX, formatTwd } from "./site-data";

export type CategorySlug = "air-conditioner" | "refrigerator" | "washing-machine" | "tv" | "cleaning" | "dehumidifier" | "air-purifier";

export interface CategoryTheme {
  primary: string;
  bgLight: string;
  borderLight: string;
  badgeText: string;
  hoverGlow: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  iconImage: string;
  keywords: string[];
  hubIntro: string;
  highlights: string[];
  theme: CategoryTheme;
}

export const categories: Category[] = [
  {
    slug: "air-conditioner",
    iconImage: "/images/categories/air-conditioner.webp",
    name: "冷氣空調",
    shortName: "冷氣",
    description: "變頻冷氣選購、坪數噸數計算、施工注意事項與 2026 節能補助退稅",
    icon: "❄️",
    keywords: ["變頻冷氣", "冷氣坪數", "冷氣推薦", "分離式冷氣", "冷氣噸數", "冷氣安裝", "冷氣補助2026"],
    hubIntro:
      "從坪數噸數計算、西曬頂樓加成，到室外機散熱與排水防漏，幫你選對冷氣噸數，吹得涼爽又極度省電。",
    highlights: ["室內實坪 × 環境熱源加成", `2026 補助退稅最高 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元`, "室外機散熱與加價注意事項"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "refrigerator",
    iconImage: "/images/categories/refrigerator.webp",
    name: "電冰箱",
    shortName: "冰箱",
    description: "家庭人數容量換算、好市多大冷凍挑選、日系多門 vs 對開優劣",
    icon: "🧊",
    keywords: ["冰箱推薦", "冰箱容量", "好市多冰箱", "對開冰箱", "日系多門", "變頻冰箱", "冰箱退稅"],
    hubIntro:
      "依同住人數與好市多囤貨習慣計算公升數，比較日系多門、法式對開與上下雙門優劣，避開廚房門寬與散熱死角。",
    highlights: ["好市多大冷凍室容量換算", "日系多門 vs 法式對開對決", "大門與電梯進門尺寸檢核"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "washing-machine",
    iconImage: "/images/categories/washing-machine.webp",
    name: "洗衣機",
    shortName: "洗衣機",
    description: "滾筒 vs 直立式全方位對比、洗脫烘決策、被單公斤數推薦",
    icon: "🫧",
    keywords: ["洗衣機推薦", "滾筒洗衣機", "直立洗衣機", "洗脫烘一體", "熱泵乾衣機", "洗衣機容量"],
    hubIntro:
      "滾筒還是直立？洗脫烘還是獨立乾衣機？從洗淨力、衣物保護、用水量到陽台空間限制，一次搞懂洗衣機選購。",
    highlights: ["同住人數與床包公斤數試算", "洗脫烘 vs 熱泵乾衣實務分析", "陽台排水與水電規格注意事項"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "tv",
    iconImage: "/images/categories/tv.webp",
    name: "智慧電視",
    shortName: "電視",
    description: "客廳觀看距離與 4K 黃金吋數、OLED / Mini-LED 面板選購全指南",
    icon: "📺",
    keywords: ["電視推薦", "65吋電視", "75吋電視", "OLED電視", "Mini-LED", "電視觀看距離"],
    hubIntro:
      "依沙發與電視牆距離科學計算最佳吋數，解析 OLED 極致純黑與 Mini-LED 高亮度抗反光差異，打造零疲勞觀影體驗。",
    highlights: ["THX 4K 劇院沉浸視野試算", "OLED vs Mini-LED 客廳採光選型", "壁掛 vs 電視櫃安裝注意事項"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "cleaning",
    iconImage: "/images/categories/cleaning.webp",
    name: "智慧清潔",
    shortName: "清潔",
    description: "掃地機器人選購、吸力與拖地方式、基座與避障一次看懂",
    icon: "🧹",
    keywords: ["掃地機器人推薦", "掃地機器人吸力", "Dreame 追覓", "掃拖機器人", "洗地機"],
    hubIntro:
      "掃地機器人先看吸力、拖地方式與基座，再看避障與越障：價格以通路為準，買前先對照自家地板與家具高度。",
    highlights: ["吸力 Pa 怎麼讀、不要只比數字", "拖地三種做法：拖布、滾筒、履帶", "基座自清潔與避障越障一次看懂"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "dehumidifier",
    iconImage: "/images/categories/dehumidifier.webp",
    name: "除濕機",
    shortName: "除濕機",
    description: "坪數對公升數計算、2026 新制能效分級、貨物稅退稅一次算清",
    icon: "💧",
    keywords: ["除濕機推薦", "除濕機坪數", "除濕機退稅", "除濕機一級能效", "除濕機公升數", "除濕機 2026 新制"],
    hubIntro:
      "除濕機先算坪數要幾公升，再看 EF 值與 2026 新制分級：同一台機身，舊制 1 級放新制可能只剩 3 級、退稅直接歸零。容量、等級、退稅與年電費一次算清再買。",
    highlights: ["坪數 × 3.3 × 0.24＝每日除濕公升數（能源署公式）", "2026 新制分級：舊 1 級可能變新制 3 級", "貨物稅退稅 $500–$1,200（限 1–2 級新機）"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "air-purifier",
    iconImage: "/images/categories/air-purifier.webp",
    name: "空氣清淨機",
    shortName: "清淨機",
    description: "坪數對 CADR 計算、濾網更換成本、噪音與擺放一次算清",
    icon: "🌬️",
    keywords: ["空氣清淨機推薦", "空氣清淨機坪數", "CADR", "空氣清淨機濾網", "HEPA 清淨機", "寵物空氣清淨機"],
    hubIntro:
      "空氣清淨機先算坪數需要多少 CADR，再看濾網幾年換一次、換一次多少錢：售價只是入手價，濾網與電費才是每年固定支出。空氣清淨機不在汰舊換新補助與貨物稅退稅範圍，預算不要把補助算進去。",
    highlights: ["坪數 × 換氣次數＝建議 CADR（算式公開）", "濾網年成本先算：濾網價 ÷ 更換年數", "無補助、無退稅，5 年總持有成本一次算清"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
];


export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
