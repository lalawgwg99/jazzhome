import { COMBINED_SUBSIDY_MAX, formatTwd } from "./site-data";

export type CategorySlug = "air-conditioner" | "refrigerator" | "washing-machine" | "tv" | "cleaning" | "dehumidifier" | "air-purifier" | "heater";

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
    description: "幾坪買多大、西曬頂樓要買大一點、安裝可能另外收什麼錢、2026 補助能領多少",
    icon: "❄️",
    keywords: ["變頻冷氣", "冷氣坪數", "冷氣推薦", "分離式冷氣", "冷氣噸數", "冷氣安裝", "冷氣補助2026"],
    hubIntro:
      "買冷氣最怕兩件事：買太小吹不涼、裝機那天才發現要另外付一堆錢。這裡先算你家幾坪該買多大，再把安裝可能另外收的項目和補助一次看清楚。",
    highlights: ["幾坪買多大，西曬、頂樓要買大一點", `2026 補助加退稅最高領回 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元`, "安裝可能另外收的項目，行情僅供參考"],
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
    description: "幾個人住要買幾公升、好市多囤貨怎麼算、門寬搬不搬得進去",
    icon: "🧊",
    keywords: ["冰箱推薦", "冰箱容量", "好市多冰箱", "對開冰箱", "日系多門", "變頻冰箱", "冰箱退稅"],
    hubIntro:
      "冰箱買太小，囤貨塞不下；買太大，門口搬不進去。先依人數和採買習慣算公升數，再量門寬，最後才挑門型。",
    highlights: ["人數與囤貨量換算公升數", "多門、對開、雙門差在哪", "下單前先量電梯和大門"],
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
    description: "要買幾公斤、直立式還是滾筒洗脫烘、陽台放不放得下",
    icon: "🫧",
    keywords: ["洗衣機推薦", "滾筒洗衣機", "直立洗衣機", "洗脫烘一體", "熱泵乾衣機", "洗衣機容量"],
    hubIntro:
      "洗衣機先看你家陽台放不放得下、幾個人洗，再決定直立式還是滾筒洗脫烘。烘乾容量通常只有洗衣量的六成，這點最容易買錯。",
    highlights: ["人數與被單換算公斤數", "洗脫烘烘不乾的常見原因", "買之前先量陽台和排水"],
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
    description: "沙發離牆幾公尺買幾吋、壁掛還是放櫃子、面板是什麼",
    icon: "📺",
    keywords: ["電視推薦", "65吋電視", "75吋電視", "OLED電視", "Mini-LED", "電視觀看距離"],
    hubIntro:
      "電視買太大頭暈、太小字幕看不清。先量沙發到電視牆的距離算吋數，再決定壁掛還是放電視櫃，面板最後挑。",
    highlights: ["沙發距離換算電視吋數", "客廳亮不亮，決定面板（螢幕種類）怎麼挑", "壁掛前先確認牆面和防傾倒"],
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
    description: "掃地機器人怎麼選：吸力夠不夠、怎麼拖地、基座要不要自己清",
    icon: "🧹",
    keywords: ["掃地機器人推薦", "掃地機器人吸力", "Dreame 追覓", "掃拖機器人", "洗地機"],
    hubIntro:
      "掃地機器人先看吸力夠不夠（Pa 是吸力單位，數字越大吸力越強）、怎麼拖地、基座（充電和清洗的底座）要不要自己清，再看會不會卡在家具下面。買之前先量沙發和床底高度。",
    highlights: ["吸力（Pa）數字越大越強，不要只比數字", "拖地三種做法：拖布、滾筒、履帶", "基座能不能自己洗拖布、會不會卡住"],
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
    description: "幾坪要買每天幾公升、2026 新制等級怎麼看、退稅能退多少",
    icon: "💧",
    keywords: ["除濕機推薦", "除濕機坪數", "除濕機退稅", "除濕機一級能效", "除濕機公升數", "除濕機 2026 新制"],
    hubIntro:
      "除濕機先算房間幾坪、要買每天幾公升的，再看省不省電（EF 數字越高越省電）。2026 年能效分級換新制，舊制 1 級的機種放新制可能只剩 3 級，退稅就沒了，買之前先確認。",
    highlights: ["坪數換算每天要除幾公升", "2026 新制：舊 1 級可能變 3 級", "退稅 $500–$1,200（限 1–2 級）"],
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
    description: "幾坪要多強、濾網每年花多少、放臥室吵不吵",
    icon: "🌬️",
    keywords: ["空氣清淨機推薦", "空氣清淨機坪數", "CADR", "空氣清淨機濾網", "HEPA 清淨機", "寵物空氣清淨機"],
    hubIntro:
      "空氣清淨機先算房間幾坪、需要多強（CADR 是每小時能處理多少空氣，數字越大越強），再看濾網幾年換一次、換一次多少錢。售價只是入手價，濾網才是每年固定支出。清淨機沒有補助也沒有退稅，預算不要把補助算進去。",
    highlights: ["坪數換算需要的強度（CADR）", "濾網每年花多少先算", "無補助無退稅，5 年總花費先看"],
    theme: {
      primary: "#A67C52",
      bgLight: "bg-[#FAF9F8]",
      borderLight: "border-[#A67C52]/30",
      badgeText: "text-[#8C6438]",
      hoverGlow: "shadow-2xs",
    },
  },
  {
    slug: "heater",
    iconImage: "/images/categories/heater.webp",
    name: "電暖器",
    shortName: "電暖器",
    description: "幾坪要幾瓦、陶瓷葉片碳素差在哪、一晚電費多少",
    icon: "🔥",
    keywords: ["電暖器推薦", "電暖器坪數", "電暖器瓦數", "葉片式電暖器", "陶瓷電暖器", "浴室電暖器", "電暖器電費"],
    hubIntro:
      "電暖器先分清楚你要暖整間房、還是暖人就好：暖整間看葉片式和對流式，瓦數抓坪數 × 100–150W（本站假設，台灣沒有官方公式）；暖人就好，陶瓷和碳素靠近照就夠。電暖器沒有補助也沒有退稅，預算不要把補助算進去。",
    highlights: ["幾坪要幾瓦（本站假設 100–150W/坪）", "暖整間與暖人，類型先分清楚", "無補助無退稅，一晚電費先算"],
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
