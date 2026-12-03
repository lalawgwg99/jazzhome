"use client";

import { useState } from "react";
import Link from "next/link";
import { AC_BRANDS, type BrandTier } from "@/lib/brands";
import { lineUrl } from "@/lib/monetization";

const COMPARISON_ROWS = [
  {
    item: "室內運轉噪音",
    split: "極度安靜 (約 19 ～ 26 dB，壓縮機在外牆)",
    window: "壓縮機在同機身，稍有運轉聲 (約 38 ～ 48 dB)",
  },
  {
    item: "省電能效 CSPF",
    split: "最高 (CSPF 達 6.5 ～ 7.42 一級能效)",
    window: "變頻一級約 CSPF 5.0 ～ 6.0，定頻較耗電",
  },
  {
    item: "施工與安裝要求",
    split: "需室外機陽台平台、洗洞、拉銅管與抽真空",
    window: "只要有窗型冷氣孔，塞入固定封板即可",
  },
  {
    item: "故障與漏水風險",
    split: "排水管需確保下坡斜度，否則室內滲水",
    window: "冷凝水直接流向戶外，機體結構極為耐操",
  },
  {
    item: "推薦適用空間",
    split: "新成屋、臥室睡眠空間、客餐廳、大樓住宅",
    window: "老公寓無外機平台、租屋套房、舊窗型孔無痛換新",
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
          型態選購決策
        </span>
        <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
          分離式 vs 窗型冷氣：你家適合哪種？
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">
          分離式極度靜音且能效最高；窗型冷氣結構耐用、免拉長銅管，適合老屋已有窗型孔或大樓無外機平台空間。
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "全部（10大品牌）" },
            { id: "split" as const, label: "分離式（10品牌）" },
            { id: "window" as const, label: "窗型冷氣（5大品牌）" },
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
            品牌級距
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { id: "all", label: "全部級距" },
              { id: "flagship_japan", label: "日系一線頂級（大金/國際/日立/三菱重工/富士通）" },
              { id: "smart_korean", label: "韓系美型智慧（LG）" },
              { id: "value_taiwan", label: "台灣國民超值（禾聯/東元/聲寶/奇美）" },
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
            共篩選出 {filteredBrands.length} 個台灣主流品牌
          </p>
          <span className="text-sm text-[#777777]">點擊品牌列展開系列型號與優缺點</span>
        </div>

        {filteredBrands.length === 0 ? (
          <p className="mt-8 text-base text-[#555555]">
            這個篩選組合目前沒有品牌，換個型態或級距看看。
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
                        {brand.marketPriceRange}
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
                          <span className="font-semibold text-[#111111]">提供型態：</span>
                          <span className="text-[#555555]">
                            {brand.typesSupported === "both"
                              ? "分離式冷氣 · 窗型冷氣"
                              : brand.typesSupported === "split"
                              ? "僅分離式機種"
                              : "僅窗型機種"}
                          </span>
                        </p>
                        <span className="font-mono text-sm text-[#777777]">
                          {brand.cspfRating}
                        </span>
                      </div>

                      {/* Warranty */}
                      <div>
                        <p className="text-base font-bold text-[#111111]">
                          保固年限（2026 年購買）：全機 {brand.warranty.allParts}・壓縮機 {brand.warranty.compressor}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#555555]">
                          {brand.warranty.note}
                        </p>
                      </div>

                      {/* Split series — rows */}
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                          分離式主力系列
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
                            窗型冷氣主力系列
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
                            ✓ 核心優點
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#065F46]">
                            {brand.pros.map((p, idx) => (
                              <li key={idx}>• {p}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-base font-bold text-[#B45309]">
                            ⚠️ 購買注意點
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
                          試算此品牌建議噸數與補助 →
                        </Link>

                        <a
                          href={lineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="skm-btn inline-flex min-h-[44px] items-center rounded-md bg-[#111111] px-4 py-2 text-sm font-semibold text-[#D4AF37] hover:bg-black"
                        >
                          LINE 諮詢 {brand.chineseName} 報價
                        </a>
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
          深入解析
        </span>
        <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
          分離式 vs 窗型冷氣 完整實務對照
        </h2>
        <p className="mt-2 text-base text-[#555555]">
          從運轉噪音、省電 CSPF、安裝難度到老屋孔洞限制全盤比較
        </p>

        {/* Desktop table */}
        <table className="mt-6 hidden w-full text-left text-base sm:table">
          <thead>
            <tr className="border-b border-black/[0.12] font-bold text-[#111111]">
              <th className="py-3 pr-4 whitespace-nowrap">比較項目</th>
              <th className="py-3 pr-4 text-[#A67C52]">分離式冷氣 (一對一 / 一對多)</th>
              <th className="py-3 text-[#111111]">窗型冷氣 (變頻 / 定頻)</th>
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
