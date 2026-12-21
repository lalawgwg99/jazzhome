"use client";

import { useState} from "react";
import { TvDistanceDiagram } from "./diagrams";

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
? `\n電視大小：${tvSize} 吋 (電視本身寬約 ${distResult.widthCm} cm)\n看電影大畫面，要坐：${distResult.cinema} 公尺\n日常看電視舒服的距離：${distResult.everyday} 公尺\n建議：沙發到電視牆大約 ${distResult.cinema}～${distResult.everyday} 公尺，坐起來剛好。`
: `\n沙發到電視牆：${distance} 公尺\n推薦電視大小：${sizeResult.recommendedSize} 吋\n看電影大畫面算出來是：${sizeResult.cinemaInches} 吋（日常看電視算出來是：${sizeResult.everydayInches} 吋）\n建議：沙發距離有 ${distance} 公尺的話，買 ${sizeResult.recommendedSize} 吋剛好，不會太小看不清字幕，也不會大到要轉頭。`;

const handleCopy = () => {
navigator.clipboard.writeText(buildReportText()).then(() => {
setCopied(true);
setTimeout(() => setCopied(false), 2500);
});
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
你想算哪一個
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
我知道要買幾吋，算坐多遠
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
我知道沙發多遠，算買幾吋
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
想買幾吋的電視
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
📏 {tvSize} 吋電視本身大約寬{" "}
<strong className="text-[#111111]">{distResult.widthCm} 公分</strong>
，買之前先確認電視櫃或牆面放不放得下，電梯門進不進得去。
</p>
</div>
): (
<div>
<div className="mt-1 flex items-end justify-between gap-2">
<label
htmlFor="distance-slider"
className="text-[26px] font-bold leading-snug text-[#111111]"
>
沙發到電視牆有多遠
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
✦ 量法：客廳總寬扣掉沙發深度（約 80～90 公分）和電視櫃深度（約 40～50 公分），剩下的才是你眼睛到電視的距離。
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
<span className="font-semibold text-[#D4AF37]">算好了（4K 是畫質規格，畫面比較細）</span>
</div>

{mode === "size"? (
<>
<p className="mt-5 text-sm text-stone-300">
看電影那種大畫面，要坐這麼遠（THX 40°，畫面占視野比較大）
</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{distResult.cinema}{" "}
<span className="font-sans text-base font-normal text-stone-300">
公尺
</span>
</p>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">日常看電視舒服的距離（SMPTE 30°）</span>
<span className="font-mono text-lg font-bold text-white">
{distResult.everyday} 公尺
</span>
</div>
<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">電視本身有多寬</span>
<span className="font-mono font-bold text-[#D4AF37]">
約 {distResult.widthCm} cm
</span>
</div>
</div>
</>
): (
<>
<p className="mt-5 text-sm text-stone-300">建議買這個尺寸</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{sizeResult.recommendedSize}{" "}
<span className="font-sans text-base font-normal text-stone-300">
吋
</span>
</p>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">看電影大畫面，算出來是</span>
<span className="font-mono font-bold text-white">
{sizeResult.cinemaInches} 吋
</span>
</div>
<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">日常看電視，算出來是</span>
<span className="font-mono font-bold text-stone-200">
{sizeResult.everydayInches} 吋
</span>
</div>
</div>
</>
)}

<p className="mt-3 text-sm leading-relaxed text-stone-200">
{mode === "size"
? `${tvSize} 吋坐 ${distResult.cinema}～${distResult.everyday} 公尺都舒服，沙發不用為了電視搬家。`
: `沙發離牆 ${distance} 公尺，買 ${sizeResult.recommendedSize} 吋剛好，不會小到看不清字幕、也不會大到要轉頭。`}
<span className="text-stone-400">假設：4K 畫質、看電影視野 40°、日常 30°。</span>
</p>
<p className="mt-4 text-sm leading-relaxed text-stone-300">
{mode === "size"
? `兩個距離差 ${(distResult.everyday - distResult.cinema).toFixed(1)} 公尺，沙發坐在這段範圍裡都可以，看電影坐近一點、看新聞坐遠一點。`
: `兩個算法差 ${sizeResult.cinemaInches - sizeResult.everydayInches} 吋，常看電影選大一點那邊，常看新聞和綜藝選小一點也夠。`}
</p>

<div className="mt-6 space-y-2.5">
<button
type="button"
onClick={handleCopy}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
>
{copied? "✓ 已複製評估報告": "📋 僅複製評估報告文字"}
</button>
</div>

<p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-stone-400">
算法：看電影的距離大約是螢幕對角線的 1.2 倍，日常距離大約 1.6 倍。對角線就是螢幕斜斜量過去的長度，吋數指的就是它。
</p>
</div>
</div>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
{mode === "size"? (
<>
{tvSize} 吋建議距離{" "}
<span className="text-[#D4AF37]">
{distResult.cinema}～{distResult.everyday} m
</span>
</>
): (
<>
{distance} 公尺推薦{" "}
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
