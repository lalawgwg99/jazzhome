import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Footer, Header } from "@/components/Layout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  ...buildMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
  }),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant-TW" className="h-full scroll-smooth">
      <head>
        {/* 襯線標題字（B 版編輯雜誌首頁用）：next/font 不支援繁中子集，改用 Google Fonts 直連；載不到時退回系統宋體 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-[#FAF9F8] text-[#111111] antialiased selection:bg-[#A67C52]/20 selection:text-[#A67C52]">
        {/* Cloudflare Web Analytics：2026-12-16 於 Pages 專案後台啟用自動注入（beacon 由邊緣注入，code 內不需手動埋 snippet）；與 GA 並行，CF 看真人量、GA 看行為 */}
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Affiliates.One Home365 頻道驗證＋Ad Link：與 TaiCalc 已驗證通過的作法一致，原始代碼置於 </body> 之前（inline 設定在前、外部 script 在後，順序不被 React 提升打亂） */}
        <div
          dangerouslySetInnerHTML={{
            __html: `<script>var ConverlyCustomData = {channelId: null};</script><script async defer src="https://cdn.adotone.com/production/adlinks/4ea56ffe4bad67dafd901913775122aea1146c6fa54272db72d29a95b0e9190f.js"></script>`,
          }}
        />
      </body>
    </html>
  );
}
