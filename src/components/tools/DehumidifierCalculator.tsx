"use client";

import { useState } from "react";
import { DehumidifierRecommendations } from "@/components/models/CategoryRecommendations";
import {
  SITE_VERIFICATION,
  TAX_REFUND,
  formatTwd,
  getDehumidifierTaxRefund,
} from "@/lib/site-data";

type MoistureLevel = "normal" | "damp" | "drying" | "both";

const MOISTURE_OPTIONS: { id: MoistureLevel; label: string; desc: string; extraLiters: number }[] = [
  { id: "normal", label: "一般乾燥", desc: "二樓以上、通風良好、無結露困擾", extraLiters: 0 },
  { id: "damp", label: "潮濕環境", desc: "一樓、頂樓、地下室或浴室旁，冬天易結露反潮", extraLiters: 3 },
  { id: "drying", label: "常室內晾衣", desc: "陽台晾不乾、常在室內晾一整台洗衣機的衣服", extraLiters: 3 },
  { id: "both", label: "兩者都有", desc: "潮濕環境＋常室內晾衣，兩項加成都算上", extraLiters: 5 },
];

const GRADE_THRESHOLDS: { range: string; grade1: string }[] = [
  { range: "6L/日 以下", grade1: "EF ≥ 2.24" },
  { range: "高於 6、9L/日 以下", grade1: "EF ≥ 2.60" },
  { range: "高於 9、12L/日 以下", grade1: "EF ≥ 2.74" },
  { range: "高於 12L/日", grade1: "EF ≥ 2.98" },
];

