import {
  computeAirPurifierTco,
  computeDehumidifierTco,
  computeFridgeTco,
  computeWasherTco,
  ELECTRICITY_RATE,
  PURIFIER_HOURS_PER_DAY,
  type AirPurifierModel,
  type DehumidifierModel,
  type FridgeModel,
  type WasherModel,
} from "@/lib/models";
import { formatTwd } from "@/lib/site-data";
import { CountUp } from "./CountUp";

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

function Shell({ children, footnote }: { children: React.ReactNode; footnote: string }) {
  return (
    <div className="-mx-4 bg-[#111111] px-4 py-6 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:px-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
        買下去之後，總共要花多少
      </p>
      <div className="mt-2">{children}</div>
      <p className="mt-4 text-xs leading-relaxed text-white/50">{footnote}</p>
    </div>
  );
}

export function FridgeTcoBlock({ model }: { model: FridgeModel }) {
  const tco = computeFridgeTco(model);
  const refundTier =
    model.liters < 200 ? "未滿 200L 級距" : model.liters < 400 ? "200–399L 級距" : "400L 以上級距";
  return (
    <Shell
      footnote={`補助與退稅須符合當期辦法（汰舊換新購買與舊機回收至 2026/12/31，經費用罄可能提前截止，不保證領得到）；年電費為估算，實際依使用環境與電價級距而異。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
      <Row
        label="通路售價"
        sub={
          model.priceIncludesInstall === true
            ? "含安裝/定位"
            : model.priceIncludesInstall === false
              ? "機器價，安裝另計"
              : "安裝條件下單前確認"
        }
        value={`NT$ ${formatTwd(tco.price)}`}
      />
      <Row
        label="汰舊換新補助"
        sub={model.energyGrade === 1 ? "1 級適用，須回收舊機" : "非 1 級不適用"}
        value={tco.subsidy > 0 ? `− NT$ ${formatTwd(tco.subsidy)}` : "—"}
      />
      <Row
        label="貨物稅退稅"
        sub={tco.taxRefund > 0 ? refundTier : "3 級以上不適用"}
        value={tco.taxRefund > 0 ? `− NT$ ${formatTwd(tco.taxRefund)}` : "—"}
      />
      <Row label="補助後實際付的錢" value={`NT$ ${formatTwd(tco.netPrice)}`} strong countValue={tco.netPrice} />
      <Row
        label="預估年電費"
        sub={
          model.annualKwh != null
            ? `年耗電約 ${formatTwd(model.annualKwh)} 度 × ${ELECTRICITY_RATE} 元${model.annualKwhVerified ? "" : "（待核實）"}`
            : "年耗電登錄明細待核實，暫無法試算"
        }
        value={tco.yearlyPowerCost != null ? `NT$ ${formatTwd(tco.yearlyPowerCost)} / 年` : "待核實"}
      />
      {tco.tenYearTotal != null ? (
        <Row label="10 年總共花多少" sub="實際付的錢＋10 年電費" value={`NT$ ${formatTwd(tco.tenYearTotal)}`} />
      ) : null}
    </Shell>
  );
}

export function WasherTcoBlock({ model }: { model: WasherModel }) {
  const tco = computeWasherTco(model);
  return (
    <Shell
      footnote={`洗衣機不在住宅家電汰舊換新補助與貨物稅退稅範圍內（通路「原廠登錄送」為原廠活動，非政府補助）；年電費僅計洗程、不含烘乾，為估算。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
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
        <Row label="安裝估價（另計）" sub="市場行情估算，依現場條件" value={`+ NT$ ${formatTwd(tco.installEstimate)}`} />
      ) : null}
      <Row label="政府補助／退稅" sub="洗衣機不適用" value="—" />
      <Row label="入手總價" value={`NT$ ${formatTwd(tco.netPrice)}`} strong countValue={tco.netPrice} />
      <Row
        label="預估年電費（洗程）"
        sub={
          model.annualKwh != null
            ? `年耗電約 ${model.annualKwh} 度 × ${ELECTRICITY_RATE} 元${model.annualKwhNote ? `（${model.annualKwhNote}）` : ""}`
            : "無官方耗電數據，暫無法試算"
        }
        value={tco.yearlyPowerCost != null ? `NT$ ${formatTwd(tco.yearlyPowerCost)} / 年` : "待核實"}
      />
      {tco.tenYearTotal != null ? (
        <Row label="10 年總共花多少" sub="入手總價＋10 年洗程電費（不含烘乾與水費）" value={`NT$ ${formatTwd(tco.tenYearTotal)}`} />
      ) : null}
    </Shell>
  );
}

