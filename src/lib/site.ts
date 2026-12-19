export const siteConfig = {
  name: "Home365 家電研究室",
  tagline: "買家電，先算清楚。",
  description:
    "買冷氣、冰箱、洗衣機、電視、除濕機、空氣清淨機之前，先算坪數、補助、安裝加價和往後幾年的電費，算清楚再下單。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://home365.taicalc.com",
  locale: "zh-TW",
  author: "Home365 家電研究室",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-C6ERB7BXRR",
} as const;
