import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Footer, Header } from "@/components/Layout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
});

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
        {/* Affiliates.One Home365 頻道驗證＋Ad Link：單一 inline script 保證設定先定義、再載入 Ad Link 程式（React 提升外部 script 會打亂順序，導致回報失敗） */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var ConverlyCustomData = {channelId: null};(function(){var s=document.createElement("script");s.async=true;s.defer=true;s.src="https://cdn.adotone.com/production/adlinks/4ea56ffe4bad67dafd901913775122aea1146c6fa54272db72d29a95b0e9190f.js";document.head.appendChild(s);})();`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-[#FAF9F8] text-[#111111] antialiased selection:bg-[#A67C52]/20 selection:text-[#A67C52]">
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
