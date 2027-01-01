import { computeTco, ELECTRICITY_RATE, type AcModel } from "@/lib/models";
import { formatTwd } from "@/lib/site-data";
import { CountUp } from "./CountUp";
import { TcoProportionBar } from "@/components/PlainCharts";

function Row({
  label,
  value,
  sub,
  strong = false,
  countValue,
}: {
  label: string;
  value: string;
  sub?: string;
  strong?: boolean;
  countValue?: number;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3 last:border-b-0">
      <div>
        <span className="text-sm text-white/70">{label}</span>
        {sub ? <span className="ml-2 text-xs text-white/40">{sub}</span> : null}
      </div>
      <span
        className={
          strong
            ? "font-mono text-[28px] font-bold leading-none text-[#D4AF37]"
            : "font-mono text-base text-white"
        }
      >
        {countValue != null ? <CountUp value={countValue} /> : value}
      </span>
    </div>
  );
}

export function TcoBlock({ model }: { model: AcModel }) {
  const tco = computeTco(model);
  const gradePending = model.energyGrade == null;
  return (
    <div className="anim-fade-up -mx-4 bg-[#111111] px-4 py-6 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:px-8">
      <p className="font-mono text-xs font-semibold text-[#D4AF37]">
        買下去之後，總共要花多少
      </p>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        「總持有成本」就是：扣掉貨物稅退稅後實際付的錢，加上往後 10 年的電費。買價便宜但耗電的機器，幾年下來不一定划算。
      </p>
      <p className="mt-3 text-sm leading-relaxed text-white/85">
        適合約 {(model.kw / 0.58 / 1.4).toFixed(1)}–{(model.kw / 0.58).toFixed(1)} 坪（一般房間到頂樓西曬）；退稅已扣
        {tco.subsidy + tco.taxRefund > 0 ? ` NT$ ${formatTwd(tco.subsidy + tco.taxRefund)}` : "（這台不適用）"}，
        {tco.annualCost != null ? `每月電費約 NT$ ${formatTwd(Math.round(tco.annualCost / 12))}。` : "年電費待核實。"}
        <span className="text-white/50">假設：每坪約 0.58 kW、{tco.installEstimate > 0 ? "標準安裝含銅管 5 米、安裝另計估價" : "售價含基本安裝"}、電費每度 {ELECTRICITY_RATE} 元。</span>
      </p>
      <div className="mt-2">
        <Row
          label="通路售價"
          sub={
            model.priceIncludesInstall === true
              ? "含基本安裝"
              : model.priceIncludesInstall === false
                ? "機器價，安裝另計"
                : "安裝條件下單前確認"
          }
          value={`NT$ ${formatTwd(tco.price)}`}
        />
        {tco.installEstimate > 0 ? (
          <Row
            label="安裝估價（另計）"
            sub="市場行情估算，依現場條件"
            value={`+ NT$ ${formatTwd(tco.installEstimate)}`}
          />
        ) : null}
        <Row
          label="汰舊換新補助"
          sub={gradePending ? "級數待核實，暫不計入" : tco.subsidyEligible ? "購買期限已截止，新買不計入" : "非 1 級不適用"}
          value={tco.subsidy > 0 ? `− NT$ ${formatTwd(tco.subsidy)}` : "—"}
        />
        <Row
          label="貨物稅退稅"
          sub={gradePending ? "級數待核實，暫不計入" : model.kw >= 3.6 ? "3.6kW 以上級距" : "未滿 3.6kW 級距"}
          value={tco.taxRefund > 0 ? `− NT$ ${formatTwd(tco.taxRefund)}` : "—"}
        />
        <Row label="退稅後實際付的錢" value={`NT$ ${formatTwd(tco.netPrice)}`} strong countValue={tco.netPrice} />
        <Row
          label="預估年電費"
          sub={
            tco.annualKwh != null
              ? `一年約用 ${formatTwd(tco.annualKwh)} 度電${tco.annualCost != null ? `，平均每月電費約 NT$ ${formatTwd(Math.round(tco.annualCost / 12))}` : ""}${model.annualKwhSource === "estimate" ? "（估算）" : ""}`
              : "CSPF 待核實，暫無法試算"
          }
          value={tco.annualCost != null ? `NT$ ${formatTwd(tco.annualCost)} / 年` : "待核實"}
        />
        {tco.tenYearCost != null ? (
          <Row
            label="10 年總共花多少"
            sub="實際付的錢＋10 年電費"
            value={`NT$ ${formatTwd(tco.tenYearCost)}`}
          />
        ) : null}
      </div>
      {tco.annualCost != null ? (
        <TcoProportionBar netPrice={tco.netPrice} annualCost={tco.annualCost} years={10} />
      ) : null}
      <p className="mt-4 text-xs leading-relaxed text-white/50">
        汰舊換新補助購買與舊機回收已於 2026/12/31 截止，2026/12/31 前買好並回收的申請至 2027/1/31，申請方式見
        <a href="/subsidy-2026" className="font-semibold text-[#D4AF37] underline">補助頁</a>
        ；現在新買只剩貨物稅退稅（購買後 6 個月內申請、政策至 2029/12/31，不保證領得到）。年電費為估算，實際依使用時數與電價級距而異。售價為 {model.priceCheckedAt} 查價，實際以通路頁面為準。
      </p>
    </div>
  );
}
