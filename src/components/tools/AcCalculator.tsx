"use client";

import { useState } from "react";
import Link from "next/link";
import { LineCta } from "@/components/LineCta";
import { lineUrl } from "@/lib/monetization";
import {
  AC_FORMULA,
  AC_INSTALL_FEES,
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  SITE_VERIFICATION,
  TAX_REFUND,
  calculateAcCooling,
  formatTwd,
  getAcTaxRefund,
} from "@/lib/site-data";

const TAIWAN_ROOM_PRESETS = [
  { label: "小臥室/書房", ping: 3.5 },
  { label: "一般主臥房", ping: 5 },
  { label: "主臥加衛浴", ping: 7 },
  { label: "一般客廳", ping: 9 },
  { label: "客餐廳開放", ping: 12 },
  { label: "透天大客廳", ping: 16 },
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
  const { multiplier, calculatedKw, calculatedTons, suggestedKw } =
    calculateAcCooling({
      pings: currentPing,
      isTopFloor,
      isWestFacing,
      isOpenSpace,
      hasHighCeiling,
      hasHeavyHeat,
    });

  // 2026 Taiwan Subsidies Calculation
  const scrapSubsidy = hasOldAcToScrap ? SCRAP_SUBSIDY.amount : 0;
  const taxRefund = getAcTaxRefund(suggestedKw);
  const totalGovSavings = scrapSubsidy + taxRefund;

  // Yearly Summer Electricity savings estimate (vs old fixed-speed tier 4/5)
  const yearlyPowerSavings =
    Math.round((120 * 8 * (suggestedKw * 0.38) * 4.5) / 100) * 100;

  // 對應銅管規格（直接讀 site-data.ts）
  const matchedCopperFee =
    suggestedKw <= 3.6 ? AC_INSTALL_FEES.items[0] : AC_INSTALL_FEES.items[1];

  const heatPercent = Math.round((multiplier - 1) * 100);

  const buildReportText = () =>
    `【JazzHome 台灣冷氣選購與補助試算報告】\n房間實坪：${currentPing} 坪\n環境熱源條件：${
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
        .join("、") || "一般標準室內"
    }\n建議冷房能力：${calculatedKw} kW（約 ${calculatedTons} 台灣噸）\n推薦市售規格：${suggestedKw} kW 機種\n適用銅管參考：${matchedCopperFee.item}（${matchedCopperFee.price}）\n2026 預估政府補助退稅：NT$ ${totalGovSavings.toLocaleString()} 元（${
      hasOldAcToScrap
        ? `汰舊換新 $${formatTwd(SCRAP_SUBSIDY.amount)} + `
        : "無舊機回收，僅"
    }貨物稅退稅 $${taxRefund}；汰舊補助購買期限至 ${SCRAP_SUBSIDY.purchaseDeadline}）\n預估年省電費：約 NT$ ${yearlyPowerSavings.toLocaleString()} 元 / 夏季（夏季 120 天 x 每天 8 小時 x 電價 4.5 元估算）`;

  const handleCopy = () => {
    navigator.clipboard.writeText(buildReportText()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleCopyAndOpenLine = () => {
    navigator.clipboard?.writeText(buildReportText()).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    window.open(lineUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-8 pb-20 md:pb-0">
      {/* Stitch 7:5 Split Layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Control Card (7 cols) */}
        <div className="lg:col-span-7 skm-card border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xs space-y-7">
          {/* Step 01: Area Input */}
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 01
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  室內實際坪數丈量
                </h2>
              </div>

              <div className="flex rounded-lg bg-[#FAF9F8] p-1 border border-black/[0.06] self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setInputMode("ping")}
                  className={`skm-btn rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inputMode === "ping"
                      ? "bg-white text-[#111111] shadow-2xs border border-black/[0.08]"
                      : "text-[#777777] hover:text-[#111111]"
                  }`}
                >
                  直接選坪數
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode("meters")}
                  className={`skm-btn rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inputMode === "meters"
                      ? "bg-white text-[#111111] shadow-2xs border border-black/[0.08]"
                      : "text-[#777777] hover:text-[#111111]"
                  }`}
                >
                  長寬公尺換算
                </button>
              </div>
            </div>

            {inputMode === "ping" ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={1.5}
                    max={25}
                    step={0.5}
                    value={ping}
                    onChange={(e) => setPing(Number(e.target.value))}
                    className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-[#EAE1DB] accent-[#A67C52]"
                  />
                  <div className="shrink-0 text-right">
                    <span className="font-mono text-2xl font-extrabold text-[#A67C52]">
                      {ping}
                    </span>
                    <span className="ml-1 text-sm font-semibold text-[#111111]">
                      坪
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TAIWAN_ROOM_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setPing(preset.ping)}
                      className={`skm-btn rounded-md px-3 py-1.5 text-xs font-semibold transition-all border ${
                        ping === preset.ping
                          ? "bg-[#111111] text-[#D4AF37] border-[#A67C52]/40"
                          : "bg-[#FAF9F8] text-[#555555] border-black/[0.06] hover:border-[#A67C52]/40 hover:text-[#111111]"
                      }`}
                    >
                      {preset.label} ({preset.ping}坪)
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#FAF9F8] p-3.5 border border-black/[0.06]">
                    <label className="text-xs font-medium text-[#777777]">
                      房間長度 (公尺 m)
                    </label>
                    <div className="mt-1.5 flex items-center justify-between">
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="20"
                        value={lengthM}
                        onChange={(e) =>
                          setLengthM(Math.max(1, Number(e.target.value)))
                        }
                        className="w-24 rounded-lg border border-black/[0.1] bg-white px-2.5 py-1.5 text-base font-bold text-[#111111]"
                      />
                      <span className="text-sm text-[#777777]">公尺</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FAF9F8] p-3.5 border border-black/[0.06]">
                    <label className="text-xs font-medium text-[#777777]">
                      房間寬度 (公尺 m)
                    </label>
                    <div className="mt-1.5 flex items-center justify-between">
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="20"
                        value={widthM}
                        onChange={(e) =>
                          setWidthM(Math.max(1, Number(e.target.value)))
                        }
                        className="w-24 rounded-lg border border-black/[0.1] bg-white px-2.5 py-1.5 text-base font-bold text-[#111111]"
                      />
                      <span className="text-sm text-[#777777]">公尺</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#6E4D2A] border border-[#A67C52]/20 font-mono">
                  <span>
                    {lengthM}m × {widthM}m = {(lengthM * widthM).toFixed(1)} 平方公尺
                  </span>
                  <span className="font-bold">約 {currentPing} 坪</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 02: Heat Source Multipliers */}
          <div className="border-t border-black/[0.06] pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 02
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  台灣建築環境熱源加成
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-[#8C6438]">
                目前加成 +{heatPercent}%（上限 +{AC_FORMULA.maxHeatPercent}%）
              </span>
            </div>

            <div className="mt-3 divide-y divide-black/[0.05]">
              <ToggleRow
                label="頂樓加蓋 / 頂樓無遮蔽戶"
                desc="天花板全日受烈日曝曬蓄熱 (+20%)"
                checked={isTopFloor}
                onChange={setIsTopFloor}
              />
              <ToggleRow
                label="嚴重西曬 / 大面積落地玻璃窗"
                desc="午後陽光直射房間，熱輻射累積快速 (+20%)"
                checked={isWestFacing}
                onChange={setIsWestFacing}
              />
              <ToggleRow
                label="客餐廳連通 / 開放式廚房格局"
                desc="無隔間冷氣易擴散至走廊，並受瓦斯爐熱源影響 (+15%)"
                checked={isOpenSpace}
                onChange={setIsOpenSpace}
              />
              <ToggleRow
                label="室內挑高 (> 3.2 米)"
                desc="空間體積立方米較大，需要更大冷房循環量 (+15%)"
                checked={hasHighCeiling}
                onChange={setHasHighCeiling}
              />
              <ToggleRow
                label="常備多台電腦/伺服器/多人聚會"
                desc="電器散熱量大或常駐 4 人以上 (+10%)"
                checked={hasHeavyHeat}
                onChange={setHasHeavyHeat}
              />
            </div>
          </div>

          {/* Step 03: Old AC Scrap Toggle */}
          <div className="border-t border-black/[0.06] pt-6">
            <span className="font-mono text-xs font-semibold text-[#8C6438]">
              步驟 03
            </span>
            <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
              舊機回收與 2026 汰舊換新資格
            </h2>

            <label
              className={`mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3.5 border transition-all ${
                hasOldAcToScrap
                  ? "border-[#A67C52] bg-[#F7F3EE]"
                  : "border-black/[0.06] bg-[#FAF9F8] hover:border-[#A67C52]/40"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  id="scrap-check"
                  type="checkbox"
                  checked={hasOldAcToScrap}
                  onChange={(e) => setHasOldAcToScrap(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded accent-[#A67C52]"
                />
                <div>
                  <p className="text-base font-bold text-[#111111]">
                    我有舊冷氣需回收報廢（領廢四機聯單第三聯）
                  </p>
                  <p className="text-sm text-[#555555]">
                    加領經濟部汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)}，合計最高 $
                    {formatTwd(COMBINED_SUBSIDY_MAX)}
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#8C6438] whitespace-nowrap shrink-0">
                +${formatTwd(SCRAP_SUBSIDY.amount)}
              </span>
            </label>
          </div>
        </div>

        {/* Right Sticky Obsidian Instrument Panel (5 cols) */}
        <div
          id="ac-result-card"
          className="scroll-mt-20 lg:col-span-5 lg:sticky lg:top-24 rounded-xl bg-[#111111] p-6 sm:p-7 text-white border border-[#A67C52]/35 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#D4AF37] font-semibold">即時冷房試算結果</span>
            <span className="text-stone-400">
              {SITE_VERIFICATION.lastVerifiedDate} 核實
            </span>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-3">
            <div>
              <p className="text-sm text-stone-300">推薦市售對應機種</p>
              <p className="mt-1 text-4xl font-extrabold font-mono tracking-tight text-[#D4AF37]">
                {suggestedKw}{" "}
                <span className="text-base font-sans font-normal text-stone-300">
                  kW
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-stone-400">精確需求 / 台灣噸數</p>
              <p className="mt-1 font-mono text-base font-bold text-white">
                {calculatedKw} kW · 約 {calculatedTons} 噸
              </p>
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-400/25">
            <span>✓</span>
            <span>建議選 CSPF 1 級能效變頻機種</span>
          </div>

          {/* Key Financial & Pipe Spec Breakdown */}
          <div className="mt-5 border-t border-white/10 pt-4 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">2026 政府補助＋退稅</span>
              <span className="font-mono text-lg font-extrabold text-[#D4AF37]">
                NT$ {totalGovSavings.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-stone-400">
              {hasOldAcToScrap
                ? `汰舊換新 $${formatTwd(SCRAP_SUBSIDY.amount)} ＋ 貨物稅退稅 $${formatTwd(taxRefund)}`
                : `僅貨物稅退稅 $${formatTwd(taxRefund)}（勾選舊機回收可多領 $${formatTwd(SCRAP_SUBSIDY.amount)}）`}
            </p>

            <div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
              <span className="text-stone-300">預估夏季年省電費</span>
              <span className="font-mono font-bold text-white">
                約 NT$ {yearlyPowerSavings.toLocaleString()} / 年
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
              <span className="text-stone-300">對應銅管規格</span>
              <span className="font-mono font-semibold text-[#D4AF37] text-right">
                {matchedCopperFee.item.replace("超出標準銅管 ", "")}（{matchedCopperFee.price}）
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleCopyAndOpenLine}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
            >
              <span>複製報告並開啟 LINE 免費審圖</span>
              <span>↗</span>
            </button>

            <Link
              href="/tools/ac-install-checklist"
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-2.5 text-sm font-semibold text-white border border-white/15 hover:bg-white/15"
            >
              <span>下一步：試算 {suggestedKw} kW 安裝加價</span>
              <span>→</span>
            </Link>

            <button
              type="button"
              onClick={handleCopy}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold text-stone-300 hover:text-white"
            >
              {copied ? "✓ 已複製試算報告至剪貼簿" : "📋 僅複製試算報告文字"}
            </button>
          </div>

          <p className="mt-4 border-t border-white/10 pt-3 text-xs text-stone-400 leading-relaxed">
            ⚠️ 汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)} 購買與回收須於{" "}
            <strong className="text-stone-200">{SCRAP_SUBSIDY.purchaseDeadline}</strong>{" "}
            前完成、申請至 {SCRAP_SUBSIDY.applyDeadline}（{SCRAP_SUBSIDY.quotaNote}）；貨物稅退稅延長至{" "}
            {TAX_REFUND.policyDeadline}。
          </p>
        </div>
      </div>

      {/* Budget-Tier Honest Picks (No fake rankings, explicit pros & trade-offs) */}
      <div className="skm-card border border-black/[0.08] bg-white p-6 sm:p-7 shadow-2xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold text-[#8C6438]">
              算完下一步 · 預算對號入座
            </span>
            <h2 className="mt-0.5 text-xl font-extrabold text-[#111111]">
              依你算出的 {suggestedKw} kW，3 個預算帶怎麼挑？（優缺點講白）
            </h2>
          </div>
          <Link
            href="/tools/ac-brand-matrix"
            className="text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline whitespace-nowrap"
          >
            開啟 10 大品牌完整規格庫 ↗
          </Link>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            {
              tier: "經濟實用帶",
              brands: "禾聯 / 東元 / 奇美（一級變頻）",
              pros: "主機入手門檻低，一樣能申請 2026 汰舊換新＋貨物稅退稅；適合租屋、客房或預算優先。",
              cons: "老實說缺點：極低頻靜音表現與溫濕細緻控溫略遜日系旗艦，淺眠主臥建議往上加一階。",
            },
            {
              tier: "均衡主力帶",
              brands: "國際牌 UX/LJ、LG DUALCOOL",
              pros: "CSPF 省電表現強、台灣維修據點與料件充足，App 智慧控溫與日常除濕機能完整。",
              cons: "老實說缺點：旺季熱門級距常缺貨；部分省電與防鏽規格需核對指定系列型號，別只看品牌名。",
            },
            {
              tier: "頂規靜音帶",
              brands: "大金橫綱 Z / 日立尊榮 / 三菱重工",
              pros: "室內機極靜音（部分旗艦低至 19dB）、控溫平順且室外機耐操，適合主臥與長時間開機客廳。",
              cons: "老實說缺點：主機單價高，且部分大噸數室外機體積較大，小陽台務必先量散熱與回風空間。",
            },
          ].map((item) => (
            <div
              key={item.tier}
              className="rounded-xl border border-black/[0.08] bg-[#FAF9F8] p-5 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-full bg-[#F7F3EE] px-2.5 py-0.5 text-xs font-bold text-[#8C6438] border border-[#A67C52]/30">
                  {item.tier}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-[#111111]">
                  {item.brands}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {item.pros}
                </p>
              </div>
              <p className="mt-3 border-t border-black/[0.06] pt-3 text-sm leading-relaxed text-[#7C2D12]">
                {item.cons}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reference Notes */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-[#FFF7ED] p-5 text-base leading-relaxed text-[#7C2D12] border border-[#EA580C]/25">
          ⚠️ <strong>補助期限提醒（{SITE_VERIFICATION.lastVerifiedDate} 核實）：</strong>
          汰舊換新 ${formatTwd(SCRAP_SUBSIDY.amount)} 購買與舊機回收須在{" "}
          <strong>{SCRAP_SUBSIDY.purchaseDeadline}</strong> 前完成，申請至{" "}
          <strong>{SCRAP_SUBSIDY.applyDeadline}</strong>（{SCRAP_SUBSIDY.cnaNote}）。申請請至
          {SCRAP_SUBSIDY.officialName}官網{" "}
          <a
            href={SCRAP_SUBSIDY.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold underline break-all"
          >
            save3000.moeaea.gov.tw
          </a>
          。
        </div>

        <div className="rounded-xl bg-[#FAF9F8] p-5 text-base leading-relaxed text-[#555555] border border-black/[0.06]">
          ✦ <strong>台灣市售主力級距參考：</strong>
          2.2kW (3-4坪)、2.8kW (4-5坪)、3.6kW (6-7坪)、4.1kW (7-8坪)、5.0kW
          (8-10坪)、6.3kW (10-12坪)、7.1kW (12-14坪)。若房間有頂樓或西曬，請務必依加成後的{" "}
          <strong>{suggestedKw} kW</strong> 選購。
        </div>
      </div>

      {/* LINE Banner */}
      <LineCta
        variant="banner"
        title="不確定室外機散熱空間與洗洞位置？"
        description={`已為您試算需約 ${suggestedKw} kW（${calculatedTons} 噸）。把大樓陽台照片或格局圖傳到 LINE，幫您免費看室外機能不能裝、會不會產生額外施工加價。`}
      />

      {/* Mobile Sticky Result Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md shadow-lg">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-stone-400 font-mono">即時試算結果</p>
            <p className="text-base font-bold font-mono text-white truncate">
              建議 <span className="text-[#D4AF37]">{suggestedKw} kW</span>
              <span className="mx-1.5 text-stone-500">·</span>
              補助{" "}
              <span className="text-[#D4AF37]">
                ${totalGovSavings.toLocaleString()}
              </span>
            </p>
          </div>
          <a
            href="#ac-result-card"
            className="skm-btn shrink-0 rounded-md bg-[#D4AF37] px-3.5 py-2 text-sm font-extrabold text-[#111111]"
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
    <div className="flex items-center justify-between py-3.5">
      <div className="pr-4">
        <p className="text-base font-bold text-[#111111]">{label}</p>
        <p className="text-sm text-[#666666]">{desc}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? "bg-[#A67C52]" : "bg-[#E5E5EA]"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
