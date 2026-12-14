"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
    subsidyNote: "新機若為 1 級能效，可能符合汰舊換新補助與貨物稅退稅，扣除後再比會更接近實際支出。",
    subsidyHref: "/tools/ac-calculator",
    subsidyLabel: "用冷氣計算器試算補助 →",
  },
  {
    id: "fridge",
    name: "冰箱",
    lifeMin: 10,
    lifeMax: 15,
    subsidyNote: "新機若為 1 級能效，可能符合汰舊換新補助與貨物稅退稅，扣除後再比會更接近實際支出。",
    subsidyHref: "/tools/refrigerator-calculator",
    subsidyLabel: "用冰箱試算器看容量與補助 →",
  },
  { id: "washer", name: "洗衣機", lifeMin: 8, lifeMax: 10 },
  { id: "tv", name: "電視", lifeMin: 7, lifeMax: 10 },
  {
    id: "dehumidifier",
    name: "除濕機",
    lifeMin: 5,
    lifeMax: 8,
    subsidyNote: "新機若為 1–2 級能效，可能符合貨物稅退稅（除濕機無汰舊換新補助），扣除後再比會更接近實際支出。",
    subsidyHref: "/tools/dehumidifier-calculator",
    subsidyLabel: "用除濕機試算器看退稅 →",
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

  const appliance = APPLIANCES.find((a) => a.id === applianceId)!;

  const result = useMemo(() => {
    const lifeMid = (appliance.lifeMin + appliance.lifeMax) / 2;
    const ageRatio = years / lifeMid;
    const repairRatio = newPrice > 0 ? repairCost / newPrice : 0;
    // 加權分數：年齡占比一半、維修費占比一半（維修費達新機價 50% 時該項為 1）
    const score = 0.5 * ageRatio + 0.5 * (repairRatio / 0.5);
    const verdict =
      score < 0.45 ? "傾向維修" : score <= 0.75 ? "兩者皆可、看狀況" : "傾向更換";
    const remainMin = Math.max(appliance.lifeMin - years, 0);
    const remainMax = Math.max(appliance.lifeMax - years, 0);
    const extendYears = Math.max(lifeMid - years, 1);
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
        <div className="py-3">
          <p className="text-base font-bold text-[#111111]">家電種類</p>
          <p className="mt-0.5 text-sm leading-snug text-[#666666]">
            一般使用年限參考：{appliance.name}約 {appliance.lifeMin}–{appliance.lifeMax}{" "}
            年（經驗參考區間，實際依使用狀況而不同）。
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
            <p className="text-base font-bold text-[#111111]">已使用年數</p>
            <p className="mt-0.5 text-sm leading-snug text-[#666666]">從購買或安裝起算的大概年數即可。</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setYears(Math.max(0, years - 1))}
              className="skm-btn flex h-11 w-11 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
              aria-label="減少已使用年數"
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
              aria-label="增加已使用年數"
            >
              ＋
            </button>
          </div>
        </div>

        <div className="border-t border-black/[0.06]">
          <MoneyInput
            label="維修報價"
            desc="預設 6,000 元只是範例，請改成你拿到的實際報價；各家報價不同，實際以報價為準。"
            value={repairCost}
            onChange={setRepairCost}
          />
        </div>

        <div className="border-t border-black/[0.06]">
          <MoneyInput
            label="同級新機價格"
            desc="預設 35,000 元只是範例，請改成你考慮的新機售價；各通路售價不同，實際以通路為準。"
            value={newPrice}
            onChange={setNewPrice}
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#666666]">
          算式公開：分數＝0.5×（已用年數÷參考壽命中點）＋0.5×（維修費÷新機價÷50%）。
          分數低於 0.45 傾向維修、0.45–0.75 兩者皆可、高於 0.75
          傾向更換。這是把兩個比例放在一起看的參考，不是唯一判斷方式；故障部位、安全疑慮與耗電差異也值得一起考慮。
        </p>
      </div>

      <div className="lg:col-span-5">
        <div className="bg-[#111111] p-6 text-[#FAF9F8] sm:p-8">
          <p className="text-sm text-[#D4AF37]">綜合分數 {result.score.toFixed(2)}</p>
          <p className="mt-2 font-serif text-[36px] font-bold leading-tight sm:text-[44px]">
            {result.verdict}
          </p>
          <div className="mt-6 space-y-3 text-base leading-relaxed">
            <p>
              維修費占新機價{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                {(result.repairRatio * 100).toFixed(0)}%
              </span>
              （NT$ {formatTwd(repairCost)} ÷ NT$ {formatTwd(newPrice)}）
            </p>
            <p>
              已用 {years} 年，約為參考壽命（{appliance.lifeMin}–{appliance.lifeMax} 年）的{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                {(result.ageRatio * 100).toFixed(0)}%
              </span>
              ；剩餘參考年限約 {result.remainMin}–{result.remainMax} 年
            </p>
            <p>
              若維修後延用約 {result.extendYears.toFixed(1)} 年，每延用一年成本約{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                NT$ {formatTwd(Math.round(result.costPerExtendYear))}
              </span>
              ；換新機以參考壽命攤算，每年約 NT$ {formatTwd(Math.round(result.newCostPerYear))}。
            </p>
          </div>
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
          年限為一般經驗參考，各品牌與使用環境差異不小；維修與新機價格請以你拿到的實際報價為準。
        </p>
      </div>
    </div>
  );
}
