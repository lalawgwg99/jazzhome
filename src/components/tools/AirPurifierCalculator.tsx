"use client";

import { useState } from "react";
import { AirPurifierRecommendations } from "@/components/models/CategoryRecommendations";

type Scenario = "normal" | "allergy" | "pet";

// 目標換氣次數 ACH：一般 4.8 為 AHAM 建議房間大小基準（美國 EPA 引述採用）；
// 過敏／寵物無官方 ACH 原文，為本站加嚴假設，頁面明示。
const SCENARIO_OPTIONS: { id: Scenario; label: string; desc: string; achLow: number; achHigh: number }[] = [
  { id: "normal", label: "一般日常", desc: "日常灰塵和 PM2.5（空氣裡很細的髒東西），門窗多半關著用", achLow: 4.0, achHigh: 4.8 },
  { id: "allergy", label: "過敏族群", desc: "對塵蟎、花粉敏感，想把空氣換得勤一點（拉高是本站建議，不是官方規定）", achLow: 5.0, achHigh: 6.0 },
  { id: "pet", label: "養寵物", desc: "貓狗毛屑和異味多，空氣要換得更勤（拉高是本站建議，不是官方規定）", achLow: 6.0, achHigh: 7.0 },
];

const CEILING_M = 2.7; // 樓高假設（本站假設，非官方數字）
const SQM_PER_PING = 3.3058;

function round10(n: number) {
  return Math.round(n / 10) * 10;
}

