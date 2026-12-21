"use client";

import { useState } from "react";
import { HeaterRecommendations } from "@/components/models/CategoryRecommendations";
import type { HeaterScenario } from "@/lib/models";

// 台灣官方沒有「電暖器每坪幾瓦」的標準公式。100–150W/坪是本站假設：
// 民間常見抓法，加上品牌官網標示坪數反推（約 115–167W/坪）互相印證，頁面明示。
const WATTS_PER_PING_LOW = 100;
const WATTS_PER_PING_HIGH = 150;
const MAX_110V_WATTS = 1500; // 110V 市售機種最高多為 1500W
const RATE = 4.5; // 本站慣用電費估算單價（元/度）

const SCENARIO_OPTIONS: { id: HeaterScenario; label: string; desc: string }[] = [
  {
    id: "room",
    label: "暖整間房",
    desc: "整間都要暖，睡覺也開著。看葉片式和對流式，瓦數照坪數算",
  },
  {
    id: "person",
    label: "暖人就好",
    desc: "坐在書桌或沙發旁，照到人就好。看陶瓷和碳素，瓦數看距離不看坪數",
  },
  {
    id: "bathroom",
    label: "浴室用",
    desc: "洗澡前先暖浴室。要挑有防水等級標示的，沒標的不要放浴室",
  },
];

function round50(n: number) {
  return Math.round(n / 50) * 50;
}

