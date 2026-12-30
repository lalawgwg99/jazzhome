"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

// 冷氣「有風不冷」自我檢測（樣品流程，2026-12-30）
// 定位：叫師傅之前先自己查，只教說明書允許使用者操作的事；
// 拆機殼、動配管、補冷媒、測電壓一律停手。每步附品牌官方來源。
// 不登入、不存伺服器，摘要在本機產生。

type Stage = "safety" | "basic" | "steps" | "result";
type Answer = "ok" | "fixed" | "bad" | "unknown";
type Level = "green" | "yellow" | "red";

const DANGERS = [
  { id: "smell", label: "焦味或冒煙", hint: "聞到燒焦味，或看到煙" },
  { id: "trip", label: "跳電或漏電感", hint: "無熔絲開關一直跳開，或摸機身有麻電感" },
  { id: "water", label: "大量漏水", hint: "水一直滴、流下來，地板都濕了" },
  { id: "gas", label: "瓦斯味", hint: "聞到瓦斯或燃氣的味道" },
] as const;

const BRANDS = [
  "大金",
  "國際牌",
  "日立",
  "三菱重工",
  "富士通",
  "LG",
  "禾聯",
  "東元",
  "聲寶",
  "奇美",
  "其他／不知道",
];

interface Step {
  id: string;
  icon: "mode" | "room" | "filter" | "outdoor" | "fan" | "frost";
  title: string;
  say: string;
  how: string;
  okLabel: string;
  fixedLabel?: string;
  badLabel?: string;
  unknownLabel: string;
  sourceLabel: string;
  sourceUrl: string;
}

const STEPS: Step[] = [
  {
    id: "mode",
    icon: "mode",
    title: "先看模式和溫度",
    say: "送風只吹風、不會冷；除濕也不是冷氣。設定溫度比房間還高，機器就會偷懶不製冷。",
    how: "遙控器切到「冷氣」模式（雪花圖案），溫度先設 24–25 度，風量開自動或強風，等 15 分鐘再摸出風口。",
    okLabel: "設定本來就對",
    fixedLabel: "設定錯了，已改好",
    unknownLabel: "不會查",
    sourceLabel: "三菱重工空調台灣 FAQ、大金說明書",
    sourceUrl: "https://www.heavyduty.com.tw/faq.html",
  },
  {
    id: "room",
    icon: "room",
    title: "門窗、窗簾和出風口",
    say: "門窗開著、西曬沒遮，冷氣再努力也冷不下來；出風口被擋住，冷風出不來。",
    how: "關好門窗，窗簾拉上遮西曬；看室內機進、出風口有沒有被窗簾或家具擋住。導風板用遙控器調，不要用手扳。",
    okLabel: "都沒問題",
    fixedLabel: "有擋住／沒關，已處理",
    unknownLabel: "不會查",
    sourceLabel: "大金、國際牌使用說明書",
    sourceUrl:
      "https://www.hotaidev.com.tw/download/es/FTXM22,28,36,41,50,60,71YVLT.pdf",
  },
  {
    id: "filter",
    icon: "filter",
    title: "濾網是不是塞住了",
    say: "濾網灰塵太厚，風量變小、降溫變差，還更耗電。官方建議約每 2 週清一次。",
    how: "先關機，站穩再打開室內機面板取出濾網看（不要踩不穩的椅子）：灰塵厚就吸塵或清水沖洗，陰乾再裝回。功能性濾網（除臭、抗敏）能不能水洗看說明書，不確定就只吸塵。",
    okLabel: "濾網乾淨",
    fixedLabel: "很髒，已清好",
    unknownLabel: "不會拆／不敢拆",
    sourceLabel: "大金、國際牌、日立使用說明書",
    sourceUrl: "https://pmst.panasonic.com.tw/PSMIOUT/DL/DLFiles/1731/0_C_23958.pdf",
  },
  {
    id: "outdoor",
    icon: "outdoor",
    title: "室外機周圍有沒有被擋",
    say: "室外機要把熱排出去，周圍堆滿雜物或被遮住，冷氣效果會變差，嚴重時甚至跑不動。",
    how: "在安全位置看室外機前後左右：有沒有紙箱、雜物、遮雨棚擋住進出風。移得開的移開；要爬高、要探出窗外的不要做，選「看不到」。窗型冷氣看機身靠窗外那一面有沒有被擋。",
    okLabel: "周圍通風",
    fixedLabel: "有遮擋，已移開",
    unknownLabel: "看不到／不安全",
    sourceLabel: "國際牌使用說明書",
    sourceUrl: "https://pmst.panasonic.com.tw/PSMIOUT/DL/DLFiles/1731/0_C_23958.pdf",
  },
  {
    id: "fan",
    icon: "fan",
    title: "室外機有沒有在運轉",
    say: "冷氣開 15 分鐘後，室外機風扇應該會轉、排熱風。但低頻運轉時風扇可能變慢甚至暫停，不一定是壞掉。",
    how: "站在安全距離聽聲音、看風扇葉片轉不轉，不用伸手摸。持續不轉、也沒有運轉聲，又完全不冷，就記錄下來報修，不要自己拆。",
    okLabel: "有在轉",
    badLabel: "持續不轉／沒聲音",
    unknownLabel: "不會查／聽不到",
    sourceLabel: "三菱重工空調台灣 FAQ",
    sourceUrl: "https://www.heavyduty.com.tw/faq.html",
  },
  {
    id: "frost",
    icon: "frost",
    title: "有沒有結霜、結冰或滴水",
    say: "看到管路或室內機結霜結冰，先停手記錄，不要自己補冷媒，不要用硬物刮冰，也不要拿熱水沖。",
    how: "看室內機出風口、機身下方和看得到的管路：有沒有白霜、冰塊，或一直滴水。有就先關機，把樣子拍照，報修時給師傅看。",
    okLabel: "沒有",
    badLabel: "有結霜／結冰／滴水",
    unknownLabel: "不會查",
    sourceLabel: "大金、國際牌使用說明書",
    sourceUrl:
      "https://www.hotaidev.com.tw/download/es/FTXM22,28,36,41,50,60,71YVLT.pdf",
  },
];

