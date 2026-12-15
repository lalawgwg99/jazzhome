"use client";

import Link from "next/link";
import { computeTco, MODEL_TIER_LABEL, recommendModels } from "@/lib/models";
import { formatTwd } from "@/lib/site-data";
import { BuyButton } from "./BuyButton";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function ModelRecommendations({ suggestedKw }: { suggestedKw: number }) {
  const picks = recommendModels(suggestedKw);
  return (
    <div className="border-t border-black/[0.08] pt-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
            算完下一步 · 符合規格的型號
          </span>
          <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
            {picks.length === 0
              ? `${suggestedKw} kW 規格：型號庫覆蓋說明`
              : picks.length === 3
                ? `${suggestedKw} kW 規格，3 個預算帶各挑 1 台（先過規格，再看價格）`
                : `${suggestedKw} kW 規格，符合的有 ${picks.length} 台（先過規格，再看價格）`}
          </h2>
        </div>
        <Link
          href="/models"
          className="shrink-0 text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
        >
          看全部 30 台型號庫 ↗
        </Link>
      </div>

      {picks.length === 0 ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#444444]">
          你算出的 {suggestedKw} kW 超出目前型號庫的覆蓋範圍（現以 3.5–5.0kW 主流規格為主）。大坪數機種建置中，先用
          <Link href="/tools/ac-brand-matrix" className="font-semibold text-[#8C6438] underline">
            品牌規格庫
          </Link>
          對照系列，或把格局圖傳來免費評估。
        </p>
      ) : (
        <div className="mt-2 divide-y divide-black/[0.08]">
          {picks.map((m) => {
            const tco = computeTco(m);
            return (
              <div key={m.slug} className="py-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                    {MODEL_TIER_LABEL[m.tier]}帶
                  </span>
                  <Link
                    href={`/models/${m.slug}`}
                    className="text-lg font-bold text-[#111111] hover:underline"
                  >
                    {m.brandName} {m.series} {m.indoorModel}
                  </Link>
                  <span className="font-mono text-sm text-[#666666]">
                    {m.kw} kW · CSPF {m.cspf ?? "待核實"}
                    {m.energyGrade ? ` · ${m.energyGrade} 級` : " · 級數待核實"}
                  </span>
                </div>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#333333]">
                  <strong className="text-[#111111]">適合誰：</strong>
                  {m.bestFor}
                </p>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#7C2D12]">
                  老實說缺點：{m.cons.join("；")}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="font-mono text-2xl font-bold text-[#111111]">
                    NT$ {formatTwd(tco.netPrice)}
                    <span className="ml-2 align-middle font-sans text-xs font-medium text-[#666666]">
                      補助後淨價（售價 {formatTwd(tco.price)}
                      {tco.installEstimate > 0 ? ` ＋ 安裝估價 ${formatTwd(tco.installEstimate)}` : ""}
                      {tco.subsidy > 0 ? ` − 補助 ${formatTwd(tco.subsidy)}` : ""}
                      {tco.taxRefund > 0 ? ` − 退稅 ${formatTwd(tco.taxRefund)}` : ""}）
                    </span>
                  </span>
                  <BuyButton
                    modelSlug={m.slug}
                    modelName={`${m.brandName} ${m.indoorModel}`}
                    platform={m.channel.platform}
                    channelName={m.channel.name}
                    rawUrl={m.channel.url}
                    affiliateUrl={m.channel.affiliateUrl}
                    price={m.price}
                    source="calculator"
                    compact
                  />
                  <Link
                    href={`/models/${m.slug}`}
                    className="text-sm font-semibold text-[#8C6438] hover:underline"
                  >
                    總持有成本試算 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <AffiliateDisclosure className="mt-4" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        怎麼挑的：大小（kW）不夠的先排除；同樣大小裡，扣掉補助退稅後入手最便宜的排前面。售價是查價那天的價格，各通路不同，實際以購買通路報價為準。
      </p>
    </div>
  );
}
