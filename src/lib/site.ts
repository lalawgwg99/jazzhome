export const siteConfig = {
  name: "Home365 家電研究室",
  tagline: "買家電，先算清楚。",
  description:
    "冷氣、冰箱、洗衣機、電視、除濕機選購計算器與型號庫：坪數噸數、補助退稅、安裝加價、總持有成本一次算清。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jazzhome.pages.dev",
  locale: "zh-TW",
  author: "Home365 家電研究室",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-C6ERB7BXRR",
} as const;