export function DehumidifierCalculator() {
  const [ping, setPing] = useState(10);
  const [moisture, setMoisture] = useState<MoistureLevel>("normal");
  const [copied, setCopied] = useState(false);

  const moistureOption = MOISTURE_OPTIONS.find((o) => o.id === moisture)!;
  const baseLiters = ping * 3.3 * 0.24;
  const suggestedLiters = Math.max(6, Math.ceil(baseLiters + moistureOption.extraLiters));
  const taxRefund = getDehumidifierTaxRefund(suggestedLiters);

  const buildReportText = () => {
    return `\n房間坪數：${ping} 坪\n環境條件：${moistureOption.label}（${moistureOption.desc}）\n能源署公式：${ping} × 3.3 × 0.24 ＝ ${baseLiters.toFixed(1)}L/日，環境加成 +${moistureOption.extraLiters}L\n建議除濕能力：約 ${suggestedLiters} 公升/日（無條件進位）\n2026 新制 1 級 EF 門檻（${suggestedLiters <= 6 ? "6L 以下 ≥2.24" : suggestedLiters <= 9 ? "6–9L ≥2.60" : suggestedLiters <= 12 ? "9–12L ≥2.74" : "12L 以上 ≥2.98"}）\n貨物稅退稅：${suggestedLiters < 9 ? "未滿 9L 退 $500" : suggestedLiters < 12 ? "9–12L 退 $900" : "12L 以上退 $1,200"}（限能源效率 1–2 級新機，發票次日起 6 個月內申請）\n提醒：除濕機沒有住宅家電汰舊換新 $3,000 補助，勿把 $3,000 算進預算。`;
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
              2–30 坪。30 坪以上建議分區放兩台，不要硬買一台超大機種。
            </p>
          </div>

          {/* Step 02: 環境加成 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              步驟 02
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              潮濕環境加成
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {MOISTURE_OPTIONS.map((opt) => {
                const selected = moisture === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMoisture(opt.id)}
                    className={`skm-btn min-h-[44px] rounded-md p-4 text-left transition-colors ${
                      selected
                        ? "bg-[#111111] text-white"
                        : "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
                    }`}
                  >
                    <p className="text-base font-bold">
                      {opt.label}
                      {opt.extraLiters > 0 ? `（+${opt.extraLiters}L）` : ""}
                    </p>
                    <p className={`mt-1 text-sm leading-snug ${selected ? "text-stone-300" : "text-[#666666]"}`}>
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              住一樓、頂樓、地下室，或冬天要對付結露反潮，往上加 2–4 公升；常室內晾衣再加 2–4 公升。猶豫時買大不買小：大容量機很快把濕度拉到設定值就停機，小機器一直轉卻拉不下來，冬天低溫時壓縮機式除濕量更只剩標示值的三到五成。
            </p>
          </div>

          {/* 2026 新制分級門檻表 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              2026 新制分級
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              1 級 EF 門檻對照表
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#555555]">
              2026 年 1 月 1 日起除濕機能效改用新基準，同一台機身可能從舊 1 級掉到新制 3 級。買前先看標章是不是新版（全黑字、下方寫「經濟部能源署」），再對 EF 值。
            </p>
            <div className="mt-4 divide-y divide-black/[0.08] border-t border-black/[0.08]">
              {GRADE_THRESHOLDS.map((row) => (
                <div key={row.range} className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                  <span className="text-base text-[#333333]">{row.range}</span>
                  <span className="font-mono text-base font-bold text-[#111111]">{row.grade1}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">
              陷阱實例：夏普 DW-L10FT-W 賣場寫「一級能效」，那是舊基準；新制下 EF 2.47 落在 3 級，不可退稅。型號頁已明示，勿沿用賣場文案。
            </p>
          </div>
        </div>

        {/* Right result — flat dark color block, full-bleed on mobile */}
        <div
          id="dehumidifier-result-card"
          className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span className="font-semibold text-[#D4AF37]">即時公升數試算結果</span>
            <span className="text-stone-400">{SITE_VERIFICATION.lastVerifiedDate} 核實</span>
          </div>

          <p className="mt-5 text-sm text-stone-300">建議每日除濕能力</p>
          <p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
            {suggestedLiters}{" "}
            <span className="font-sans text-base font-normal text-stone-300">L/日</span>
          </p>

          <div className="mt-4 space-y-2 font-mono text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">能源署公式</span>
              <span className="font-bold text-white">
                {ping} × 3.3 × 0.24 ＝ {baseLiters.toFixed(1)}L
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">環境加成</span>
              <span className="font-bold text-[#D4AF37]">+{moistureOption.extraLiters}L（{moistureOption.label}）</span>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-sm">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-stone-300">貨物稅退稅（1–2 級新機）</span>
                <span className="font-mono text-lg font-extrabold text-[#D4AF37]">
                  NT$ {taxRefund.toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-xs text-stone-400">
                {suggestedLiters < TAX_REFUND.dehumidifier.midMinLitersPerDay
                  ? `未滿 ${TAX_REFUND.dehumidifier.midMinLitersPerDay}L 退稅 ${formatTwd(TAX_REFUND.dehumidifier.smallAmount)} 元`
                  : suggestedLiters >= TAX_REFUND.dehumidifier.largeMinLitersPerDay
                    ? `${TAX_REFUND.dehumidifier.largeMinLitersPerDay}L 以上退稅 ${formatTwd(TAX_REFUND.dehumidifier.largeAmount)} 元`
                    : `${TAX_REFUND.dehumidifier.midMinLitersPerDay}–${TAX_REFUND.dehumidifier.largeMinLitersPerDay - 1}L 退稅 ${formatTwd(TAX_REFUND.dehumidifier.midAmount)} 元`}
                ；新制 3 級以下不退。發票次日起 6 個月內申請，政策至 {TAX_REFUND.policyDeadline}。
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone-400">
                除濕機沒有住宅家電汰舊換新 $3,000 補助，該補助只涵蓋 1 級冷氣與冰箱。
              </p>
            </div>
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

      <DehumidifierRecommendations liters={suggestedLiters} />

      {/* Mobile Sticky Result Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-stone-400">即時試算結果</p>
            <p className="truncate font-mono text-base font-bold text-white">
              建議 <span className="text-[#D4AF37]">{suggestedLiters} L/日</span>
              <span className="mx-1.5 text-stone-500">·</span>
              退稅 <span className="text-[#D4AF37]">${taxRefund.toLocaleString()}</span>
            </p>
          </div>
          <a
            href="#dehumidifier-result-card"
            className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
          >
            看報告 ↓
          </a>
        </div>
      </div>
    </div>
  );
}