function StepIcon({ kind }: { kind: Step["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 64 64",
    className: "h-16 w-16 shrink-0 text-[#A67C52]",
    "aria-hidden": true,
  };
  switch (kind) {
    case "mode":
      return (
        <svg {...common}>
          <rect x="14" y="8" width="36" height="48" rx="4" />
          <path d="M32 20v16M26 24l6 6 6-6M26 32l6-6 6 6" />
          <circle cx="32" cy="47" r="3" />
        </svg>
      );
    case "room":
      return (
        <svg {...common}>
          <rect x="10" y="12" width="44" height="30" />
          <path d="M32 12v30M10 27h44" />
          <path d="M18 52c4-3 8-3 12 0s8 3 12 0" />
        </svg>
      );
    case "filter":
      return (
        <svg {...common}>
          <rect x="12" y="10" width="40" height="44" rx="3" />
          <path d="M22 10v44M32 10v44M42 10v44M12 21h40M12 32h40M12 43h40" />
        </svg>
      );
    case "outdoor":
      return (
        <svg {...common}>
          <rect x="8" y="16" width="48" height="34" rx="3" />
          <circle cx="32" cy="33" r="11" />
          <path d="M32 22v22M21 33h22M24 25l16 16M40 25L24 41" />
          <path d="M14 56h36" />
        </svg>
      );
    case "fan":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="5" />
          <path d="M32 27c-2-8 2-14 8-16 3 6-1 13-8 16ZM37 32c8-2 14 2 16 8-6 3-13-1-16-8ZM32 37c2 8-2 14-8 16-3-6 1-13 8-16ZM27 32c-8 2-14-2-16-8 6-3 13 1 16 8Z" />
        </svg>
      );
    case "frost":
      return (
        <svg {...common}>
          <path d="M32 8v48M12 20l40 24M52 20L12 44" />
          <path d="M32 8l-6 6M32 8l6 6M32 56l-6-6M32 56l6-6" />
        </svg>
      );
  }
}

