"use client";

import { useState} from "react";
import { AC_INSTALL_FEES, formatTwd} from "@/lib/site-data";

type AcSize = "small" | "large";
type Bracket = "none" | "galvanized" | "stainless";

const fee = (id: string) => AC_INSTALL_FEES.items.find((i) => i.id === id)!;

interface LineItem {
label: string;
qtyText: string;
unitText: string;
min: number;
max: number;
}

function Stepper({
label,
desc,
value,
unit,
min,
max,
onChange,
}: {
label: string;
desc: string;
value: number;
unit: string;
min: number;
max: number;
onChange: (v: number) => void;
}) {
return (
<div className="flex items-center justify-between gap-3 py-3">
<div className="min-w-0">
<p className="text-base font-bold text-[#111111]">{label}</p>
<p className="mt-0.5 text-sm leading-snug text-[#666666]">{desc}</p>
</div>
<div className="flex shrink-0 items-center gap-2">
<button
type="button"
onClick={() => onChange(Math.max(min, value - 1))}
className="skm-btn flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label={`減少${label}`}
>
−
</button>
<span className="w-16 text-center font-mono text-base font-bold text-[#111111]">
{value} {unit}
</span>
<button
type="button"
onClick={() => onChange(Math.min(max, value + 1))}
className="skm-btn flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
aria-label={`增加${label}`}
>
＋
</button>
</div>
</div>
);
}