export function HeaterCalculator() {
  const [ping, setPing] = useState(5);
  const [scenario, setScenario] = useState<HeaterScenario>("room");
  const [copied, setCopied] = useState(false);

  const opt = SCENARIO_OPTIONS.find((o) => o.id === scenario)!;
  // 暖人就好：常見規格 800–1,200W（碳素／鹵素約 800W、陶瓷約 1,200W），不照坪數算
  const wattsLow = scenario === "person" ? 800 : round50(ping * WATTS_PER_PING_LOW);
  const wattsHigh = scenario === "person" ? 1200 : round50(ping * WATTS_PER_PING_HIGH);
  const overSingle = scenario !== "person" && wattsLow > MAX_110V_WATTS;
  const cappedHigh = Math.min(wattsHigh, MAX_110V_WATTS);
  const costPerHourLow = ((wattsLow / 1000) * RATE).toFixed(1);
  const costPerHourHigh = ((cappedHigh / 1000) * RATE).toFixed(1);
  const costPerNightHigh = Math.round((cappedHigh / 1000) * 8 * RATE);

  const buildReportText = () => {
    return `\n房間坪數：${ping} 坪（實際能用的面積，開放式空間一起算）\n要怎麼暖：${opt.label}\n怎麼算的：${
      scenario === "person"
        ? "暖人看距離不看坪數，常見規格約 800–1,200W（碳素／鹵素約 800W、陶瓷約 1,200W）"
        : `建議瓦數＝坪數 × 100–150W（本站假設，台灣沒有官方公式；隔熱差、挑高、開放空間取上限）`
    }\n建議買這麼大：約 ${wattsLow}–${wattsHigh}W${
      overSingle ? "（超過 110V 市售常見上限 1500W，單台暖不滿整間，考慮兩台分區、220V 機種或冷暖空調）" : ""
    }\n電費估算：開滿 1 小時約 ${costPerHourLow}–${costPerHourHigh} 元（每度 4.5 元估算），一晚 8 小時最高約 ${costPerNightHigh} 元；恆溫降載或開低段實際較低。\n提醒：陶瓷、碳素、鹵素是暖人不是暖整間；葉片和對流才是暖整間。電暖器沒有補助也沒有退稅。用電暖器不用延長線、插獨立插座，與可燃物保持 1 公尺以上。`;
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
                max={20}
                value={ping}
                onChange={(e) => setPing(Number(e.target.value))}
                className="h-2 w-full accent-[#A67C52]"
                aria-label="房間有幾坪"
              />
              <button
                type="button"
                onClick={() => setPing(Math.min(20, ping + 1))}
                className="skm-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F3EFE9] text-xl font-bold text-[#111111] hover:bg-[#EDE6DC]"
                aria-label="增加 1 坪"
              >
                ＋
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">
              2–20 坪，指房間實際能用的面積，不是權狀上寫的坪數；開放式客餐廳、打通的空間一起算。選「暖人就好」時坪數不影響結果，照到人就好。
            </p>
          </div>

          {/* Step 02: 情境 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              步驟 02
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              你要怎麼暖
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
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              先分清楚這件事，類型才不會買錯：陶瓷式出熱風、碳素和鹵素用紅外線照人，都是暖人不是暖整間；葉片式（油汀）和對流式靠空氣慢慢循環，才是暖整間。遠紅外線多半是碳素或電膜的行銷說法，不用另外找一類。
            </p>
          </div>

          {/* 算式與安全 */}
          <div className="mt-10 border-t border-black/[0.08] pt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              算式公開
            </span>
            <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
              這個數字怎麼算出來的
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#555555]">
              先講清楚：台灣官方沒有公布「電暖器每坪要幾瓦」的標準公式。這頁用的是本站假設——建議瓦數＝坪數 × 100–150W。這個範圍是民間常見抓法，也跟品牌官網標示的適用坪數反推得出來（例如 1500W 葉片式廠商標約 3–11 坪，換算約 136W/坪）。隔熱差、挑高、開放式空間，取上限或再加大；原廠標的坪數上限是最大值、不是舒適值，買之前對照瓦數，不要只看坪數標示。110V 市售機種最高多為 1500W，超過約 10–11 坪單台暖不滿整間，要嘛兩台分區、要嘛 220V 機種、要嘛冷暖空調。
            </p>
            <div className="mt-4 divide-y divide-black/[0.08] border-t border-black/[0.08]">
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">5 坪房間</span>
                <span className="font-mono text-base font-bold text-[#111111]">約 500–750W</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">8 坪房間</span>
                <span className="font-mono text-base font-bold text-[#111111]">約 800–1,200W</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">10 坪房間</span>
                <span className="font-mono text-base font-bold text-[#111111]">約 1,000–1,500W</span>
              </div>
              <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
                <span className="text-base text-[#333333]">1500W 開滿一晚 8 小時</span>
                <span className="font-mono text-base font-bold text-[#111111]">約 12 度電、54 元</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              電費算法：度數＝瓦數 × 小時 ÷ 1000，再乘每度電價（這頁用 4.5 元估算）。電費看瓦數和開多久，跟種類沒有直接關係；差別在恆溫控制——到溫會自己降載或斷電的機種，實際耗電低於開滿的上限。台電的建議是搭配循環扇讓熱空氣循環、不用就關掉；官方沒有公布電暖器溫度設定幾度最省的數字。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              安全先看這幾件：買有商品檢驗標識的（電暖器是應施檢驗商品）、確認有傾倒斷電和過熱保護；運轉時與可燃物保持 1 公尺以上，不要拿來烘衣物或棉被（消防署提醒）；不用延長線、插獨立插座、不要跟其他高功率電器共用（台電「2 不 1 要」）。放浴室要挑有防水等級標示的（例如 IP24），壁掛 1.8 公尺以上，沒標等級的不要放浴室。
            </p>
          </div>
        </div>

        {/* Right result — flat dark color block, full-bleed on mobile */}
        <div
          id="heater-result-card"
          className="scroll-mt-20 -mx-4 bg-[#111111] px-4 py-7 text-white sm:-mx-6 sm:px-6 sm:py-8 lg:sticky lg:top-24 lg:col-span-5 lg:mx-0 lg:px-8"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span className="font-semibold text-[#D4AF37]">算好了</span>
          </div>

          <p className="mt-5 text-sm text-stone-300">
            {scenario === "person"
              ? "暖人就好，常見規格這個範圍（瓦數越大暖的範圍越大、電費越高）"
              : `建議買這麼大的（${ping} 坪 × 100–150W，本站假設）`}
          </p>
          <p className="mt-1 font-mono text-5xl font-extrabold tracking-tight text-[#D4AF37]">
            {wattsLow.toLocaleString()}–{wattsHigh.toLocaleString()}{" "}
            <span className="font-sans text-base font-normal text-stone-300">W</span>
          </p>

          <p className="mt-3 text-sm leading-relaxed text-stone-200">
            {scenario === "person"
              ? `暖人買 ${wattsLow.toLocaleString()}–${wattsHigh.toLocaleString()}W 就有感，開滿一晚約 ${costPerNightHigh} 元。`
              : `${ping} 坪買 ${wattsLow.toLocaleString()}–${wattsHigh.toLocaleString()}W 暖得起來，開滿一晚約 ${costPerNightHigh} 元，恆溫後實際更低。`}
            <span className="text-stone-400">假設：每坪 100–150W（本站假設）、一晚 8 小時、電費每度 4.5 元。</span>
          </p>

          <div className="mt-4 space-y-2 font-mono text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">開滿 1 小時電費</span>
              <span className="font-bold text-white">
                約 {costPerHourLow}–{costPerHourHigh} 元
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">開滿一晚 8 小時（上限）</span>
              <span className="font-bold text-white">約 {costPerNightHigh} 元</span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-stone-300">你選的情境</span>
              <span className="font-bold text-[#D4AF37]">{opt.label}</span>
            </div>
            {overSingle ? (
              <p className="text-sm leading-relaxed text-stone-300">
                這個坪數需要的瓦數超過 110V 市售常見上限 1500W，單台暖不滿整間。考慮兩台分區放、220V 機種，或冷暖空調。
              </p>
            ) : scenario === "bathroom" ? (
              <p className="text-sm leading-relaxed text-stone-300">
                浴室只挑有防水等級標示的機種，壁掛 1.8 公尺以上，不要放在淋浴或浴缸碰得到的地方。
              </p>
            ) : scenario === "person" ? (
              <p className="text-sm leading-relaxed text-stone-300">
                暖人看距離：放太遠瓦數再大也沒感，碳素和鹵素不要近距離照射。
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-stone-300">
                隔熱差、挑高或開放式空間，往上限挑；恆溫降載後實際電費低於開滿估算。
              </p>
            )}
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 text-sm">
            <p className="text-xs leading-relaxed text-stone-400">
              電暖器沒有汰舊換新補助，也沒有退稅（補助只有 1 級冷氣和冰箱，退稅只有冰箱、冷暖氣機和除濕機），預算不要把補助算進去。售價只是第一筆，冬天每晚的電費加起來才是總共要花的錢（總持有成本就是這個意思）。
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

      <HeaterRecommendations wattsLow={wattsLow} wattsHigh={wattsHigh} scenario={scenario} />

      {/* Mobile Sticky Result Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#A67C52]/40 bg-[#111111]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-stone-400">即時試算結果</p>
            <p className="truncate font-mono text-base font-bold text-white">
              {opt.label}建議 <span className="text-[#D4AF37]">{wattsLow.toLocaleString()}–{wattsHigh.toLocaleString()}W</span><span className="mx-1.5 text-stone-500">·</span><span className="font-sans text-sm text-stone-200">一晚約 {costPerNightHigh} 元</span>
            </p>
          </div>
          <a
            href="#heater-result-card"
            className="skm-btn inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-extrabold text-[#111111]"
          >
            看報告 ↓
          </a>
        </div>
      </div>
    </div>
  );
}
