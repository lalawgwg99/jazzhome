import {
  computeAirPurifierTco,
  computeHeaterTco,
  HEATER_HOURS_PER_DAY,
  HEATER_WINTER_DAYS,
  type HeaterModel,
  computeDehumidifierTco,
  computeFridgeTco,
  computeWasherTco,
  PURIFIER_HOURS_PER_DAY,
  type AirPurifierModel,
  type DehumidifierModel,
  type FridgeModel,
  type WasherModel,
} from "@/lib/models";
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

function Shell({ children, footnote, intro, verdict }: { children: React.ReactNode; footnote: string; intro: string; verdict?: React.ReactNode }) {
  return (
    <div className="-mx-4 bg-[#111111] px-4 py-6 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:px-8">
      <p className="font-mono text-xs font-semibold text-[#D4AF37]">
        買下去之後，總共要花多少
      </p>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{intro}</p>
      {verdict ? <p className="mt-3 text-sm leading-relaxed text-white/85">{verdict}</p> : null}
      <div className="mt-2">{children}</div>
      <p className="mt-4 text-xs leading-relaxed text-white/50">{footnote}</p>
    </div>
  );
}

/** 空氣清淨機 5 年三段比例條：售價＋5 年濾網＋5 年電費（色票與冷氣比例條一致） */
function PurifierProportionBar({
  price,
  filterAnnualCost,
  annualElecCost,
}: {
  price: number;
  filterAnnualCost: number;
  annualElecCost: number;
}) {
  const filterTotal = filterAnnualCost * 5;
  const elecTotal = annualElecCost * 5;
  const total = price + filterTotal + elecTotal;
  if (total <= 0) return null;
  const pricePct = Math.round((price / total) * 100);
  const filterPct = Math.round((filterTotal / total) * 100);
  const elecPct = 100 - pricePct - filterPct;
  const segments = [
    { label: "售價", amount: price, pct: pricePct, bar: "bg-[#D4AF37]", width: (price / total) * 100 },
    { label: "5 年濾網", amount: filterTotal, pct: filterPct, bar: "bg-[#A67C52]", width: (filterTotal / total) * 100 },
    { label: "5 年電費", amount: elecTotal, pct: elecPct, bar: "bg-white/25", width: (elecTotal / total) * 100 },
  ];
  return (
    <div className="mt-5">
      <div
        className="flex h-8 w-full overflow-hidden"
        role="img"
        aria-label={`5 年總花費中，售價佔 ${pricePct}%，濾網佔 ${filterPct}%，電費佔 ${elecPct}%`}
      >
        {segments.map((s) => (
          <span key={s.label} className={`block h-full ${s.bar}`} style={{ width: `${s.width}%` }} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70">
        {segments.map((s) => (
          <span key={s.label}>
            <span className={`mr-1.5 inline-block h-2.5 w-2.5 ${s.bar}`} />
            {s.label} NT$ {formatTwd(s.amount)}（{s.pct}%）
          </span>
        ))}
      </div>
    </div>
  );
}

export function FridgeTcoBlock({ model }: { model: FridgeModel }) {
  const tco = computeFridgeTco(model);
  const refundTier =
    model.liters < 200 ? "未滿 200L 級距" : model.liters < 400 ? "200–399L 級距" : "400L 以上級距";
  return (
    <Shell
      verdict={<>
        退稅已扣{tco.taxRefund > 0 ? ` NT$ ${formatTwd(tco.taxRefund)}` : "（這台不適用）"}
        {tco.yearlyPowerCost != null && tco.tenYearTotal != null ? `；10 年電費約佔總花費 ${Math.round(((tco.yearlyPowerCost * 10) / tco.tenYearTotal) * 100)}%，挑省電的差在這裡。` : "。"}
        <span className="text-white/50">假設：電費每度 4.5 元、整天插電，實際看開門次數與環境。</span>
      </>}
      intro="「總持有成本」就是：扣掉貨物稅退稅後實際付的錢，加上往後 10 年的電費。冰箱整天插著電，耗電多少，10 年下來差很多。"
      footnote={`汰舊換新補助購買與舊機回收已於 2026/12/31 截止，2026/12/31 前買好並回收的申請至 2027/1/31，申請方式見站內補助頁；現在新買只剩貨物稅退稅（購買後 6 個月內申請、政策至 2029/12/31，不保證領得到）。年電費為估算，實際依使用環境與電價級距而異。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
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
        sub={model.energyGrade === 1 ? "購買期限已截止，新買不計入" : "非 1 級不適用"}
        value={tco.subsidy > 0 ? `− NT$ ${formatTwd(tco.subsidy)}` : "—"}
      />
      <Row
        label="貨物稅退稅"
        sub={tco.taxRefund > 0 ? refundTier : "3 級以上不適用"}
        value={tco.taxRefund > 0 ? `− NT$ ${formatTwd(tco.taxRefund)}` : "—"}
      />
      <Row label="退稅後實際付的錢" value={`NT$ ${formatTwd(tco.netPrice)}`} strong countValue={tco.netPrice} />
      <Row
        label="預估年電費"
        sub={
          model.annualKwh != null
            ? `一年約用 ${formatTwd(model.annualKwh)} 度電${tco.yearlyPowerCost != null ? `，平均每月電費約 NT$ ${formatTwd(Math.round(tco.yearlyPowerCost / 12))}` : ""}${model.annualKwhVerified ? "" : "（待核實）"}`
            : "一年用多少電還在核實，暫時算不出電費"
        }
        value={tco.yearlyPowerCost != null ? `NT$ ${formatTwd(tco.yearlyPowerCost)} / 年` : "待核實"}
      />
      {tco.tenYearTotal != null ? (
        <Row label="10 年總共花多少" sub="實際付的錢＋10 年電費" value={`NT$ ${formatTwd(tco.tenYearTotal)}`} />
      ) : null}
      {tco.yearlyPowerCost != null ? (
        <TcoProportionBar netPrice={tco.netPrice} annualCost={tco.yearlyPowerCost} years={10} />
      ) : null}
    </Shell>
  );
}

export function WasherTcoBlock({ model }: { model: WasherModel }) {
  const tco = computeWasherTco(model);
  return (
    <Shell
      verdict={<>
        沒有補助，入手總價就是售價{tco.installEstimate > 0 ? "加安裝估價" : ""}；{model.kg} 公斤適合約 {Math.max(1, Math.round(model.kg / 2.5))}–{Math.round(model.kg / 2)} 人家 2～3 天洗一次。
        <span className="text-white/50">假設：電費每度 4.5 元、年電費只計洗程，不含烘乾與水費。</span>
      </>}
      intro="洗衣機沒有政府補助，入手總價就是售價加上安裝。往後 10 年的電費只算洗衣服的，烘乾和水費不算在內。"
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
            ? `一年洗衣服約用 ${model.annualKwh} 度電${tco.yearlyPowerCost != null ? `，平均每月電費約 NT$ ${formatTwd(Math.round(tco.yearlyPowerCost / 12))}` : ""}，只計洗程${model.annualKwhNote ? `（${model.annualKwhNote}）` : ""}`
            : "官方沒有公布耗電數字，暫時算不出電費"
        }
        value={tco.yearlyPowerCost != null ? `NT$ ${formatTwd(tco.yearlyPowerCost)} / 年` : "待核實"}
      />
      {tco.tenYearTotal != null ? (
        <Row label="10 年總共花多少" sub="入手總價＋10 年洗程電費（不含烘乾與水費）" value={`NT$ ${formatTwd(tco.tenYearTotal)}`} />
      ) : null}
      {tco.yearlyPowerCost != null ? (
        <>
          <TcoProportionBar netPrice={tco.netPrice} annualCost={tco.yearlyPowerCost} years={10} netLabel="入手總價" />
          <p className="mt-2 text-sm text-white/50">比例條裡的電費只計洗程，烘乾和水費另外算。</p>
        </>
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
      verdict={<>
        適合約 {(model.litersPerDay / (3.3 * 0.24)).toFixed(0)} 坪；退稅已扣{tco.taxRefund > 0 ? ` NT$ ${formatTwd(tco.taxRefund)}` : "（這台不適用）"}、沒有 3,000 補助，每月電費約 NT$ {formatTwd(Math.round(tco.annualCost / 12))}。
        <span className="text-white/50">假設：能源署公式坪數 × 3.3 × 0.24、電費每度 4.5 元。</span>
      </>}
      intro="除濕機沒有 3,000 元補助，只有退稅。退稅後實際付的錢，加上往後 10 年的電費，就是總共要花的錢。"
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
        sub={`一年約用 ${formatTwd(model.annualKwh)} 度電，平均每月電費約 NT$ ${formatTwd(Math.round(tco.annualCost / 12))}`}
        value={`NT$ ${formatTwd(tco.annualCost)} / 年`}
      />
      <Row label="10 年總共花多少" sub="實際付的錢＋10 年電費" value={`NT$ ${formatTwd(tco.tenYearCost)}`} />
      <TcoProportionBar netPrice={tco.netPrice} annualCost={tco.annualCost} years={10} netLabel="退稅後實際付的錢" />
    </Shell>
  );
}

export function AirPurifierTcoBlock({ model }: { model: AirPurifierModel }) {
  const tco = computeAirPurifierTco(model);
  return (
    <Shell
      verdict={<>
        適用坪數廠商標示 {model.applicablePing}；沒有補助退稅，{tco.filterAnnualCost != null ? `濾網加電費每月約 NT$ ${formatTwd(Math.round((tco.filterAnnualCost + tco.annualElecCost) / 12))}，買之前先算這筆。` : "濾網成本待核實，買之前先問清楚。"}
        <span className="text-white/50">假設：每天開 {PURIFIER_HOURS_PER_DAY} 小時、電費每度 4.5 元。</span>
      </>}
      intro="清淨機沒有補助也沒有退稅。售價只是第一筆，濾網要定期換、電費每個月付，5 年加起來才是總共要花的錢。"
      footnote={`空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍（補助只涵蓋 1 級冷氣與冰箱，退稅只涵蓋冰箱、冷暖氣機與除濕機）；年電費以標示耗電 ${model.watts}W（多為最高風速）× 每日 ${PURIFIER_HOURS_PER_DAY} 小時估算，實際自動／低速運轉通常較低。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
      <Row label="通路售價" sub="機器價，無安裝費" value={`NT$ ${formatTwd(tco.price)}`} />
      <Row label="政府補助／退稅" sub="空氣清淨機不適用" value="—" />
      <Row
        label="濾網每年攤多少"
        sub={
          tco.filterAnnualCost != null
            ? `${model.filterCycleNote}；攤下來平均每月約 NT$ ${formatTwd(Math.round(tco.filterAnnualCost / 12))}`
            : model.filterCycleNote
        }
        value={tco.filterAnnualCost != null ? `NT$ ${formatTwd(tco.filterAnnualCost)} / 年` : "待核實"}
      />
      <Row
        label="預估年電費"
        sub={`標示耗電 ${model.watts}W，每天開 ${PURIFIER_HOURS_PER_DAY} 小時，一年約用 ${formatTwd(tco.annualKwh)} 度電，平均每月電費約 NT$ ${formatTwd(Math.round(tco.annualElecCost / 12))}`}
        value={`NT$ ${formatTwd(tco.annualElecCost)} / 年`}
      />
      {tco.fiveYearCost != null ? (
        <Row label="5 年總共花多少" sub="售價＋5 年濾網＋5 年電費" value={`NT$ ${formatTwd(tco.fiveYearCost)}`} strong countValue={tco.fiveYearCost} />
      ) : (
        <Row label="5 年總共花多少" sub="濾網每年多少還在核實，暫時不估算" value="待核實" strong />
      )}
      {tco.filterAnnualCost != null ? (
        <PurifierProportionBar price={tco.price} filterAnnualCost={tco.filterAnnualCost} annualElecCost={tco.annualElecCost} />
      ) : null}
    </Shell>
  );
}

export function HeaterTcoBlock({ model }: { model: HeaterModel }) {
  const tco = computeHeaterTco(model);
  const perHour = ((model.wattsMax / 1000) * 4.5).toFixed(1);
  const perNight = Math.round((model.wattsMax / 1000) * HEATER_HOURS_PER_DAY * 4.5);
  return (
    <Shell
      verdict={<>
        適用坪數廠商標示 {model.applicablePing}；沒有補助退稅，開滿一晚約 NT$ {formatTwd(perNight)}，冬天電費才是大頭。
        <span className="text-white/50">假設：最高瓦數開滿、每天 {HEATER_HOURS_PER_DAY} 小時、冬季 {HEATER_WINTER_DAYS} 天、電費每度 4.5 元。</span>
      </>}
      intro="電暖器沒有補助也沒有退稅。售價之外，冬天每晚開的電費才是大頭：瓦數越大、開越久，電費越高，跟種類沒有直接關係。"
      footnote={`電暖器不在住宅家電汰舊換新補助與貨物稅退稅範圍（補助只涵蓋 1 級冷氣與冰箱，退稅只涵蓋冰箱、冷暖氣機與除濕機，貨物稅條例第 11-1 條）；冬季電費以最高瓦數 ${model.wattsMax}W 開滿 × 每日 ${HEATER_HOURS_PER_DAY} 小時 × 冬季 ${HEATER_WINTER_DAYS} 天 × 4.5 元/度估算（本站假設），恆溫降載或開低段實際較低。售價為 ${model.priceCheckedAt} 查價，實際以通路頁面為準。`}
    >
      <Row label="通路售價" sub="機器價，無安裝費" value={`NT$ ${formatTwd(tco.price)}`} />
      <Row label="政府補助／退稅" sub="電暖器不適用" value="—" />
      <Row
        label="開滿 1 小時電費"
        sub={`最高 ${model.wattsMax}W，一晚 ${HEATER_HOURS_PER_DAY} 小時約 NT$ ${formatTwd(perNight)}（開滿上限）`}
        value={`約 NT$ ${perHour} / 小時`}
      />
      <Row
        label="預估冬季電費"
        sub={`每天 ${HEATER_HOURS_PER_DAY} 小時、冬季 ${HEATER_WINTER_DAYS} 天，一年約用 ${formatTwd(tco.annualKwh)} 度電`}
        value={`NT$ ${formatTwd(tco.annualElecCost)} / 年`}
      />
      <Row label="5 年總共花多少" sub="售價＋5 年冬季電費（開滿估算）" value={`NT$ ${formatTwd(tco.fiveYearCost)}`} strong countValue={tco.fiveYearCost} />
      <TcoProportionBar netPrice={tco.price} annualCost={tco.annualElecCost} years={5} netLabel="售價" />
    </Shell>
  );
}
