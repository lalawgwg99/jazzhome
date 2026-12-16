import { AC_INSTALL_FEES, formatTwd } from "@/lib/site-data";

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
  best = "min",
}: {
  title: string;
  hint: string;
  unit: string;
  values: { label: string; value: number }[];
  format: (v: number) => string;
  best?: "min" | "max";
}) {
  const max = Math.max(...values.map((v) => v.value));
  const min = Math.min(...values.map((v) => v.value));
  const bestValue = best === "max" ? max : min;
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
                className={`block h-full ${v.value === bestValue ? "bg-[#A67C52]" : "bg-[#D8C7AC]"}`}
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

/* ---------- 冷氣安裝報價行情區間（數字讀安裝報價專欄既有核實值） ---------- */

function feeRange(id: string) {
  const fee = AC_INSTALL_FEES.items.find((f) => f.id === id);
  return fee ? { min: fee.minPrice, max: fee.maxPrice } : { min: 0, max: 0 };
}

export function InstallQuoteChart() {
  const copper = feeRange("copper-245");
  const rows = [
    { label: "超長銅管（多 5 米）", min: copper.min * 5, max: copper.max * 5 },
    { label: "鐵架（鍍鋅）", ...feeRange("bracket-galvanized") },
    { label: "鐵架（不鏽鋼）", ...feeRange("bracket-stainless") },
    { label: "牆壁洗洞（1 洞）", ...feeRange("rc-drilling") },
    { label: "排水泵浦（1 台）", ...feeRange("drain-pump") },
    { label: "拆舊機（1 次）", ...feeRange("remove-old-ac") },
  ];
  const scale = Math.max(...rows.map((r) => r.max));
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：哪些項目另外算錢、大概多少
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        標準安裝通常含 5 米銅管，超過的部分和下面這些項目另外計費。長條是市場常見區間（本站安裝行情，專欄核實日 2026-12-15），僅供參考；各通路報價不同，實際以購買通路報價為準，購買前先確認標準安裝包含項目與自費計算方式。
      </p>
      <div className="mt-6 space-y-3">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[128px_1fr_auto] items-center gap-2.5 sm:grid-cols-[170px_1fr_auto] sm:gap-3"
          >
            <span className="text-sm font-semibold text-[#333333]">{r.label}</span>
            <span className="relative block h-7 bg-[#F3EFE9]">
              <span
                className="absolute top-0 block h-full bg-[#A67C52]"
                style={{
                  left: `${(r.min / scale) * 100}%`,
                  width: `${Math.max(4, ((r.max - r.min) / scale) * 100)}%`,
                }}
              />
            </span>
            <span className="font-mono text-sm font-bold text-[#111111]">
              {formatTwd(r.min)}–{formatTwd(r.max)}
              <span className="ml-0.5 text-xs font-normal text-[#777777]">元</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        超長銅管以多出 5 米、2分4分／5分管徑試算（每米約 450–600 元）。先量自家管線多長、要不要鐵架和洗洞，就能先抓出大概要另外準備多少錢。
      </figcaption>
    </figure>
  );
}

/* ---------- 變頻 vs 定頻電費（數字讀變頻專欄試算例） ---------- */

export function InverterFixedChart() {
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：每天開 8 小時，電費差多少
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        本篇試算例：5 坪房間、3.6kW 冷氣、每天開 8 小時、每度電 4.5 元。深色那條比較省。實際電費看你家開多久、電價落在哪一級。
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <BarGroup
          title="一個月電費"
          hint="越短越省"
          unit="元/月"
          values={[
            { label: "1 級變頻", value: 378 },
            { label: "舊定頻", value: 1148 },
          ]}
          format={(v) => formatTwd(v)}
        />
        <BarGroup
          title="一天用多少電"
          hint="越短越省"
          unit="度/天"
          values={[
            { label: "1 級變頻", value: 2.8 },
            { label: "舊定頻", value: 8.5 },
          ]}
          format={(v) => v.toFixed(1)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        這個試算例每月差約 770 元，夏天開 4 個月約差 3,080 元。開越久、房間越大，差距通常越大。
      </figcaption>
    </figure>
  );
}

