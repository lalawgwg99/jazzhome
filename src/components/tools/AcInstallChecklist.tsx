"use client";

import { useState} from "react";
import { AcInstallDiagram } from "./diagrams";
import {
AC_INSTALL_FEES,
COMBINED_SUBSIDY_MAX,
SCRAP_SUBSIDY,
TAX_REFUND,
formatTwd,
} from "@/lib/site-data";

interface CheckItem {
id: string;
label: string;
detail: string;
stage: "before" | "during" | "after";
}

const CHECKLIST_ITEMS: CheckItem[] = [
// Phase 1: Before
{
id: "tonnage_verified",
label: "1. 冷氣大小算好了嗎（頂樓西曬有算進去）",
detail: "頂樓、西曬、挑高、客餐廳連通這些會讓房間比較熱的情況都算進去了，買的大小夠，下午才不會吹不涼。",
stage: "before",
},
{
id: "outdoor_space",
label: "2. 室外機放哪裡，先跟管委會確認",
detail: "左右留 20~30 公分、後面留 15 公分讓它進風，前面不要有格柵擋住；放的位置要符合大樓管委會的規定。",
stage: "before",
},
{
id: "extra_fee_sheet",
label: "3. 先拿到加價明細表",
detail: "銅管超過 5 米每米多少錢、洗洞多少、鐵架多少，先寫清楚。買之前先問清楚標準安裝含什麼、超出怎麼算，裝機當天比較不會有爭議。",
stage: "before",
},
{
id: "power_supply",
label: "4. 冷氣有自己的電路（220V）和接地線",
detail: "電箱裡要有一個專門給冷氣的開關（NFB 就是那個開關），不要跟微波爐、電熱水器共用同一條電路。",
stage: "before",
},

// Phase 2: During
{
id: "vacuum_done",
label: "5. 抽真空抽滿 15～20 分鐘，再檢查有沒有漏",
detail: "這一步是把銅管裡的空氣抽掉，不能用冷媒沖一沖代替（R32、R410A 是冷媒的種類）。抽完等 5 分鐘，看指針有沒有往回跑，沒跑才表示沒漏。",
stage: "during",
},
{
id: "flaring_lock",
label: "6. 銅管接頭做平、鎖緊",
detail: "銅管接頭（喇叭口）要平整、沒有裂痕，用扭力扳手照原廠規定的力道鎖緊，冷媒才不會慢慢漏掉。",
stage: "during",
},
{
id: "drain_slope",
label: "7. 排水管要有往下的斜度",
detail: "冷氣滴下來的水要能自己流出去（斜度至少 1/100），管子不要凹下去積水；流不出去的地方，才需要另外裝排水泵浦。",
stage: "during",
},

// Phase 3: After
{
id: "water_test",
label: "8. 倒水試排水有沒有漏",
detail: "裝完請師傅倒 500～1000cc 清水進去，你親眼看水有沒有順利流到室外、機器和牆面有沒有滲水。",
stage: "after",
},
{
id: "run_30min",
label: "9. 開最強冷風跑 30 分鐘，看夠不夠冷",
detail: "吹出來的風要比吸進去的風冷 8～10°C 以上；順便試擺葉、定時和靜音模式是不是都正常。",
stage: "after",
},
{
id: "subsidy_docs",
label: "10. 發票要寫型號，回收單第三聯要拿到",
detail: `發票要寫清楚室內機和室外機的型號，申請補助才不會被退件；舊機回收要拿『廢四機聯單第三聯』。符合條件的話，最高可以領回 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元（汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)}＋退稅 $${formatTwd(TAX_REFUND.maxAmount)}）。`,
stage: "after",
},
];

// 共用 site-data.ts 安裝行情（單一資料源，絕不硬寫數字）
const TAIWAN_EXTRA_FEES = AC_INSTALL_FEES.items;
const FEE_MAP = Object.fromEntries(TAIWAN_EXTRA_FEES.map((f) => [f.id, f]));

