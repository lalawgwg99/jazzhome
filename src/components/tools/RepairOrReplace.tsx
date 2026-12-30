"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatTwd } from "@/lib/site-data";

type ApplianceId = "ac" | "fridge" | "washer" | "tv" | "dehumidifier";

interface Appliance {
  id: ApplianceId;
  name: string;
  lifeMin: number;
  lifeMax: number;
  subsidyNote?: string;
  subsidyHref?: string;
  subsidyLabel?: string;
}

// 一般使用年限為經驗參考區間，實際依使用頻率、環境與保養狀況而不同
const APPLIANCES: Appliance[] = [
  {
    id: "ac",
    name: "冷氣",
    lifeMin: 10,
    lifeMax: 12,
    subsidyNote: "買 1 級能效的新機，可能有汰舊換新補助和退稅可以領。先扣掉再比，比較接近你真的要花的錢。",
    subsidyHref: "/tools/ac-calculator",
    subsidyLabel: "算冷氣補助能領多少 →",
  },
  {
    id: "fridge",
    name: "冰箱",
    lifeMin: 10,
    lifeMax: 15,
    subsidyNote: "買 1 級能效的新機，可能有汰舊換新補助和退稅可以領。先扣掉再比，比較接近你真的要花的錢。",
    subsidyHref: "/tools/refrigerator-calculator",
    subsidyLabel: "算冰箱要買多大、能領多少 →",
  },
  { id: "washer", name: "洗衣機", lifeMin: 8, lifeMax: 10 },
  { id: "tv", name: "電視", lifeMin: 7, lifeMax: 10 },
  {
    id: "dehumidifier",
    name: "除濕機",
    lifeMin: 5,
    lifeMax: 8,
    subsidyNote: "買 1–2 級能效的新機，可能有退稅可以領（除濕機沒有汰舊換新補助）。先扣掉再比，比較接近你真的要花的錢。",
    subsidyHref: "/tools/dehumidifier-calculator",
    subsidyLabel: "算除濕機退稅能領多少 →",
  },
];

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`skm-btn min-h-[44px] px-4 text-base font-semibold transition-colors ${
        selected ? "bg-[#111111] text-[#D4AF37]" : "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
      }`}
    >
      {children}
    </button>
  );
}