function Toggle({
label,
desc,
value,
onChange,
}: {
label: string;
desc: string;
value: boolean;
onChange: (v: boolean) => void;
}) {
return (
<div className="flex items-center justify-between gap-3 py-3">
<div className="min-w-0">
<p className="text-base font-bold text-[#111111]">{label}</p>
<p className="mt-0.5 text-sm leading-snug text-[#666666]">{desc}</p>
</div>
<div className="flex shrink-0 gap-2">
{[
{ v: false, text: "不用"},
{ v: true, text: "要"},
].map((opt) => (
<button
key={opt.text}
type="button"
onClick={() => onChange(opt.v)}
className={`skm-btn min-h-[44px] rounded-md px-4 text-base font-bold transition-colors ${
value === opt.v
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
{opt.text}
</button>
))}
</div>
</div>
);
}

export function AcInstallCostEstimator() {
const [acSize, setAcSize] = useState<AcSize>("small");
const [copperMeters, setCopperMeters] = useState<number>(AC_INSTALL_FEES.standardCopperPipeMeters);
const [bracket, setBracket] = useState<Bracket>("none");
const [drilling, setDrilling] = useState(0);
const [drainPump, setDrainPump] = useState(false);
const [powerCable, setPowerCable] = useState(0);
const [drainPipe, setDrainPipe] = useState(0);
const [trunking, setTrunking] = useState(0);
const [removeOld, setRemoveOld] = useState(false);
const [hazard, setHazard] = useState(false);
const [copied, setCopied] = useState(false);

const copperFee = fee(acSize === "small"? "copper-23": "copper-245");
const extraCopper = Math.max(0, copperMeters - AC_INSTALL_FEES.standardCopperPipeMeters);

const items: LineItem[] = [];
if (extraCopper > 0) {
items.push({
label: `銅管超出 ${extraCopper} 米（${acSize === "small"? "2分3分": "2分4分/5分"}）`,
qtyText: `${extraCopper} 米`,
unitText: `$${formatTwd(copperFee.minPrice)}–${formatTwd(copperFee.maxPrice)}/米`,
min: extraCopper * copperFee.minPrice,
max: extraCopper * copperFee.maxPrice,
});
}
if (bracket!== "none") {
const f = fee(bracket === "galvanized"? "bracket-galvanized": "bracket-stainless");
items.push({
label: bracket === "galvanized"? "室外機鐵架（鍍鋅）": "室外機鐵架（不鏽鋼）",
qtyText: "1 組",
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/組`,
min: f.minPrice,
max: f.maxPrice,
});
}
if (drilling > 0) {
const f = fee("rc-drilling");
items.push({
label: "RC 牆洗洞",
qtyText: `${drilling} 洞`,
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/洞`,
min: drilling * f.minPrice,
max: drilling * f.maxPrice,
});
}
if (drainPump) {
const f = fee("drain-pump");
items.push({
label: "排水泵浦",
qtyText: "1 台",
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/台`,
min: f.minPrice,
max: f.maxPrice,
});
}
if (powerCable > 0) {
const f = fee("power-cable");
items.push({
label: "電源線延長",
qtyText: `${powerCable} 米`,
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/米`,
min: powerCable * f.minPrice,
max: powerCable * f.maxPrice,
});
}
if (drainPipe > 0) {
const f = fee("drain-pipe");
items.push({
label: "排水管延長",
qtyText: `${drainPipe} 米`,
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/米`,
min: drainPipe * f.minPrice,
max: drainPipe * f.maxPrice,
});
}
if (trunking > 0) {
const f = fee("pipe-trunking");
items.push({
label: "化妝管槽",
qtyText: `${trunking} 米`,
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/米`,
min: trunking * f.minPrice,
max: trunking * f.maxPrice,
});
}
if (removeOld) {
const f = fee("remove-old-ac");
items.push({
label: "拆舊機工資",
qtyText: "1 次",
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/次`,
min: f.minPrice,
max: f.maxPrice,
});
}
if (hazard) {
const f = fee("hazard-install");
items.push({
label: "外牆危險施工",
qtyText: "1 次",
unitText: `$${formatTwd(f.minPrice)}–${formatTwd(f.maxPrice)}/次`,
min: f.minPrice,
max: f.maxPrice,
});
}

const totalMin = items.reduce((s, i) => s + i.min, 0);
const totalMax = items.reduce((s, i) => s + i.max, 0);
const rangeText =
totalMin === 0 && totalMax === 0
? "NT$ 0"
: `NT$ ${formatTwd(totalMin)} – ${formatTwd(totalMax)}`;

const buildReportText = () => {
const today = new Date().toLocaleDateString("zh-TW", { timeZone: "Asia/Taipei"});
const lines = [
`${today}（Home365 家電研究室）`,
`冷氣大小：${acSize === "small"? "2.2–3.6kW（2分3分銅管）": "4.1kW 以上（2分4分/5分銅管）"}，銅管總長 ${copperMeters} 米（標準安裝含 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米）`,
];
if (items.length === 0) {
lines.push("大概要多收：NT$ 0（都在一般標準安裝範圍內；各通路含的內容可能不同，實際以購買通路說明為準）");
} else {
for (const i of items) {
lines.push(`・${i.label}：${i.qtyText} × ${i.unitText} ＝ $${formatTwd(i.min)}–${formatTwd(i.max)}`);
}
lines.push(`大概要多收的總額：${rangeText}`);
}
lines.push(
"提醒：一般標準安裝含銅管 5 米，超過另外算；回收清運和拆舊機工錢是兩件事；鐵架用哪種材質，價格不一樣，先確認。行情僅供參考，各通路報價不同，實際以現場報價為準。",
);
return lines.join("\n");
};

const handleCopy = async () => {
const text = buildReportText();
try {
await navigator.clipboard.writeText(text);
} catch {
const ta = document.createElement("textarea");
ta.value = text;
ta.style.position = "fixed";
ta.style.opacity = "0";
document.body.appendChild(ta);
ta.select();
document.execCommand("copy");
document.body.removeChild(ta);
}
setCopied(true);
setTimeout(() => setCopied(false), 2500);
};

return (
<div className="space-y-14 pb-24 md:pb-0">
<div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
<div className="lg:col-span-7">
{/* 步驟 01 冷氣大小 */}
<div>
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">步驟 01</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">你的冷氣多大台</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
{[
{ id: "small" as AcSize, label: "2.2–3.6kW", desc: `約 1–1.3 噸（噸是賣場說冷氣大小的另一種單位），銅管 2分3分，超出每米約 $${formatTwd(fee("copper-23").minPrice)}–${formatTwd(fee("copper-23").maxPrice)}`},
{ id: "large" as AcSize, label: "4.1kW 以上", desc: `約 1.5 噸以上，銅管 2分4分/5分，超出每米約 $${formatTwd(fee("copper-245").minPrice)}–${formatTwd(fee("copper-245").maxPrice)}`},
].map((opt) => {
const selected = acSize === opt.id;
return (
<button
key={opt.id}
type="button"
onClick={() => setAcSize(opt.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected? "bg-[#111111] text-white": "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className={`text-base font-bold ${selected? "text-[#D4AF37]": ""}`}>{opt.label}</p>
<p className={`mt-1 text-sm leading-snug ${selected? "text-stone-300": "text-[#666666]"}`}>{opt.desc}</p>
</button>
);
})}
</div>
</div>

{/* 步驟 02 現場條件 */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">步驟 02</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">你家現場條件</h2>
<p className="mt-2 text-base leading-relaxed text-[#555555]">
一般標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米與基本施工。下面只勾標準以外會加錢的項目，沒有的就留 0 或「不用」。
</p>
<div className="mt-2 divide-y divide-black/[0.08]">
<Stepper
label="銅管總長"
desc={`室內機到室外機的距離，標準含 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米，超出才計價`}
value={copperMeters}
unit="米"
min={1}
max={30}
onChange={setCopperMeters}
/>
<div className="py-3">
<p className="text-base font-bold text-[#111111]">室外機鐵架</p>
<p className="mt-0.5 text-sm leading-snug text-[#666666]">放陽台地面不用；掛外牆才要，不鏽鋼比較貴、也比較不容易生鏽</p>
<div className="mt-3 grid grid-cols-3 gap-2.5">
{[
{ id: "none" as Bracket, label: "不用"},
{ id: "galvanized" as Bracket, label: "鍍鋅"},
{ id: "stainless" as Bracket, label: "不鏽鋼"},
].map((opt) => {
const selected = bracket === opt.id;
return (
<button
key={opt.id}
type="button"
onClick={() => setBracket(opt.id)}
className={`skm-btn min-h-[44px] rounded-md px-2 text-base font-bold transition-colors ${
selected? "bg-[#111111] text-[#D4AF37]": "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
{opt.label}
</button>
);
})}
</div>
</div>
<Stepper label="洗洞（穿鋼筋水泥牆）" desc="銅管要穿鋼筋水泥牆才需要，一般磚牆多半含在標準安裝裡" value={drilling} unit="洞" min={0} max={5} onChange={setDrilling} />
<Toggle label="排水泵浦" desc="排水管無法自然往下流、要往上打水才需要" value={drainPump} onChange={setDrainPump} />
<Stepper label="電源線延長" desc="插座離室內機太遠、要拉線的長度" value={powerCable} unit="米" min={0} max={30} onChange={setPowerCable} />
<Stepper label="排水管延長" desc="排水要拉到陽台排水孔的額外長度" value={drainPipe} unit="米" min={0} max={30} onChange={setDrainPipe} />
<Stepper label="化妝管槽（管線外蓋）" desc="把外露管線包起來，好看也保護管線，要美觀才加" value={trunking} unit="米" min={0} max={30} onChange={setTrunking} />
<Toggle label="拆舊機" desc="有舊分離式要先拆下來（回收免費，拆的工資另計）" value={removeOld} onChange={setRemoveOld} />
<Toggle label="外牆危險施工" desc="室外機掛外牆、沒有站立點要吊掛作業" value={hazard} onChange={setHazard} />
</div>
</div>

{/* 注意事項 */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">事先確認三件事</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">安裝前先確認</h2>
<div className="mt-4 space-y-4">
<p className="text-base leading-relaxed text-[#333333]">
<strong className="text-[#7C2D12]">一、銅管長度怎麼算。</strong>
一般標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米，超過的部分另外算。各通路標準安裝含的內容可能不同，買之前先問清楚含幾米、超出每米多少錢，裝機當天比較不會有爭議。
</p>
<p className="text-base leading-relaxed text-[#333333]">
<strong className="text-[#7C2D12]">二、回收與拆機是不同項目。</strong>
舊機回收清運是免費的，拆舊機的工錢是另外一筆，兩件事不要混在一起。報價時一項一項確認含什麼。
</p>
<p className="text-base leading-relaxed text-[#333333]">
<strong className="text-[#7C2D12]">三、鐵架寫明材質。</strong>
鍍鋅約 ${formatTwd(fee("bracket-galvanized").minPrice)}–{formatTwd(fee("bracket-galvanized").maxPrice)}、不鏽鋼約 ${formatTwd(fee("bracket-stainless").minPrice)}–{formatTwd(fee("bracket-stainless").maxPrice)}，不鏽鋼比較貴、也比較不容易生鏽。先確認要用哪種材質、多少錢，再約施工。
</p>
</div>
</div>
</div>

{/* 結果深墨色塊 */}
<div
id="install-cost-result"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">裝機大概多收多少</span>
</div>

<p className="mt-5 text-sm text-stone-300">裝機那天，大概要多付這麼多（僅供參考）</p>
<p className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-[#D4AF37] sm:text-5xl">
{rangeText}
</p>
<p className="mt-2 text-xs leading-relaxed text-stone-400">
假設：標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米，超出和加項才另外算；行情為市場常見區間，實際以購買通路報價為準。
</p>
{items.length > 0 && (
<p className="mt-3 text-sm leading-relaxed text-stone-300">
區間的上限比下限多 NT$ {formatTwd(totalMax - totalMin)}，實際落在哪一端，看現場情況和各通路報價。這筆是裝機當天一次性的費用，不是每個月收。
</p>
)}

{items.length === 0? (
<p className="mt-4 text-sm leading-relaxed text-stone-300">
你勾的條件在一般標準安裝範圍內：含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米、基本配管與試機。各賣場／通路的標準安裝內容可能不同，實際項目與費用以現場報價為準，建議事先逐項確認。
</p>
): (
<div className="mt-5 space-y-3 border-t border-white/10 pt-4">
{items.map((i) => (
<div key={i.label}>
<div className="flex items-baseline justify-between gap-2">
<span className="text-sm text-stone-200">{i.label}</span>
<span className="shrink-0 font-mono text-sm font-bold text-white">
${formatTwd(i.min)}–{formatTwd(i.max)}
</span>
</div>
<p className="mt-0.5 font-mono text-xs text-stone-400">
{i.qtyText} × {i.unitText}
</p>
<span className="mt-1.5 block h-2 bg-white/10">
<span
className="block h-full bg-[#D4AF37]"
style={{ width: `${Math.max(6, (i.max / Math.max(...items.map((x) => x.max))) * 100)}%` }}
/>
</span>
</div>
))}
</div>
)}

<p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-stone-400">
{AC_INSTALL_FEES.pendingRetailNote}。左邊是行情低的那端、右邊是高的那端，僅供參考。實際收多少，看地區、現場情況和各通路規定，買之前先問清楚標準安裝含什麼、超出怎麼算。
</p>

<div className="mt-6">
<button
type="button"
onClick={handleCopy}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
>
{copied? "✓ 已複製估算結果": "📋 複製估算結果"}
</button>
</div>
</div>
</div>

{/* 手機底部結果列 */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">裝機大概多收多少（一次性）</p>
<p className="truncate font-mono text-base font-bold text-[#D4AF37]">{rangeText}<span className="ml-1.5 font-sans text-sm font-normal text-stone-200">{items.length === 0 ? "標準安裝內" : `${items.length} 個加項`}</span></p>
</div>
<a
href="#install-cost-result"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看明細 ↓
</a>
</div>
</div>
</div>
);
}
