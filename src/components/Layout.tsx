"use client";

import Link from "next/link";
import { useState } from "react";
import { SCRAP_SUBSIDY, TAX_REFUND, formatTwd } from "@/lib/site-data";
import { BrandLogo } from "@/components/Icons";

const NAV_ITEMS = [
  { href: "/topics/air-conditioner", label: "冷氣" },
  { href: "/topics/refrigerator", label: "冰箱" },
  { href: "/topics/washing-machine", label: "洗衣機" },
  { href: "/topics/tv", label: "電視" },
  { href: "/tools", label: "計算器" },
  { href: "/models", label: "型號庫" },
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
              HOME365
            </span>
            <span className="text-xs font-medium tracking-wider text-[#A67C52] uppercase mt-0.5">
              買家電，先算清楚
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
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] md:hidden text-base text-[#111111]"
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
              數字從哪裡來
            </p>
          </div>
          <p className="mt-1 text-base text-[#555555]">
            站上的算式、省電分數（CSPF，數字越高越省電）和補助金額，都是對照政府公告與官方規定寫的：
          </p>

          <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-t border-black/[0.08] pt-4">
              <p className="font-bold text-[#111111]">{SCRAP_SUBSIDY.officialName}</p>
              <p className="text-[#555555] mt-1 font-sans">換 1 級冷氣、冰箱，舊機回收，補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元</p>
            </div>
            <div className="border-t border-black/[0.08] pt-4">
              <p className="font-bold text-[#111111]">{TAX_REFUND.officialName}</p>
              <p className="text-[#555555] mt-1 font-sans">買節能電器可以退貨物稅（${formatTwd(TAX_REFUND.minAmount)}~${formatTwd(TAX_REFUND.maxAmount)}，看機種和大小分段）</p>
            </div>
            <div className="border-t border-black/[0.08] pt-4">
              <p className="font-bold text-[#111111]">經濟部標準檢驗局</p>
              <p className="text-[#555555] mt-1 font-sans">冷氣省電分數（CSPF）的國家標準 CNS 14409</p>
            </div>
            <div className="border-t border-black/[0.08] pt-4">
              <p className="font-bold text-[#111111]">各品牌 2026 年型錄</p>
              <p className="text-[#555555] mt-1 font-sans">大金、國際牌、日立、三菱等品牌的規格數字</p>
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
              HOME365 買家電，先算清楚
            </p>
            <p className="mt-0.5 text-xs text-[#777777]">
              © {new Date().getFullYear()} Home365. 買家電之前，先把大小、電費和補助算清楚。
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/tools" className="hover:text-[#111111] transition-colors">
            計算器
          </Link>
          <Link href="/topics/air-conditioner" className="hover:text-[#111111] transition-colors">
            冷氣
          </Link>
          <Link href="/topics/refrigerator" className="hover:text-[#111111] transition-colors">
            冰箱
          </Link>
          <Link href="/topics/washing-machine" className="hover:text-[#111111] transition-colors">
            洗衣機
          </Link>
          <Link href="/topics/tv" className="hover:text-[#111111] transition-colors">
            電視
          </Link>
          <a
            href="https://slowfolio.app?utm_source=home365&utm_medium=referral"
            className="hover:text-[#111111] transition-colors"
          >
            SlowFolio
          </a>
          <a
            href="https://arcana.yiwen64.com/?utm_source=home365&utm_medium=referral&utm_campaign=sister"
            className="hover:text-[#111111] transition-colors"
          >
            免費塔羅占卜｜Arcana 秘錄
          </a>
        </div>
      </div>
    </footer>
  );
}