function MoneyInput({
  label,
  desc,
  value,
  onChange,
}: {
  label: string;
  desc: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="py-3">
      <label className="text-base font-bold text-[#111111]">{label}</label>
      <p className="mt-0.5 text-sm leading-snug text-[#666666]">{desc}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-sm text-[#777777]">NT$</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          step={500}
          value={value || ""}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="h-11 w-40 border border-black/15 bg-white px-3 font-mono text-base font-bold text-[#111111] outline-none focus:border-[#A67C52]"
        />
      </div>
    </div>
  );
}

export function RepairOrReplace() {
  const [applianceId, setApplianceId] = useState<ApplianceId>("ac");
  const [years, setYears] = useState(8);
  const [repairCost, setRepairCost] = useState(6000);
  const [newPrice, setNewPrice] = useState(35000);
  const [fromCheck, setFromCheck] = useState(false);

  // 從故障自我檢測帶入（?appliance=ac&years=8&from=ac-not-cooling），靜態站本機讀取
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const applianceParam = params.get("appliance");
    if (applianceParam && APPLIANCES.some((a) => a.id === applianceParam)) {
      setApplianceId(applianceParam as ApplianceId);
    }
    const yearsParam = Number(params.get("years"));
    if (Number.isFinite(yearsParam) && yearsParam > 0) {
      setYears(Math.min(20, Math.max(0, Math.round(yearsParam))));
    }
    if (params.get("from") === "ac-not-cooling") setFromCheck(true);
  }, []);

  const appliance = APPLIANCES.find((a) => a.id === applianceId)!;

  const result = useMemo(() => {
    const lifeMid = (appliance.lifeMin + appliance.lifeMax) / 2;
    const ageRatio = years / lifeMid;
    const repairRatio = newPrice > 0 ? repairCost / newPrice : 0;
    // 加權分數：年齡占比一半、維修費占比一半（維修費達新機價 50% 時該項為 1）；
    // 年齡項封頂 0.65，避免超齡小修被機齡強制判換新（2026-12-16 Gemini 審查核實修正）
    const score = Math.min(0.5 * ageRatio, 0.65) + 0.5 * (repairRatio / 0.5);
    const verdict =
      newPrice <= 0
        ? "先填新機價格，再算給你看"
        : repairCost <= 0
          ? "偏向先修，比較划算"
          : repairRatio >= 0.7
            ? "偏向換新機"
            : score < 0.45
              ? "偏向先修，比較划算"
              : score <= 0.75
                ? "修或換都可以，看你狀況"
                : "偏向換新機";
    const remainMin = Math.max(appliance.lifeMin - years, 0);
    const remainMax = Math.max(appliance.lifeMax - years, 0);
    // 修好後再用年數：剩餘壽命估計，下限 2 年，避免老機整筆維修費全攤在 1 年內高估年成本
    const extendYears = Math.max(lifeMid - years, 2);
    const costPerExtendYear = repairCost / extendYears;
    const newCostPerYear = newPrice > 0 ? newPrice / lifeMid : 0;
    return {
      lifeMid,
      ageRatio,
      repairRatio,
      score,
      verdict,
      remainMin,
      remainMax,
      extendYears,
      costPerExtendYear,
      newCostPerYear,
    };
  }, [appliance, years, repairCost, newPrice]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {fromCheck && (
          <p className="mb-4 bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
            你是從「冷氣有風不冷檢測」過來的，年數已帶入。把師傅報的修理費填進下面，
            就能看這次修理划不划算；檢測摘要記得一起傳給師傅。
          </p>
        )}
        <div className="py-3">
          <p className="text-base font-bold text-[#111111]">哪一種家電壞了</p>
          <p className="mt-0.5 text-sm leading-snug text-[#666666]">
            一般來說，{appliance.name}大約能用 {appliance.lifeMin}–{appliance.lifeMax}{" "}
            年。這是經驗值，你家用得勤不勤、環境潮不潮濕，都會影響。
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {APPLIANCES.map((a) => (
              <OptionButton
                key={a.id}
                selected={a.id === applianceId}
                onClick={() => setApplianceId(a.id)}
              >
                {a.name}
              </OptionButton>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] py-3">
          <div className="min-w-0">
            <p className="text-base font-bold text-[#111111]">用了幾年了</p>
            <p className="mt-0.5 text-sm leading-snug text-[#666666]">從買來或裝好那天算起，大概幾年就可以。</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setYears(Math.max(0, years - 1))}
              className="skm-btn flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
              aria-label="減少年數"
            >
              −
            </button>
            <span className="w-16 text-center font-mono text-base font-bold text-[#111111]">
              {years} 年
            </span>
            <button
              type="button"
              onClick={() => setYears(Math.min(20, years + 1))}
              className="skm-btn flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
              aria-label="增加年數"
            >
              ＋
            </button>
          </div>
        </div>

        <div className="border-t border-black/[0.06]">
          <MoneyInput
            label="修理要多少錢"
            desc="先放 6,000 元當例子，改成你拿到的實際報價。各家報價不同，實際以報價為準。"
            value={repairCost}
            onChange={setRepairCost}
          />
        </div>

        <div className="border-t border-black/[0.06]">
          <MoneyInput
            label="買一台差不多的新機要多少"
            desc="先放 35,000 元當例子，改成你考慮的新機價格。各通路價格不同，實際以通路為準。"
            value={newPrice}
            onChange={setNewPrice}
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#666666]">
          怎麼算的：把「用了幾年」和「修理費占新機價多少」各占一半，合成一個分數（公式：0.5×（已用年數÷一般壽命的中間值）＋0.5×（修理費÷新機價÷50%））。
          分數低於 0.45 偏向修、0.45–0.75 修或換都可以、高於 0.75
          偏向換新；修理費達到新機價 7 成以上直接偏向換新，免費或保固內維修偏向先修。年成本比較只算購機與這次維修，未計新舊機電費差。這只是參考，壞的是哪個零件、有沒有安全問題、新機省多少電，也要一起想。
        </p>
      </div>

      <div className="lg:col-span-5">
        <div className="bg-[#111111] p-6 text-[#FAF9F8] sm:p-8">
          <p className="text-sm text-[#D4AF37]">分數 {result.score.toFixed(2)}（越低越偏向修，越高越偏向換新）</p>
          <p className="mt-2 font-serif text-[36px] font-bold leading-tight sm:text-[44px]">
            {result.verdict}
          </p>
          <div className="mt-6 space-y-3 text-base leading-relaxed">
            <p>
              修理費是新機價的{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                {(result.repairRatio * 100).toFixed(0)}%
              </span>
              （NT$ {formatTwd(repairCost)} ÷ NT$ {formatTwd(newPrice)}）
            </p>
            <p>
              用了 {years} 年，大約是一般壽命（{appliance.lifeMin}–{appliance.lifeMax} 年）的{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                {(result.ageRatio * 100).toFixed(0)}%
              </span>
              ；照這個算法，大概還能用 {result.remainMin}–{result.remainMax} 年
            </p>
            <p>
              如果修好後再用約 {result.extendYears.toFixed(1)} 年，平均一年花{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                NT$ {formatTwd(Math.round(result.costPerExtendYear))}
              </span>
              ；換新機的話，把價格攤到一般壽命裡，平均一年約 NT$ {formatTwd(Math.round(result.newCostPerYear))}。攤到每個月，修好繼續用大約 NT$ {formatTwd(Math.round(result.costPerExtendYear / 12))}，換新大約 NT$ {formatTwd(Math.round(result.newCostPerYear / 12))}。
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#E8E2D8]">
            攤到每個月，{result.costPerExtendYear <= result.newCostPerYear
              ? `修好繼續用比換新每月省約 NT$ ${formatTwd(Math.round((result.newCostPerYear - result.costPerExtendYear) / 12))}`
              : `換新比修好繼續用每月省約 NT$ ${formatTwd(Math.round((result.costPerExtendYear - result.newCostPerYear) / 12))}`}。
            <span className="text-white/50">假設：一般壽命 {appliance.lifeMin}–{appliance.lifeMax} 年、只算購機與這次維修，未計電費差。</span>
          </p>
          {appliance.subsidyNote && (
            <p className="mt-6 border-t border-white/15 pt-4 text-sm leading-relaxed text-[#E8E2D8]">
              {appliance.subsidyNote}{" "}
              <Link href={appliance.subsidyHref!} className="font-semibold text-[#D4AF37] hover:underline">
                {appliance.subsidyLabel}
              </Link>
            </p>
          )}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#666666]">
          能用幾年是一般經驗值，每個品牌、每個家庭差很多；修理費和新機價，以你拿到的實際報價為準，各通路價格不同。
        </p>
      </div>
    </div>
  );
}
