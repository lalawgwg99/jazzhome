"use client";

import { useState } from "react";
import Link from "next/link";
import { AC_BRANDS, type BrandTier } from "@/lib/brands";

const COMPARISON_ROWS = [
  {
    item: "室內吵不吵（dB 是聲音大小，數字越小越安靜）",
    split: "比較安靜（約 19～26 dB，壓縮機在室外）",
    window: "壓縮機就在同一台裡，聲音比較明顯（約 38～48 dB）",
  },
  {
    item: "省不省電（CSPF 是省電成績，數字越高越省電）",
    split: "分離式通常比較省電（CSPF 可到 6.5～7.42，1 級能效）",
    window: "變頻 1 級約 CSPF 5.0～6.0；定頻是開開停停那種，比較耗電",
  },
  {
    item: "安裝麻不麻煩",
    split: "要有放室外機的地方，還要洗洞、拉銅管、抽真空",
    window: "只要牆上有窗型冷氣的洞，塞進去固定好就可以",
  },
  {
    item: "以後容易出什麼問題",
    split: "排水管沒斜好，室內可能會漏水",
    window: "水直接往外流，構造簡單、比較耐用",
  },
  {
    item: "適合哪種房子",
    split: "新房子、臥室、客餐廳、大樓",
    window: "老公寓沒地方放室外機、租屋套房、原本就有窗型洞的房間",
  },
];