export function AirPurifierCalculator() {
  const [ping, setPing] = useState(10);
  const [scenario, setScenario] = useState<Scenario>("normal");
  const [copied, setCopied] = useState(false);

  const opt = SCENARIO_OPTIONS.find((o) => o.id === scenario)!;
  const volume = ping * SQM_PER_PING * CEILING_M;
  const cadrLow = round10(volume * opt.achLow);
  const cadrHigh = round10(volume * opt.achHigh);
  const casrLow = (cadrLow / 60).toFixed(1);
  const casrHigh = (cadrHigh / 60).toFixed(1);
  // CNS 16098 換算對照：適用面積（m²）＝ CASR × 5.19，反推每坪約 38 m³/h
  const cnsCadr = round10(ping * 38);

  const buildReportText = () => {
    return `\n房間坪數：${ping} 坪（實際能用的面積，開放式空間一起算）\n家裡是什麼情況：${opt.label}（每小時把房間空氣處理 ${opt.achLow}–${opt.achHigh} 遍）\n怎麼算的：${ping} 坪 × 3.3058（1 坪等於幾平方公尺）× 樓高 ${CEILING_M} 公尺 × 每小時換氣次數 ＝ 建議 CADR（每小時能處理多少空氣，數字越大越強）\n建議買這麼強：約 ${cadrLow}–${cadrHigh} m³/h（換成台灣標章單位 CASR，約 ${casrLow}–${casrHigh} cmm）\n對照：用台灣 CNS 公式算，${ping} 坪大約需要 CADR ${cnsCadr} m³/h。\n提醒：各品牌寫的適用坪數算法不同，這個算法會比有些品牌寫的嚴格一點；標的數字多半是開最強風速時的值，日常開低速處理量比較少。空氣清淨機沒有補助也沒有退稅。`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildReportText()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="space-y-14 pb-24 md:pb-0">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="lg:col-span-7">
          {/* Step 01: 坪數 */}
          <div>
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                  步驟 01
                </span>
                <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
                  房間有幾坪
                </h2>
              </div>
              <span className="shrink-0 font-mono text-lg font-bold text-[#8C6438]">
                {ping} 坪
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPing(Math.max(2, ping - 1))}
                className="skm-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
                aria-label="減少 1 坪"
              >
                −
              </button>
              <input
                type="range"
                min={2}
                max={30}
                value={ping}
                onChange={(e) => setPing(Number(e.target.value))}
                className="h-2 w-full accent-[#A67C52]"
                aria-label="房間有幾坪"
              />
              <button
                type="button"
                onClick={() => setPing(Math.min(30, ping + 1))}
                className="skm-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
                aria-label="增加 1 坪"
              >
                ＋
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">
              2–30 坪，指房間實際能用的面積，不是權狀上寫的坪數；開放式客餐廳、打通的空間一起算。30 坪以上建議分區放兩台，一台顧一區。
            </p>
          </div>

          {/* Step 02: 情境 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              步驟 02
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              家裡是什麼情況
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {SCENARIO_OPTIONS.map((o) => {
                const selected = scenario === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setScenario(o.id)}
                    className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
                      selected
                        ? "bg-[#111111] text-white"
                        : "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
                    }`}
                  >
                    <p className="text-base font-bold">{o.label}</p>
                    <p className={`mt-1 text-sm leading-snug ${selected ? "text-stone-300" : "text-[#666666]"}`}>
                      {o.desc}
                    </p>
                    <p className={`mt-2 font-mono text-xs ${selected ? "text-[#D4AF37]" : "text-[#8C6438]"}`}>
                      換氣 {o.achLow}–{o.achHigh} 次/小時
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              一般情況每小時換氣 4.8 次這個上限，是美國 AHAM 算適用房間大小用的基準（美國 EPA 也引用這個基準）；過敏和養寵物沒有官方規定要換幾次，5–7 次是本站建議拉高一點，不是官方數字。換氣次數就是一小時把房間空氣處理幾遍。
            </p>
          </div>

          {/* 算式與對照基準 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              算式公開
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              這個數字怎麼算出來的
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#555555]">
              建議的 CADR（每小時能處理多少乾淨空氣，單位 m³/h，數字越大越強）＝坪數 × 3.3058（1 坪等於幾平方公尺）× 樓高 {CEILING_M} 公尺（本站先這樣估，挑高的房子要再放大）× 每小時換氣次數。台灣標章用的是 CASR（跟 CADR 是同一件事，只是單位不同，用 cmm）：CNS 16098 規定「適用面積（平方公尺）＝ CASR × 5.19」，換算下來每坪大約需要 38 m³/h，跟美國 AHAM 的算法（每坪約 40 m³/h）很接近。AHAM 原算式用天花板約 2.44 公尺（8 呎）估算，這頁用台灣常見樓高 2.7 公尺，所以同樣換氣次數算出來會略高一點。
            </p>
            <div className="mt-4 divide-y divide-black/[0.08] border-t border-black/[0.08]">
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">用台灣 CNS 公式算</span>
                <span className="font-mono text-base font-bold text-[#111111]">每坪約 38 m³/h</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">用美國 AHAM 算法算</span>
                <span className="font-mono text-base font-bold text-[#111111]">每坪約 40 m³/h</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">品牌寫的適用坪數，換算下來多半是</span>
                <span className="font-mono text-base font-bold text-[#111111]">多為每坪 21–28 m³/h</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              各品牌寫的適用坪數，算法都不一樣。這頁用 CNS 和 AHAM 的算法，算出來會比有些品牌寫的嚴格一點，買之前對照型號標的 CASR／CADR 數字。CADR 除以 60 換 CASR 只是單位換算的估計，兩邊測法不同；標的數字多半是開最強風速時的值，日常開低速或靜音，實際處理量會比較少。這個算法只算粉塵、PM2.5 這類看不見的小顆粒；甲醛和異味是氣體，要靠活性碳濾網，CADR 大不代表除味效果好。
            </p>
          </div>
        </div>

        {/* Right result — flat dark color block, full-bleed on mobile */}
        <div
          id="air-purifier-result-card"
          className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span className="font-semibold text-[#D4AF37]">算好了</span>
          </div>

          <p className="mt-5 text-sm text-stone-300">建議買這麼強的（CADR 是每小時能處理多少空氣，數字越大越強）</p>
          <p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
            {cadrLow}–{cadrHigh}{" "}
            <span className="font-sans text-base font-normal text-stone-300">m³/h</span>
          </p>

          <p className="mt-3 text-sm leading-relaxed text-stone-200">
            {ping} 坪、{opt.label}，買 CADR {cadrLow}–{cadrHigh} 就夠，日常開中低速也處理得完，不用買到再大一級。
            <span className="text-stone-400">假設：樓高 {CEILING_M} 公尺、每小時換氣 {opt.achLow}–{opt.achHigh} 次。</span>
          </p>

          <div className="mt-4 space-y-2 font-mono text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">換成台灣標章的單位（CASR）</span>
              <span className="font-bold text-white">
                約 {casrLow}–{casrHigh} cmm
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">用台灣公式算，{ping} 坪大約要</span>
              <span className="font-bold text-white">約 {cnsCadr} m³/h</span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">你選的情況</span>
              <span className="font-bold text-[#D4AF37]">
                {opt.label} · 換氣 {opt.achLow}–{opt.achHigh} 次/小時
              </span>
            </div>
            <p className="text-sm text-stone-400">
              換算下來，每坪大約需要 {Math.round(cadrLow / ping)}–{Math.round(cadrHigh / ping)} m³/h。
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 text-sm">
            <p className="text-xs leading-relaxed text-stone-400">
              空氣清淨機沒有汰舊換新補助，也沒有退稅（補助只有 1 級冷氣和冰箱，退稅只有冰箱、冷暖氣機和除濕機），預算不要把補助算進去。買之前先算濾網每年要花多少：濾網價格除以能用幾年，就是每年固定要花的錢；把機身價加上幾年的濾網錢，才是總共要花的錢（總持有成本就是這個意思）。
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="skm-btn flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-stone-100 hover:bg-white/15"
            >
              {copied ? "✓ 已複製試算報告" : "📋 僅複製試算報告文字"}
            </button>
          </div>
        </div>
      </div>

      <AirPurifierRecommendations cadrLow={cadrLow} cadrHigh={cadrHigh} />

      {/* Mobile Sticky Result Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-stone-400">即時試算結果</p>
            <p className="truncate font-mono text-base font-bold text-white">
              {ping} 坪建議 CADR <span className="text-[#D4AF37]">{cadrLow}–{cadrHigh}</span>
            </p>
          </div>
          <a
            href="#air-purifier-result-card"
            className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
          >
            看報告 ↓
          </a>
        </div>
      </div>
    </div>
  );
}
