"use client";

import { useState } from "react";
import Link from "next/link";
import { AC_BRANDS, type BrandTier } from "@/lib/brands";

type FilterKey = BrandTier | "all";

const TABS: { key: FilterKey; label: string }[] = [
  { key: "flagship_japan", label: "日系旗艦" },
  { key: "smart_korean", label: "韓系智慧" },
  { key: "value_taiwan", label: "台系高 CP" },
  { key: "all", label: "全部 10 家" },
];

export function HomeBrandShowcase() {
  const [activeTab, setActiveTab] = useState<FilterKey>("flagship_japan");

  const filtered =
    activeTab === "all"
      ? AC_BRANDS
      : AC_BRANDS.filter((b) => b.tier === activeTab);

  return (
    <div className="mt-6">
      {/* Tier Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const count =
            tab.key === "all"
              ? AC_BRANDS.length
              : AC_BRANDS.filter((b) => b.tier === tab.key).length;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`skm-btn rounded-full px-4 py-2 text-sm font-semibold transition-all border ${
                isActive
                  ? "bg-[#111111] text-[#D4AF37] border-[#A67C52]/40 shadow-2xs"
                  : "bg-white text-[#555555] border-black/[0.08] hover:border-[#A67C52]/50 hover:text-[#111111]"
              }`}
            >
              {tab.label}（{count}）
            </button>
          );
        })}
      </div>

      {/* Responsive Brand Cards (Zero horizontal overflow at 390px) */}
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((b) => (
          <div
            key={b.id}
            className="skm-card flex flex-col justify-between bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#111111]">
                  {b.chineseName}
                </h3>
                <span className="rounded bg-[#FAF9F8] px-2.5 py-0.5 text-xs font-semibold text-[#8C6438] border border-[#A67C52]/25 whitespace-nowrap">
                  {b.typesSupported === "both" ? "分離式 + 窗型" : "僅分離式"}
                </span>
              </div>

              <p className="mt-2 font-mono text-sm font-semibold text-[#A67C52]">
                {b.splitSeries[0]?.name || b.currentGenTag}
              </p>

              <p className="mt-2 text-base leading-relaxed text-[#555555]">
                {b.pros[0]}
              </p>
            </div>

            <div className="mt-4 border-t border-black/[0.05] pt-3">
              <p className="text-sm text-[#777777]">
                <span className="font-semibold text-[#111111]">推薦場景：</span>
                {b.bestFor}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <Link
          href="/tools/ac-brand-matrix"
          className="skm-btn inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#111111] border border-black/[0.1] hover:border-[#A67C52]/60 hover:text-[#A67C52]"
        >
          <span>查看 10 大品牌完整規格、保固與價位對照</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}
