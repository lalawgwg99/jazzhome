"use client";

import { useState} from "react";
import { TvDistanceDiagram } from "./diagrams";
import { LineCta} from "@/components/LineCta";
import { lineUrl} from "@/lib/monetization";
import { SITE_VERIFICATION} from "@/lib/site-data";

const COMMON_TV_SIZES = [43, 50, 55, 65, 75, 85, 98];

export function TvDistanceCalculator() {
const [mode, setMode] = useState<"size" | "distance">("size");
const [tvSize, setTvSize] = useState(65);
const [distance, setDistance] = useState(2.4);
const [copied, setCopied] = useState(false);

// THX 40° (× 1.2) / SMPTE 30° (× 1.6)
const calculateDistances = (size: number) => {
const screenWidthCm = size * 2.54 * 0.8716;
const thxM = Math.round(size * 2.54 * 1.2) / 100;
const smpteM = Math.round(size * 2.54 * 1.6) / 100;
return {
cinema: thxM,
everyday: smpteM,
widthCm: Math.round(screenWidthCm),
};
};

const calculateSizes = (distM: number) => {
const idealCinemaInches = Math.round((distM * 100) / (2.54 * 1.2));
const idealEverydayInches = Math.round((distM * 100) / (2.54 * 1.6));

const closestSize = COMMON_TV_SIZES.reduce((prev, curr) =>
Math.abs(curr - idealCinemaInches) < Math.abs(prev - idealCinemaInches)
? curr
: prev
);

return {
cinemaInches: idealCinemaInches,
everydayInches: idealEverydayInches,
recommendedSize: closestSize,
};
};

const distResult = calculateDistances(tvSize);
const sizeResult = calculateSizes(distance);

const buildReportText = () =>
mode === "size"
? `\n電視尺寸：${tvSize} 吋 (螢幕寬約 ${distResult.widthCm} cm)\nTHX 4K 劇院沉浸距離：${distResult.cinema} 公尺\nSMPTE 日常舒適距離：${distResult.everyday} 公尺\n選購建議：客廳沙發淨距離約 ${distResult.cinema}～${distResult.everyday} 米為最佳觀看範圍。`
: `\n沙發觀看距離：${distance} 公尺\n推薦電視尺寸：${sizeResult.recommendedSize} 吋\n4K 沉浸視野：${sizeResult.cinemaInches} 吋（日常視角：${sizeResult.everydayInches} 吋）\n選購建議：只要客廳淨距達 ${distance} 米，推薦直上 ${sizeResult.recommendedSize} 吋 4K 電視享受絕佳畫質。`;

const handleCopy = () => {
navigator.clipboard.writeText(buildReportText()).then(() => {
setCopied(true);
setTimeout(() => setCopied(false), 2500);
});
};

const handleCopyAndLine = () => {
navigator.clipboard?.writeText(buildReportText()).catch(() => {});
setCopied(true);
setTimeout(() => setCopied(false), 2500);
window.open(lineUrl, "_blank", "noopener,noreferrer");
};

return (
<div className="space-y-14 pb-24 md:pb-0">
{/* 7:5 split — open layout, no containers */}
<div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
{/* Left controls (7 cols) */}
<div className="lg:col-span-7">
{/* Step 01: Mode Switch */}
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 01
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
選擇計算方式
</h2>
<div className="mt-4 flex gap-2">
<button
type="button"
onClick={() => setMode("size")}
className={`skm-btn min-h-[48px] flex-1 rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
mode === "size"
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
已知電視尺寸（算距離）
</button>
<button
type="button"
onClick={() => setMode("distance")}
className={`skm-btn min-h-[48px] flex-1 rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
mode === "distance"
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
已知客廳深度（算吋數）
</button>
</div>
</div>

<TvDistanceDiagram />

{/* Step 02: Value Selection */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 02
</span>
{mode === "size"? (
<div>
<div className="mt-1 flex items-end justify-between gap-2">
<h2 className="text-[26px] font-bold leading-snug text-[#111111]">
選擇預計購買電視吋數
</h2>
<span className="shrink-0 font-mono text-lg font-bold text-[#8C6438]">
{tvSize} 吋
</span>
</div>

<div className="mt-4 flex flex-wrap gap-2">
{COMMON_TV_SIZES.map((s) => (
<button
key={s}
type="button"
onClick={() => setTvSize(s)}
className={`skm-btn min-h-[44px] rounded-md px-4 py-2.5 font-mono text-sm font-semibold transition-colors ${
tvSize === s
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
{s} 吋
</button>
))}
</div>

<p className="mt-5 border-t border-black/[0.08] pt-3 text-sm leading-relaxed text-[#555555]">
📏 {tvSize} 吋電視的螢幕本體寬度約為{" "}
<strong className="text-[#111111]">{distResult.widthCm} 公分</strong>
，購買前請確認電視櫃或壁掛牆面寬度與電梯門寬。
</p>
</div>
): (
<div>
<div className="mt-1 flex items-end justify-between gap-2">
<label
htmlFor="distance-slider"
className="text-[26px] font-bold leading-snug text-[#111111]"
>
沙發至電視牆「淨距離」
</label>
<span className="shrink-0 font-mono text-[28px] font-extrabold leading-none text-[#A67C52]">
{distance}{" "}
<span className="font-sans text-sm font-semibold text-[#111111]">
公尺
</span>
</span>
</div>

<div className="mt-5">
<input
id="distance-slider"
type="range"
min={1.2}
max={5.0}
step={0.1}
value={distance}
onChange={(e) => setDistance(Number(e.target.value))}
className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#EAE1DB] accent-[#A67C52]"
/>
<div className="mt-2 flex justify-between font-mono text-xs text-[#777777]">
<span>1.2 m (臥室)</span>
<span>2.5 m (一般客廳)</span>
<span>5.0 m (大客廳)</span>
</div>
</div>

<p className="mt-5 border-t border-black/[0.08] pt-3 text-sm leading-relaxed text-[#555555]">
✦ 丈量技巧：請將客廳總寬度扣除「沙發背枕深度（約 80~90cm）」與「電視櫃深度（約 40~50cm）」，才是真實觀看距離。
</p>
</div>
)}
</div>
</div>

{/* Right result — flat dark color block, full-bleed on mobile */}
<div
id="tv-result-card"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">4K UHD 視角分析結果</span>
<span className="text-stone-400">
{SITE_VERIFICATION.lastVerifiedDate} 核實
</span>
</div>

{mode === "size"? (
<>
<p className="mt-5 text-sm text-stone-300">
THX 4K 劇院沉浸距離（40° 視角）
</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{distResult.cinema}{" "}
<span className="font-sans text-base font-normal text-stone-300">
公尺
</span>
</p>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">SMPTE 日常舒適距離 (30°)</span>
<span className="font-mono text-lg font-bold text-white">
{distResult.everyday} 公尺
</span>
</div>
<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">螢幕本體寬度參考</span>
<span className="font-mono font-bold text-[#D4AF37]">
約 {distResult.widthCm} cm
</span>
</div>
</div>
</>
): (
<>
<p className="mt-5 text-sm text-stone-300">市售最推薦黃金尺寸</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{sizeResult.recommendedSize}{" "}
<span className="font-sans text-base font-normal text-stone-300">
吋
</span>
</p>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">THX 40° 劇院沉浸理論值</span>
<span className="font-mono font-bold text-white">
{sizeResult.cinemaInches} 吋
</span>
</div>
<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">SMPTE 30° 日常視角理論值</span>
<span className="font-mono font-bold text-stone-200">
{sizeResult.everydayInches} 吋
</span>
</div>
</div>
</>
)}

<div className="mt-6 space-y-2.5">
<button
type="button"
onClick={handleCopyAndLine}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
>
<span>複製報告並開啟 LINE 免費審客廳採光</span>
<span>↗</span>
</button>
<button
type="button"
onClick={handleCopy}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
>
{copied? "✓ 已複製評估報告": "📋 僅複製評估報告文字"}
</button>
</div>

<p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-stone-400">
算式公開：THX 40° 距離 ≈ 對角線 × 1.2、SMPTE 30° ≈ 對角線 × 1.6。
</p>
</div>
</div>

<LineCta
variant="banner"
title="客廳採光強？猶豫 OLED 還是 Mini-LED？"
description="大落地窗怕反光、還是暗室看電影要極致黑位？拍下客廳採光與格局傳到 LINE，為您精準分析面板與壁掛施工方案。"
/>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
{mode === "size"? (
<>
建議距離{" "}
<span className="text-[#D4AF37]">
{distResult.cinema}～{distResult.everyday} m
</span>
</>
): (
<>
推薦{" "}
<span className="text-[#D4AF37]">
{sizeResult.recommendedSize} 吋
</span>
</>
)}
</p>
</div>
<a
href="#tv-result-card"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看報告 ↓
</a>
</div>
</div>
</div>
);
}