function BigButton({
  selected,
  onClick,
  children,
  dark,
}: {
  selected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`skm-btn min-h-[48px] min-w-0 px-4 py-2 text-left text-base font-semibold leading-snug ${
        dark || selected
          ? "bg-[#111111] text-[#D4AF37]"
          : "bg-[#F3EFE9] text-[#111111] hover:bg-[#EDE6DC]"
      }`}
    >
      {children}
    </button>
  );
}

export function AcNotCoolingCheck() {
  const [stage, setStage] = useState<Stage>("safety");
  const [dangers, setDangers] = useState<string[]>([]);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [years, setYears] = useState<number | null>(null);
  const [warranty, setWarranty] = useState<"" | "in" | "out" | "unknown">("");
  const [coolLevel, setCoolLevel] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // 換階段／換步驟時捲回流程頂部，手機不用自己找題目
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, [stage, stepIndex]);

  const hasDanger = dangers.length > 0;
  const step = STEPS[stepIndex];

  const level: Level = useMemo(() => {
    if (hasDanger) return "red";
    const vals = STEPS.map((s) => answers[s.id]);
    if (vals.includes("bad")) return "red";
    if (vals.includes("fixed")) return "green";
    return "yellow";
  }, [hasDanger, answers]);

  const fixedSteps = STEPS.filter((s) => answers[s.id] === "fixed");
  const badSteps = STEPS.filter((s) => answers[s.id] === "bad");
  const unknownSteps = STEPS.filter((s) => answers[s.id] === "unknown");

  const summary = useMemo(() => {
    const lines: string[] = ["【冷氣檢測摘要】有風不冷"];
    lines.push(`品牌：${brand || "未填"}${model ? `／型號：${model}` : ""}`);
    lines.push(
      `用了幾年：${years === null ? "未填" : `約 ${years} 年`}；保固：${
        warranty === "in" ? "還在保固內" : warranty === "out" ? "已過保固" : "不確定"
      }`,
    );
    if (coolLevel) lines.push(`症狀：出風${coolLevel}`);
    if (errorCode.trim())
      lines.push(`故障碼／燈號：${errorCode.trim()}（以該機型說明書為準）`);
    if (hasDanger) {
      lines.push(
        `安全狀況：${DANGERS.filter((d) => dangers.includes(d.id))
          .map((d) => d.label)
          .join("、")}，已先停手斷電`,
      );
    } else {
      lines.push("已自己查過：");
      for (const s of STEPS) {
        const a = answers[s.id];
        if (!a) continue;
        const text =
          a === "ok"
            ? s.okLabel
            : a === "fixed"
              ? s.fixedLabel
              : a === "bad"
                ? s.badLabel
                : s.unknownLabel;
        lines.push(`・${s.title}：${text}`);
      }
    }
    lines.push(
      `檢測結果：${
        level === "green"
          ? "找到自己能處理的問題，先觀察"
          : level === "yellow"
            ? "自己能查的都查了，建議預約師傅"
            : "停手叫師傅"
      }`,
    );
    lines.push("照片提示：機身型號銘牌、遙控器畫面、面板燈號、室外機周圍各拍一張一起傳。");
    return lines.join("\n");
  }, [brand, model, years, warranty, coolLevel, errorCode, hasDanger, dangers, answers, level]);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  function answerStep(a: Answer) {
    setAnswers((prev) => ({ ...prev, [step.id]: a }));
    if (stepIndex < STEPS.length - 1) setStepIndex(stepIndex + 1);
    else setStage("result");
  }

  function restart() {
    setStage("safety");
    setDangers([]);
    setAnswers({});
    setStepIndex(0);
    setCopied(false);
    setCopyFailed(false);
  }

  const summaryBlock = (
    <div className="mt-8">
      <h3 className="font-serif text-[22px] font-bold text-[#111111]">
        一頁摘要，複製傳給師傅
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-[#666666]">
        摘要只在你的手機上產生，不會存到網站。複製後貼到 LINE 傳給師傅或家人，
        再補拍型號銘牌和燈號照片，師傅到府前就先有底。
      </p>
      <pre className="mt-3 whitespace-pre-wrap break-words bg-[#F7F3EE] p-4 font-sans text-[15px] leading-relaxed text-[#111111]">
        {summary}
      </pre>
      <div className="mt-3 flex flex-wrap gap-2">
        <BigButton dark onClick={copySummary}>
          {copied ? "已複製，去 LINE 貼上" : "複製摘要"}
        </BigButton>
        <BigButton onClick={restart}>重新檢測</BigButton>
      </div>
      {copyFailed && (
        <p className="mt-2 text-sm text-[#8C3B2E]">
          複製沒成功，請長按上面摘要文字全選複製。
        </p>
      )}
    </div>
  );

  const repairLink = (
    <p className="mt-6 text-base leading-relaxed text-[#555555]">
      如果師傅報價不低，先算划不划算：
      <Link
        href={`/tools/repair-or-replace?appliance=ac${years !== null ? `&years=${years}` : ""}&from=ac-not-cooling`}
        className="font-semibold text-[#8C6438] underline"
      >
        修還是換決策器{years !== null ? `（已帶入用了 ${years} 年）` : ""}
      </Link>
      。維修費各品牌、各店不同，實際以到府報價為準；例如 LG 台灣官網有公開保固外檢修收費表，
      基本上門費 NT$400 起、零件另計，其他品牌多未公開金額，先問清楚再決定。
    </p>
  );

  return (
    <div ref={topRef} className="scroll-mt-24">
      {stage === "safety" && (
        <section aria-label="安全先問">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">第 1 步，先確認安全</p>
          <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight text-[#111111]">
            有沒有這些狀況？
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">
            有任何一項，先停手不要再開機：關掉冷氣、拔插頭或關無熔絲開關，聯絡購買商店或品牌服務站。
            聞到瓦斯味不要開關任何電器（包括電箱開關），先離開現場再聯絡瓦斯公司或 119。
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {DANGERS.map((d) => (
              <BigButton
                key={d.id}
                selected={dangers.includes(d.id)}
                onClick={() =>
                  setDangers((prev) =>
                    prev.includes(d.id) ? prev.filter((x) => x !== d.id) : [...prev, d.id],
                  )
                }
              >
                {d.label}
                <span className="block text-sm font-normal opacity-75">{d.hint}</span>
              </BigButton>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {hasDanger ? (
              <BigButton dark onClick={() => setStage("result")}>
                有，我先停手看結果
              </BigButton>
            ) : (
              <BigButton dark onClick={() => setStage("basic")}>
                都沒有，繼續檢測
              </BigButton>
            )}
          </div>
          <p className="mt-3 text-sm text-[#777777]">
            依據：國際牌、富士通、大金使用說明書的異常處置（停機斷電、聯絡服務站）。
          </p>
        </section>
      )}

      {stage === "basic" && (
        <section aria-label="基本資料">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">第 2 步，你的冷氣</p>
          <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight text-[#111111]">
            品牌、用了幾年、還在保固嗎？
          </h2>
          <p className="mt-2 text-base text-[#555555]">
            不知道的都可以跳過，這些只會寫進最後的摘要，幫師傅先判斷。
          </p>

          <p className="mt-6 text-base font-bold text-[#111111]">品牌</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <BigButton key={b} selected={brand === b} onClick={() => setBrand(b)}>
                {b}
              </BigButton>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block min-w-0">
              <span className="text-base font-bold text-[#111111]">型號（可跳過）</span>
              <span className="mt-0.5 block text-sm text-[#666666]">
                機身側邊或面板下方的銘牌上有寫
              </span>
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="例如 CS-K36FA2"
                className="mt-2 h-12 w-full min-w-0 border border-black/15 bg-white px-3 text-base text-[#111111] outline-none focus:border-[#A67C52]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-base font-bold text-[#111111]">故障碼／燈號（有才填）</span>
              <span className="mt-0.5 block text-sm text-[#666666]">
                遙控器或面板顯示的代碼、燈閃幾下；各品牌不同，以該機型說明書為準
              </span>
              <input
                value={errorCode}
                onChange={(e) => setErrorCode(e.target.value)}
                placeholder="例如 H11、電源燈閃 5 下"
                className="mt-2 h-12 w-full min-w-0 border border-black/15 bg-white px-3 text-base text-[#111111] outline-none focus:border-[#A67C52]"
              />
            </label>
          </div>

          <p className="mt-6 text-base font-bold text-[#111111]">用了幾年？</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[1, 3, 5, 8, 10, 13].map((y) => (
              <BigButton key={y} selected={years === y} onClick={() => setYears(y)}>
                約 {y} 年{y === 13 ? "以上" : ""}
              </BigButton>
            ))}
            <BigButton selected={years === null} onClick={() => setYears(null)}>
              不知道
            </BigButton>
          </div>

          <p className="mt-6 text-base font-bold text-[#111111]">還在保固內嗎？</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <BigButton selected={warranty === "in"} onClick={() => setWarranty("in")}>
              還在保固內
            </BigButton>
            <BigButton selected={warranty === "out"} onClick={() => setWarranty("out")}>
              已過保固
            </BigButton>
            <BigButton selected={warranty === "unknown"} onClick={() => setWarranty("unknown")}>
              不確定
            </BigButton>
          </div>
          {warranty === "in" && (
            <p className="mt-3 max-w-2xl bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
              還在保固內，先不要自己拆任何東西，直接聯絡品牌或購買商店報修，保固維修通常不用錢。
              下面的檢測只查設定和濾網這類說明書允許的事，查完把摘要一起傳過去。
            </p>
          )}

          <p className="mt-6 text-base font-bold text-[#111111]">出風口的風有多涼？</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["完全是常溫風", "有一點涼、但降不下來", "忽冷忽熱"].map((c) => (
              <BigButton key={c} selected={coolLevel === c} onClick={() => setCoolLevel(c)}>
                {c}
              </BigButton>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <BigButton dark onClick={() => setStage("steps")}>
              開始自己查（6 步，約 3 分鐘）
            </BigButton>
            <BigButton onClick={() => setStage("safety")}>回上一步</BigButton>
          </div>
        </section>
      )}

      {stage === "steps" && (
        <section aria-label="自己能查的步驟">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">
            第 3 步，自己能查的（{stepIndex + 1}／{STEPS.length}）
          </p>
          <div className="mt-3 flex items-start gap-4">
            <StepIcon kind={step.icon} />
            <div className="min-w-0">
              <h2 className="font-serif text-[26px] font-bold leading-tight text-[#111111]">
                {step.title}
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">{step.say}</p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#111111]">{step.how}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <BigButton onClick={() => answerStep("ok")}>{step.okLabel}</BigButton>
            {step.fixedLabel && (
              <BigButton onClick={() => answerStep("fixed")}>{step.fixedLabel}</BigButton>
            )}
            {step.badLabel && (
              <BigButton onClick={() => answerStep("bad")}>{step.badLabel}</BigButton>
            )}
            <BigButton onClick={() => answerStep("unknown")}>{step.unknownLabel}</BigButton>
          </div>
          <p className="mt-3 text-sm text-[#777777]">
            來源：
            <a
              href={step.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8C6438] underline"
            >
              {step.sourceLabel}
            </a>
            （2026-12-30 查證）
          </p>
          {stepIndex > 0 && (
            <button
              type="button"
              onClick={() => setStepIndex(stepIndex - 1)}
              className="skm-btn mt-4 min-h-[44px] text-base font-semibold text-[#8C6438] underline"
            >
              回上一步
            </button>
          )}
        </section>
      )}

      {stage === "result" && (
        <section aria-label="檢測結果">
          <div
            className={`p-6 sm:p-8 ${
              level === "green"
                ? "bg-[#1E4634] text-[#FAF9F8]"
                : level === "yellow"
                  ? "bg-[#6B5410] text-[#FAF9F8]"
                  : "bg-[#6E2418] text-[#FAF9F8]"
            }`}
          >
            <p className="text-sm font-bold tracking-wide opacity-80">
              {level === "green" ? "綠燈" : level === "yellow" ? "黃燈" : "紅燈"}
            </p>
            <h2 className="mt-1 font-serif text-[30px] font-bold leading-tight sm:text-[36px]">
              {level === "green" && "找到問題了，先開機觀察"}
              {level === "yellow" && "自己能查的都查了，建議預約師傅"}
              {level === "red" && "停手，不要再開機，叫師傅"}
            </h2>
            <div className="mt-3 max-w-2xl space-y-2 text-base leading-relaxed">
              {level === "green" && (
                <>
                  <p>
                    你處理了：{fixedSteps.map((s) => s.title).join("、")}。
                    現在開冷氣 15–30 分鐘，摸出風口有沒有變涼、室溫有沒有慢慢降。
                  </p>
                  <p>
                    一小時後還是不冷，或幾天內又復發，就不要再自己猜，帶著下面摘要預約師傅；
                    濾網記得約每 2 週清一次。
                  </p>
                </>
              )}
              {level === "yellow" && (
                <>
                  <p>
                    設定、濾網、遮擋這些自己能查的都正常（
                    {unknownSteps.length > 0
                      ? `其中 ${unknownSteps.map((s) => s.title).join("、")} 沒查到`
                      : "全部查過"}
                    ），還是不冷，問題多半在冷媒、壓縮機或感測零件，要師傅現場檢測，
                    不要自己補冷媒。
                  </p>
                  <p>
                    不用再等：完全不冷就直接預約；還有一點涼的，觀察今晚出風溫度和有沒有故障碼，
                    1–2 天內約修。期間不要整天連續開，耗電又不涼。
                  </p>
                </>
              )}
              {level === "red" && (
                <>
                  {hasDanger ? (
                    <p>
                      你勾了：
                      {DANGERS.filter((d) => dangers.includes(d.id))
                        .map((d) => d.label)
                        .join("、")}
                      。
                      {dangers.includes("gas")
                        ? "聞到瓦斯味不要開關任何電器（包括電箱開關和插頭），先離開現場，再聯絡瓦斯公司或 119。"
                        : "先關機、拔插頭或關無熔絲開關，不要反覆重啟試運氣，聯絡購買商店或品牌服務站。"}
                    </p>
                  ) : (
                    <p>
                      {badSteps.map((s) => s.title).join("、")}
                      出現異常。先關機停手，不要反覆重啟、不要自己補冷媒或拆機，
                      把下面摘要和照片傳給師傅預約檢測。
                    </p>
                  )}
                </>
              )}
              {warranty === "in" && (
                <p>還在保固內：直接走品牌報修，不要自己拆，保固維修通常不用錢。</p>
              )}
            </div>
          </div>

          {summaryBlock}
          {repairLink}
          <p className="mt-4 text-sm leading-relaxed text-[#777777]">
            這是「叫師傅之前先自己查」的分流工具，不能遠端確診壞哪個零件；
            步驟依據品牌官方說明書與 FAQ（2026-12-30 查證），你的機型以隨附說明書為準。
          </p>
        </section>
      )}
    </div>
  );
}
