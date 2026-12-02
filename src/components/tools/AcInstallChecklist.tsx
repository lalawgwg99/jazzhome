"use client";

import { useState } from "react";
import { LineCta } from "@/components/LineCta";
import { lineUrl } from "@/lib/monetization";
import {
  AC_INSTALL_FEES,
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  SITE_VERIFICATION,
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
    label: "1. 坪數與冷房 kW 已含熱源加成計算",
    detail: "頂樓、西曬、挑高空間與客餐廳連通已核算，確認原廠型錄額定能力足夠，避免下午吹不涼。",
    stage: "before",
  },
  {
    id: "outdoor_space",
    label: "2. 室外機通風與大樓管委會位置確認",
    detail: "左右留 20~30cm、後方進風 15cm，前方無格柵阻擋；符合社區大樓室外機統一吊掛規定。",
    stage: "before",
  },
  {
    id: "extra_fee_sheet",
    label: "3. 施工廠商超長加價明細表已索取確認",
    detail: "確認銅管超出 5 米單價、洗洞費、室外機鐵架費用，避免施工當天現場漫天要價。",
    stage: "before",
  },
  {
    id: "power_supply",
    label: "4. 冷氣專用迴路（220V）與接地線核實",
    detail: "確認電箱內有獨立無熔絲開關（NFB），未與微波爐、電熱水器共用迴路。",
    stage: "before",
  },

  // Phase 2: During
  {
    id: "vacuum_done",
    label: "5. 真空泵抽真空達 15～20 分鐘並測漏",
    detail: "R32/R410A 新冷媒嚴禁以冷媒排空取代抽真空，需靜置 5 分鐘確認指針無回升。",
    stage: "during",
  },
  {
    id: "flaring_lock",
    label: "6. 銅管喇叭口擴管平整與扭力鎖附",
    detail: "喇叭口無毛刺與裂痕，使用扭力扳手依原廠標準磅數鎖緊，防止慢速漏冷媒。",
    stage: "during",
  },
  {
    id: "drain_slope",
    label: "7. 排水管斜度確保（至少 1/100 下坡）",
    detail: "冷凝水順重力自然排出，無凹陷積水彎，無法自然洩水處評估加裝排水器。",
    stage: "during",
  },

  // Phase 3: After
  {
    id: "water_test",
    label: "8. 室內機集水盤注水防漏實測",
    detail: "師傅完工時倒入 500cc~1000cc 清水，親眼確認室外排水順暢、機體及牆面無滲漏。",
    stage: "after",
  },
  {
    id: "run_30min",
    label: "9. 強力冷房運轉 30 分鐘與出風溫差",
    detail: "進出風口溫差應達 8°C~10°C 以上，測試擺葉上下左右、定時與靜音模式正常。",
    stage: "after",
  },
  {
    id: "subsidy_docs",
    label: "10. 發票打上詳細型號 + 廢四機回收單第三聯",
    detail: `發票打齊室內外機型號以利申請補助，舊機回收索取『廢四機聯單第三聯』，符合條件最高可省 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元（汰舊 $${formatTwd(SCRAP_SUBSIDY.amount)}＋退稅 $${formatTwd(TAX_REFUND.maxAmount)}）。`,
    stage: "after",
  },
];

// 共用 site-data.ts 安裝行情（單一資料源，絕不硬寫數字）
const TAIWAN_EXTRA_FEES = AC_INSTALL_FEES.items;
const FEE_MAP = Object.fromEntries(TAIWAN_EXTRA_FEES.map((f) => [f.id, f]));

