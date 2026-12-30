"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateAcCooling } from "@/lib/site-data";

/**
 * 首頁 hero 底部試算入口列（A 版大標主角，2026-12-14）。
 * 公式與 HeroMiniCalculator 共用 site-data.ts 的 calculateAcCooling
 * （基準 0.58 kW/坪、無熱源加成；5 坪＝2.9 kW、約 1.0 噸）。
 * 熱源加成與精準換算在完整試算 /tools/ac-calculator。
 */
export function HeroCalcStrip() {
  const [pings, setPings] = useState(5);
  const { calculatedKw, calculatedTons } = calculateAcCooling({ pings });

  return (
    <div className="order-2 border-t border-black/[0.08] bg-[#FDFCF9] lg:order-none">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:gap-x-6 sm:py-5 sm:px-6">
        <p className="text-xs font-semibold text-[#666666]">
          即時試算
        </p>
        <p className="text-base font-bold text-[#111111]">你的房間幾坪？</p>

        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {[3.5, 5, 7, 10, 14].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPings(p)}
              aria-pressed={pings === p}
              className={`skm-btn flex min-h-[44px] items-center justify-center px-2.5 font-mono sm:px-4 text-base transition-colors ${
                pings === p
                  ? "bg-[#111111] font-bold text-[#D4AF37]"
                  : "bg-[#F3EFE9] text-[#666666] hover:text-[#111111]"
              }`}
            >
              {p} 坪
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-end gap-5">
          <div className="flex items-end gap-2">
            <span className="font-mono text-[40px] font-bold leading-none tracking-tight text-[#111111]">
              {calculatedKw.toFixed(1)}
            </span>
            <span className="pb-0.5 leading-tight">
              <span className="block text-xs text-[#666666]">建議冷房能力</span>
              <span className="block font-mono text-sm font-semibold text-[#111111]">
                kW · 約 {calculatedTons.toFixed(1)} 噸
              </span>
            </span>
          </div>
          <Link
            href="/tools/ac-calculator"
            className="flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] hover:text-[#8C6438] hover:underline"
          >
            完整試算
          </Link>
        </div>
      </div>
    </div>
  );
}