export function AcBrandSelector() {
  const [typeFilter, setTypeFilter] = useState<"all" | "split" | "window">("all");
  const [tierFilter, setTierFilter] = useState<"all" | BrandTier>("all");
  const [expandedBrandId, setExpandedBrandId] = useState<string | null>("daikin");

  const filteredBrands = AC_BRANDS.filter((brand) => {
    // Type filter
    if (typeFilter === "split" && brand.typesSupported === "window") return false;
    if (typeFilter === "window" && brand.typesSupported === "split") return false;
    // Tier filter
    if (tierFilter !== "all" && brand.tier !== tierFilter) return false;
    return true;
  });

  return (
    <div className="space-y-14">
      {/* Type decision + filters — open layout */}
      <div>
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
          先選型態
        </span>
        <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
          分離式 vs 窗型冷氣：你家適合哪種？
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">
          分離式比較安靜也比較省電；窗型不用拉長銅管，適合老屋已有窗型洞、或大樓沒地方放室外機的房子。
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "全部（10大品牌）" },
            { id: "split" as const, label: "分離式（10品牌）" },
            { id: "window" as const, label: "窗型冷氣（6 大品牌）" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTypeFilter(opt.id)}
              className={`skm-btn min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                typeFilter === opt.id
                  ? "bg-[#111111] text-[#D4AF37]"
                  : "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Tier Filter */}
        <div className="mt-6 border-t border-black/[0.08] pt-5">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
            品牌分組（級距就是依價格和定位分的那幾組）
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { id: "all", label: "全部品牌" },
              { id: "flagship_japan", label: "日系品牌（大金/國際/日立/三菱重工/富士通）" },
              { id: "smart_korean", label: "韓系品牌（LG）" },
              { id: "value_taiwan", label: "台灣品牌（禾聯/東元/聲寶/奇美）" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id as "all" | BrandTier)}
                className={`skm-btn min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  tierFilter === tab.id
                    ? "bg-[#111111] text-[#D4AF37]"
                    : "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Brands — rows, click to expand */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#777777]">
            符合條件的有 {filteredBrands.length} 個品牌
          </p>
          <span className="text-sm text-[#777777]">點品牌那一列，看系列和優缺點</span>
        </div>
        <p className="mt-1 text-sm text-[#777777]">
          參考價是各品牌常見機種的市場區間，不是單一型號報價；實際售價與安裝自費各通路不同，購買前先確認標準安裝包含項目。
        </p>

        {filteredBrands.length === 0 ? (
          <p className="mt-8 text-base text-[#555555]">
            這個組合目前沒有品牌，換個型態或分組看看。
          </p>
        ) : (
          <div className="mt-2 divide-y divide-black/[0.08] border-t border-black/[0.08]">
            {filteredBrands.map((brand) => {
              const isExpanded = expandedBrandId === brand.id;
              return (
                <div key={brand.id}>
                  {/* Brand header row */}
                  <button
                    type="button"
                    onClick={() => setExpandedBrandId(isExpanded ? null : brand.id)}
                    aria-expanded={isExpanded}
                    className="flex min-h-[56px] w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-[#F3EFE9]/60"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                        {brand.tierLabel}
                        <span className="ml-3 font-sans font-medium tracking-normal text-[#777777]">
                          {brand.currentGenTag} · {brand.origin}
                        </span>
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[#111111]">
                        {brand.chineseName}{" "}
                        <span className="text-sm font-normal text-[#777777]">
                          ({brand.name})
                        </span>
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#555555]">
                        {brand.bestFor}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="block font-mono text-sm font-bold text-[#A67C52]">
                        參考價 {brand.marketPriceRange}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#777777]">
                        全機 {brand.warranty.allParts}・壓縮機 {brand.warranty.compressor}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-[#8C6438]">
                        {isExpanded ? "收起 ▲" : "展開 ▼"}
                      </span>
                    </div>
                  </button>

                  {/* Expanded details — open, hairline separated */}
                  {isExpanded && (
                    <div className="space-y-6 border-t border-black/[0.08] pb-7 pt-5">
                      {/* Types + CSPF */}
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                        <p>
                          <span className="font-semibold text-[#111111]">有賣哪種：</span>
                          <span className="text-[#555555]">
                            {brand.typesSupported === "both"
                              ? "分離式和窗型都有"
                              : brand.typesSupported === "split"
                              ? "只有分離式"
                              : "只有窗型"}
                          </span>
                        </p>
                        <span className="font-mono text-sm text-[#777777]">
                          {brand.cspfRating}
                        </span>
                      </div>

                      {/* Warranty */}
                      <div>
                        <p className="text-base font-bold text-[#111111]">
                          保固幾年（2026 年買的話）：全機 {brand.warranty.allParts}・壓縮機 {brand.warranty.compressor}（壓縮機是負責變冷的主要零件）
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#555555]">
                          {brand.warranty.note}
                        </p>
                      </div>

                      {/* Split series — rows */}
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                          分離式主要系列
                        </p>
                        <div className="mt-2 divide-y divide-black/[0.08]">
                          {brand.splitSeries.map((s, idx) => (
                            <div
                              key={idx}
                              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                            >
                              <p className="text-base">
                                <span className="font-bold text-[#111111]">{s.name}</span>
                                <span className="ml-2 font-mono text-xs font-semibold text-[#8C6438]">
                                  {s.level}
                                </span>
                              </p>
                              <span className="text-sm text-[#555555]">{s.feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Window series — rows */}
                      {brand.windowSeries && (
                        <div>
                          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                            窗型主要系列
                          </p>
                          <div className="mt-2 divide-y divide-black/[0.08]">
                            {brand.windowSeries.map((w, idx) => (
                              <div key={idx} className="py-3">
                                <p className="text-base font-bold text-[#111111]">
                                  {w.name}
                                </p>
                                <p className="mt-0.5 text-sm text-[#555555]">
                                  {w.feature}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Pros & Cons — two text columns */}
                      <div className="grid gap-8 border-t border-black/[0.08] pt-5 sm:grid-cols-2">
                        <div>
                          <p className="text-base font-bold text-[#047857]">
                            ✓ 優點
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#065F46]">
                            {brand.pros.map((p, idx) => (
                              <li key={idx}>• {p}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-base font-bold text-[#B45309]">
                            ⚠️ 買之前要知道
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#92400E]">
                            {brand.cons.map((c, idx) => (
                              <li key={idx}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Bottom CTA for brand */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
                        <Link
                          href="/tools/ac-calculator"
                          className="inline-flex min-h-[44px] items-center font-bold text-[#111111] transition-colors hover:text-[#A67C52]"
                        >
                          算我家要買多大台、能領多少補助 →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Split vs Window comparison */}
      <div className="border-t border-black/[0.08] pt-10">
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
          慢慢看這裡
        </span>
        <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
          分離式和窗型，一項一項比
        </h2>
        <p className="mt-2 text-base text-[#555555]">
          比聲音、省電、安裝麻不麻煩，還有老屋的洞能不能用。
        </p>

        {/* Desktop table */}
        <table className="mt-6 hidden w-full text-left text-base sm:table">
          <thead>
            <tr className="border-b border-black/[0.12] font-bold text-[#111111]">
              <th className="py-3 pr-4 whitespace-nowrap">比較項目</th>
              <th className="py-3 pr-4 text-[#A67C52]">分離式（一台室外機配一台或多台室內機）</th>
              <th className="py-3 text-[#111111]">窗型（變頻會自己調強弱、比較省電；定頻是開開停停）</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.08] text-[#444444]">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.item}>
                <td className="py-3.5 pr-4 font-bold whitespace-nowrap text-[#111111]">
                  {row.item}
                </td>
                <td className="py-3.5 pr-4">{row.split}</td>
                <td className="py-3.5">{row.window}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile stacked rows */}
        <div className="mt-2 divide-y divide-black/[0.08] sm:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.item} className="py-4">
              <p className="text-base font-bold text-[#111111]">{row.item}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#444444]">
                <span className="font-bold text-[#A67C52]">分離式：</span>
                {row.split}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#444444]">
                <span className="font-bold text-[#111111]">窗型：</span>
                {row.window}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
