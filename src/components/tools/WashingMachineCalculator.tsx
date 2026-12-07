"use client";

import { useState} from "react";
import { WasherRecommendations } from "@/components/models/CategoryRecommendations";
import { WasherCapacityDiagram } from "./diagrams";
import { LineCta} from "@/components/LineCta";
import { lineUrl} from "@/lib/monetization";
import { SITE_VERIFICATION} from "@/lib/site-data";

type BeddingType = "light" | "double" | "heavy";
type BalconySun = "sunny" | "humid";
type FabricCare = "standard" | "delicate";

export function WashingMachineCalculator() {
const [familyMembers, setFamilyMembers] = useState(3);
const [beddingType, setBeddingType] = useState<BeddingType>("double");
const [balconySun, setBalconySun] = useState<BalconySun>("sunny");
const [fabricCare, setFabricCare] = useState<FabricCare>("standard");
const [copied, setCopied] = useState(false);

// Capacity bands (industry guides)
let baseKg = familyMembers <= 2? 8: familyMembers <= 4? 11: 14;
if (beddingType === "double") baseKg = Math.max(baseKg, 12);
if (beddingType === "heavy") baseKg = Math.max(baseKg, 17);

const recommendedKg = Math.min(17, Math.max(7, Math.round(baseKg)));

const isDrumRecommended =
balconySun === "humid" || fabricCare === "delicate" || familyMembers <= 4;

const decisionTitle = isDrumRecommended
? "滾筒洗衣機（或洗脫烘一體／熱泵乾衣組合）"
: "直立式變頻洗衣機（大容量高 CP）";

const decisionDesc = isDrumRecommended
? "摔打式洗滌省水 50% 且極致保護衣物不打結，搭配溫水加熱洗滌去皮脂油垢；若陽台潮濕無日照，洗脫烘能徹底解決曬衣困擾。"
: "洗程快速（約 35~45 分鐘），可隨時掀蓋加衣，大水流沖刷適合日常運動服與泥沙清潔，性價比極高。";

const buildReportText = () =>
`\n同住人數：${familyMembers} 人\n床包清洗需求：${
beddingType === "light"
? "單人被單/薄涼被"
: beddingType === "double"
? "一般雙人床包組"
: "雙人加大厚被/冬被"
}\n建議洗衣容量：${recommendedKg} kg 以上\n推薦機型：${decisionTitle}\n${decisionDesc}\n安裝提醒：確認陽台水龍頭距離、110V/220V 電壓與排水孔暢通。`;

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
{familyMembers >= 6? "6 人以上": `${familyMembers} 人`}
</span>
</div>

<div className="mt-4 grid grid-cols-6 gap-2">
{[1, 2, 3, 4, 5, 6].map((num) => (
<button
key={num}
type="button"
onClick={() => setFamilyMembers(num)}
className={`skm-btn min-h-[44px] rounded-md px-2 py-2.5 text-sm font-semibold transition-colors ${
familyMembers === num
? "bg-[#111111] text-[#D4AF37]"
: "bg-[#F3EFE9] text-[#555555] hover:bg-[#EDE6DC] hover:text-[#111111]"
}`}
>
{num >= 6? "6人+": `${num}人`}
</button>
))}
</div>
</div>

{/* Step 02: Bedding */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 02
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
被單與床包清洗需求
</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-3">
{[
{
id: "light" as const,
label: "單人薄被 / 涼被",
desc: "日常衣物為主，床包偶爾送洗",
},
{
id: "double" as const,
label: "雙人床包組",
desc: "定期自行清洗雙人床包與薄被套",
},
{
id: "heavy" as const,
label: "雙人加大厚冬被",
desc: "常洗加厚兩用被、天絲冬被或窗簾",
},
].map((item) => {
const selected = beddingType === item.id;
return (
<button
key={item.id}
type="button"
onClick={() => setBeddingType(item.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{item.label}</p>
<p
className={`mt-1 text-sm leading-snug ${
selected? "text-stone-300": "text-[#666666]"
}`}
>
{item.desc}
</p>
</button>
);
})}
</div>
</div>

<WasherCapacityDiagram />

{/* Step 03: Balcony */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 03
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
陽台通風與曬衣環境
</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
{[
{
id: "sunny" as const,
label: "陽台通風採光佳",
desc: "日常曬衣容易乾，不強制依賴烘衣功能",
},
{
id: "humid" as const,
label: "無日照 / 潮濕或無陽台",
desc: "梅雨季曬不乾，強烈建議洗脫烘或乾衣機",
},
].map((env) => {
const selected = balconySun === env.id;
return (
<button
key={env.id}
type="button"
onClick={() => setBalconySun(env.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{env.label}</p>
<p
className={`mt-1 text-sm leading-snug ${
selected? "text-stone-300": "text-[#666666]"
}`}
>
{env.desc}
</p>
</button>
);
})}
</div>
</div>

{/* Step 04: Fabric Care */}
<div className="mt-10 border-t border-black/[0.08] pt-8">
<span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
步驟 04
</span>
<h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
衣物材質與護衣需求
</h2>
<div className="mt-4 grid gap-2.5 sm:grid-cols-2">
{[
{
id: "standard" as const,
label: "一般棉質與休閒服",
desc: "追求洗程快速、洗淨力強即可",
},
{
id: "delicate" as const,
label: "襯衫、針織、高階衣物",
desc: "極需溫水洗淨、防打結與防變形功能",
},
].map((care) => {
const selected = fabricCare === care.id;
return (
<button
key={care.id}
type="button"
onClick={() => setFabricCare(care.id)}
className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
selected
? "bg-[#111111] text-white"
: "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
}`}
>
<p className="text-base font-bold">{care.label}</p>
<p
className={`mt-1 text-sm leading-snug ${
selected? "text-stone-300": "text-[#666666]"
}`}
>
{care.desc}
</p>
</button>
);
})}
</div>
</div>
</div>

{/* Right result — flat dark color block, full-bleed on mobile */}
<div
id="washer-result-card"
className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
>
<div className="flex items-center justify-between gap-2 font-mono text-xs">
<span className="font-semibold text-[#D4AF37]">即時洗量試算結果</span>
<span className="text-stone-400">
{SITE_VERIFICATION.lastVerifiedDate} 核實
</span>
</div>

<p className="mt-5 text-sm text-stone-300">建議最低洗衣容量</p>
<p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
{recommendedKg}{" "}
<span className="font-sans text-base font-normal text-stone-300">
kg 以上
</span>
</p>
<p className="mt-2 text-sm text-stone-300">
符合 {familyMembers} 人家庭連續 2~3 天換洗衣物與床包清洗之安全餘裕。
</p>

<div className="mt-6 border-t border-white/10 pt-4">
<p className="text-xs text-stone-400">推薦機型型態</p>
<p className="mt-1 text-base font-bold text-white">
{decisionTitle}
</p>
<p className="mt-1.5 text-sm leading-relaxed text-stone-300">
{decisionDesc}
</p>
</div>

<div className="mt-6 space-y-2.5">
<button
type="button"
onClick={handleCopyAndLine}
className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
>
<span>複製報告並開啟 LINE 免費審陽台水電</span>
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
</div>
</div>

<WasherRecommendations kg={recommendedKg} />

{/* Reference tips — open text */}
<div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
<div className="border-t border-black/[0.08] pt-6">
<p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
洗脫烘容量提醒
</p>
<p className="mt-2 text-base leading-relaxed text-[#444444]">
洗脫烘一體的烘乾容量約為洗衣量的 6 成，厚被、鋪棉寢具一次烘不乾，請分批或送洗。
</p>
</div>
<div className="border-t border-black/[0.08] pt-6">
<p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
陽台水電安裝提醒
</p>
<p className="mt-2 text-base leading-relaxed text-[#444444]">
歐美熱泵乾衣機多為 220V 專用插座；落水孔建議換裝「防溢泡沫落水接頭」防止大排水溢流。
</p>
</div>
</div>

<LineCta
variant="banner"
title="陽台水電格局特殊？不確定能不能裝洗脫烘？"
description="拍下陽台水龍頭、插座與落水孔照片傳到 LINE，由專業水電技師免費為您評估電壓、排水與堆疊施工條件。"
/>

{/* Mobile Sticky Result Bar */}
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md md:hidden">
<div className="mx-auto flex max-w-lg items-center justify-between gap-3">
<div className="min-w-0">
<p className="font-mono text-xs text-stone-400">即時試算結果</p>
<p className="truncate font-mono text-base font-bold text-white">
建議 <span className="text-[#D4AF37]">{recommendedKg} kg+</span>
<span className="mx-1.5 text-stone-500">·</span>
<span className="font-sans text-sm text-stone-200">
{isDrumRecommended? "滾筒優先": "直立大容量"}
</span>
</p>
</div>
<a
href="#washer-result-card"
className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
>
看報告 ↓
</a>
</div>
</div>
</div>
);
}