const STAGE_CONFIG = {
before: {
num: "01",
name: "第一階段：購買前確認",
subtitle: "裝之前先寫清楚，裝機當天比較不會有爭議",
badge: "購機前",
},
during: {
num: "02",
name: "第二階段：安裝當日施工確認",
subtitle: "施工當天看這幾步，做不好以後容易漏水或不冷",
badge: "施工中",
},
after: {
num: "03",
name: "第三階段：裝完檢查＋補助單據",
subtitle: `裝完先試排水和冷度，單據收好才能申請補助，最高 $${formatTwd(COMBINED_SUBSIDY_MAX)} 元`,
badge: "驗收與補助",
},
};

type PipeSpec = "copper-23" | "copper-245";
type BracketType = "none" | "bracket-galvanized" | "bracket-stainless";

interface QuoteLine {
label: string;
qtyText: string;
min: number;
max: number;
}

export function AcInstallChecklist() {
// Interactive Quote Estimator States
const [pipeSpec, setPipeSpec] = useState<PipeSpec>("copper-23");
const [totalCopperMeters, setTotalCopperMeters] = useState(8);
const [bracketType, setBracketType] = useState<BracketType>("bracket-galvanized");
const [drillCount, setDrillCount] = useState(1);
const [needDrainPump, setNeedDrainPump] = useState(false);
const [needRemoveOldAc, setNeedRemoveOldAc] = useState(false);
const [needHazardWork, setNeedHazardWork] = useState(false);
const [trunkingMeters, setTrunkingMeters] = useState(0);
const [quoteCopied, setQuoteCopied] = useState(false);

// Checklist States
const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
const [showFeeTable, setShowFeeTable] = useState(false);
const [copied, setCopied] = useState(false);

// Calculate quote lines strictly from site-data.ts
const extraCopperMeters = Math.max(
0,
totalCopperMeters - AC_INSTALL_FEES.standardCopperPipeMeters
);
const quoteLines: QuoteLine[] = [];

if (extraCopperMeters > 0) {
const f = FEE_MAP[pipeSpec];
quoteLines.push({
label: f.item,
qtyText: `超長 ${extraCopperMeters} 米（總長 ${totalCopperMeters} 米扣標準 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米）`,
min: f.minPrice * extraCopperMeters,
max: f.maxPrice * extraCopperMeters,
});
}

if (bracketType!== "none") {
const f = FEE_MAP[bracketType];
quoteLines.push({
label: f.item,
qtyText: "1 組",
min: f.minPrice,
max: f.maxPrice,
});
}

if (drillCount > 0) {
const f = FEE_MAP["rc-drilling"];
quoteLines.push({
label: f.item,
qtyText: `${drillCount} 洞`,
min: f.minPrice * drillCount,
max: f.maxPrice * drillCount,
});
}

if (needDrainPump) {
const f = FEE_MAP["drain-pump"];
quoteLines.push({
label: f.item,
qtyText: "1 台",
min: f.minPrice,
max: f.maxPrice,
});
}

if (trunkingMeters > 0) {
const f = FEE_MAP["pipe-trunking"];
quoteLines.push({
label: f.item,
qtyText: `${trunkingMeters} 米`,
min: f.minPrice * trunkingMeters,
max: f.maxPrice * trunkingMeters,
});
}

if (needRemoveOldAc) {
const f = FEE_MAP["remove-old-ac"];
quoteLines.push({
label: f.item,
qtyText: "1 次",
min: f.minPrice,
max: f.maxPrice,
});
}

if (needHazardWork) {
const f = FEE_MAP["hazard-install"];
quoteLines.push({
label: f.item,
qtyText: "1 次",
min: f.minPrice,
max: f.maxPrice,
});
}

const totalMin = quoteLines.reduce((sum, l) => sum + l.min, 0);
const totalMax = quoteLines.reduce((sum, l) => sum + l.max, 0);

const buildQuoteText = () => {
const detailText =
quoteLines.length > 0
? quoteLines
.map(
(l) =>
`• ${l.label}（${l.qtyText}）：$${formatTwd(l.min)} ～ $${formatTwd(l.max)}`
)
.join("\n")
: "• 目前都在標準安裝範圍內，沒有另外加價的項目";
return `\n${detailText}\n\n大概要多收的總額（僅供參考）：NT$ ${formatTwd(totalMin)} ～ NT$ ${formatTwd(totalMax)}\n（${AC_INSTALL_FEES.pendingRetailNote}）`;
};

const handleCopyQuote = () => {
navigator.clipboard.writeText(buildQuoteText()).then(() => {
setQuoteCopied(true);
setTimeout(() => setQuoteCopied(false), 2500);
});
};

const handleResetQuote = () => {
setPipeSpec("copper-23");
setTotalCopperMeters(5);
setBracketType("none");
setDrillCount(0);
setNeedDrainPump(false);
setNeedRemoveOldAc(false);
setNeedHazardWork(false);
setTrunkingMeters(0);
};

const toggleItem = (id: string) => {
setCheckedIds((prev) => {
const next = new Set(prev);
if (next.has(id)) next.delete(id);
else next.add(id);
return next;
});
};

const handleSelectAll = () => {
if (checkedIds.size === CHECKLIST_ITEMS.length) {
setCheckedIds(new Set());
} else {
setCheckedIds(new Set(CHECKLIST_ITEMS.map((i) => i.id)));
}
};

const progressPercent = Math.round((checkedIds.size / CHECKLIST_ITEMS.length) * 100);

const handleCopySummary = () => {
const lines = CHECKLIST_ITEMS.map((item) => {
const isChecked = checkedIds.has(item.id);
return `[${isChecked? "✓": " "}] ${item.label} (${item.detail})`;
});

const summary =
`\n\n` +
lines.join("\n");
navigator.clipboard.writeText(summary).then(() => {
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
{/* Step 01: Copper Pipe Spec */}
<div>
<div className="flex items-end justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 01
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
銅管要多粗
</h2>
</div>
<span className="shrink-0 text-sm text-[#777777]">看冷氣大小選</span>
</div>

<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
{[
{
id: "copper-23" as const,
title: "2分3分銅管",
sub: "冷氣 2.2～3.6 kW 用這種（小坪數、臥室）",
price: FEE_MAP["copper-23"].price,
},
{
id: "copper-245" as const,
title: "2分4分 / 5分銅管",
sub: "冷氣 4.1 kW 以上用這種（客廳、大空間）",
price: FEE_MAP["copper-245"].price,
},
].map((opt) => {
const selected = pipeSpec === opt.id;
return (
<button
key={opt.id}
type="button"
onClick={() => setPipeSpec(opt.id)}
aria-pressed={selected}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{opt.title}</p>
<p
className={`mt-1 text-sm ${
selected? "text-stone-300": "text-[#555555]"
}`}
>
{opt.sub}
</p>
<p
className={`mt-2 font-mono text-sm font-bold ${
selected? "text-[#D4AF37]": "text-[#8C6438]"
}`}
>
{opt.price}
</p>
</button>
);
})}
</div>
</div>

<AcInstallDiagram />

{/* Step 02: Copper Pipe Length */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<div className="flex items-end justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 02
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
銅管一共要多長
</h2>
</div>
<span className="shrink-0 text-sm text-[#777777]">
標準安裝通常含 {AC_INSTALL_FEES.standardCopperPipeMeters} 米
</span>
</div>

<div className="mt-5 flex items-center gap-4">
<input
type="range"
min={5}
max={20}
step={1}
value={totalCopperMeters}
onChange={(e) => setTotalCopperMeters(Number(e.target.value))}
aria-label="銅管總長度（米）"
className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-[#EAE1DB] accent-[#A67C52]"
/>
<div className="shrink-0 text-right">
<span className="font-mono text-[28px] font-extrabold leading-none text-[#A67C52]">
{totalCopperMeters}
</span>
<span className="ml-1 text-sm font-semibold text-[#111111]">米</span>
<span className="ml-1.5 text-sm text-[#777777]">
（超長 {extraCopperMeters} 米）
</span>
</div>
</div>

<p className="mt-4 border-t border-black/[0.08] pt-3 text-sm leading-relaxed text-[#555555]">
ⓘ 標準安裝通常含 {AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管和控制線，超過 {AC_INSTALL_FEES.standardCopperPipeMeters} 米的部分才另外算錢。各通路標準安裝含的內容可能不同，買之前先確認。
</p>
</div>

{/* Step 03: Outdoor Bracket */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<div className="flex items-end justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 03
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
室外機要不要裝鐵架
</h2>
</div>
<span className="shrink-0 text-sm text-[#777777]">放地面不用，掛牆上才要</span>
</div>

<div className="mt-4 grid gap-2.5 sm:grid-cols-3">
{[
{
id: "none" as const,
label: "已有平台 / 落地",
sub: "不用另外買鐵架",
price: "$0",
},
{
id: "bracket-galvanized" as const,
label: "鍍鋅 A 架",
sub: "一般常用這種",
price: FEE_MAP["bracket-galvanized"].price,
},
{
id: "bracket-stainless" as const,
label: "不鏽鋼架",
sub: "比較不容易生鏽",
price: FEE_MAP["bracket-stainless"].price,
},
].map((opt) => {
const selected = bracketType === opt.id;
return (
<button
key={opt.id}
type="button"
onClick={() => setBracketType(opt.id)}
aria-pressed={selected}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{opt.label}</p>
<p
className={`mt-1 text-sm ${
selected? "text-stone-300": "text-[#555555]"
}`}
>
{opt.sub}
</p>
<p
className={`mt-1.5 font-mono text-sm font-bold ${
selected? "text-[#D4AF37]": "text-[#8C6438]"
}`}
>
{opt.price}
</p>
</button>
);
})}
</div>
</div>

{/* Steps 04 & 05: Steppers */}
<div className="mt-10 grid gap-8 border-t border-black/[0.08] pt-8 sm:grid-cols-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 04
</span>
<p className="mt-1 text-lg font-bold text-[#111111]">
洗洞（穿鋼筋水泥牆）
</p>
<p className="text-sm text-[#555555]">要穿過鋼筋水泥牆才需要，牆厚 15~20 公分內</p>
<div className="mt-3 flex items-center justify-between gap-2">
<span className="font-mono text-sm font-bold text-[#8C6438]">
{FEE_MAP["rc-drilling"].price}
</span>
<div className="flex items-center gap-2">
<button
type="button"
onClick={() => setDrillCount(Math.max(0, drillCount - 1))}
className="skm-btn h-11 w-11 rounded-md bg-[#F3EFE9] text-lg font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label="減少洗洞數"
>
−
</button>
<span className="w-8 text-center font-mono text-lg font-bold text-[#111111]">
{drillCount}
</span>
<button
type="button"
onClick={() => setDrillCount(Math.min(4, drillCount + 1))}
className="skm-btn h-11 w-11 rounded-md bg-[#F3EFE9] text-lg font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label="增加洗洞數"
>
+
</button>
</div>
</div>
</div>

<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 05
</span>
<p className="mt-1 text-lg font-bold text-[#111111]">
管線外蓋（化妝管槽，幾米）
</p>
<p className="text-sm text-[#555555]">把外露管線包起來，好看也保護管線</p>
<div className="mt-3 flex items-center justify-between gap-2">
<span className="font-mono text-sm font-bold text-[#8C6438]">
{FEE_MAP["pipe-trunking"].price}
</span>
<div className="flex items-center gap-2">
<button
type="button"
onClick={() => setTrunkingMeters(Math.max(0, trunkingMeters - 1))}
className="skm-btn h-11 w-11 rounded-md bg-[#F3EFE9] text-lg font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label="減少管槽米數"
>
−
</button>
<span className="w-8 text-center font-mono text-lg font-bold text-[#111111]">
{trunkingMeters}
</span>
<button
type="button"
onClick={() => setTrunkingMeters(Math.min(15, trunkingMeters + 1))}
className="skm-btn h-11 w-11 rounded-md bg-[#F3EFE9] text-lg font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label="增加管槽米數"
>
+
</button>
</div>
</div>
</div>
</div>

{/* Special Environment Items */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<div className="flex items-baseline justify-between gap-2">
<p className="text-[26px] font-bold leading-snug text-[#111111]">
特殊環境項目
</p>
<span className="shrink-0 text-sm text-[#777777]">依現場情況選填</span>
</div>

<div className="mt-2 divide-y divide-black/[0.08]">
{[
{
checked: needDrainPump,
onChange: setNeedDrainPump,
label: "排水泵浦（水流不出去時用）",
desc: "排水管沒辦法往下斜、水流不出去時才要裝",
price: FEE_MAP["drain-pump"].price,
},
{
checked: needRemoveOldAc,
onChange: setNeedRemoveOldAc,
label: "拆舊分離式冷氣",
desc: "這是拆的工錢，跟免費回收清運是兩件事",
price: FEE_MAP["remove-old-ac"].price,
},
{
checked: needHazardWork,
onChange: setNeedHazardWork,
label: "外牆危險施工",
desc: "外面沒有地方站，要吊掛作業才會收這筆",
price: FEE_MAP["hazard-install"].price,
},
].map((item) => (
<label
key={item.label}
className={`-mx-3 flex min-h-[56px] cursor-pointer items-center justify-between gap-3 px-3 py-4 transition-colors ${
item.checked? "bg-[#F7F3EE]": "hover:bg-[#F3EFE9]"
}`}
>
<div className="flex items-start gap-3">
<input
type="checkbox"
checked={item.checked}
onChange={(e) => item.onChange(e.target.checked)}
className="mt-1 h-5 w-5 shrink-0 rounded accent-[#A67C52]"
/>
<div>
<p className="text-base font-bold text-[#111111]">{item.label}</p>
<p className="text-sm text-[#555555]">{item.desc}</p>
</div>
</div>
<span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#8C6438]">
{item.price}
</span>
</label>
))}
</div>

<div className="mt-4 flex justify-end">
<button
type="button"
onClick={handleResetQuote}
className="min-h-[44px] text-sm font-semibold text-[#777777] underline underline-offset-4 hover:text-[#111111]"
>
重設為標準安裝（$0）
</button>
</div>
</div>
</div>

{/* Right result — flat dark color block, full-bleed on mobile */}
<div
id="install-quote-result"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">算好了</span>
</div>

<p className="mt-5 text-sm text-stone-300">裝機當天大概會多收這麼多（行情僅供參考）</p>
<p className="mt-1 font-mono text-[40px] font-extrabold leading-tight tracking-tight text-[#D4AF37] sm:text-5xl">
{totalMax === 0
? "NT$ 0"
: `NT$ ${formatTwd(totalMin)} ～ ${formatTwd(totalMax)}`}
</p>

<p className="mt-2 text-xs leading-relaxed text-stone-400">
假設：標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米，勾的加項才另外算；行情為市場常見區間，實際以購買通路報價為準。
</p>
<p className="mt-3 text-sm font-medium text-emerald-300">
✓{" "}
{totalMax === 0
? "你勾的都在一般標準安裝範圍內，不用另外加錢（各通路含的內容可能不同，買之前先確認）"
: "這是照你上面勾的項目、用市場常見行情算出來的區間"}
</p>
{totalMax > 0 && (
<p className="mt-2 text-sm leading-relaxed text-stone-300">
區間的上限比下限多 NT$ {formatTwd(totalMax - totalMin)}，實際落在哪一端，看現場情況和各通路報價。這筆是裝機當天一次性的費用，不是每個月收。
</p>
)}

{/* Itemized Extra Fees */}
<div className="mt-6 border-t border-white/10 pt-4">
<p className="mb-3 font-mono text-xs text-stone-400">
多收的項目，一項一項列在這裡
</p>
{quoteLines.length === 0? (
<p className="text-sm text-stone-400">
你還沒勾任何要另外收錢的項目，所以是 0 元。
</p>
): (
<div className="space-y-3">
{quoteLines.map((line) => (
<div
key={line.label}
className="flex items-start justify-between gap-3 text-sm"
>
<div>
<p className="font-semibold text-white">{line.label}</p>
<p className="text-xs text-stone-400">{line.qtyText}</p>
</div>
<span className="whitespace-nowrap font-mono font-bold text-[#D4AF37]">
NT$ {formatTwd(line.min)} ～ {formatTwd(line.max)}
</span>
</div>
))}
</div>
)}
</div>

{/* Standard Included ($0) Reference */}
<div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-stone-400">
<div className="flex items-center justify-between gap-2">
<span>標準安裝有含的 {AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管和控制線</span>
<span>不另外收錢</span>
</div>
<div className="flex items-center justify-between gap-2">
<span>把室內機、室外機固定好</span>
<span>不另外收錢</span>
</div>
<div className="flex items-center justify-between gap-2">
<span>抽真空、開機試吹</span>
<span>不另外收錢</span>
</div>
</div>

{/* Actions */}
<div className="mt-6 space-y-2.5">
<button
type="button"
onClick={handleCopyQuote}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
>
{quoteCopied? "✓ 已複製試算明細至剪貼簿": "📋 複製試算明細至剪貼簿"}
</button>
</div>

<p className="mt-4 text-xs leading-relaxed text-stone-400">
ⓘ 這是市場常見行情整理（{AC_INSTALL_FEES.pendingRetailNote}）。實際多少，以師傅現場看過、寫下來的報價為準。各通路報價不同，買之前先問清楚標準安裝含什麼、超出怎麼算。
</p>
</div>
</div>

{/* Checklist progress — open section */}
<div className="border-t border-black/[0.08] pt-8">
<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
<div className="flex-1">
<div className="flex items-baseline justify-between gap-2">
<p className="text-base font-bold text-[#111111]">
檢查進度
<span className="ml-2 text-sm font-normal text-[#777777]">
（已勾 {checkedIds.size} / {CHECKLIST_ITEMS.length} 項）
</span>
</p>
<span className="font-mono text-2xl font-extrabold text-[#A67C52]">
{progressPercent}%
</span>
</div>
<div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EDE6DC]">
<div
className="h-full rounded-full bg-[#A67C52] transition-all duration-300 ease-out"
style={{ width: `${progressPercent}%`}}
/>
</div>
</div>

<div className="flex items-center gap-2 shrink-0">
<button
type="button"
onClick={handleSelectAll}
className="skm-btn min-h-[44px] rounded-md bg-[#F3EFE9] px-4 py-2 text-sm font-semibold text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
>
{checkedIds.size === CHECKLIST_ITEMS.length? "重設清單": "一鍵全選"}
</button>
<button
type="button"
onClick={handleCopySummary}
className="skm-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-sm font-semibold text-[#D4AF37] hover:bg-black"
>
{copied? "✓ 已複製報告": "📋 複製檢核進度報告"}
</button>
</div>
</div>
</div>

{/* Collapsible 11-item market fee table */}
<div className="border-y border-black/[0.08]">
<button
type="button"
onClick={() => setShowFeeTable(!showFeeTable)}
aria-expanded={showFeeTable}
className="flex min-h-[56px] w-full items-center justify-between gap-3 py-4 text-left transition-colors hover:bg-[#F3EFE9]/60"
>
<div>
<p className="text-base font-bold text-[#111111]">
常被另外收錢的 11 個項目，行情大概多少
</p>
<p className="mt-0.5 text-sm text-[#777777]">
電源線延長、排水管延長這些都在裡面（一般標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米；{AC_INSTALL_FEES.pendingRetailNote}）
</p>
</div>
<span className="shrink-0 text-sm font-semibold text-[#A67C52]">
{showFeeTable? "收起行情 ▲": "展開行情 ▼"}
</span>
</button>

{showFeeTable && (
<div className="border-t border-black/[0.08] pb-6 pt-2">
{/* Desktop table */}
<table className="hidden w-full text-left text-base sm:table">
<thead>
<tr className="border-b border-black/[0.12] font-bold text-[#111111]">
<th className="py-3 pr-4 whitespace-nowrap">加價項目</th>
<th className="py-3 pr-4">規格說明</th>
<th className="py-3 whitespace-nowrap">市場常見行情（新台幣）</th>
</tr>
</thead>
<tbody className="divide-y divide-black/[0.08] text-[#444444]">
{TAIWAN_EXTRA_FEES.map((fee) => (
<tr key={fee.id}>
<td className="py-3.5 pr-4 font-semibold whitespace-nowrap text-[#111111]">
{fee.item}
</td>
<td className="py-3.5 pr-4 text-[#555555]">{fee.spec}</td>
<td className="py-3.5 font-mono font-bold whitespace-nowrap text-[#A67C52]">
{fee.price}
</td>
</tr>
))}
</tbody>
</table>

{/* Mobile stacked rows */}
<div className="divide-y divide-black/[0.08] sm:hidden">
{TAIWAN_EXTRA_FEES.map((fee) => (
<div key={fee.id} className="py-3.5">
<div className="flex items-baseline justify-between gap-3">
<p className="text-base font-bold text-[#111111]">{fee.item}</p>
<span className="shrink-0 font-mono text-sm font-bold text-[#A67C52]">
{fee.price}
</span>
</div>
<p className="mt-0.5 text-sm text-[#555555]">{fee.spec}</p>
</div>
))}
</div>

<p className="mt-4 text-sm text-[#777777]">
* 行情會看地區、施工難度和樓層有點不同，僅供參考。買之前先請店家寫清楚超出怎麼算（{AC_INSTALL_FEES.pendingRetailNote}）。
</p>
</div>
)}
</div>

{/* Three-stage inspection checklist */}
<div>
<h2 className="text-[26px] font-bold leading-snug text-[#111111]">
裝冷氣前、中、後，逐項打勾
</h2>
<p className="mt-1 text-base text-[#555555]">
裝機當天照著看，做完一項勾一項。
</p>

<div className="mt-8 space-y-12">
{(["before", "during", "after"] as const).map((stage) => {
const stageItems = CHECKLIST_ITEMS.filter((i) => i.stage === stage);
const stageConfig = STAGE_CONFIG[stage];

return (
<div key={stage}>
<div className="flex items-start gap-4">
<span className="font-mono text-[26px] font-extrabold leading-none text-[#A67C52]">
{stageConfig.num}
</span>
<div>
<h3 className="text-[22px] font-bold leading-snug text-[#111111] sm:text-[26px]">
{stageConfig.name}
</h3>
<p className="mt-0.5 text-sm text-[#777777]">
{stageConfig.subtitle}
<span className="ml-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
{stageConfig.badge}
</span>
</p>
</div>
</div>

<div className="mt-3 divide-y divide-black/[0.08] border-t border-black/[0.08]">
{stageItems.map((item) => {
const isChecked = checkedIds.has(item.id);
return (
<label
key={item.id}
className={`-mx-3 flex cursor-pointer items-start gap-2 px-3 py-4 transition-colors ${
isChecked? "bg-[#F7F3EE]/70": "hover:bg-[#F3EFE9]/60"
}`}
>
<button
type="button"
onClick={() => toggleItem(item.id)}
aria-pressed={isChecked}
aria-label={item.label}
className="flex h-11 w-11 shrink-0 items-center justify-center"
>
<span
className={`flex h-6 w-6 items-center justify-center rounded border transition-colors ${
isChecked
? "border-[#8C6438] bg-[#8C6438] text-white"
: "border-black/[0.3] bg-white"
}`}
>
{isChecked && (
<svg
className="h-4 w-4"
fill="none"
viewBox="0 0 24 24"
stroke="currentColor"
>
<path
strokeLinecap="round"
strokeLinejoin="round"
strokeWidth={3}
d="M5 13l4 4L19 7"
/>
</svg>
)}
</span>
</button>

<div className="min-w-0 flex-1 select-none pt-2">
<p
className={`text-base font-bold transition-colors ${
isChecked
? "text-[#8C6438] line-through decoration-black/25"
: "text-[#111111]"
}`}
>
{item.label}
</p>
<p className="mt-1 text-base leading-relaxed text-[#555555]">
{item.detail}
</p>
</div>
</label>
);
})}
</div>
</div>
);
})}
</div>
</div>

{/* Mobile Sticky Quote Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">裝機大概多收多少（一次性{quoteLines.length > 0 ? `・${quoteLines.length} 個加項` : ""}）</p>
<p className="truncate font-mono text-base font-bold text-[#D4AF37]">
{totalMax === 0
? "NT$ 0（標準安裝）"
: `$${formatTwd(totalMin)} ～ $${formatTwd(totalMax)}`}
</p>
</div>
<a
href="#install-quote-result"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看明細 ↓
</a>
</div>
</div>
</div>
);
}