/* ---------- 除濕機坪數對公升數與年電費（數字讀除濕機專欄既有核實值） ---------- */

export function DehumidifierSizeChart() {
  const sizes = [
    { label: "5 坪", value: 4 },
    { label: "10 坪", value: 8 },
    { label: "15 坪", value: 12 },
    { label: "20 坪", value: 16 },
  ];
  const max = Math.max(...sizes.map((s) => s.value));
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：幾坪買幾公升、一年電費多少
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        公升數照能源署公式算（坪數 × 3.3 × 0.24）；住一樓、頂樓或常室內晾衣，再加大 2–4L。年電費是本篇用標示年耗電、每度 4.5 元換算的例子，售價各通路不同，實際以購買通路報價為準。
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-base font-bold text-[#111111]">
            房間大小對公升數
            <span className="ml-2 text-sm font-normal text-[#777777]">先抓這個數字</span>
          </p>
          <div className="mt-3 space-y-2.5">
            {sizes.map((s) => (
              <div
                key={s.label}
                className="grid grid-cols-[92px_1fr_auto] items-center gap-2.5 sm:grid-cols-[130px_1fr_auto] sm:gap-3"
              >
                <span className="text-sm font-semibold text-[#333333]">{s.label}</span>
                <span className="block h-7 bg-[#F3EFE9]">
                  <span
                    className="block h-full bg-[#A67C52]"
                    style={{ width: `${Math.max(8, (s.value / max) * 100)}%` }}
                  />
                </span>
                <span className="font-mono text-sm font-bold text-[#111111]">
                  約 {s.value}
                  <span className="ml-0.5 text-xs font-normal text-[#777777]">L/日</span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <BarGroup
          title="一年電費（本篇對照機種）"
          hint="越短越省"
          unit="元/年"
          values={[
            { label: "6L 機種", value: 266 },
            { label: "10L 機種", value: 369 },
            { label: "16L 機種", value: 545 },
            { label: "22.5L 機種", value: 639 },
          ]}
          format={(v) => formatTwd(v)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        買大一級，一年電費多約一兩百元；容量買太小，機器一直轉也拉不下濕度。先照坪數抓公升數，再看 EF（每度電抽幾公升水，越大越省電）和退稅等級。
      </figcaption>
    </figure>
  );
}

/* ---------- 冷氣暖氣 vs 電暖器（數字讀暖氣專欄試算例） ---------- */

export function HeatingCostChart() {
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：暖一小時，冷氣和電暖器差多少錢
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        本篇試算例：同樣輸出 3.6kW 熱量，冷氣暖房 COP 4（用 1 度電搬進約 4 度熱量），電價用台電非夏月每度 3.13 元。實際金額看你家電價落在哪一級、天氣多冷。
      </p>
      <div className="mt-6">
        <BarGroup
          title="一小時電費"
          hint="越短越省"
          unit="元/小時"
          values={[
            { label: "冷氣開暖氣", value: 2.8 },
            { label: "電阻式電暖器", value: 11.3 },
          ]}
          format={(v) => v.toFixed(1)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        這個試算例冷氣暖氣約 2.8 元／小時、電暖器約 11.3 元／小時。寒流很冷又潮濕時，冷氣暖房能力會下降、還會暫停除霜，差距會縮小。
      </figcaption>
    </figure>
  );
}

/* ---------- 冰箱變頻 vs 定頻年耗電（數字讀冰箱變頻專欄標示例） ---------- */

export function FridgeInverterChart() {
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：同樣大小冰箱，一年用電差多少
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        本篇標示例：同為約 410 公升，1 級機年耗電 276 度、4 級機 360 度（能源署登錄標示值）。買之前看標示的「年耗電量」，不要只看幾級。
      </p>
      <div className="mt-6">
        <BarGroup
          title="一年用電"
          hint="越短越省"
          unit="度/年"
          values={[
            { label: "1 級機", value: 276 },
            { label: "4 級機", value: 360 },
          ]}
          format={(v) => formatTwd(v)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        一年差 84 度，約 263～356 元；用 10 年約差 2,630～3,560 元。實際電費看你家電價落在哪一級。
      </figcaption>
    </figure>
  );
}

/* ---------- 洗脫烘洗衣 vs 烘衣容量（數字讀烘不乾專欄官方標示例） ---------- */

export function WasherDryerCapacityChart() {
  const rows = [
    { label: "洗衣 12 公斤", wash: 12, dry: 6 },
    { label: "洗衣 17 公斤", wash: 17, dry: 10 },
    { label: "洗衣 11 公斤", wash: 11, dry: 8 },
  ];
  const max = 17;
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：能洗幾公斤，不等於能烘幾公斤
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        官方標示例：深色是能烘的公斤數，淺色是能洗的公斤數。照洗衣量塞滿烘，熱風穿不透，就容易烘不乾。
      </p>
      <div className="mt-6 space-y-3">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[128px_1fr_auto] items-center gap-2.5 sm:grid-cols-[170px_1fr_auto] sm:gap-3"
          >
            <span className="text-sm font-semibold text-[#333333]">{r.label}</span>
            <span className="relative block h-7 bg-[#F3EFE9]">
              <span
                className="absolute top-0 block h-full bg-[#E4DCCF]"
                style={{ width: `${(r.wash / max) * 100}%` }}
              />
              <span
                className="absolute top-0 block h-full bg-[#A67C52]"
                style={{ width: `${(r.dry / max) * 100}%` }}
              />
            </span>
            <span className="font-mono text-sm font-bold text-[#111111]">
              烘 {r.dry}
              <span className="ml-0.5 text-xs font-normal text-[#777777]">公斤</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        烘乾上限約是洗衣上限的 50%～73%，毛毯、大件行程還會再降。買之前先看烘乾公斤數夠不夠你家用。
      </figcaption>
    </figure>
  );
}

/* ---------- 分離式 vs 窗型對照圖（數字為能源署登錄與通路規格例） ---------- */

export function SplitVsWindowChart() {
  return (
    <figure className="my-6 border-y border-black/[0.08] py-6">
      <p className="font-serif text-xl font-bold text-[#111111]">
        一眼看懂：同品牌，窗型和分離式差多少
      </p>
      <p className="mt-1.5 text-sm leading-[1.8] text-[#777777]">
        以國際牌兩台 1 級變頻為例：窗型 CW-R22HA2（2.2kW，約 3 坪）與分離式
        CS-K28FA2（2.8kW，約 4 坪）。CSPF 是省電分數，數字越大越省電；窗型數字為經濟部能源署登錄值，分離式為通路規格標示。兩台大小不同，年耗電只能粗看方向。
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <BarGroup
          title="CSPF 省電分數"
          hint="越長越省電"
          unit=""
          best="max"
          values={[
            { label: "窗型 2.2kW", value: 4.68 },
            { label: "分離式 2.8kW", value: 6.26 },
          ]}
          format={(v) => v.toFixed(2)}
        />
        <BarGroup
          title="一年用多少電"
          hint="越短越省電"
          unit="度/年"
          values={[
            { label: "窗型 2.2kW", value: 559 },
            { label: "分離式 2.8kW", value: 532 },
          ]}
          format={(v) => formatTwd(v)}
        />
      </div>
      <figcaption className="mt-5 text-sm leading-[1.8] text-[#555555]">
        分離式大一級（2.8kW 對 2.2kW），一年用電還少 27 度，約每月電費少 10
        元上下。差距不大，真正拉開的是入手價和安裝方式，不是電費。
      </figcaption>
    </figure>
  );
}
