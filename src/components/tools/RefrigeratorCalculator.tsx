"use client";

import { useState} from "react";
import { FridgeRecommendations } from "@/components/models/CategoryRecommendations";
import { FridgeDoorDiagram } from "./diagrams";
import {
FRIDGE_FORMULA,
SCRAP_SUBSIDY,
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
let doorType = "日系五門或六門（機身窄、容量大）";
let doorDesc = "冷藏、蔬果、製冰、冷凍分開，味道比較不會混在一起，也比較省電。";
let brandRecommendations =
"Panasonic 國際牌 / Hitachi 日立 / Mitsubishi 三菱電機 (日本原裝)";

if (recommendedLiters < 250) {
doorType = "雙門或三門小冰箱（150～250 公升）";
doorDesc =
"一個人住或多半外食，買冷凍分開的雙門就夠，不用買到 500 公升的大冰箱。";
brandRecommendations = "Panasonic / 日立 / 三菱電機 小容量雙門";
} else if (kitchenWidth === "narrow_60") {
doorType = "日系 60 公分窄身五門或三門";
doorDesc =
"寬度只有 60 公分，容量卻有 400～500 公升，適合廚房不大的房子。";
brandRecommendations = "Panasonic 鋼板五門 / 日立窄身多門 / 三菱小六門";
} else if (
kitchenWidth === "wide_80" &&
(cookingHabit === "costco_heavy" || recommendedLiters >= 580)
) {
doorType = "法式十字四門或美式對開（大容量）";
doorDesc = "寬度大，好市多的大披薩、整隻烤雞、大湯鍋可以直接平放進去。";
brandRecommendations = "LG 敲敲門四門 / Samsung 雙循環對開 / 惠而浦大冷凍";
}

const taxRefund = getFridgeTaxRefund(recommendedLiters);

const buildReportText = () => {
const habitMap = {
eating_out: "外食為主，僅冰飲料與簡易水果",
supermarket: "全聯/傳統市場常備生鮮，每週煮 2~4 次",
costco_heavy: "好市多 Costco 大採購、大量冷凍生鮮肉品囤貨",
};

return `\n家裡人數：${persons} 人\n平常怎麼買菜：${habitMap[cookingHabit]}\n廚房留給冰箱多寬：${
kitchenWidth === "narrow_60"
? "窄身小廚房 (<65cm)"
: kitchenWidth === "standard_68"
? "標準空間 (65~75cm)"
: kitchenWidth === "mid_75"
? "寬敞空間 (75~80cm)"
: "寬敞空間 (>80cm)"
}\n建議買這麼大：約 ${recommendedLiters} 公升 (冷藏約 ${fridgeLiters}L / 冷凍約 ${freezLiters}L)\n建議買哪種門型：${doorType}\n可以先看這幾家：${brandRecommendations}\n買這台可以退多少稅（貨物稅退稅）：最高退 NT$ ${taxRefund} 元\n搬進門提醒：電梯門、大門和廚房門要比冰箱本身寬 5～8 公分以上。`;
};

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
{/* Step 01: Family Members */}
<div>
<div className="flex items-end justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 01
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
家裡幾個人住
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
平常怎麼買菜、囤不囤貨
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
廚房留給冰箱多寬（兩邊要留散熱空間）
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
<span className="font-semibold text-[#D4AF37]">算好了</span>
</div>

<p className="mt-5 text-sm text-stone-300">建議買這麼大（公升是容量單位，數字越大裝越多）</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{recommendedLiters}{" "}
<span className="font-sans text-base font-normal text-stone-300">
L（公升）
</span>
</p>

<p className="mt-3 text-sm leading-relaxed text-stone-200">
{persons} 個人買約 {recommendedLiters} 公升剛好，年節囤貨也不用另外塞小冰箱。
<span className="text-stone-400">假設：平均一人約 {Math.round(recommendedLiters / persons)} 公升、冷凍占 {Math.round(freezerRatio * 100)}%。</span>
</p>

<div className="mt-4 space-y-2 font-mono text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">冷藏（放青菜、飲料那層）</span>
<span className="font-bold text-white">約 {fridgeLiters} L</span>
</div>
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">冷凍（放肉品和冷凍食品，占 {Math.round(freezerRatio * 100)}%）</span>
<span className="font-bold text-[#D4AF37]">約 {freezLiters} L</span>
</div>
<p className="text-sm text-stone-400">
平均一個人約 {Math.round(recommendedLiters / persons)} 公升，冷凍占多少是看你囤不囤貨決定的。
</p>
</div>

<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div>
<p className="text-xs text-stone-400">建議買哪種門型</p>
<p className="mt-0.5 text-base font-bold text-white">{doorType}</p>
<p className="mt-1 text-sm leading-relaxed text-stone-300">
{doorDesc}
</p>
</div>

<div className="border-t border-white/10 pt-3">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">買這台可以退多少稅（貨物稅退稅）</span>
<span className="font-mono text-lg font-extrabold text-[#D4AF37]">
NT$ {taxRefund.toLocaleString()}
</span>
</div>
<p className="mt-1 text-xs text-stone-400">
退稅看容量分段（級距就是分段，越大台退越多）：
{recommendedLiters < TAX_REFUND.fridge.smallMaxLiters
? `< ${TAX_REFUND.fridge.smallMaxLiters}L 退稅 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 元`
: recommendedLiters >= TAX_REFUND.fridge.largeMinLiters
? `≥ ${TAX_REFUND.fridge.largeMinLiters}L 退稅 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元`
: `${TAX_REFUND.fridge.smallMaxLiters}~${TAX_REFUND.fridge.largeMinLiters - 1}L 退稅 ${formatTwd(TAX_REFUND.fridge.midAmount)} 元`}
。如果買 1 級能效、舊冰箱有回收，還可以再領汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)}（買新機和回收舊機要在{" "}
{SCRAP_SUBSIDY.purchaseDeadline}）。
</p>
</div>

<div className="border-t border-white/10 pt-3">
<p className="text-xs text-stone-400">可以先看這幾家（各通路價格不同，實際以通路為準）</p>
<p className="mt-1 text-sm font-medium text-stone-200">
{brandRecommendations}
</p>
</div>
</div>

<div className="mt-6 space-y-2.5">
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
買之前先量門，搬不進去最麻煩
</p>
<p className="mt-2 max-w-3xl text-base leading-relaxed text-[#444444]">
買之前先量電梯門、家裡大門和廚房門實際能過的寬度。通道要比冰箱本身
<strong className="text-[#111111]">寬 5～8 公分以上</strong>（老公寓樓梯轉角要寬 10 公分），不然師傅到了才發現進不去，還要退貨。
</p>
</div>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
{persons} 人建議 <span className="text-[#D4AF37]">{recommendedLiters} L</span>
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
