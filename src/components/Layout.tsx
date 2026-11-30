"use client";

import Link from "next/link";
import { useState } from "react";
import { lineUrl } from "@/lib/monetization";
import { SCRAP_SUBSIDY, TAX_REFUND, formatTwd } from "@/lib/site-data";
import { BrandLogo } from "@/components/Icons";

const NAV_ITEMS = [
  { href: "/topics/air-conditioner", label: "冷氣空調" },
  { href: "/topics/refrigerator", label: "電冰箱" },
  { href: "/topics/washing-machine", label: "洗衣機" },
  { href: "/topics/tv", label: "智慧電視" },
  { href: "/tools", label: "選購計算器" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-[#FAF9F8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand - Luxury Monogram & Typography */}
        <Link
          href="/"
          className="flex items-center gap-3 group transition-opacity hover:opacity-85"
        >
          <BrandLogo size={32} className="shadow-2xs rounded-lg transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-[0.14em] text-[#111111] uppercase font-sans leading-none">
              JAZZHOME
            </span>
            <span className="text-xs font-medium tracking-wider text-[#A67C52] uppercase mt-0.5">
              台灣家電生活決策手帳
            </span>
          </div>
        </Link>

        {/* Desktop Category Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="skm-btn rounded-md px-3.5 py-2 text-sm font-medium text-[#444444] hover:bg-black/[0.04] hover:text-[#111111] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right VIP Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="skm-btn inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-medium text-[#D4AF37] border border-[#A67C52]/40 shadow-xs hover:bg-black whitespace-nowrap"
          >
            <span className="sm:hidden">LINE 審圖</span>
            <span className="hidden sm:inline">LINE 免費審圖諮詢</span>
            <span className="font-mono text-xs text-[#D4AF37]">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-black/[0.1] md:hidden text-sm text-[#111111]"
            aria-label="開啟選單"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-black/[0.08] bg-[#FAF9F8] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-[#111111] hover:bg-black/[0.04]"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#A67C52]">›</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#FAF9F8] text-[#555555] text-sm">
      {/* Official Data Transparency Sources */}
      <div className="border-b border-black/[0.06] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="text-[#A67C52] text-sm">✦</span>
            <p className="font-mono text-xs font-bold text-[#111111] tracking-wider">
              官方依據 · 主管機關法規來源
            </p>
          </div>
          <p className="mt-1 text-base text-[#555555]">
            全站冷房算式、CSPF 能效等級與補助金額，均對照中華民國主管機關當年度最新法規與官方公告：
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <div className="rounded-lg bg-white p-3.5 border border-black/[0.06] shadow-2xs">
              <p className="font-bold text-[#111111]">{SCRAP_SUBSIDY.officialName}</p>
              <p className="text-[#555555] mt-1 font-sans">住宅家電汰舊換新節能補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元</p>
            </div>
            <div className="rounded-lg bg-white p-3.5 border border-black/[0.06] shadow-2xs">
              <p className="font-bold text-[#111111]">{TAX_REFUND.officialName}</p>
              <p className="text-[#555555] mt-1 font-sans">貨物稅條例第11條之1節能電器退稅 (${formatTwd(TAX_REFUND.minAmount)}~${formatTwd(TAX_REFUND.maxAmount)}，依機種與級距而定)</p>
            </div>
            <div className="rounded-lg bg-white p-3.5 border border-black/[0.06] shadow-2xs">
              <p className="font-bold text-[#111111]">經濟部標準檢驗局</p>
              <p className="text-[#555555] mt-1 font-sans">CNS 14409 冷氣機 CSPF 能源效率等級標準</p>
            </div>
            <div className="rounded-lg bg-white p-3.5 border border-black/[0.06] shadow-2xs">
              <p className="font-bold text-[#111111]">各大品牌 2026 原廠手冊</p>
              <p className="text-[#555555] mt-1 font-sans">大金、國際、日立、三菱等最新型錄規格</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright & Links */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandLogo size={28} />
          <div>
            <p className="font-extrabold text-[#111111] text-base tracking-wider uppercase font-sans">
              JAZZHOME 台灣家電生活決策手帳
            </p>
            <p className="mt-0.5 text-xs text-[#777777]">
              © {new Date().getFullYear()} JazzHome. 台灣家電選購與施工避坑決策手帳。
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/tools" className="hover:text-[#111111] transition-colors">
            選購計算器
          </Link>
          <Link href="/topics/air-conditioner" className="hover:text-[#111111] transition-colors">
            冷氣空調
          </Link>
          <Link href="/topics/refrigerator" className="hover:text-[#111111] transition-colors">
            電冰箱
          </Link>
          <Link href="/topics/washing-machine" className="hover:text-[#111111] transition-colors">
            洗衣機
          </Link>
          <Link href="/topics/tv" className="hover:text-[#111111] transition-colors">
            智慧電視
          </Link>
          <Link href="/changelog" className="hover:text-[#111111] transition-colors">
            核實紀錄
          </Link>
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] transition-colors font-medium text-[#A67C52]"
          >
            LINE 免費審圖諮詢 ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
