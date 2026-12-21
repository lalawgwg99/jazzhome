"use client";

import { useState} from "react";
import { ModelRecommendations } from "@/components/models/ModelRecommendations";
import { AcHeatDiagram } from "./diagrams";
import Link from "next/link";
import {
AC_FORMULA,
AC_INSTALL_FEES,
COMBINED_SUBSIDY_MAX,
SCRAP_SUBSIDY,
TAX_REFUND,
calculateAcCooling,
formatTwd,
getAcTaxRefund,
} from "@/lib/site-data";

const TAIWAN_ROOM_PRESETS = [
{ label: "小臥室/書房", ping: 3.5},
{ label: "一般主臥房", ping: 5},
{ label: "主臥加衛浴", ping: 7},
{ label: "一般客廳", ping: 9},
{ label: "客餐廳開放", ping: 12},
{ label: "透天大客廳", ping: 16},
];

export function AcCalculator() {
const [inputMode, setInputMode] = useState<"ping" | "meters">("ping");
const [ping, setPing] = useState(5.0);
const [lengthM, setLengthM] = useState(4.0);
const [widthM, setWidthM] = useState(4.0);

// Taiwan environmental factors
const [isTopFloor, setIsTopFloor] = useState(false);
const [isWestFacing, setIsWestFacing] = useState(false);
const [isOpenSpace, setIsOpenSpace] = useState(false);
const [hasHighCeiling, setHasHighCeiling] = useState(false);
const [hasHeavyHeat, setHasHeavyHeat] = useState(false);

const [hasOldAcToScrap, setHasOldAcToScrap] = useState(false);
const [copied, setCopied] = useState(false);

// Effective Ping
const currentPing =
inputMode === "meters"
? Math.round(((lengthM * widthM) / AC_FORMULA.sqMetersPerPing) * 10) / 10
: ping;

// 共用 site-data.ts 冷房能力與熱源加成公式
const { multiplier, calculatedKw, calculatedTons, suggestedKw} =
calculateAcCooling({
pings: currentPing,
isTopFloor,
isWestFacing,
isOpenSpace,
hasHighCeiling,
hasHeavyHeat,
});

// 2026 Taiwan Subsidies Calculation
const scrapSubsidy = hasOldAcToScrap? SCRAP_SUBSIDY.amount: 0;
const taxRefund = getAcTaxRefund(suggestedKw);
const totalGovSavings = scrapSubsidy + taxRefund;

// Yearly Summer Electricity savings estimate (vs old fixed-speed tier 4/5)
const yearlyPowerSavings =
Math.round((120 * 8 * (suggestedKw * 0.38) * 4.5) / 100) * 100;

// 銅管要多粗（超出標準長度時，每米這樣算）（直接讀 site-data.ts）
const matchedCopperFee =
suggestedKw <= 3.6? AC_INSTALL_FEES.items[0]: AC_INSTALL_FEES.items[1];

const heatPercent = Math.round((multiplier - 1) * 100);

const buildReportText = () =>
`\n房間坪數：${currentPing} 坪\n房間熱不熱的條件：${
[
isTopFloor && `頂樓/鐵皮(+${AC_FORMULA.heatFactors.topFloor * 100}%)`,
isWestFacing &&
`西曬/落地大窗(+${AC_FORMULA.heatFactors.westFacing * 100}%)`,
isOpenSpace &&
`客餐廳開放格局(+${AC_FORMULA.heatFactors.openSpace * 100}%)`,
hasHighCeiling &&
`挑高空間(+${AC_FORMULA.heatFactors.highCeiling * 100}%)`,
hasHeavyHeat &&
`多人/電器熱源(+${AC_FORMULA.heatFactors.heavyHeat * 100}%)`,
]
.filter(Boolean)
.join("、") || "一般房間，沒有特別熱"
}\n房間實際需要的大小：${calculatedKw} kW（約 ${calculatedTons} 噸，噸是賣場常用的說法）\n建議買的大小：${suggestedKw} kW 機種\n銅管超出標準長度時怎麼算：${matchedCopperFee.item}（${matchedCopperFee.price}）\n買新機可以領回（補助＋退稅）：NT$ ${totalGovSavings.toLocaleString()} 元（${
hasOldAcToScrap
? `汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)} + `
: "沒有舊機回收，只有"
}貨物稅退稅 $${taxRefund}；汰舊補助購買期限至 ${SCRAP_SUBSIDY.purchaseDeadline}）\n跟舊定頻機比，一個夏天大約省電費：約 NT$ ${yearlyPowerSavings.toLocaleString()} 元 / 夏季（用夏天 120 天、每天開 8 小時、電價每度 4.5 元估的）`;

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
{/* Step 01: Area Input */}
<div>
<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 01
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
房間有幾坪？
</h2>
</div>

