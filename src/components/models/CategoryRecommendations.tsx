import Link from "next/link";
import {
  recommendAirPurifierModels,
  recommendHeaterModels,
  computeHeaterTco,
  HEATER_TYPE_LABEL,
  type HeaterScenario,
  recommendDehumidifierModels,
  recommendFridgeModels,
  recommendWasherModels,
  computeAirPurifierTco,
  computeDehumidifierTco,
  effectiveCadr,
  computeFridgeTco,
  computeWasherTco,
  MODEL_TIER_LABEL,
} from "@/lib/models";
import { formatTwd } from "@/lib/site-data";
import { BuyButton } from "@/components/models/BuyButton";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function FridgeRecommendations({ liters }: { liters: number }) {
  const picks = recommendFridgeModels(liters);
  return (
    <section className="border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        算完下一步 · 符合規格的型號
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        {picks.length === 0
          ? `${liters}L 規格：型號庫覆蓋說明`
          : picks.length === 3
            ? `${liters}L 規格，3 個預算帶各挑 1 台（先過規格，再看價格）`
            : `${liters}L 規格，符合的有 ${picks.length} 台（先過規格，再看價格）`}
      </h2>
      <Link href="/models" className="mt-1 inline-block text-sm font-semibold text-[#8C6438] underline">
        看全部型號庫 →
      </Link>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的 {liters}L 超出目前型號庫的覆蓋範圍（現以 300–662L 主流規格為主）。大容量機種建置中，先把廚房預留尺寸傳來免費評估，或參考下方品牌方向。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map(({ tier, model: m }) => {
            const tco = computeFridgeTco(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[tier]}帶
                  </span>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {m.brandName} {m.series} {m.model}
                  </h3>
                  <span className="font-mono text-sm text-[#666666]">
                    {m.liters}L · {m.energyGrade ? `${m.energyGrade} 級` : "級數待核實"}
                    {m.annualKwh != null ? ` · 年耗電 ${m.annualKwh} 度` : ""}
                  </span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#111111]">
                    NT$ {formatTwd(tco.netPrice)}
                  </span>
                  <span className="text-sm text-[#666666]">
                    補助後淨價（售價 {formatTwd(tco.price)}
                    {tco.subsidy > 0 ? ` − 補助 ${formatTwd(tco.subsidy)}` : ""}
                    {tco.taxRefund > 0 ? ` − 退稅 ${formatTwd(tco.taxRefund)}` : ""}）
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.model}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="fridge-calculator"
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-2" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：容量不夠的先排除；同樣大小裡，扣掉補助退稅後入手最便宜的排前面（1 級優先）。售價是查價那天的價格，各通路不同，實際以購買通路報價為準；補助退稅要符合規定，不保證領得到。
      </p>
    </section>
  );
}

export function WasherRecommendations({ kg }: { kg: number }) {
  const picks = recommendWasherModels(kg);
  return (
    <section className="border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        算完下一步 · 符合規格的型號
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        {picks.length === 0
          ? `${kg}kg 規格：型號庫覆蓋說明`
          : picks.length === 3
            ? `${kg}kg 規格，3 個預算帶各挑 1 台（先過規格，再看價格）`
            : `${kg}kg 規格，符合的有 ${picks.length} 台（先過規格，再看價格）`}
      </h2>
      <Link href="/models" className="mt-1 inline-block text-sm font-semibold text-[#8C6438] underline">
        看全部型號庫 →
      </Link>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的 {kg}kg 超出目前型號庫的覆蓋範圍（現以 9–17kg 主流規格為主）。大容量機種建置中，先把陽台尺寸與家庭人數傳來免費評估。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map(({ tier, model: m }) => {
            const tco = computeWasherTco(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[tier]}帶
                  </span>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {m.brandName} {m.series} {m.model}
                  </h3>
                  <span className="font-mono text-sm text-[#666666]">
                    {m.kg}kg · {m.formFactor}
                    {m.dryKg ? ` · 洗脫烘 ${m.dryKg}kg` : " · 無烘乾"} · {m.waterLabel}
                  </span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#111111]">
                    NT$ {formatTwd(tco.netPrice)}
                  </span>
                  <span className="text-sm text-[#666666]">
                    入手總價（洗衣機無政府補助
                    {tco.installEstimate > 0 ? `；含安裝估價 ${formatTwd(tco.installEstimate)}` : ""}）
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.model}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="washer-calculator"
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-2" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：公斤數不夠的先排除；同樣大小裡入手總價最低的排前面。洗衣機沒有補助也沒有退稅，售價是查價那天的價格，各通路不同，實際以購買通路報價為準。
      </p>
    </section>
  );
}

export function DehumidifierRecommendations({ liters }: { liters: number }) {
  const picks = recommendDehumidifierModels(liters);
  return (
    <section className="border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        算完下一步 · 符合規格的型號
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        {picks.length === 0
          ? `${liters}L/日 規格：型號庫覆蓋說明`
          : `${liters}L/日 規格，符合的有 ${picks.length} 台（先過規格，再看價格）`}
      </h2>
      <Link href="/models" className="mt-1 inline-block text-sm font-semibold text-[#8C6438] underline">
        看全部型號庫 →
      </Link>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的 {liters}L/日 超出目前型號庫的覆蓋範圍（現以 6–22.5L/日主流規格為主）。更大容量可考慮分區放兩台，或先看下方 8 台型號庫。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map((m) => {
            const tco = computeDehumidifierTco(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[m.tier]}帶
                  </span>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {m.brandName} {m.series} {m.model}
                  </h3>
                  <span className="font-mono text-sm text-[#666666]">
                    {m.litersPerDay}L/日 · EF {m.ef} · 新制 {m.energyGrade} 級 · 年耗電 {m.annualKwh} 度
                  </span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#111111]">
                    NT$ {formatTwd(tco.netPrice)}
                  </span>
                  <span className="text-sm text-[#666666]">
                    退稅後淨價（售價 {formatTwd(tco.price)}
                    {tco.taxRefund > 0 ? ` − 退稅 ${formatTwd(tco.taxRefund)}` : " · 新制 3 級無退稅"}）
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.model}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="dehumidifier-calculator"
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-2" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：容量不夠的先排除；同樣大小裡新制 1 級優先，再比扣掉退稅後的入手價。除濕機沒有汰舊換新 $3,000 補助，售價是查價那天的價格，各通路不同，實際以購買通路報價為準；退稅要符合規定，不保證領得到。
      </p>
    </section>
  );
}

export function AirPurifierRecommendations({ cadrLow, cadrHigh }: { cadrLow: number; cadrHigh: number }) {
  const picks = recommendAirPurifierModels(cadrLow);
  return (
    <section className="border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        算完下一步 · 符合規格的型號
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        {picks.length === 0
          ? `CADR ${cadrLow} m³/h 以上：型號庫覆蓋說明`
          : `CADR ${cadrLow}–${cadrHigh} m³/h 規格，符合的有 ${picks.length} 台（先過規格，再看 5 年總成本）`}
      </h2>
      <Link href="/models" className="mt-1 inline-block text-sm font-semibold text-[#8C6438] underline">
        看全部型號庫 →
      </Link>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的 CADR {cadrLow} m³/h 以上超出目前型號庫的覆蓋範圍（現以 CADR 199–639 m³/h 主流規格為主）。大坪數可考慮分區放兩台，或先看下方 8 台型號庫。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map((m) => {
            const tco = computeAirPurifierTco(m);
            const cadr = effectiveCadr(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[m.tier]}帶
                  </span>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {m.brandName} {m.series} {m.model}
                  </h3>
                  <span className="font-mono text-sm text-[#666666]">
                    CADR {cadr} m³/h{m.casr != null ? ` · CASR ${m.casr} cmm` : ""} · 適用 {m.applicablePing}
                  </span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#111111]">
                    NT$ {formatTwd(tco.fiveYearCost ?? tco.price)}
                  </span>
                  <span className="text-sm text-[#666666]">
                    {tco.fiveYearCost != null
                      ? `5 年總持有成本（售價 ${formatTwd(tco.price)} ＋ 濾網年成本 ${formatTwd(tco.filterAnnualCost ?? 0)} ＋ 年電費約 ${formatTwd(tco.annualElecCost)}）`
                      : `售價（濾網年成本待核實，5 年總成本暫不估算；年電費約 ${formatTwd(tco.annualElecCost)}）`}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.model}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="air-purifier-calculator"
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-2" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：強度（CADR）不夠的先排除；同樣大小裡，用 5 年總花費低的排前面（濾網成本查不到的排後面）。空氣清淨機沒有補助也沒有退稅，售價是查價那天的價格，各通路不同，實際以購買通路報價為準。
      </p>
    </section>
  );
}

export function HeaterRecommendations({
  wattsLow,
  wattsHigh,
  scenario,
}: {
  wattsLow: number;
  wattsHigh: number;
  scenario: HeaterScenario;
}) {
  const picks = recommendHeaterModels(wattsLow, scenario);
  const scenarioLabel =
    scenario === "room" ? "暖整間" : scenario === "person" ? "暖人就好" : "浴室用";
  return (
    <section className="border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        算完下一步 · 符合規格的型號
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        {picks.length === 0
          ? `${scenarioLabel}、${wattsLow}W 以上：型號庫覆蓋說明`
          : `${scenarioLabel}，符合的有 ${picks.length} 台（先過類型與瓦數，再看 5 年總成本）`}
      </h2>
      <Link href="/models" className="mt-1 inline-block text-sm font-semibold text-[#8C6438] underline">
        看全部型號庫 →
      </Link>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的建議瓦數 {wattsLow}–{wattsHigh}W 超出目前型號庫的覆蓋範圍（110V 市售電暖器最高多為 1500W）。超過約 10–11 坪單台暖不滿整間，可考慮兩台分區、220V 機種，或冷暖空調。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map((m) => {
            const tco = computeHeaterTco(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[m.tier]}帶
                  </span>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {m.brandName} {m.series} {m.model}
                  </h3>
                  <span className="font-mono text-sm text-[#666666]">
                    {HEATER_TYPE_LABEL[m.heaterType]} · 最高 {m.wattsMax}W
                    {m.ipRating ? ` · ${m.ipRating}` : ""}
                  </span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons[0]}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-[32px] font-bold leading-none text-[#111111]">
                    NT$ {formatTwd(tco.fiveYearCost)}
                  </span>
                  <span className="text-sm text-[#666666]">
                    5 年總持有成本（售價 {formatTwd(tco.price)} ＋ 冬季電費每年約 {formatTwd(tco.annualElecCost)}，開滿估算）
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.model}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="heater-calculator"
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#8C6438] underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-2" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：先依情境過類型（暖整間優先葉片／對流、暖人挑陶瓷／鹵素／碳素、浴室只挑有防水等級標示的），瓦數不夠的排除，再用 5 年總花費低的排前面。電暖器沒有補助也沒有退稅，售價是查價那天的價格，各通路不同，實際以購買通路報價為準。
      </p>
    </section>
  );
}
