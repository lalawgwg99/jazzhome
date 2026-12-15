"use client";

import { useState } from "react";
import { AirPurifierRecommendations } from "@/components/models/CategoryRecommendations";

type Scenario = "normal" | "allergy" | "pet";

// 目標換氣次數 ACH：一般 4.8 為 AHAM 建議房間大小基準（AHAM 引述美國 EPA 建議）；
// 過敏／寵物無官方 ACH 原文，為本站加嚴假設，頁面明示。
const SCENARIO_OPTIONS: { id: Scenario; label: string; desc: string; achLow: number; achHigh: number }[] = [
  { id: "normal", label: "一般日常", desc: "日常灰塵、PM2.5，門窗多半關閉使用", achLow: 4.0, achHigh: 4.8 },
  { id: "allergy", label: "過敏族群", desc: "塵蟎、花粉敏感，想把換氣次數拉高（本站加嚴假設）", achLow: 5.0, achHigh: 6.0 },
  { id: "pet", label: "養寵物", desc: "貓狗毛屑與異味，換氣次數再加嚴（本站加嚴假設）", achLow: 6.0, achHigh: 7.0 },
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
    return `\n房間坪數：${ping} 坪（室內實際使用面積，開放式空間合併計算）\n需求情境：${opt.label}（目標換氣次數每小時 ${opt.achLow}–${opt.achHigh} 次）\n算式：${ping} 坪 × 3.3058 m²/坪 × 樓高 ${CEILING_M}m × 換氣次數 ＝ 建議 CADR\n建議 CADR：約 ${cadrLow}–${cadrHigh} m³/h（換算 CASR 約 ${casrLow}–${casrHigh} cmm）\n對照：CNS 16098 適用面積公式（面積 m² ＝ CASR × 5.19）反推，${ping} 坪約需 CADR ${cnsCadr} m³/h。\n提醒：各品牌適用坪數的計算條件不同，本試算採 CNS 16098 與 AHAM 換氣基準，結果會比部分品牌標示嚴格；CADR／CASR 標示多為最高風速數值，日常低速淨化量較低。空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍。`;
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
                  房間坪數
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
                aria-label="房間坪數"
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
              2–30 坪，指室內實際使用面積，不是權狀坪數；開放式客餐廳、打通的空間合併計算。30 坪以上建議分區放兩台。
            </p>
          </div>

          {/* Step 02: 情境 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              步驟 02
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              需求情境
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
              一般情境的換氣次數上限 4.8 次/小時，來自美國 AHAM 建議房間大小的計算基準（AHAM 引述美國 EPA 建議）；過敏與寵物情境沒有官方換氣次數規定，5–7 次/小時是本站的加嚴假設，不是官方數字。
            </p>
          </div>

          {/* 算式與對照基準 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              算式公開
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              CADR 怎麼算出來的
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#555555]">
              建議 CADR（m³/h）＝ 坪數 × 3.3058（m²/坪）× 樓高 {CEILING_M}m（本站假設，挑高空間請自行放大）× 目標換氣次數。台灣法定指標是 CASR（潔淨空氣提供率，單位 cmm）：CNS 16098 第 6.8 節的適用面積公式為「適用面積（m²）＝ CASR × 5.19」，反推每坪約需 38 m³/h，與 AHAM 2/3 法則換算的每坪約 40 m³/h 接近。
            </p>
            <div className="mt-4 divide-y divide-black/[0.08] border-t border-black/[0.08]">
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">CNS 16098 公式反推</span>
                <span className="font-mono text-base font-bold text-[#111111]">每坪約 38 m³/h</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">AHAM 2/3 法則換算</span>
                <span className="font-mono text-base font-bold text-[#111111]">每坪約 40 m³/h</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">品牌標示適用坪數上限</span>
                <span className="font-mono text-base font-bold text-[#111111]">多為每坪 21–28 m³/h</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              各品牌適用坪數的計算條件不同，本頁採 CNS 16098 與 AHAM 的換氣基準，結果會比部分品牌標示嚴格，購買前請對照型號的 CASR／CADR 標示。CADR 與 CASR 測試方法不同，CADR ÷ 60 換 CASR 只是單位換算估計；標示值多為最高風速數值，日常低速、靜音模式的實際淨化量較低。本算式只處理顆粒物（粉塵、PM2.5 類），甲醛與異味屬氣體污染，靠活性碳等濾材，CADR 大不代表除味效果。
            </p>
          </div>
        </div>

        {/* Right result — flat dark color block, full-bleed on mobile */}
        <div
          id="air-purifier-result-card"
          className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span className="font-semibold text-[#D4AF37]">即時 CADR 試算結果</span>
          </div>

          <p className="mt-5 text-sm text-stone-300">建議 CADR 區間</p>
          <p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
            {cadrLow}–{cadrHigh}{" "}
            <span className="font-sans text-base font-normal text-stone-300">m³/h</span>
          </p>

          <div className="mt-4 space-y-2 font-mono text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">換算 CASR</span>
              <span className="font-bold text-white">
                約 {casrLow}–{casrHigh} cmm
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">CNS 公式對照（{ping} 坪）</span>
              <span className="font-bold text-white">約 {cnsCadr} m³/h</span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">情境</span>
              <span className="font-bold text-[#D4AF37]">
                {opt.label} · 換氣 {opt.achLow}–{opt.achHigh} 次/小時
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 text-sm">
            <p className="text-xs leading-relaxed text-stone-400">
              空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍（補助只涵蓋 1 級冷氣與冰箱，退稅只涵蓋冰箱、冷暖氣機與除濕機），預算不要把補助算進去。買前先算濾網年成本：濾網售價 ÷ 更換年數，才是每年固定支出。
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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-stone-400">即時試算結果</p>
            <p className="truncate font-mono text-base font-bold text-white">
              建議 CADR <span className="text-[#D4AF37]">{cadrLow}–{cadrHigh} m³/h</span>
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