<div className="flex gap-2">
<button
type="button"
onClick={() => setInputMode("ping")}
className={`skm-btn min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
inputMode === "ping"
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
直接選坪數
</button>
<button
type="button"
onClick={() => setInputMode("meters")}
className={`skm-btn min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
inputMode === "meters"
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
長寬公尺換算
</button>
</div>
</div>

{inputMode === "ping"? (
<div className="mt-5">
<div className="flex items-center gap-4">
<input
type="range"
min={1.5}
max={25}
step={0.5}
value={ping}
onChange={(e) => setPing(Number(e.target.value))}
aria-label="房間坪數"
className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-[#EAE1DB] accent-[#A67C52]"
/>
<div className="shrink-0 text-right">
<span className="font-mono text-[28px] font-extrabold leading-none text-[#A67C52]">
{ping}
</span>
<span className="ml-1 text-sm font-semibold text-[#111111]">
坪
</span>
</div>
</div>

<div className="mt-4 flex flex-wrap gap-2">
{TAIWAN_ROOM_PRESETS.map((preset) => (
<button
key={preset.label}
type="button"
onClick={() => setPing(preset.ping)}
className={`skm-btn min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
ping === preset.ping
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
{preset.label}（{preset.ping}坪）
</button>
))}
</div>
</div>
): (
<div className="mt-5">
<div className="grid gap-5 sm:grid-cols-2">
<div>
<label
htmlFor="room-length"
className="text-sm font-medium text-[#666666]"
>
房間長度（公尺 m）
</label>
<input
id="room-length"
type="number"
step="0.1"
min="1"
max="20"
value={lengthM}
onChange={(e) =>
setLengthM(Math.max(1, Number(e.target.value)))
}
className="mt-1.5 min-h-[48px] w-full rounded-md border border-black/[0.15] bg-white px-3 text-lg font-bold text-[#111111]"
/>
</div>

<div>
<label
htmlFor="room-width"
className="text-sm font-medium text-[#666666]"
>
房間寬度（公尺 m）
</label>
<input
id="room-width"
type="number"
step="0.1"
min="1"
max="20"
value={widthM}
onChange={(e) =>
setWidthM(Math.max(1, Number(e.target.value)))
}
className="mt-1.5 min-h-[48px] w-full rounded-md border border-black/[0.15] bg-white px-3 text-lg font-bold text-[#111111]"
/>
</div>
</div>

<p className="mt-4 border-t border-black/[0.08] pt-3 font-mono text-sm text-[#555555]">
{lengthM}m × {widthM}m = {(lengthM * widthM).toFixed(1)} 平方公尺
<span className="ml-3 font-bold text-[#8C6438]">
約 {currentPing} 坪
</span>
</p>
</div>
)}
</div>

{/* Step 02: Heat Source Multipliers */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<div className="flex items-baseline justify-between gap-2">
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 02
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
房間會不會特別熱？
</h2>
</div>
<span className="shrink-0 font-mono text-sm font-semibold text-[#8C6438]">
目前 +{heatPercent}%（上限 +{AC_FORMULA.maxHeatPercent}%）
</span>
</div>

<div className="mt-2 divide-y divide-black/[0.08]">
<ToggleRow
label="頂樓加蓋 / 頂樓無遮蔽戶"
desc="住頂樓，屋頂整天曬太陽，房間比較熱，要買大一點 (+20%)"
checked={isTopFloor}
onChange={setIsTopFloor}
/>
<ToggleRow
label="嚴重西曬 / 大面積落地玻璃窗"
desc="下午太陽直接曬進來，房間熱得快，要買大一點 (+20%)"
checked={isWestFacing}
onChange={setIsWestFacing}
/>
<ToggleRow
label="客餐廳連通 / 開放式廚房格局"
desc="沒有隔間，冷氣會跑到走廊和廚房，範圍比較大 (+15%)"
checked={isOpenSpace}
onChange={setIsOpenSpace}
/>
<ToggleRow
label="室內挑高 (> 3.2 米)"
desc="天花板比較高，要冷的空氣比較多 (+15%)"
checked={hasHighCeiling}
onChange={setHasHighCeiling}
/>
<ToggleRow
label="常備多台電腦/伺服器/多人聚會"
desc="電腦多、或常常有 4 個人以上在房間裡 (+10%)"
checked={hasHeavyHeat}
onChange={setHasHeavyHeat}
/>
</div>
</div>

<AcHeatDiagram />

{/* Step 03: Old AC Scrap Toggle */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 03
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
有舊冷氣要回收嗎？
</h2>

<label
className={`-mx-3 mt-4 flex min-h-[56px] cursor-pointer items-center justify-between gap-3 px-3 py-4 transition-colors ${
hasOldAcToScrap? "bg-[#F7F3EE]": "hover:bg-[#F3EFE9]"
}`}
>
<div className="flex items-start gap-3">
<input
id="scrap-check"
type="checkbox"
checked={hasOldAcToScrap}
onChange={(e) => setHasOldAcToScrap(e.target.checked)}
className="mt-1 h-5 w-5 shrink-0 rounded accent-[#A67C52]"
/>
<div>
<p className="text-base font-bold text-[#111111]">
我有舊冷氣要回收（記得拿廢四機聯單第三聯，就是申請補助要用的那張紙）
</p>
<p className="text-sm text-[#555555]">
可以多領經濟部汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)}，合計最高 $
{formatTwd(COMBINED_SUBSIDY_MAX)}
</p>
</div>
</div>
<span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#8C6438]">
+${formatTwd(SCRAP_SUBSIDY.amount)}
</span>
</label>
</div>
</div>

{/* Right result — flat dark color block, full-bleed on mobile */}
<div
id="ac-result-card"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">算好了，建議買這麼大</span>
</div>

<div className="mt-5 flex items-end justify-between gap-3">
<div>
<p className="text-sm text-stone-300">建議買的冷氣大小（kW 是冷氣大小的單位，數字越大吹的坪數越多）</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{suggestedKw}{" "}
<span className="font-sans text-base font-normal text-stone-300">
kW
</span>
</p>
</div>
<div className="text-right">
<p className="text-xs text-stone-400">房間實際需要的大小（噸是賣場常用的另一種說法）</p>
<p className="mt-1 whitespace-nowrap font-mono text-base font-bold text-white">
{calculatedKw} kW · 約 {calculatedTons} 噸
</p>
</div>
</div>

<p className="mt-3 text-sm font-medium text-emerald-300">
✓ 選 1 級能效的變頻機種比較省電（CSPF 是省電成績，數字越高越省電）
</p>
<p className="mt-2 text-sm leading-relaxed text-stone-200">
{currentPing} 坪{heatPercent > 0 ? `、熱源多加 ${heatPercent}%` : ""}，買 {suggestedKw} kW 剛好，再小一級夏天會一直全速跑、電費反而高。
<span className="text-stone-400">假設：每坪約 {AC_FORMULA.baseKwPerPing} kW、標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米。</span>
</p>

{/* Key Financial & Pipe Spec Breakdown */}
<div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
<div className="flex items-baseline justify-between gap-2">
<span className="text-stone-300">買新機可以領回多少（補助＋退稅）</span>
<span className="font-mono text-lg font-extrabold text-[#D4AF37]">
NT$ {totalGovSavings.toLocaleString()}
</span>
</div>
<p className="text-xs text-stone-400">
{hasOldAcToScrap
? `汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)} ＋ 貨物稅退稅 $${formatTwd(taxRefund)}`
: `僅貨物稅退稅 $${formatTwd(taxRefund)}（勾選舊機回收可多領 $${formatTwd(SCRAP_SUBSIDY.amount)}）`}
</p>

<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">跟舊定頻機比，一個夏天大約省多少電費</span>
<span className="font-mono font-bold text-white">
約 NT$ {yearlyPowerSavings.toLocaleString()} / 年
</span>
</div>
<p className="text-sm text-stone-400">
夏天每個月平均約省 NT$ {Math.round(yearlyPowerSavings / 4).toLocaleString()}（用一個夏天 120 天、每天開 8 小時估的，實際看你怎麼開）
</p>

<div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
<span className="text-stone-300">銅管要多粗（超出標準長度時，每米這樣算）</span>
<span className="text-right font-mono font-semibold text-[#D4AF37]">
{matchedCopperFee.item.replace("銅管超出 5 米", "銅管超出")}（{matchedCopperFee.price}）
</span>
</div>
</div>

{/* Actions */}
<div className="mt-6 space-y-2.5">
<Link
href="/tools/ac-install-checklist"
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
>
<span>下一步：算裝這台大概會多收多少</span>
<span>→</span>
</Link>

<button
type="button"
onClick={handleCopy}
className="skm-btn flex min-h-[44px] w-full items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-stone-300 hover:text-white"
>
{copied? "✓ 已複製這份試算結果": "📋 複製這份試算結果"}
</button>
</div>

<p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-stone-400">
⚠️ 補助要留意時間：汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 買新機和回收舊機都要在{" "}
<strong className="text-stone-200">{SCRAP_SUBSIDY.purchaseDeadline}</strong>{" "}
前完成，申請到 {SCRAP_SUBSIDY.applyDeadline}（{SCRAP_SUBSIDY.quotaNote}）；貨物稅退稅到{" "}
{TAX_REFUND.policyDeadline}。
</p>
</div>
</div>

<ModelRecommendations suggestedKw={suggestedKw} />

{/* Reference notes — open text, hairline separated */}
<div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
<div className="border-t border-black/[0.08] pt-6">
<p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#B45309]">
補助什麼時候截止
</p>
<p className="mt-2 text-base leading-relaxed text-[#444444]">
汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 買新機和回收舊機都要在{" "}
<strong className="text-[#111111]">{SCRAP_SUBSIDY.purchaseDeadline}</strong> 前完成，申請到{" "}
<strong className="text-[#111111]">{SCRAP_SUBSIDY.applyDeadline}</strong>（{SCRAP_SUBSIDY.cnaNote}）。要申請的話，到
{SCRAP_SUBSIDY.officialName}官網{" "}
<a
href={SCRAP_SUBSIDY.officialUrl}
target="_blank"
rel="noreferrer"
className="font-bold text-[#8C6438] underline break-all"
>
save3000.moeaea.gov.tw
</a>
。
</p>
</div>

<div className="border-t border-black/[0.08] pt-6">
<p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
常見冷氣大小對照（級距就是賣場賣的那幾種固定大小）
</p>
<p className="mt-2 text-base leading-relaxed text-[#444444]">
2.2kW (3-4坪)、2.8kW (4-5坪)、3.6kW (6-7坪)、4.1kW (7-8坪)、5.0kW
(8-10坪)、6.3kW (10-12坪)、7.1kW (12-14坪)。如果房間在頂樓或會西曬，不要只看坪數，照上面算出的{" "}
<strong className="text-[#111111]">{suggestedKw} kW</strong> 買。
</p>
</div>
</div>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
{currentPing} 坪建議 <span className="text-[#D4AF37]">{suggestedKw} kW</span>
<span className="mx-1.5 text-stone-500">·</span>
補助{" "}
<span className="text-[#D4AF37]">
${totalGovSavings.toLocaleString()}
</span>
</p>
</div>
<a
href="#ac-result-card"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看報告 ↓
</a>
</div>
</div>
</div>
);
}

function ToggleRow({
label,
desc,
checked,
onChange,
}: {
label: string;
desc: string;
checked: boolean;
onChange: (val: boolean) => void;
}) {
return (
<div className="flex min-h-[56px] items-center justify-between gap-4 py-3.5">
<div>
<p className="text-base font-bold text-[#111111]">{label}</p>
<p className="text-sm text-[#666666]">{desc}</p>
</div>
<button
type="button"
role="switch"
aria-checked={checked}
aria-label={label}
onClick={() => onChange(!checked)}
className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
checked? "bg-[#A67C52]": "bg-[#E5E5EA]"
}`}
>
<span
className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
checked? "translate-x-[28px]": "translate-x-1"
}`}
/>
</button>
</div>
);
}
