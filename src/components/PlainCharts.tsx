import { formatTwd } from "@/lib/site-data";

/**
 * 程式繪製的白話圖表（HTML/CSS 長條與步驟圖，文字不經 AI 生成）。
 * 數字一律由呼叫端傳入已核實值，本檔不自行編造。
 */

/* ---------- 補助申請流程圖 ---------- */

const SUBSIDY_STEPS = [
  {
    n: "1",
    title: "買 1 級新機",
    desc: "冷氣或冰箱選能源效率 1 級。發票留好，品名要寫品牌和型號，只寫「家電一批」會被退件。",
    deadline: "2026/12/31 前買好",
  },
  {
    n: "2",
    title: "舊機回收，拿聯單",
    desc: "安裝當天舊機交給回收人員，當場拿「廢四機回收聯單」第三聯自己留。回收日期和地址要跟新機安裝一致。",
    deadline: "2026/12/31 前回收",
  },
  {
    n: "3",
    title: "線上申請，兩筆分開送",
    desc: "補助 3,000 元向能源署專站申請；貨物稅退稅向財政部稅務入口網申請。準備身分證、存摺封面、電費單。",
    deadline: "補助 2027/01/31 前申請",
  },
  {
    n: "4",
    title: "錢入帳",
    desc: "審核通過後，補助和退稅分別匯進你填的存摺帳戶。退稅要在買後 6 個月內申請，別放到忘記。",
    deadline: "退稅：買後 6 個月內",
  },
];

export function SubsidyFlow() {
  return (
    <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {SUBSIDY_STEPS.map((s, i) => (
        <li key={s.n} className="border-t-2 border-[#111111] pt-4">
          <p className="flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold text-[#A67C52]">{s.n}</span>
            {i < SUBSIDY_STEPS.length - 1 ? (
              <span aria-hidden className="hidden text-xl text-[#C9BBA6] lg:block">
                →
              </span>
            ) : null}
          </p>
          <h3 className="mt-2 text-lg font-bold text-[#111111]">{s.title}</h3>
          <p className="mt-1.5 text-base leading-[1.8] text-[#555555]">{s.desc}</p>
          <p className="mt-2.5 text-sm font-bold text-[#8C6438]">{s.deadline}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- 品牌比較長條圖（數字讀專欄既有核實值） ---------- */

const BRAND_ROWS = [
  { brand: "大金 橫綱 Z", model: "FTXM36ZVLT", annualKwh: 609, netPrice: 44180 },
  { brand: "日立 尊榮", model: "RAS-36NTB", annualKwh: 529, netPrice: 39286 },
  { brand: "國際牌 VX", model: "CS-VX36FA2", annualKwh: 518, netPrice: 45400 },
];

function BarGroup({
  title,
  hint,
  unit,
  values,
  format,
}: {
  title: string;
  hint: string;
  unit: string;
  values: { label: string; value: number }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...values.map((v) => v.value));
  const min = Math.min(...values.map((v) => v.value));
  return (
    <div>
      <p className="text-base font-bold text-[#111111]">
        {title}
        <span className="ml-2 text-sm font-normal text-[#777777]">{hint}</span>
      </p>
      <div className="mt-3 space-y-2.5">
        {values.map((v) => (
          <div key={v.label} className="grid grid-cols-[92px_1fr_auto] items-center gap-2.5 sm:grid-cols-[130px_1fr_auto] sm:gap-3">
            <span className="text-sm font-semibold text-[#333333]">{v.label}</span>
            <span className="block h-7 bg-[#F3EFE9]">
              <span
                className={`block h-full ${v.value === min ? "bg-[#A67C52]" : "bg-[#D8C7AC]"}`}
                style={{ width: `${Math.max(8, (v.value / max) * 100)}%` }}
              />
            </span>
            <span className="font-mono text-sm font-bold text-[#111111]">
              {format(v.value)}
              <span className="ml-0.5 text-xs font-normal text-[#777777]">{unit}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandCompareChart() {
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：誰最省電、誰入手最便宜
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        三台都是 3.5–3.6kW、能源效率 1 級。深色那條是該項最低。年耗電為能源署登錄值；淨價為售價扣補助 3,000 元與退稅後，售價是 2026-12-14 查價（含標準安裝），各通路報價不同，實際以購買通路報價為準。
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <BarGroup
          title="一年用多少電"
          hint="越短越省電"
          unit="度/年"
          values={BRAND_ROWS.map((r) => ({ label: r.brand, value: r.annualKwh }))}
          format={(v) => formatTwd(v)}
        />
        <BarGroup
          title="補助後實際付多少"
          hint="越短入手越便宜"
          unit="元"
          values={BRAND_ROWS.map((r) => ({ label: r.brand, value: r.netPrice }))}
          format={(v) => formatTwd(v)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        國際牌 VX 一年用電最少（518 度，約每月電費 194 元）；日立尊榮入手最便宜（淨價 39,286 元）。一年電費差最多約 410 元，買價差 6,114 元——先看你打算用幾年、每天開多久。
      </figcaption>
    </figure>
  );
}

/* ---------- 總持有成本比例條（型號頁深墨色塊用） ---------- */

export function TcoProportionBar({
  netPrice,
  annualCost,
  years,
  netLabel = "補助後實際付的錢",
}: {
  netPrice: number;
  annualCost: number;
  years: number;
  netLabel?: string;
}) {
  const elecTotal = annualCost * years;
  const total = netPrice + elecTotal;
  if (total <= 0) return null;
  const netPct = Math.round((netPrice / total) * 100);
  return (
    <div className="mt-5">
      <div className="flex h-8 w-full overflow-hidden" role="img" aria-label={`${years} 年總花費中，${netLabel}佔 ${netPct}%，電費佔 ${100 - netPct}%`}>
        <span className="block h-full bg-[#D4AF37]" style={{ width: `${netPct}%` }} />
        <span className="block h-full bg-white/25" style={{ width: `${100 - netPct}%` }} />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70">
        <span>
          <span className="mr-1.5 inline-block h-2.5 w-2.5 bg-[#D4AF37]" />
          {netLabel} NT$ {formatTwd(netPrice)}（{netPct}%）
        </span>
        <span>
          <span className="mr-1.5 inline-block h-2.5 w-2.5 bg-white/25" />
          {years} 年電費約 NT$ {formatTwd(elecTotal)}（{100 - netPct}%）
        </span>
      </div>
    </div>
  );
}
