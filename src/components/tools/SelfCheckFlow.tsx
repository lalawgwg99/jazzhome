"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CheckIcon, SelfCheck } from "@/lib/self-checks";

// 家電故障自我檢測共用流程引擎（2026-12-30 由冷氣樣品重構）
// 安全先問 → 基本資料 → 自己能查步驟 → 綠黃紅 → 一頁摘要 → 修還是換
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

function StepIcon({ kind }: { kind: CheckIcon }) {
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
      return (<svg {...common}><rect x="14" y="8" width="36" height="48" rx="4" /><path d="M32 20v16M26 24l6 6 6-6M26 32l6-6 6 6" /><circle cx="32" cy="47" r="3" /></svg>);
    case "room":
      return (<svg {...common}><rect x="10" y="12" width="44" height="30" /><path d="M32 12v30M10 27h44" /><path d="M18 52c4-3 8-3 12 0s8 3 12 0" /></svg>);
    case "filter":
      return (<svg {...common}><rect x="12" y="10" width="40" height="44" rx="3" /><path d="M22 10v44M32 10v44M42 10v44M12 21h40M12 32h40M12 43h40" /></svg>);
    case "outdoor":
      return (<svg {...common}><rect x="8" y="16" width="48" height="34" rx="3" /><circle cx="32" cy="33" r="11" /><path d="M32 22v22M21 33h22M24 25l16 16M40 25L24 41" /><path d="M14 56h36" /></svg>);
    case "fan":
      return (<svg {...common}><circle cx="32" cy="32" r="5" /><path d="M32 27c-2-8 2-14 8-16 3 6-1 13-8 16ZM37 32c8-2 14 2 16 8-6 3-13-1-16-8ZM32 37c2 8-2 14-8 16-3-6 1-13 8-16ZM27 32c-8 2-14-2-16-8 6-3 13 1 16 8Z" /></svg>);
    case "frost":
      return (<svg {...common}><path d="M32 8v48M12 20l40 24M52 20L12 44" /><path d="M32 8l-6 6M32 8l6 6M32 56l-6-6M32 56l6-6" /></svg>);
    case "drop":
      return (<svg {...common}><path d="M32 8c8 12 14 20 14 30a14 14 0 1 1-28 0c0-10 6-18 14-30Z" /><path d="M25 40a7 7 0 0 0 7 7" /></svg>);
    case "power":
      return (<svg {...common}><path d="M32 10v20" /><path d="M20 18a16 16 0 1 0 24 0" /></svg>);
    case "remote":
      return (<svg {...common}><rect x="20" y="6" width="24" height="52" rx="5" /><circle cx="32" cy="18" r="4" /><path d="M27 32h10M27 40h10M27 48h6" /></svg>);
    case "door":
      return (<svg {...common}><rect x="16" y="8" width="32" height="48" /><path d="M16 26h32" /><circle cx="42" cy="36" r="2" /></svg>);
    case "vent":
      return (<svg {...common}><rect x="10" y="14" width="44" height="36" rx="3" /><path d="M18 24h28M18 32h28M18 40h28" /></svg>);
    case "heat":
      return (<svg {...common}><path d="M22 54c-4-8 4-12 0-20M34 54c-4-8 4-12 0-20M46 54c-4-8 4-12 0-20" /><path d="M14 10h36" /></svg>);
    case "sound":
      return (<svg {...common}><path d="M14 26v12h8l14 12V14L22 26h-8Z" /><path d="M44 24a12 12 0 0 1 0 16M50 18a20 20 0 0 1 0 28" /></svg>);
    case "hose":
      return (<svg {...common}><path d="M14 10v18a10 10 0 0 0 10 10h16a10 10 0 0 1 10 10v6" /><path d="M44 54h12" /></svg>);
    case "balance":
      return (<svg {...common}><path d="M32 12v34M16 46h32" /><path d="M14 22l18-6 18 6" /><path d="M8 34l6-12 6 12a8 5 0 0 1-12 0ZM44 34l6-12 6 12a8 5 0 0 1-12 0Z" /></svg>);
    case "tap":
      return (<svg {...common}><path d="M14 22h24v8H26v6" /><path d="M38 22v-6M30 12h16" /><path d="M26 44c3 4 5 6 5 9a5 5 0 1 1-10 0c0-3 2-5 5-9Z" transform="translate(5 0)" /></svg>);
    case "tv":
      return (<svg {...common}><rect x="8" y="14" width="48" height="32" rx="3" /><path d="M24 54h16M32 46v8" /></svg>);
    case "hdmi":
      return (<svg {...common}><path d="M18 26h28l-4 12H22l-4-12Z" /><path d="M26 38v10M38 38v10" /></svg>);
    case "flashlight":
      return (<svg {...common}><path d="M26 8h12l4 14H22L26 8Z" /><path d="M28 22v30h8V22" /><path d="M16 30l-4 8M48 30l4 8" /></svg>);
    case "plug":
      return (<svg {...common}><path d="M24 8v14M40 8v14" /><path d="M16 22h32v8a16 16 0 0 1-32 0v-8Z" /><path d="M32 46v10" /></svg>);
    case "menu":
      return (<svg {...common}><rect x="10" y="12" width="44" height="40" rx="3" /><path d="M18 24h28M18 32h28M18 40h16" /></svg>);
    case "thermo":
      return (<svg {...common}><path d="M28 12a4 4 0 0 1 8 0v26a10 10 0 1 1-8 0V12Z" /><circle cx="32" cy="46" r="4" /><path d="M32 42V24" /></svg>);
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

export function SelfCheckFlow({ check }: { check: SelfCheck }) {
  const steps = check.steps;
  const [stage, setStage] = useState<Stage>("safety");
  const [dangers, setDangers] = useState<string[]>([]);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [years, setYears] = useState<number | null>(null);
  const [warranty, setWarranty] = useState<"" | "in" | "out" | "unknown">("");
  const [symptom, setSymptom] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ block: "start" });
  }, [stage, stepIndex]);

  const hasDanger = dangers.length > 0;
  const step = steps[stepIndex];

  const level: Level = useMemo(() => {
    if (hasDanger) return "red";
    const vals = steps.map((s) => answers[s.id]);
    if (vals.includes("bad")) return "red";
    if (vals.includes("fixed")) return "green";
    return "yellow";
  }, [hasDanger, answers, steps]);

  const fixedSteps = steps.filter((s) => answers[s.id] === "fixed");
  const badSteps = steps.filter((s) => answers[s.id] === "bad");
  const unknownSteps = steps.filter((s) => answers[s.id] === "unknown");

  const summary = useMemo(() => {
    const lines: string[] = [`【${check.applianceLabel}檢測摘要】${check.title.replace("怎麼辦", "")}`];
    lines.push(`品牌：${brand || "未填"}${model ? `／型號：${model}` : ""}`);
    lines.push(
      `用了幾年：${years === null ? "未填" : `約 ${years} 年`}；保固：${
        warranty === "in" ? "還在保固內" : warranty === "out" ? "已過保固" : "不確定"
      }`,
    );
    if (symptom) lines.push(`症狀：${symptom}`);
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
      for (const s of steps) {
        const a = answers[s.id];
        if (!a) continue;
        const text =
          a === "ok" ? s.okLabel : a === "fixed" ? s.fixedLabel : a === "bad" ? s.badLabel : s.unknownLabel;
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
    lines.push(`照片提示：${check.photoHint}`);
    return lines.join("\n");
  }, [check, brand, model, years, warranty, symptom, errorCode, hasDanger, dangers, answers, level, steps]);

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
    if (stepIndex < steps.length - 1) setStepIndex(stepIndex + 1);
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
      <h3 className="font-serif text-[22px] font-bold text-[#111111]">一頁摘要，複製傳給師傅</h3>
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
        <p className="mt-2 text-sm text-[#8C3B2E]">複製沒成功，請長按上面摘要文字全選複製。</p>
      )}
    </div>
  );

  const repairLink = (
    <p className="mt-6 text-base leading-relaxed text-[#555555]">
      如果師傅報價不低，先算划不划算：
      <Link
        href={`/tools/repair-or-replace?appliance=${check.repairApplianceId}${years !== null ? `&years=${years}` : ""}&from=${check.slug}`}
        className="font-semibold text-[#8C6438] underline"
      >
        修還是換決策器{years !== null ? `（已帶入用了 ${years} 年）` : ""}
      </Link>
      。{check.repairNote}
    </p>
  );

  const greenBody = check.greenBody.replace("{fixed}", fixedSteps.map((s) => s.title).join("、"));
  const yellowBody = check.yellowBody.replace(
    "{unknown}",
    unknownSteps.length > 0 ? `其中 ${unknownSteps.map((s) => s.title).join("、")} 沒查到` : "全部查過",
  );
  const redBadBody = check.redBadBody.replace("{bad}", badSteps.map((s) => s.title).join("、"));

  return (
    <div ref={topRef} className="scroll-mt-24">
      {stage === "safety" && (
        <section aria-label="安全先問">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">第 1 步，先確認安全</p>
          <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight text-[#111111]">
            有沒有這些狀況？
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">
            有任何一項，先停手不要再開機：關掉{check.applianceLabel}、拔插頭或關無熔絲開關，聯絡購買商店或品牌服務站。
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
              <BigButton dark onClick={() => setStage("result")}>有，我先停手看結果</BigButton>
            ) : (
              <BigButton dark onClick={() => setStage("basic")}>都沒有，繼續檢測</BigButton>
            )}
          </div>
          <p className="mt-3 text-sm text-[#777777]">
            依據：品牌官方使用說明書的異常處置（停機斷電、聯絡服務站）。
          </p>
        </section>
      )}

      {stage === "basic" && (
        <section aria-label="基本資料">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">第 2 步，你的{check.applianceLabel}</p>
          <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight text-[#111111]">
            品牌、用了幾年、還在保固嗎？
          </h2>
          <p className="mt-2 text-base text-[#555555]">
            不知道的都可以跳過，這些只會寫進最後的摘要，幫師傅先判斷。
          </p>

          <p className="mt-6 text-base font-bold text-[#111111]">品牌</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {check.brands.map((b) => (
              <BigButton key={b} selected={brand === b} onClick={() => setBrand(b)}>{b}</BigButton>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block min-w-0">
              <span className="text-base font-bold text-[#111111]">型號（可跳過）</span>
              <span className="mt-0.5 block text-sm text-[#666666]">{check.modelHint}</span>
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="型號"
                className="mt-2 h-12 w-full min-w-0 border border-black/15 bg-white px-3 text-base text-[#111111] outline-none focus:border-[#A67C52]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-base font-bold text-[#111111]">故障碼／燈號（有才填）</span>
              <span className="mt-0.5 block text-sm text-[#666666]">{check.errorHint}</span>
              <input
                value={errorCode}
                onChange={(e) => setErrorCode(e.target.value)}
                placeholder="代碼或燈號"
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
            <BigButton selected={years === null} onClick={() => setYears(null)}>不知道</BigButton>
          </div>

          <p className="mt-6 text-base font-bold text-[#111111]">還在保固內嗎？</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <BigButton selected={warranty === "in"} onClick={() => setWarranty("in")}>還在保固內</BigButton>
            <BigButton selected={warranty === "out"} onClick={() => setWarranty("out")}>已過保固</BigButton>
            <BigButton selected={warranty === "unknown"} onClick={() => setWarranty("unknown")}>不確定</BigButton>
          </div>
          {warranty === "in" && (
            <p className="mt-3 max-w-2xl bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
              還在保固內，先不要自己拆任何東西，直接聯絡品牌或購買商店報修，保固維修通常不用錢。
              下面的檢測只查設定、濾網、線材這類說明書允許的事，查完把摘要一起傳過去。
            </p>
          )}

          <p className="mt-6 text-base font-bold text-[#111111]">{check.symptomLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {check.symptomOptions.map((c) => (
              <BigButton key={c} selected={symptom === c} onClick={() => setSymptom(c)}>{c}</BigButton>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <BigButton dark onClick={() => setStage("steps")}>
              開始自己查（{steps.length} 步，約 3 分鐘）
            </BigButton>
            <BigButton onClick={() => setStage("safety")}>回上一步</BigButton>
          </div>
        </section>
      )}

      {stage === "steps" && (
        <section aria-label="自己能查的步驟">
          <p className="text-sm font-bold tracking-wide text-[#A67C52]">
            第 3 步，自己能查的（{stepIndex + 1}／{steps.length}）
          </p>
          <div className="mt-3 flex items-start gap-4">
            <StepIcon kind={step.icon} />
            <div className="min-w-0">
              <h2 className="font-serif text-[26px] font-bold leading-tight text-[#111111]">{step.title}</h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#555555]">{step.say}</p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#111111]">{step.how}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <BigButton onClick={() => answerStep("ok")}>{step.okLabel}</BigButton>
            {step.fixedLabel && <BigButton onClick={() => answerStep("fixed")}>{step.fixedLabel}</BigButton>}
            {step.badLabel && <BigButton onClick={() => answerStep("bad")}>{step.badLabel}</BigButton>}
            <BigButton onClick={() => answerStep("unknown")}>{step.unknownLabel}</BigButton>
          </div>
          <p className="mt-3 text-sm text-[#777777]">
            來源：
            <a href={step.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#8C6438] underline">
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
              {level === "green" && check.greenTitle}
              {level === "yellow" && "自己能查的都查了，建議預約師傅"}
              {level === "red" && "停手，不要再開機，叫師傅"}
            </h2>
            <div className="mt-3 max-w-2xl space-y-2 text-base leading-relaxed">
              {level === "green" && <p>{greenBody}</p>}
              {level === "yellow" && <p>{yellowBody}</p>}
              {level === "red" &&
                (hasDanger ? (
                  <p>
                    你勾了：{DANGERS.filter((d) => dangers.includes(d.id)).map((d) => d.label).join("、")}。
                    {dangers.includes("gas")
                      ? "聞到瓦斯味不要開關任何電器（包括電箱開關和插頭），先離開現場，再聯絡瓦斯公司或 119。"
                      : "先關機、拔插頭或關無熔絲開關，不要反覆重啟試運氣，聯絡購買商店或品牌服務站。"}
                  </p>
                ) : (
                  <p>{redBadBody}</p>
                ))}
              {warranty === "in" && <p>還在保固內：直接走品牌報修，不要自己拆，保固維修通常不用錢。</p>}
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
