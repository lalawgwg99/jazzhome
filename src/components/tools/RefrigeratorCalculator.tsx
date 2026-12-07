"use client";

import { useState} from "react";
import { FridgeRecommendations } from "@/components/models/CategoryRecommendations";
import { FridgeDoorDiagram } from "./diagrams";
import { LineCta} from "@/components/LineCta";
import { lineUrl} from "@/lib/monetization";
import {
FRIDGE_FORMULA,
SCRAP_SUBSIDY,
SITE_VERIFICATION,
TAX_REFUND,
formatTwd,
getFridgeTaxRefund,
} from "@/lib/site-data";

type CookingHabit = "eating_out" | "supermarket" | "costco_heavy";
type KitchenWidth = "narrow_60" | "standard_68" | "mid_75" | "wide_80";

export function RefrigeratorCalculator() {
const [persons, setPersons] = useState(3);
const [cookingHabit, setCookingHabit] = useState<CookingHabit>("costco_heavy");
const [kitchenWidth, setKitchenWidth] = useState<KitchenWidth>("standard_68");
const [needIceMaker, setNeedIceMaker] = useState(true);
const [needVeggieCenter, setNeedVeggieCenter] = useState(true);
const [copied, setCopied] = useState(false);

// Base calculation from site-data.ts
let baseLiters =
persons * FRIDGE_FORMULA.litersPerPerson + FRIDGE_FORMULA.baseReserveLiters;
if (cookingHabit === "eating_out") {
baseLiters += FRIDGE_FORMULA.eatingOutDeltaLiters;
}
if (cookingHabit === "costco_heavy") {
baseLiters += FRIDGE_FORMULA.costcoDeltaLiters;
}

const recommendedLiters = Math.max(
FRIDGE_FORMULA.minRecommendedLiters,
Math.round(baseLiters / 10) * 10
);

const freezerRatio = cookingHabit === "costco_heavy"? 0.36: 0.28;
const freezLiters = Math.round(recommendedLiters * freezerRatio);
const fridgeLiters = recommendedLiters - freezLiters;

// Door layout recommendation logic
let doorType = "日系五門 / 六門變頻冰箱 (窄身大容量)";
let doorDesc = "兼顧獨立蔬果室、獨立製冰與大冷凍，完全不混味且省電。";
let brandRecommendations =
"Panasonic 國際牌 / Hitachi 日立 / Mitsubishi 三菱電機 (日本原裝)";

if (recommendedLiters < 250) {
doorType = "雙門 / 三門小冰箱 (150~250L)";
doorDesc =
"單身或外食為主，冷凍獨立雙門即可，不必買 500L 級五門／六門大冰箱。";
brandRecommendations = "Panasonic / 日立 / 三菱電機 小容量雙門";
} else if (kitchenWidth === "narrow_60") {
doorType = "日系 60cm 窄身五門 / 三門款式";
doorDesc =
"專為台灣都會小廚房設計，寬度僅 60 公分卻有 400L~500L 大容量。";
brandRecommendations = "Panasonic 鋼板五門 / 日立窄身多門 / 三菱小六門";
} else if (
kitchenWidth === "wide_80" &&
(cookingHabit === "costco_heavy" || recommendedLiters >= 580)
) {
doorType = "法式十字四門 / 美式對開大容量";
doorDesc = "橫向超大寬幅，好市多大披薩、整隻烤雞、大湯鍋直接平放。";
brandRecommendations = "LG 敲敲門四門 / Samsung 雙循環對開 / 惠而浦大冷凍";
}

const taxRefund = getFridgeTaxRefund(recommendedLiters);

const buildReportText = () => {
const habitMap = {
eating_out: "外食為主，僅冰飲料與簡易水果",
supermarket: "全聯/傳統市場常備生鮮，每週煮 2~4 次",
costco_heavy: "好市多 Costco 大採購、大量冷凍生鮮肉品囤貨",
};

return `\n同住人數：${persons} 人\n採買生活習慣：${habitMap[cookingHabit]}\n廚房預留寬度：${
kitchenWidth === "narrow_60"
? "窄身小廚房 (<65cm)"
: kitchenWidth === "standard_68"
? "標準空間 (65~75cm)"
: kitchenWidth === "mid_75"
? "寬敞空間 (75~80cm)"
: "寬敞空間 (>80cm)"
}\n建議總容量：約 ${recommendedLiters} 公升 (冷藏約 ${fridgeLiters}L / 冷凍約 ${freezLiters}L)\n推薦門型格局：${doorType}\n推薦品牌方向：${brandRecommendations}\n2026 貨物稅退稅：最高退 NT$ ${taxRefund} 元\n進門動線提醒：電梯門、大門與廚房門淨寬需大於機身寬度 5~8cm 以上。`;
};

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
{/* Step 01: Family Members */}
<div>
<div className="flex items-end justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 01
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
同住家庭人數
</h2>
</div>
<span className="shrink-0 font-mono text-lg font-bold text-[#8C6438]">
{persons >= 6? "6 人以上": `${persons} 人`}
</span>
</div>

<div className="mt-4 grid grid-cols-6 gap-2">
{[1, 2, 3, 4, 5, 6].map((num) => (
<button
key={num}
type="button"
onClick={() => setPersons(num)}
className={`skm-btn min-h-[44px] rounded-md px-2 py-2.5 text-sm font-semibold transition-colors ${
persons === num
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
{num >= 6? "6人+": `${num}人`}
</button>
))}
</div>
</div>

{/* Step 02: Shopping Habit */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 02
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
台灣家庭採買囤貨習慣
</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-3">
{[
{
id: "eating_out" as const,
label: "外食 / 外送居多",
desc: "手搖飲、水果為主，少量自煮",
},
{
id: "supermarket" as const,
label: "全聯 / 市場常客",
desc: "每週採買 1~2 次生鮮蔬果",
},
{
id: "costco_heavy" as const,
label: "好市多大囤貨",
desc: "整箱肉品、冷凍水餃，需大冷凍",
},
].map((habit) => {
const selected = cookingHabit === habit.id;
return (
<button
key={habit.id}
type="button"
onClick={() => setCookingHabit(habit.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{habit.label}</p>
<p
className={`mt-1 text-sm leading-snug ${
selected? "text-stone-300": "text-[#666666]"
}`}
>
{habit.desc}
</p>
</button>
);
})}
</div>
</div>

{/* Step 03: Kitchen Width */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 03
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
廚房預留寬度（含兩側散熱）
</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
{[
{
id: "narrow_60" as const,
label: "窄幅空間 (< 65cm)",
desc: "都會小廚房，適合日系 60cm 窄身機",
},
{
id: "standard_68" as const,
label: "標準空間 (65~75cm)",
desc: "台灣主流大樓尺寸，適合 68.5cm 多門",
},
{
id: "mid_75" as const,
label: "寬敞空間 (75~80cm)",
desc: "可放 500L~600L 日系旗艦多門",
},
{
id: "wide_80" as const,
label: "超大空間 (> 80cm)",
desc: "開放式廚房，可放法式十字四門／對開",
},
].map((w) => {
const selected = kitchenWidth === w.id;
return (
<button
key={w.id}
type="button"
onClick={() => setKitchenWidth(w.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{w.label}</p>
<p
className={`mt-1 text-sm leading-snug ${
selected? "text-stone-300": "text-[#666666]"
}`}
>
{w.desc}
</p>
</button>
);
})}
</div>
</div>

<FridgeDoorDiagram />

{/* Preferences */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<div className="divide-y divide-black/[0.08]">
<label className="-mx-3 flex min-h-[56px] cursor-pointer items-center justify-between gap-3 px-3 py-4 transition-colors hover:bg-[#F3EFE9]">
<div>
<p className="text-base font-bold text-[#111111]">
需要「獨立自動製冰」且管路可拆洗
</p>
<p className="text-sm text-[#666666]">
冰塊不吸附生鮮氣味，夏天喝冰飲必備
</p>
</div>
<input
type="checkbox"
checked={needIceMaker}
onChange={(e) => setNeedIceMaker(e.target.checked)}
className="h-5 w-5 shrink-0 rounded accent-[#A67C52]"
/>
</label>

<label className="-mx-3 flex min-h-[56px] cursor-pointer items-center justify-between gap-3 px-3 py-4 transition-colors hover:bg-[#F3EFE9]">
<div>
<p className="text-base font-bold text-[#111111]">
需要「蔬果室在中間」免彎腰好拿菜
</p>
<p className="text-sm text-[#666666]">
常煮飯拿葉菜類不用頻繁蹲下
</p>
</div>
<input
type="checkbox"
checked={needVeggieCenter}
onChange={(e) => setNeedVeggieCenter(e.target.checked)}
className="h-5 w-5 shrink-0 rounded accent-[#A67C52]"
/>
</label>
</div>
</div>
</div>

{/* Right result — flat dark color block, full-bleed on mobile */}
<div
id="fridge-result-card"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">即時容量試算結果</span>
<span className="text-stone-400">
{SITE_VERIFICATION.lastVerifiedDate} 核實
</span>
</div>

<p className="mt-5 text-sm text-stone-300">建議總容量（公升）</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{recommendedLiters}{" "}
<span className="font-sans text-base font-normal text-stone-300">
L（公升）
</span>
</p>

<div className="mt-4 space-y-2 font-mono text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">冷藏</span>
<span className="font-bold text-white">約 {fridgeLiters} L</span>
</div>
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">大冷凍（{Math.round(freezerRatio * 100)}%）</span>
<span className="font-bold text-[#D4AF37]">約 {freezLiters} L</span>
</div>
</div>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div>
<p className="text-xs text-stone-400">推薦門型格局</p>
<p className="mt-0.5 text-base font-bold text-white">{doorType}</p>
<p className="mt-1 text-sm leading-relaxed text-stone-300">
{doorDesc}
</p>
</div>

<div className="border-t border-white/10 pt-3">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">2026 貨物稅退稅</span>
<span className="font-mono text-lg font-extrabold text-[#D4AF37]">
NT$ {taxRefund.toLocaleString()}
</span>
</div>
<p className="mt-1 text-xs text-stone-400">
{recommendedLiters < TAX_REFUND.fridge.smallMaxLiters
? `< ${TAX_REFUND.fridge.smallMaxLiters}L 退稅 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 元`
: recommendedLiters >= TAX_REFUND.fridge.largeMinLiters
? `≥ ${TAX_REFUND.fridge.largeMinLiters}L 退稅 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元`
: `${TAX_REFUND.fridge.smallMaxLiters}~${TAX_REFUND.fridge.largeMinLiters - 1}L 退稅 ${formatTwd(TAX_REFUND.fridge.midAmount)} 元`}
；1 級能效＋舊機回收可再領汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)}（購買至{" "}
{SCRAP_SUBSIDY.purchaseDeadline}）。
</p>
</div>

<div className="border-t border-white/10 pt-3">
<p className="text-xs text-stone-400">推薦台灣主流品牌方向</p>
<p className="mt-1 text-sm font-medium text-stone-200">
{brandRecommendations}
</p>
</div>
</div>

<div className="mt-6 space-y-2.5">
<button
type="button"
onClick={handleCopyAndLine}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
>
<span>複製報告並開啟 LINE 免費審門寬</span>
<span>↗</span>
</button>
<button
type="button"
onClick={handleCopy}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
>
{copied? "✓ 已複製試算報告": "📋 僅複製試算報告文字"}
</button>
</div>
</div>
</div>

<FridgeRecommendations liters={recommendedLiters} />

{/* Clearance warning — open text */}
<div className="border-t border-black/[0.08] pt-6">
<p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#B45309]">
台灣搬運退貨第一名避坑提醒
</p>
<p className="mt-2 max-w-3xl text-base leading-relaxed text-[#444444]">
購買前請務必丈量「電梯大門淨寬」、「住家大門淨寬」與「廚房門淨寬」。通道淨寬需比冰箱機身寬度
<strong className="text-[#111111]">多出 5~8 公分以上</strong>（老舊公寓樓梯轉角需多 10 公分），避免師傅到場進不去退貨！
</p>
</div>

<LineCta
variant="banner"
title="廚房空間有限？不確定冰箱能不能順利進門？"
description="拍下廚房預留位置與大門通道照片傳到 LINE，由專業師傅免費幫您核對尺寸、散熱與搬運動線。"
/>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
建議 <span className="text-[#D4AF37]">{recommendedLiters} L</span>
<span className="mx-1.5 text-stone-500">·</span>
退稅{" "}
<span className="text-[#D4AF37]">${taxRefund.toLocaleString()}</span>
</p>
</div>
<a
href="#fridge-result-card"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看報告 ↓
</a>
</div>
</div>
</div>
);
}