const STAGE_CONFIG = {
  before: {
    num: "01",
    name: "第一階段：簽約購機前確認（避開合約陷阱）",
    subtitle: "動工前白紙黑字寫明，防止到場坐地起價",
    badge: "購機前",
  },
  during: {
    num: "02",
    name: "第二階段：安裝當日施工監工（核心技術環節）",
    subtitle: "決定冷房效率、耐用度與漏水機率的關鍵",
    badge: "施工中",
  },
  after: {
    num: "03",
    name: "第三階段：完工交機防漏與補助單據（售後保固必做）",
    subtitle: `確保保固合規與最高 $${formatTwd(COMBINED_SUBSIDY_MAX)} 政府補助退稅`,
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

  if (bracketType !== "none") {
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
        : "• 目前皆在標準安裝範圍內（無額外加價項目）";
    return `【JazzHome 冷氣安裝現場加價預估明細】\n${detailText}\n\n合理加價總計預估：NT$ ${formatTwd(totalMin)} ～ NT$ ${formatTwd(totalMax)}\n（行情核實日：${SITE_VERIFICATION.lastVerifiedDate}；${AC_INSTALL_FEES.pendingRetailNote}）`;
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(buildQuoteText()).then(() => {
      setQuoteCopied(true);
      setTimeout(() => setQuoteCopied(false), 2500);
    });
  };

  const handleCopyQuoteAndLine = () => {
    navigator.clipboard?.writeText(buildQuoteText()).catch(() => {});
    setQuoteCopied(true);
    setTimeout(() => setQuoteCopied(false), 2500);
    window.open(lineUrl, "_blank", "noopener,noreferrer");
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
      return `[${isChecked ? "✓" : " "}] ${item.label} (${item.detail})`;
    });

    const summary =
      `【JazzHome 台灣冷氣安裝避坑檢核進度 (${checkedIds.size}/${CHECKLIST_ITEMS.length} - ${progressPercent}%)】\n\n` +
      lines.join("\n");
    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="space-y-8 pb-20 md:pb-0">
      {/* Stitch High-Fidelity 7:5 Interactive Field Quote Estimator */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Control Card (7 cols) */}
        <div className="lg:col-span-7 skm-card border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xs space-y-7">
          {/* Step 01: Copper Pipe Spec */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 01
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  冷媒銅管管徑等級
                </h2>
              </div>
              <span className="text-xs text-[#777777]">冷媒系統規格</span>
            </div>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  id: "copper-23" as const,
                  title: "2分3分銅管",
                  sub: "適用 2.2 ~ 3.6 kW（小坪數／臥室）",
                  price: FEE_MAP["copper-23"].price,
                },
                {
                  id: "copper-245" as const,
                  title: "2分4分 / 5分銅管",
                  sub: "適用 4.1 ~ 7.1 kW+（客廳／大空間）",
                  price: FEE_MAP["copper-245"].price,
                },
              ].map((opt) => {
                const selected = pipeSpec === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPipeSpec(opt.id)}
                    className={`skm-btn relative rounded-xl p-4 text-left border transition-all ${
                      selected
                        ? "border-[#A67C52] bg-[#F7F3EE] shadow-2xs"
                        : "border-black/[0.08] bg-white hover:border-[#A67C52]/40 hover:bg-[#FAF9F8]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-base font-bold text-[#111111]">{opt.title}</p>
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#A67C52] bg-[#A67C52]/15"
                            : "border-black/[0.2] bg-white"
                        }`}
                      >
                        {selected && (
                          <span className="h-2 w-2 rounded-full bg-[#A67C52]" />
                        )}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#555555]">{opt.sub}</p>
                    <p className="mt-2 font-mono text-sm font-bold text-[#8C6438]">
                      {opt.price}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 02: Copper Pipe Length */}
          <div className="border-t border-black/[0.06] pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 02
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  室內外機銅管總長度
                </h2>
              </div>
              <span className="text-xs text-[#777777]">
                原廠標配通常含 {AC_INSTALL_FEES.standardCopperPipeMeters} 米
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min={5}
                max={20}
                step={1}
                value={totalCopperMeters}
                onChange={(e) => setTotalCopperMeters(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-[#EAE1DB] accent-[#A67C52]"
              />
              <div className="shrink-0 text-right">
                <span className="font-mono text-2xl font-extrabold text-[#A67C52]">
                  {totalCopperMeters}
                </span>
                <span className="ml-1 text-sm font-semibold text-[#111111]">米</span>
                <span className="ml-1.5 text-xs text-[#777777]">
                  （超長 {extraCopperMeters} 米）
                </span>
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#6E4D2A] border border-[#A67C52]/20">
              ⓘ 標準安裝通常包含 {AC_INSTALL_FEES.standardCopperPipeMeters} 米原廠認證保溫冷媒銅管與控制線，超出 {AC_INSTALL_FEES.standardCopperPipeMeters} 米之長度才需計費。
            </div>
          </div>

          {/* Step 03: Outdoor Bracket */}
          <div className="border-t border-black/[0.06] pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-semibold text-[#8C6438]">
                  步驟 03
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#111111]">
                  室外機固定支撐架
                </h2>
              </div>
              <span className="text-xs text-[#777777]">耐重與防蝕安全規範</span>
            </div>

            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  id: "none" as const,
                  label: "已有平台 / 落地",
                  sub: "無須加購鐵架",
                  price: "$0",
                },
                {
                  id: "bracket-galvanized" as const,
                  label: "鍍鋅 A 架",
                  sub: "一般大樓標準架",
                  price: FEE_MAP["bracket-galvanized"].price,
                },
                {
                  id: "bracket-stainless" as const,
                  label: "不鏽鋼架",
                  sub: "耐蝕豪華懸臂架",
                  price: FEE_MAP["bracket-stainless"].price,
                },
              ].map((opt) => {
                const selected = bracketType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBracketType(opt.id)}
                    className={`skm-btn rounded-xl p-3.5 text-left border transition-all ${
                      selected
                        ? "border-[#A67C52] bg-[#F7F3EE] shadow-2xs"
                        : "border-black/[0.08] bg-white hover:border-[#A67C52]/40 hover:bg-[#FAF9F8]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-base font-bold text-[#111111]">{opt.label}</p>
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#A67C52] bg-[#A67C52]/15"
                            : "border-black/[0.2] bg-white"
                        }`}
                      >
                        {selected && (
                          <span className="h-2 w-2 rounded-full bg-[#A67C52]" />
                        )}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#555555]">{opt.sub}</p>
                    <p className="mt-1.5 font-mono text-xs font-bold text-[#8C6438]">
                      {opt.price}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 04 & 05: RC Drilling & Trunking Steppers */}
          <div className="grid gap-3.5 sm:grid-cols-2 border-t border-black/[0.06] pt-6">
            <div className="rounded-xl bg-[#FAF9F8] p-4 border border-black/[0.06]">
              <span className="font-mono text-xs font-semibold text-[#8C6438]">
                步驟 04
              </span>
              <p className="mt-0.5 text-base font-bold text-[#111111]">
                RC 鋼筋水泥洗洞
              </p>
              <p className="text-xs text-[#555555]">厚度 15~20cm 內牆面</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#8C6438]">
                  {FEE_MAP["rc-drilling"].price}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDrillCount(Math.max(0, drillCount - 1))}
                    className="skm-btn h-8 w-8 rounded-md bg-white border border-black/[0.1] font-bold text-[#111111] hover:border-[#A67C52]"
                    aria-label="減少洗洞數"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-mono text-base font-bold text-[#111111]">
                    {drillCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrillCount(Math.min(4, drillCount + 1))}
                    className="skm-btn h-8 w-8 rounded-md bg-white border border-black/[0.1] font-bold text-[#111111] hover:border-[#A67C52]"
                    aria-label="增加洗洞數"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF9F8] p-4 border border-black/[0.06]">
              <span className="font-mono text-xs font-semibold text-[#8C6438]">
                步驟 05
              </span>
              <p className="mt-0.5 text-base font-bold text-[#111111]">
                室外修飾管槽（米）
              </p>
              <p className="text-xs text-[#555555]">保護管線、美觀防風化</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#8C6438]">
                  {FEE_MAP["pipe-trunking"].price}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTrunkingMeters(Math.max(0, trunkingMeters - 1))}
                    className="skm-btn h-8 w-8 rounded-md bg-white border border-black/[0.1] font-bold text-[#111111] hover:border-[#A67C52]"
                    aria-label="減少管槽米數"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-mono text-base font-bold text-[#111111]">
                    {trunkingMeters}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTrunkingMeters(Math.min(15, trunkingMeters + 1))}
                    className="skm-btn h-8 w-8 rounded-md bg-white border border-black/[0.1] font-bold text-[#111111] hover:border-[#A67C52]"
                    aria-label="增加管槽米數"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Special Environment Items (Full-width clean rows like Stitch design) */}
          <div className="border-t border-black/[0.06] pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-[#111111]">特殊環境項目</p>
              <span className="text-xs text-[#777777]">依現場情況選填</span>
            </div>

            <div className="mt-3 space-y-2.5">
              {[
                {
                  checked: needDrainPump,
                  onChange: setNeedDrainPump,
                  label: "微電腦排水泵浦",
                  desc: "樑柱無法鑽孔或重力排水無法達到斜度時使用",
                  price: FEE_MAP["drain-pump"].price,
                },
                {
                  checked: needRemoveOldAc,
                  onChange: setNeedRemoveOldAc,
                  label: "拆舊分離式冷氣",
                  desc: "舊分離式拆除工資，非政府廢四機免費回收清運",
                  price: FEE_MAP["remove-old-ac"].price,
                },
                {
                  checked: needHazardWork,
                  onChange: setNeedHazardWork,
                  label: "外牆無立足點高空危險施工費",
                  desc: "無陽台護欄外牆，需繫安全繩或吊掛作業",
                  price: FEE_MAP["hazard-install"].price,
                },
              ].map((item) => (
                <label
                  key={item.label}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3.5 border transition-all ${
                    item.checked
                      ? "border-[#A67C52] bg-[#F7F3EE]"
                      : "border-black/[0.06] bg-[#FAF9F8] hover:border-[#A67C52]/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={(e) => item.onChange(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded accent-[#A67C52]"
                    />
                    <div>
                      <p className="text-base font-bold text-[#111111]">{item.label}</p>
                      <p className="text-sm text-[#555555]">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#8C6438] whitespace-nowrap shrink-0">
                    {item.price}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleResetQuote}
                className="text-xs font-semibold text-[#777777] hover:text-[#111111] underline underline-offset-4"
              >
                重設為標準安裝（$0）
              </button>
            </div>
          </div>
        </div>

        {/* Right Obsidian Live Instrument Panel (5 cols, sticky on desktop) */}
        <div
          id="install-quote-result"
          className="scroll-mt-20 lg:col-span-5 lg:sticky lg:top-24 rounded-xl bg-[#111111] p-6 sm:p-7 text-white border border-[#A67C52]/35 shadow-sm"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#D4AF37] font-semibold">即時試算結果</span>
            <span className="text-stone-400">
              {SITE_VERIFICATION.lastVerifiedDate} 核實基準
            </span>
          </div>

          <p className="mt-3 text-sm text-stone-300">現場額外加價合理區間</p>
          <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-[#D4AF37]">
            {totalMax === 0
              ? "NT$ 0"
              : `NT$ ${formatTwd(totalMin)} ～ ${formatTwd(totalMax)}`}
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-400/25">
            <span>✓</span>
            <span>
              {totalMax === 0
                ? "目前皆在標準安裝範圍內，無額外加價"
                : "符合台灣常態施工合理行情區間"}
            </span>
          </div>

          {/* Itemized Extra Fees */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs font-mono text-stone-400 mb-3">
              費用明細清單（超出標準安裝項目）
            </p>
            {quoteLines.length === 0 ? (
              <p className="text-sm text-stone-400">
                尚未勾選任何超長或特殊施工項目。
              </p>
            ) : (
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
                    <span className="font-mono font-bold text-[#D4AF37] whitespace-nowrap">
                      NT$ {formatTwd(line.min)} ～ {formatTwd(line.max)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Standard Included ($0) Reference — Directly from Stitch UX */}
          <div className="mt-5 border-t border-white/10 pt-4 space-y-2 text-xs text-stone-400">
            <div className="flex items-center justify-between">
              <span>標配 {AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管與控制線</span>
              <span>含於標準安裝 ($0)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>室內外機基本定位固定</span>
              <span>含於標準安裝 ($0)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>真空泵抽真空與基本試運轉</span>
              <span>含於標準安裝 ($0)</span>
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleCopyQuoteAndLine}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#111111] hover:bg-[#e0be4e]"
            >
              <span>複製報價明細並開啟 LINE 免費審單</span>
              <span>↗</span>
            </button>
            <button
              type="button"
              onClick={handleCopyQuote}
              className="skm-btn flex w-full items-center justify-center gap-1.5 rounded-md bg-white/10 px-4 py-2.5 text-sm font-semibold text-stone-200 border border-white/10 hover:bg-white/15"
            >
              {quoteCopied ? "✓ 已複製試算明細至剪貼簿" : "📋 複製試算明細至剪貼簿"}
            </button>
          </div>

          <p className="mt-4 text-xs text-stone-400 leading-relaxed">
            ⓘ 報價區間依台灣第一線市場行情整理（{AC_INSTALL_FEES.pendingRetailNote}），實際費用以師傅現場勘查書面報價單為準。
          </p>
        </div>
      </div>

      {/* Checklist Progress Bar */}
      <div className="skm-card border border-black/[0.08] bg-white p-6 shadow-2xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-base font-bold text-[#111111]">
                施工監工與避坑進度 {progressPercent}%
                <span className="ml-2 text-sm font-normal text-[#777777]">
                  （已查核 {checkedIds.size} / {CHECKLIST_ITEMS.length} 項）
                </span>
              </p>
              <span className="font-mono text-sm font-bold text-[#A67C52]">
                {progressPercent}%
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#FAF9F8] border border-black/[0.06]">
              <div
                className="h-full rounded-full bg-[#A67C52] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSelectAll}
              className="skm-btn rounded-md bg-[#FAF9F8] px-3.5 py-2 text-xs font-semibold text-[#555555] border border-black/[0.08] hover:text-[#111111]"
            >
              {checkedIds.size === CHECKLIST_ITEMS.length ? "重設清單" : "一鍵全選"}
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="skm-btn inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-xs font-semibold text-[#D4AF37] border border-[#A67C52]/40 shadow-xs hover:bg-black"
            >
              {copied ? "✓ 已複製報告" : "📋 複製檢核進度報告"}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible 11-Item Market Fee Table */}
      <div className="skm-card overflow-hidden border border-black/[0.08] bg-white shadow-2xs">
        <button
          type="button"
          onClick={() => setShowFeeTable(!showFeeTable)}
          className="flex w-full items-center justify-between bg-[#FAF9F8] px-6 py-4 text-left transition-colors hover:bg-black/[0.02]"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-lg">💰</span>
            <div>
              <p className="text-base font-bold text-[#111111]">
                台灣冷氣標準安裝「完整 11 項加價行情一覽表」
              </p>
              <p className="text-sm text-[#777777] mt-0.5">
                含電源線延長、排水管延長等全品項行情（標準安裝含銅管 {AC_INSTALL_FEES.standardCopperPipeMeters} 米；{AC_INSTALL_FEES.pendingRetailNote}）
              </p>
            </div>
          </div>
          <span className="text-sm font-semibold text-[#A67C52] shrink-0 ml-2">
            {showFeeTable ? "收起行情" : "展開行情 ›"}
          </span>
        </button>

        {showFeeTable && (
          <div className="border-t border-black/[0.05] p-4 sm:p-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-base">
                <thead className="border-b border-black/[0.08] bg-[#FAF9F8] text-base font-bold text-[#111111]">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">加價項目</th>
                    <th className="px-4 py-3">規格說明</th>
                    <th className="px-4 py-3 whitespace-nowrap">台灣常態行情 (新台幣)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04] text-[#444444]">
                  {TAIWAN_EXTRA_FEES.map((fee) => (
                    <tr key={fee.id} className="hover:bg-[#FAF9F8]">
                      <td className="px-4 py-3 font-semibold text-[#111111] whitespace-nowrap">
                        {fee.item}
                      </td>
                      <td className="px-4 py-3 text-[#555555]">{fee.spec}</td>
                      <td className="px-4 py-3 font-bold font-mono text-[#A67C52] whitespace-nowrap">
                        {fee.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-[#777777]">
              * 註：行情價依各地區、施工難度與樓層可能略有浮動，簽約前請務必請店家註明超長收費標準（{AC_INSTALL_FEES.pendingRetailNote}）。
            </p>
          </div>
        )}
      </div>

      {/* Three-Stage Inspection Checklist (Stitch Numbered Badge Layout) */}
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            冷氣施工避坑三階段查核
          </h2>
          <p className="mt-1 text-base text-[#555555]">
            點擊方框標記查驗進度，施工現場逐一核對不當冤大頭。
          </p>
        </div>

        {(["before", "during", "after"] as const).map((stage) => {
          const stageItems = CHECKLIST_ITEMS.filter((i) => i.stage === stage);
          const stageConfig = STAGE_CONFIG[stage];

          return (
            <div
              key={stage}
              className="skm-card overflow-hidden border border-black/[0.08] bg-white shadow-2xs"
            >
              <div className="border-b border-black/[0.06] bg-[#FAF9F8] px-6 py-4 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#8C6438] font-mono text-xs font-bold text-white">
                    {stageConfig.num}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#111111]">
                      {stageConfig.name}
                    </h3>
                    <p className="text-sm text-[#777777]">{stageConfig.subtitle}</p>
                  </div>
                </div>
                <span className="hidden sm:inline-block rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#555555] border border-black/[0.06] shrink-0">
                  {stageConfig.badge}
                </span>
              </div>

              <div className="divide-y divide-black/[0.04] p-2 sm:p-3">
                {stageItems.map((item) => {
                  const isChecked = checkedIds.has(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-3.5 rounded-xl p-3.5 transition-all ${
                        isChecked ? "bg-[#F7F3EE]/60" : "hover:bg-[#FAF9F8]"
                      }`}
                    >
                      <div className="pt-0.5">
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={isChecked}
                          className={`flex h-5 w-5 items-center justify-center rounded border transition-all ${
                            isChecked
                              ? "border-[#8C6438] bg-[#8C6438] text-white"
                              : "border-black/[0.25] bg-white hover:border-[#A67C52]"
                          }`}
                        >
                          {isChecked && (
                            <svg
                              className="h-3.5 w-3.5"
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
                        </button>
                      </div>

                      <div className="flex-1 select-none">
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

      {/* LINE Banner CTA */}
      <LineCta
        variant="banner"
        title="師傅報價超出預期？把報價單傳來幫您看"
        description="銅管超長計價、室外機鐵架收費或特殊洗洞位置。若現場施工報價有疑慮，傳至 LINE 免費為您把關合理行情。"
      />

      {/* Mobile Sticky Quote Result Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 py-3 text-white backdrop-blur-md shadow-lg">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-stone-400 font-mono">預估現場加價區間</p>
            <p className="text-base font-bold font-mono text-[#D4AF37] truncate">
              {totalMax === 0
                ? "NT$ 0（標準安裝）"
                : `$${formatTwd(totalMin)} ～ $${formatTwd(totalMax)}`}
            </p>
          </div>
          <a
            href="#install-quote-result"
            className="skm-btn shrink-0 rounded-md bg-[#D4AF37] px-3.5 py-2 text-sm font-extrabold text-[#111111]"
          >
            看明細 ↓
          </a>
        </div>
      </div>
    </div>
  );
}
