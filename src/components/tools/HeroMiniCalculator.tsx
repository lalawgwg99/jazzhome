"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FRIDGE_FORMULA,
  SCRAP_SUBSIDY,
  calculateAcCooling,
  getAcTaxRefund,
  getFridgeTaxRefund,
} from "@/lib/site-data";

export function HeroMiniCalculator() {
  const [tab, setTab] = useState<"ac" | "fridge">("ac");

  // AC States
  const [pings, setPings] = useState(5);
  const [isWestSun, setIsWestSun] = useState(false);
  const [isTopFloor, setIsTopFloor] = useState(false);

  // Fridge States
  const [persons, setPersons] = useState(3);
  const [isCostco, setIsCostco] = useState(true);

  // AC Calculation（共用 site-data.ts 算式）
  const { calculatedKw: acKw, calculatedTons } = calculateAcCooling({
    pings,
    isWestFacing: isWestSun,
    isTopFloor,
  });
  const acTons = calculatedTons.toFixed(1);
  const acSubsidy = SCRAP_SUBSIDY.amount + getAcTaxRefund(acKw);

  // Fridge Calculation
  const fridgeLiters =
    persons * FRIDGE_FORMULA.litersPerPerson +
    FRIDGE_FORMULA.baseReserveLiters +
    (isCostco ? FRIDGE_FORMULA.costcoDeltaLiters : 0);
  const fridgeTaxRefund = getFridgeTaxRefund(fridgeLiters);

  const tabClass = (active: boolean) =>
    `skm-btn flex min-h-[48px] flex-1 items-center justify-center px-2 text-base font-semibold transition-colors ${
      active
        ? "bg-[#111111] text-[#D4AF37]"
        : "bg-[#F3EFE9] text-[#666666] hover:text-[#111111]"
    }`;

  const chipClass = (active: boolean) =>
    `skm-btn flex min-h-[44px] flex-1 items-center justify-center px-1 font-mono text-base transition-colors ${
      active
        ? "bg-[#111111] font-bold text-[#D4AF37]"
        : "bg-[#F3EFE9] text-[#666666] hover:text-[#111111]"
    }`;

  return (
    <div>
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        ✦ 即時試算
      </p>

      {/* Tabs */}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => setTab("ac")} className={tabClass(tab === "ac")}>
          空調噸數試算
        </button>
        <button type="button" onClick={() => setTab("fridge")} className={tabClass(tab === "fridge")}>
          冰箱容量試算
        </button>
      </div>

      {tab === "ac" ? (
        <div className="mt-6">
          {/* Ping selection */}
          <div className="flex items-baseline justify-between">
            <span className="text-base font-semibold text-[#111111]">空間實坪數</span>
            <span className="font-mono text-base font-bold text-[#A67C52]">{pings} 坪</span>
          </div>
          <div className="mt-2.5 flex gap-2">
            {[3.5, 5, 7, 10, 14].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPings(p)}
                className={chipClass(pings === p)}
              >
                {p}坪
              </button>
            ))}
          </div>

          {/* Environment toggles */}
          <div className="mt-4">
            <label className="flex min-h-[52px] cursor-pointer items-center gap-3 border-b border-black/[0.06] text-base text-[#333333]">
              <input
                type="checkbox"
                checked={isWestSun}
                onChange={(e) => setIsWestSun(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-[#A67C52]"
              />
              <span>西曬 / 落地窗</span>
              <span className="ml-auto font-mono text-sm text-[#A67C52]">+20%</span>
            </label>
            <label className="flex min-h-[52px] cursor-pointer items-center gap-3 border-b border-black/[0.06] text-base text-[#333333]">
              <input
                type="checkbox"
                checked={isTopFloor}
                onChange={(e) => setIsTopFloor(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-[#A67C52]"
              />
              <span>頂樓 / 挑高</span>
              <span className="ml-auto font-mono text-sm text-[#A67C52]">+20%</span>
            </label>
          </div>

          {/* Result — dark color block */}
          <div className="-mx-4 mt-6 bg-[#111111] px-4 py-6 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:px-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#A67C52]">建議冷房能力</p>
                <p className="mt-1 font-mono text-[40px] font-bold leading-none tracking-tight">
                  {acKw} <span className="text-base font-normal text-stone-300">kW</span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-stone-400">台灣標準噸數</p>
                <p className="mt-1 whitespace-nowrap font-mono text-base font-bold text-[#D4AF37]">
                  約 {acTons} 噸
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-1 border-t border-white/10 pt-3 text-base">
              <span className="text-[#D4AF37]">✦ 2026 節能補助</span>
              <span className="font-mono font-bold text-[#D4AF37]">
                最高可申請 NT$ {acSubsidy.toLocaleString()}（須舊機回收）
              </span>
            </div>
          </div>

          <Link
            href="/tools/ac-calculator"
            className="skm-btn mt-4 flex min-h-[48px] w-full items-center justify-center gap-1.5 bg-[#F3EFE9] text-base font-semibold text-[#111111] hover:text-[#A67C52]"
          >
            <span>展開長寬精準換算與電費分析</span>
            <span className="font-mono">→</span>
          </Link>
        </div>
      ) : (
        <div className="mt-6">
          {/* Fridge people selection */}
          <div className="flex items-baseline justify-between">
            <span className="text-base font-semibold text-[#111111]">家庭同住人數</span>
            <span className="font-mono text-base font-bold text-[#A67C52]">{persons} 人</span>
          </div>
          <div className="mt-2.5 flex gap-2">
            {[1, 2, 3, 4, 5].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPersons(p)}
                className={chipClass(persons === p)}
              >
                {p}人
              </button>
            ))}
          </div>

          {/* Costco toggle */}
          <div className="mt-4">
            <label className="flex min-h-[52px] cursor-pointer items-center gap-3 border-b border-black/[0.06] text-base text-[#333333]">
              <input
                type="checkbox"
                checked={isCostco}
                onChange={(e) => setIsCostco(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-[#A67C52]"
              />
              <span>好市多 Costco 採購習慣（大冷凍室）</span>
              <span className="ml-auto font-mono text-sm text-[#A67C52]">+140L</span>
            </label>
          </div>

          {/* Fridge Result — dark color block */}
          <div className="-mx-4 mt-6 bg-[#111111] px-4 py-6 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:px-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#A67C52]">建議冰箱容量</p>
                <p className="mt-1 font-mono text-[40px] font-bold leading-none tracking-tight">
                  {fridgeLiters} <span className="text-base font-normal text-stone-300">L（公升）</span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-stone-400">推薦格局</p>
                <p className="mt-1 text-base font-bold text-[#D4AF37]">
                  {isCostco || fridgeLiters >= 500 ? "日系多門 / 法式四門" : "雙門 / 三門窄身"}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-1 border-t border-white/10 pt-3 text-base">
              <span className="text-[#D4AF37]">✦ 2026 貨物稅減徵退稅</span>
              <span className="font-mono font-bold text-[#D4AF37]">
                可退 NT$ {fridgeTaxRefund.toLocaleString()}
              </span>
            </div>
          </div>

          <Link
            href="/tools/refrigerator-calculator"
            className="skm-btn mt-4 flex min-h-[48px] w-full items-center justify-center gap-1.5 bg-[#F3EFE9] text-base font-semibold text-[#111111] hover:text-[#A67C52]"
          >
            <span>展開廚房門寬與搬運動線注意事項報告</span>
            <span className="font-mono">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