export function DehumidifierTcoBlock({ model }: { model: DehumidifierModel }) {
  const tco = computeDehumidifierTco(model);
  const refundTier =
    model.litersPerDay < 9 ? "未滿 9L 級距" : model.litersPerDay < 12 ? "9–12L 級距" : "12L 以上級距";
  return (
    <Shell
      footnote={`除濕機沒有住宅家電汰舊換新 $3,000 補助（該補助只涵蓋 1 級冷氣與冰箱）；貨物稅退稅限能源效率 1–2 級（新制）新機，須於發票次日起 6 個月內申請，政策至 2029/12/31。年電費為標示年耗電估算，實際依使用環境與電價級距而異。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
      <Row label="通路售價" sub="機器價，無安裝費" value={`NT$ ${formatTwd(tco.price)}`} />
      <Row label="汰舊換新補助" sub="除濕機不適用" value="—" />
      <Row
        label="貨物稅退稅"
        sub={tco.refundEligible ? `${refundTier} · 新制 ${model.energyGrade} 級適用` : "新制 3 級不適用"}
        value={tco.taxRefund > 0 ? `− NT$ ${formatTwd(tco.taxRefund)}` : "—"}
      />
      <Row label="退稅後實際付的錢" value={`NT$ ${formatTwd(tco.netPrice)}`} strong countValue={tco.netPrice} />
      <Row
        label="預估年電費"
        sub={`標示年耗電約 ${formatTwd(model.annualKwh)} 度 × ${ELECTRICITY_RATE} 元`}
        value={`NT$ ${formatTwd(tco.annualCost)} / 年`}
      />
      <Row label="10 年總共花多少" sub="實際付的錢＋10 年電費" value={`NT$ ${formatTwd(tco.tenYearCost)}`} />
    </Shell>
  );
}

export function AirPurifierTcoBlock({ model }: { model: AirPurifierModel }) {
  const tco = computeAirPurifierTco(model);
  return (
    <Shell
      footnote={`空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍（補助只涵蓋 1 級冷氣與冰箱，退稅只涵蓋冰箱、冷暖氣機與除濕機）；年電費以標示耗電 ${model.watts}W（多為最高風速）× 每日 ${PURIFIER_HOURS_PER_DAY} 小時估算，實際自動／低速運轉通常較低。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
      <Row label="通路售價" sub="機器價，無安裝費" value={`NT$ ${formatTwd(tco.price)}`} />
      <Row label="政府補助／退稅" sub="空氣清淨機不適用" value="—" />
      <Row
        label="濾網年成本"
        sub={model.filterCycleNote}
        value={tco.filterAnnualCost != null ? `NT$ ${formatTwd(tco.filterAnnualCost)} / 年` : "待核實"}
      />
      <Row
        label="預估年電費"
        sub={`標示耗電 ${model.watts}W × 每日 ${PURIFIER_HOURS_PER_DAY} 小時 ≈ 年耗電 ${formatTwd(tco.annualKwh)} 度 × ${ELECTRICITY_RATE} 元`}
        value={`NT$ ${formatTwd(tco.annualElecCost)} / 年`}
      />
      {tco.fiveYearCost != null ? (
        <Row label="5 年總持有成本" sub="售價＋5 年濾網＋5 年電費" value={`NT$ ${formatTwd(tco.fiveYearCost)}`} strong countValue={tco.fiveYearCost} />
      ) : (
        <Row label="5 年總持有成本" sub="濾網年成本待核實，暫不估算" value="待核實" strong />
      )}
    </Shell>
  );
}
