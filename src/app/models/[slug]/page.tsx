import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AC_MODELS,
  AIR_PURIFIER_MODELS,
  DEHUMIDIFIER_MODELS,
  FRIDGE_MODELS,
  HEATER_MODELS,
  WASHER_MODELS,
  computeTco,
  computeAirPurifierTco,
  computeHeaterTco,
  HEATER_TYPE_LABEL,
  computeDehumidifierTco,
  computeFridgeTco,
  computeWasherTco,
  getModelBySlug,
  getAirPurifierBySlug,
  getHeaterBySlug,
  getDehumidifierBySlug,
  getFridgeBySlug,
  getWasherBySlug,
  getModelCategory,
  MODEL_TIER_LABEL,
  type AcModel,
  type AirPurifierModel,
  type HeaterModel,
  type DehumidifierModel,
  type FridgeModel,
  type WasherModel,
} from "@/lib/models";
import { AC_BRANDS } from "@/lib/brands";
import type { AffiliatePlatform } from "@/lib/monetization";
import { formatTwd } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { TcoBlock } from "@/components/models/TcoBlock";
import { AirPurifierTcoBlock, DehumidifierTcoBlock, FridgeTcoBlock, HeaterTcoBlock, WasherTcoBlock } from "@/components/models/CategoryTcoBlocks";
import { BuyButton } from "@/components/models/BuyButton";
import { PriceHistory } from "@/components/models/PriceHistory";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function generateStaticParams() {
  return [...AC_MODELS, ...FRIDGE_MODELS, ...WASHER_MODELS, ...DEHUMIDIFIER_MODELS, ...AIR_PURIFIER_MODELS, ...HEATER_MODELS].map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getModelCategory(slug);
  if (category === "ac") {
    const m = getModelBySlug(slug)!;
    const tco = computeTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.indoorModel} 價格、補助與總持有成本`,
      description: `${m.brandName}${m.series} ${m.indoorModel}/${m.outdoorModel}：${m.kw}kW、CSPF ${m.cspf ?? "待核實"}、${m.energyGrade ? `${m.energyGrade} 級能效` : "級數待核實"}。通路售價 NT$ ${formatTwd(m.price)}，補助退稅後淨價 NT$ ${formatTwd(tco.netPrice)}，年電費與 10 年總持有成本一次算清。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.indoorModel} 價格`, `${m.brandName}${m.series} 評價`, `${m.indoorModel} 補助`, `${m.kw}kW 冷氣推薦`],
    });
  }
  if (category === "fridge") {
    const m = getFridgeBySlug(slug)!;
    const tco = computeFridgeTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.model} 價格、補助與總持有成本`,
      description: `${m.brandName}${m.series} ${m.model}：${m.liters}L ${m.doorType}、${m.energyGrade ? `${m.energyGrade} 級能效` : "級數待核實"}。通路售價 NT$ ${formatTwd(m.price)}，補助退稅後淨價 NT$ ${formatTwd(tco.netPrice)}，年電費與 10 年總持有成本一次算清。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.model} 價格`, `${m.brandName}${m.series} 評價`, `${m.model} 補助`, `${m.liters}L 冰箱推薦`],
    });
  }
  if (category === "washer") {
    const m = getWasherBySlug(slug)!;
    const tco = computeWasherTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.model} 價格與總持有成本`,
      description: `${m.brandName}${m.series} ${m.model}：${m.kg}kg ${m.formFactor}${m.dryKg ? `、洗脫烘 ${m.dryKg}kg` : ""}、${m.waterLabel}。通路售價 NT$ ${formatTwd(m.price)}，入手總價 NT$ ${formatTwd(tco.netPrice)}；洗衣機無政府補助，優缺點講白。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.model} 價格`, `${m.brandName}${m.series} 評價`, `${m.kg}kg 洗衣機推薦`],
    });
  }
  if (category === "dehumidifier") {
    const m = getDehumidifierBySlug(slug)!;
    const tco = computeDehumidifierTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.model} 價格、退稅與總持有成本`,
      description: `${m.brandName}${m.series} ${m.model}：${m.litersPerDay}L/日、EF ${m.ef}、新制第 ${m.energyGrade} 級。通路售價 NT$ ${formatTwd(m.price)}，退稅後淨價 NT$ ${formatTwd(tco.netPrice)}；除濕機沒有汰舊換新 $3,000 補助，只有貨物稅退稅。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.model} 價格`, `${m.brandName}${m.series} 評價`, `${m.model} 退稅`, `${m.litersPerDay}L 除濕機推薦`],
    });
  }
  if (category === "air-purifier") {
    const m = getAirPurifierBySlug(slug)!;
    const tco = computeAirPurifierTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.model} 價格、濾網成本與總持有成本`,
      description: `${m.brandName}${m.series} ${m.model}：${m.cadr != null ? `CADR ${m.cadr} m³/h` : "官方未標示 CADR"}${m.casr != null ? `、CASR ${m.casr} cmm` : ""}、適用 ${m.applicablePing}。通路售價 NT$ ${formatTwd(m.price)}${tco.fiveYearCost != null ? `，5 年總持有成本 NT$ ${formatTwd(tco.fiveYearCost)}` : ""}；空氣清淨機不在補助與退稅範圍。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.model} 價格`, `${m.brandName}${m.series} 評價`, `${m.model} 濾網`, "空氣清淨機推薦"],
    });
  }
  if (category === "heater") {
    const m = getHeaterBySlug(slug)!;
    const tco = computeHeaterTco(m);
    return buildMetadata({
      title: `${m.brandName} ${m.model} 價格、瓦數與總持有成本`,
      description: `${m.brandName}${m.series} ${m.model}：${HEATER_TYPE_LABEL[m.heaterType]}、最高 ${m.wattsMax}W、適用 ${m.applicablePing}。通路售價 NT$ ${formatTwd(m.price)}，5 年總持有成本約 NT$ ${formatTwd(tco.fiveYearCost)}（含冬季電費開滿估算）；電暖器不在補助與退稅範圍。`,
      path: `/models/${m.slug}`,
      keywords: [`${m.model} 價格`, `${m.brandName}${m.series} 評價`, "電暖器推薦", "電暖器瓦數"],
    });
  }
  return {};
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-black/[0.08] py-3 last:border-b-0">
      <span className="shrink-0 text-sm text-[#666666]">{label}</span>
      <span className="text-right font-mono text-base font-semibold text-[#111111]">{value}</span>
    </div>
  );
}

function ProsCons({ pros, cons, bestFor }: { pros: string[]; cons: string[]; bestFor: string }) {
  return (
    <>
      <h2 className="mt-10 text-[26px] font-bold text-[#111111]">優缺點講白</h2>
      <div className="mt-3 space-y-2">
        {pros.map((p) => (
          <p key={p} className="text-base leading-relaxed text-[#333333]">
            <span className="font-bold text-[#8C6438]">＋ </span>
            {p}
          </p>
        ))}
        {cons.map((c) => (
          <p key={c} className="text-base leading-relaxed text-[#7C2D12]">
            <span className="font-bold">− </span>
            {c}
          </p>
        ))}
      </div>
      <p className="mt-4 text-base leading-relaxed text-[#333333]">
        <strong className="text-[#111111]">適合誰：</strong>
        {bestFor}
      </p>
    </>
  );
}

function BuySection({
  slug,
  name,
  platform,
  channelName,
  url,
  affiliateUrl,
  price,
}: {
  slug: string;
  name: string;
  platform: AffiliatePlatform;
  channelName: string;
  url: string;
  affiliateUrl?: string;
  price: number;
}) {
  return (
    <div className="mt-6">
      <BuyButton
        modelSlug={slug}
        modelName={name}
        platform={platform}
        channelName={channelName}
        rawUrl={url}
        affiliateUrl={affiliateUrl}
        price={price}
        source="model-page"
      />
      <AffiliateDisclosure className="mt-3" />
    </div>
  );
}

function ToolLink({ category }: { category: "ac" | "fridge" | "washer" | "dehumidifier" | "air-purifier" | "heater" }) {
  if (category === "ac") {
    return (
      <div className="mt-10 border-t border-black/[0.08] pt-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算坪數？</p>
        <p className="mt-2 text-base leading-relaxed text-[#444444]">
          先用
          <Link href="/tools/ac-calculator" className="font-semibold text-[#8C6438] underline">
            冷氣坪數計算器
          </Link>
          算出你的房間需要幾 kW，kW 不足的機種不列入推薦；安裝加價再用
          <Link href="/tools/ac-install-checklist" className="font-semibold text-[#8C6438] underline">
            安裝檢核表
          </Link>
          對一遍。
        </p>
      </div>
    );
  }
  if (category === "fridge") {
    return (
      <div className="mt-10 border-t border-black/[0.08] pt-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算容量？</p>
        <p className="mt-2 text-base leading-relaxed text-[#444444]">
          先用
          <Link href="/tools/refrigerator-calculator" className="font-semibold text-[#8C6438] underline">
            冰箱容量計算器
          </Link>
          依家庭人數與採買習慣算出建議公升數，容量不足的機種不列入推薦；下單前再量一次門寬與廚房散熱距離。
        </p>
      </div>
    );
  }
  if (category === "dehumidifier") {
    return (
      <div className="mt-10 border-t border-black/[0.08] pt-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算公升數？</p>
        <p className="mt-2 text-base leading-relaxed text-[#444444]">
          先用
          <Link href="/tools/dehumidifier-calculator" className="font-semibold text-[#8C6438] underline">
            除濕機坪數計算器
          </Link>
          依房間坪數與潮濕環境算出建議公升數，容量不足的機種不列入推薦；買前先看等級是 2026 新制還是舊制，舊 1 級可能退不到稅。
        </p>
      </div>
    );
  }
  if (category === "air-purifier") {
    return (
      <div className="mt-10 border-t border-black/[0.08] pt-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算 CADR？</p>
        <p className="mt-2 text-base leading-relaxed text-[#444444]">
          先用
          <Link href="/tools/air-purifier-calculator" className="font-semibold text-[#8C6438] underline">
            空氣清淨機坪數計算器
          </Link>
          依房間坪數與需求情境算出建議 CADR 區間，規格不足的機種不列入推薦；買前先算濾網年成本，售價只是入手價。
        </p>
      </div>
    );
  }
  if (category === "heater") {
    return (
      <div className="mt-10 border-t border-black/[0.08] pt-6">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算瓦數？</p>
        <p className="mt-2 text-base leading-relaxed text-[#444444]">
          先用
          <Link href="/tools/heater-calculator" className="font-semibold text-[#8C6438] underline">
            電暖器坪數計算器
          </Link>
          依房間坪數與情境算出建議瓦數（本站假設 100–150W/坪，台灣沒有官方公式）；暖整間看葉片和對流，暖人看陶瓷和碳素，類型先分清楚。
        </p>
      </div>
    );
  }
  return (
    <div className="mt-10 border-t border-black/[0.08] pt-6">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">還沒算公斤數？</p>
      <p className="mt-2 text-base leading-relaxed text-[#444444]">
        先用
        <Link href="/tools/washing-machine-calculator" className="font-semibold text-[#8C6438] underline">
          洗衣機公斤數計算器
        </Link>
        依家庭人數與被子厚度算出建議容量，容量不足的機種不列入推薦；下單前確認陽台水龍頭、電壓與排水孔。
      </p>
    </div>
  );
}

function Siblings({
  items,
}: {
  items: { slug: string; label: string; netPrice: number }[];
}) {
  if (items.length === 0) return null;
  return (
    <div className="mt-10 border-t border-black/[0.08] pt-6">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">同品牌其他價位帶</p>
      <div className="mt-2 divide-y divide-black/[0.08]">
        {items.map((s) => (
          <Link
            key={s.slug}
            href={`/models/${s.slug}`}
            className="flex min-h-[48px] items-center justify-between gap-3 py-3 hover:underline"
          >
            <span className="text-base font-semibold text-[#111111]">{s.label}</span>
            <span className="font-mono text-sm text-[#666666]">NT$ {formatTwd(s.netPrice)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function productJsonLd(
  name: string,
  description: string,
  brandName: string,
  price: number,
  slug: string,
  category: string,
  modelNo: string,
  priceCheckedAt: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description: `${description}。售價為 ${priceCheckedAt} 通路查價，實際以購買通路為準。`,
    category,
    mpn: modelNo,
    brand: { "@type": "Brand", name: brandName },
    offers: {
      "@type": "Offer",
      priceCurrency: "TWD",
      price,
      url: `${siteConfig.url}/models/${slug}`,
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "查價日", value: priceCheckedAt },
    ],
  };
}

function AcPage({ m }: { m: AcModel }) {
  const tco = computeTco(m);
  const brand = AC_BRANDS.find((b) => b.id === m.brandId);
  const siblings = AC_MODELS.filter((x) => x.brandId === m.brandId && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.indoorModel}`,
    netPrice: computeTco(s).netPrice,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.indoorModel}/${m.outdoorModel} 變頻冷暖分離式冷氣`,
    `${m.kw}kW、CSPF ${m.cspf ?? "待核實"}、${m.energyGrade ? `能源效率第 ${m.energyGrade} 級` : "能效級數待核實"}`,
    m.brandName,
    m.price,
    m.slug,
    "冷氣",
    m.indoorModel,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 冷氣 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.indoorModel}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">
        室內機 {m.indoorModel} ／ 室外機 {m.outdoorModel}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">補助後淨價</p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">NT$ {formatTwd(tco.netPrice)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">CSPF</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.cspf ?? "待核實"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">冷房能力</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.kw} kW</p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="能源效率級數" value={m.energyGrade ? `第 ${m.energyGrade} 級` : "待核實"} />
            <SpecRow label="CSPF 省電指標（越高越省電）" value={m.cspf != null ? `${m.cspf}${m.cspfVerified ? "" : "（待明細複核）"}` : "待核實"} />
            <SpecRow label="額定冷房能力" value={`${m.kw} kW`} />
            {m.heatingKw ? <SpecRow label="額定暖房能力" value={`${m.heatingKw} kW`} /> : null}
            <SpecRow
              label="年耗電量"
              value={m.annualKwh != null ? `約 ${formatTwd(m.annualKwh)} 度${m.annualKwhSource === "estimate" ? "（估算）" : ""}` : "待核實"}
            />
            {brand ? <SpecRow label="保固" value={`壓縮機 ${brand.warranty.compressor} · 全機 ${brand.warranty.allParts}`} /> : null}
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          {m.gradeNote ? <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">{m.gradeNote}</p> : null}
          {m.priceNote ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
          {brand ? <p className="mt-3 text-sm leading-relaxed text-[#666666]">保固細節：{brand.warranty.note}</p> : null}
        </div>
        <div>
          <TcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.indoorModel}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="ac" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以能源署登錄與原廠型錄為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}

function FridgePage({ m }: { m: FridgeModel }) {
  const tco = computeFridgeTco(m);
  const siblings = FRIDGE_MODELS.filter((x) => x.brandId === m.brandId && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.model}`,
    netPrice: computeFridgeTco(s).netPrice,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.model} ${m.liters}L 冰箱`,
    `${m.liters}L、${m.doorType}、${m.energyGrade ? `能源效率第 ${m.energyGrade} 級` : "能效級數待核實"}`,
    m.brandName,
    m.price,
    m.slug,
    "冰箱",
    m.model,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 冰箱 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.model}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">{m.liters}L · {m.doorType}</p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">補助後淨價</p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">NT$ {formatTwd(tco.netPrice)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">容量</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.liters} L</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">年耗電</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">
                {m.annualKwh != null ? `${formatTwd(m.annualKwh)} 度` : "待核實"}
              </p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="能源效率級數" value={m.energyGrade ? `第 ${m.energyGrade} 級` : "待核實"} />
            <SpecRow label="總容量" value={`${m.liters} L`} />
            <SpecRow label="門型" value={m.doorType} />
            <SpecRow
              label="年耗電量"
              value={m.annualKwh != null ? `約 ${formatTwd(m.annualKwh)} 度${m.annualKwhVerified ? "" : "（待核實）"}` : "待核實"}
            />
            {m.registrationNo ? <SpecRow label="能源署登錄" value={m.registrationNo} /> : null}
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          {m.gradeNote ? <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">{m.gradeNote}</p> : null}
          {m.priceNote ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
        </div>
        <div>
          <FridgeTcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.model}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="fridge" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以能源署登錄與原廠型錄為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}

function WasherPage({ m }: { m: WasherModel }) {
  const tco = computeWasherTco(m);
  const siblings = WASHER_MODELS.filter((x) => x.brandId === m.brandId && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.model}`,
    netPrice: computeWasherTco(s).netPrice,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.model} ${m.kg}kg 洗衣機`,
    `${m.kg}kg、${m.formFactor}${m.dryKg ? `、洗脫烘 ${m.dryKg}kg` : ""}、${m.waterLabel}`,
    m.brandName,
    m.price,
    m.slug,
    "洗衣機",
    m.model,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 洗衣機 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.model}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">
        {m.kg}kg · {m.formFactor}
        {m.dryKg ? ` · 洗脫烘 ${m.dryKg}kg` : ""}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">入手總價</p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">NT$ {formatTwd(tco.netPrice)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">洗衣容量</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.kg} kg</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">省水標章</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.waterLabel.replace("省水標章", "")}</p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="洗衣容量" value={`${m.kg} kg`} />
            <SpecRow label="型式" value={m.formFactor} />
            <SpecRow label="烘乾" value={m.dryKg ? `洗脫烘 ${m.dryKg} kg` : "無（洗脫）"} />
            <SpecRow label="省水標章" value={m.waterLabel} />
            <SpecRow
              label="年耗電量（洗程）"
              value={m.annualKwh != null ? `約 ${m.annualKwh} 度${m.annualKwhNote ? `（${m.annualKwhNote}）` : ""}` : "待核實"}
            />
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">
            節能標章：{m.energyLabel}。台灣洗衣機無 1–5 級能源分級，通路文案的「第 1 級」不可信。
          </p>
          {m.priceNote ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
        </div>
        <div>
          <WasherTcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.model}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="washer" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以原廠型錄與能源署節能標章登錄為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}

function DehumidifierPage({ m }: { m: DehumidifierModel }) {
  const tco = computeDehumidifierTco(m);
  const siblings = DEHUMIDIFIER_MODELS.filter((x) => x.brandName === m.brandName && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.model}`,
    netPrice: computeDehumidifierTco(s).netPrice,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.model} ${m.litersPerDay}L/日 除濕機`,
    `${m.litersPerDay}L/日、EF ${m.ef}、2026 新制第 ${m.energyGrade} 級、年耗電 ${m.annualKwh} 度`,
    m.brandName,
    m.price,
    m.slug,
    "除濕機",
    m.model,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 除濕機 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.model}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">
        {m.litersPerDay}L/日 · EF {m.ef} · 適用 {m.applicablePing}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">退稅後淨價</p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">NT$ {formatTwd(tco.netPrice)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">EF 值</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.ef}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">除濕能力</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.litersPerDay} L/日</p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="能源效率級數（2026 新制）" value={`第 ${m.energyGrade} 級`} />
            <SpecRow label="EF 省電指標（越高越省電）" value={`${m.ef} L/kWh（ea03 登錄值）`} />
            <SpecRow label="額定除濕能力" value={`${m.litersPerDay} L/日`} />
            <SpecRow label="年耗電量" value={`約 ${formatTwd(m.annualKwh)} 度（ea03 登錄值）`} />
            {m.registrationNo ? <SpecRow label="能源署登錄" value={m.registrationNo} /> : null}
            <SpecRow label="水箱容量" value={m.tankLiters != null ? `${m.tankLiters} L` : "待核實（商品頁未標示）"} />
            <SpecRow label="保固" value={m.warranty} />
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          {m.gradeNote ? <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">{m.gradeNote}</p> : null}
          {m.priceNote ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
        </div>
        <div>
          <DehumidifierTcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.model}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="dehumidifier" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以能源署 ea03 登錄與原廠型錄為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}

function AirPurifierPage({ m }: { m: AirPurifierModel }) {
  const tco = computeAirPurifierTco(m);
  const siblings = AIR_PURIFIER_MODELS.filter((x) => x.brandName === m.brandName && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.model}`,
    netPrice: computeAirPurifierTco(s).price,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.model} 空氣清淨機`,
    `${m.cadr != null ? `CADR ${m.cadr} m³/h` : "官方未標示 CADR"}${m.casr != null ? `、CASR ${m.casr} cmm` : ""}、適用 ${m.applicablePing}`,
    m.brandName,
    m.price,
    m.slug,
    "空氣清淨機",
    m.model,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 空氣清淨機 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.model}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">
        {m.cadr != null ? `CADR ${m.cadr} m³/h` : "官方未標示 CADR"}
        {m.casr != null ? ` · CASR ${m.casr} cmm` : ""} · 適用 {m.applicablePing}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                {tco.fiveYearCost != null ? "5 年總持有成本" : "通路售價"}
              </p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">
                NT$ {formatTwd(tco.fiveYearCost ?? tco.price)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">CADR</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">
                {m.cadr != null ? `${m.cadr} m³/h` : "未標示"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">濾網年成本</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">
                {tco.filterAnnualCost != null ? `NT$ ${formatTwd(tco.filterAnnualCost)}` : "待核實"}
              </p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="CADR 淨化強度（越大越強）" value={m.cadr != null ? `${m.cadr} m³/h` : "官方未標示"} />
            <SpecRow label="CASR 台灣法定指標（越大越強）" value={m.casr != null ? `${m.casr} cmm` : "查不到官方標示"} />
            <SpecRow label="適用坪數（官方標示）" value={m.applicablePing} />
            <SpecRow label="耗電" value={`${m.watts}W（${m.wattsNote}）`} />
            <SpecRow label="噪音" value={m.noiseDb} />
            <SpecRow label="濾網" value={m.filterType} />
            <SpecRow label="濾網更換週期" value={m.filterCycleNote} />
            <SpecRow label="保固" value={m.warranty} />
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#666666]">濾網成本：{m.filterNote}</p>
          {m.priceNote ? <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
        </div>
        <div>
          <AirPurifierTcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.model}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="air-purifier" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以原廠型錄與官方標示為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}


function HeaterPage({ m }: { m: HeaterModel }) {
  const tco = computeHeaterTco(m);
  const siblings = HEATER_MODELS.filter((x) => x.brandName === m.brandName && x.slug !== m.slug).map((s) => ({
    slug: s.slug,
    label: `${MODEL_TIER_LABEL[s.tier]} · ${s.series} ${s.model}`,
    netPrice: computeHeaterTco(s).price,
  }));
  const jsonLd = productJsonLd(
    `${m.brandName} ${m.series} ${m.model} 電暖器`,
    `${HEATER_TYPE_LABEL[m.heaterType]}、最高 ${m.wattsMax}W、適用 ${m.applicablePing}`,
    m.brandName,
    m.price,
    m.slug,
    "電暖器",
    m.model,
    m.priceCheckedAt,
  );
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 電暖器 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        {m.brandName} {m.series} {m.model}
      </h1>
      <p className="mt-2 font-mono text-sm text-[#666666]">
        {HEATER_TYPE_LABEL[m.heaterType]} · 最高 {m.wattsMax}W · 適用 {m.applicablePing}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">5 年總持有成本</p>
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">
                NT$ {formatTwd(tco.fiveYearCost)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">最高瓦數</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">{m.wattsMax}W</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">通路售價</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">NT$ {formatTwd(m.price)}</p>
            </div>
          </div>
          <div className="mt-8">
            <SpecRow label="類型" value={HEATER_TYPE_LABEL[m.heaterType]} />
            <SpecRow label="瓦數（檔位）" value={m.wattsNote} />
            <SpecRow label="適用坪數" value={m.applicablePing} />
            <SpecRow label="安全功能（商品頁標示）" value={m.safetyFeatures} />
            <SpecRow label="定時" value={m.timerNote} />
            <SpecRow label="防水等級" value={m.ipRating ?? "未標示（不要放浴室）"} />
            <SpecRow label="商品檢驗標識" value={m.bsmi} />
            <SpecRow label="保固" value={m.warranty} />
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          {m.priceNote ? <p className="mt-3 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p> : null}
          <ProsCons pros={m.pros} cons={m.cons} bestFor={m.bestFor} />
        </div>
        <div>
          <HeaterTcoBlock model={m} />
          <BuySection slug={m.slug} name={`${m.brandName} ${m.model}`} platform={m.channel.platform} channelName={m.channel.name} url={m.channel.url} affiliateUrl={m.channel.affiliateUrl} price={m.price} />
          <ToolLink category="heater" />
          <Siblings items={siblings} />
        </div>
      </div>
      <PriceHistory slug={m.slug} currentPrice={m.price} />
      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以原廠型錄與商品頁標示為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。電暖器沒有補助也沒有退稅；運轉時與可燃物保持 1 公尺以上、不用延長線。
      </p>
    </main>
  );
}


// 型號長尾 FAQ（2026-12-20）：問答全讀 models.ts 既有欄位與 TCO 計算，不編造；
// 無補助品類明寫無。FAQ 結構化資料與可見內容一致，不加假 Review。
interface ModelFaq { q: string; a: string }
interface SimilarItem { slug: string; label: string; price: number }

function buildModelFaq(slug: string): { faqs: ModelFaq[]; similar: SimilarItem[] } | null {
  const category = getModelCategory(slug);
  if (category === "ac") {
    const m = getModelBySlug(slug)!;
    const tco = computeTco(m);
    const pingHigh = (m.kw / 0.58).toFixed(1);
    const pingLow = (m.kw / (0.58 * 1.4)).toFixed(1);
    const name = `${m.brandName} ${m.indoorModel}`;
    return {
      faqs: [
        { q: `${name} 適合幾坪？`, a: `這台額定冷房能力 ${m.kw} kW。依本站計算器基準每坪約 0.58 kW、熱源加成上限 40% 換算，一般房間約 ${pingHigh} 坪、頂樓西曬等熱源多的房間約 ${pingLow} 坪。實際需求先用冷氣坪數計算器算，kW 不足不要硬上。` },
        { q: `${name} 一年電費多少？`, a: tco.annualCost != null ? `年耗電量約 ${formatTwd(m.annualKwh!)} 度${m.annualKwhSource === "estimate" ? "（估算）" : "（登錄值）"}，以每度 4.5 元估算，一年電費約 NT$ ${formatTwd(tco.annualCost)}。實際電費看使用時數與電價級距。` : "年耗電量待核實，本站不估算這台的年電費；CSPF 越高越省電，可先看規格表數字比較。" },
        { q: `${name} 有補助和退稅嗎？`, a: tco.subsidy > 0 ? `這台是 1 級能效，汰舊換新補助 NT$ ${formatTwd(tco.subsidy)}（購買與舊機回收須在 2026/12/31 前完成、申請至 2027/01/31，經費用罄可能提前結束），貨物稅退稅 NT$ ${formatTwd(tco.taxRefund)}。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價），補助退稅後淨價約 NT$ ${formatTwd(tco.netPrice)}（含安裝估價口徑見上方總持有成本）。` : `這台能效級數${m.energyGrade ? `第 ${m.energyGrade} 級` : "待核實"}，汰舊換新補助只給 1 級，這台領不到補助；貨物稅退稅${tco.taxRefund > 0 ? `可退 NT$ ${formatTwd(tco.taxRefund)}` : "依級數判定，級數待核實前不宣稱"}。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）。` },
      ],
      similar: AC_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs(a.kw - m.kw) - Math.abs(b.kw - m.kw) || computeTco(a).netPrice - computeTco(b).netPrice)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.indoorModel} · ${s.kw} kW`, price: computeTco(s).netPrice })),
    };
  }
  if (category === "fridge") {
    const m = getFridgeBySlug(slug)!;
    const tco = computeFridgeTco(m);
    const persons = Math.max(1, Math.round((m.liters - 100) / 70));
    const name = `${m.brandName} ${m.model}`;
    return {
      faqs: [
        { q: `${name} 適合幾個人用？`, a: `這台容量 ${m.liters} 公升。依本站冰箱計算器公式（每人約 70 公升＋預留 100 公升）反推，約適合 ${persons} 人左右的家庭，囤貨多再往上抓一級。下單前量門寬與散熱距離。` },
        { q: `${name} 一年電費多少？`, a: tco.yearlyPowerCost != null ? `年耗電量約 ${formatTwd(m.annualKwh!)} 度，以每度 4.5 元估算，一年電費約 NT$ ${formatTwd(tco.yearlyPowerCost)}。冰箱 24 小時運轉，開門次數與環境溫度會影響實際數字。` : "年耗電量待核實，本站不估算這台的年電費。" },
        { q: `${name} 有補助和退稅嗎？`, a: tco.subsidy > 0 ? `這台是 1 級能效，汰舊換新補助 NT$ ${formatTwd(tco.subsidy)}（購買與舊機回收須在 2026/12/31 前完成、申請至 2027/01/31，經費用罄可能提前結束），貨物稅退稅 NT$ ${formatTwd(tco.taxRefund)}。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價），補助退稅後淨價約 NT$ ${formatTwd(tco.netPrice)}。` : `這台能效級數${m.energyGrade ? `第 ${m.energyGrade} 級` : "待核實"}，汰舊換新補助只給 1 級，這台領不到補助；貨物稅退稅${tco.taxRefund > 0 ? `可退 NT$ ${formatTwd(tco.taxRefund)}` : "這台不在退稅級數內"}。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）。` },
      ],
      similar: FRIDGE_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs(a.liters - m.liters) - Math.abs(b.liters - m.liters) || computeFridgeTco(a).netPrice - computeFridgeTco(b).netPrice)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.model} · ${s.liters}L`, price: computeFridgeTco(s).netPrice })),
    };
  }
  if (category === "washer") {
    const m = getWasherBySlug(slug)!;
    const tco = computeWasherTco(m);
    const name = `${m.brandName} ${m.model}`;
    return {
      faqs: [
        { q: `${name} 適合幾個人用？`, a: `這台洗衣容量 ${m.kg} 公斤${m.dryKg ? `、烘衣 ${m.dryKg} 公斤` : ""}，${m.formFactor}。公斤數先對家庭人數與被單量，用洗衣機公斤計算器算需求，容量不足不要硬塞，洗淨與脫水都會打折。` },
        { q: `${name} 一年電費多少？`, a: tco.yearlyPowerCost != null ? `年耗電量約 ${formatTwd(m.annualKwh!)} 度，以每度 4.5 元估算，一年電費約 NT$ ${formatTwd(tco.yearlyPowerCost)}；水費與洗劑另計，實際看洗衣頻率。` : "年耗電量查不到登錄值，本站不估算這台的年電費；洗衣機電費通常不是總花費的大頭，水量與烘衣方式影響更大。" },
        { q: `${name} 有補助和退稅嗎？`, a: `沒有。洗衣機不在住宅家電汰舊換新補助與貨物稅退稅範圍，通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）就是入手基準，安裝條件以通路說明為準。` },
      ],
      similar: WASHER_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs(a.kg - m.kg) - Math.abs(b.kg - m.kg) || computeWasherTco(a).netPrice - computeWasherTco(b).netPrice)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.model} · ${s.kg}kg`, price: computeWasherTco(s).netPrice })),
    };
  }
  if (category === "dehumidifier") {
    const m = getDehumidifierBySlug(slug)!;
    const tco = computeDehumidifierTco(m);
    const name = `${m.brandName} ${m.model}`;
    return {
      faqs: [
        { q: `${name} 適合幾坪？`, a: `這台除濕量 ${m.litersPerDay} 公升/日，適用坪數 ${m.applicablePing}。坪數公式先用除濕機計算器算（坪數×3.3×0.24），潮濕環境取上限，容量不足除濕效果會打折。` },
        { q: `${name} 一年電費多少？`, a: `年耗電量約 ${formatTwd(m.annualKwh)} 度（登錄值），以每度 4.5 元估算，一年電費約 NT$ ${formatTwd(tco.annualCost)}。實際看運轉時數與濕度設定。` },
        { q: `${name} 有補助和退稅嗎？`, a: tco.taxRefund > 0 ? `除濕機沒有汰舊換新 $3,000 補助（只給 1 級冷氣與冰箱），這台新制第 ${m.energyGrade} 級，貨物稅退稅可退 NT$ ${formatTwd(tco.taxRefund)}，購買次日起 6 個月內申請。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價），退稅後淨價約 NT$ ${formatTwd(tco.netPrice)}。` : `除濕機沒有汰舊換新 $3,000 補助；這台新制第 ${m.energyGrade} 級，不在貨物稅退稅級數內，退稅也領不到。通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）。` },
      ],
      similar: DEHUMIDIFIER_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs(a.litersPerDay - m.litersPerDay) - Math.abs(b.litersPerDay - m.litersPerDay) || computeDehumidifierTco(a).netPrice - computeDehumidifierTco(b).netPrice)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.model} · ${s.litersPerDay}L/日`, price: computeDehumidifierTco(s).netPrice })),
    };
  }
  if (category === "air-purifier") {
    const m = getAirPurifierBySlug(slug)!;
    const tco = computeAirPurifierTco(m);
    const name = `${m.brandName} ${m.model}`;
    return {
      faqs: [
        { q: `${name} 適合幾坪？`, a: `適用坪數 ${m.applicablePing}${m.cadr != null ? `，CADR ${m.cadr} m³/h` : "，官方未標示 CADR"}。先用空氣清淨機計算器依坪數與需求情境算建議 CADR 區間，規格不足的機種不列入推薦。` },
        { q: `${name} 一年電費和濾網多少？`, a: `以每日 12 小時假設估算，年耗電約 ${formatTwd(tco.annualKwh)} 度、電費約 NT$ ${formatTwd(tco.annualElecCost)}；濾網年成本${m.filterAnnualCost != null ? `約 NT$ ${formatTwd(m.filterAnnualCost)}` : "查不到售價或週期，本站不估算"}。售價只是入手價，濾網才是長期花費。` },
        { q: `${name} 有補助和退稅嗎？`, a: `沒有。空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍，通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）。` },
      ],
      similar: AIR_PURIFIER_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs((a.cadr ?? 0) - (m.cadr ?? 0)) - Math.abs((b.cadr ?? 0) - (m.cadr ?? 0)) || a.price - b.price)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.model}${s.cadr != null ? ` · CADR ${s.cadr}` : ""}`, price: s.price })),
    };
  }
  if (category === "heater") {
    const m = getHeaterBySlug(slug)!;
    const tco = computeHeaterTco(m);
    const name = `${m.brandName} ${m.model}`;
    return {
      faqs: [
        { q: `${name} 適合幾坪？`, a: `最高 ${m.wattsMax}W，適用坪數 ${m.applicablePing}。本站假設建議瓦數＝坪數×100–150W（台灣沒有官方公式）；陶瓷、碳素是暖人不是暖整間，暖整間看葉片與對流。先用電暖器計算器算。` },
        { q: `${name} 一晚電費多少？`, a: `最高瓦數開滿 1 小時約 ${(m.wattsMax / 1000).toFixed(1)} 度、約 NT$ ${Math.round((m.wattsMax / 1000) * 4.5)} 元；以每日 8 小時、冬季 90 天開滿估算，一季電費約 NT$ ${formatTwd(tco.annualElecCost)}，恆溫降載後實際通常較低。` },
        { q: `${name} 有補助和退稅嗎？`, a: `沒有。電暖器不在住宅家電汰舊換新補助與貨物稅退稅範圍（冷暖空調有、電暖器沒有），通路售價 NT$ ${formatTwd(m.price)}（${m.priceCheckedAt} 查價）。` },
      ],
      similar: HEATER_MODELS.filter((x) => x.slug !== slug)
        .sort((a, b) => Math.abs(a.wattsMax - m.wattsMax) - Math.abs(b.wattsMax - m.wattsMax) || a.price - b.price)
        .slice(0, 3)
        .map((s) => ({ slug: s.slug, label: `${s.brandName} ${s.model} · ${s.wattsMax}W`, price: s.price })),
    };
  }
  return null;
}

function ModelFaqSection({ slug }: { slug: string }) {
  const data = buildModelFaq(slug);
  if (!data) return null;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="border-t border-black/[0.08] pt-8">
        <h2 className="text-[26px] font-bold text-[#111111]">買這台前常問的 3 件事</h2>
        <div className="mt-4 space-y-5">
          {data.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-base font-bold text-[#111111]">{f.q}</h3>
              <p className="mt-1 max-w-[760px] text-base leading-relaxed text-[#444444]">{f.a}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-10 text-lg font-bold text-[#111111]">同級規格相近的也看看</h3>
        <div className="mt-2 divide-y divide-black/[0.08]">
          {data.similar.map((s) => (
            <Link key={s.slug} href={`/models/${s.slug}`} className="flex min-h-[48px] items-center justify-between gap-3 py-3 hover:underline">
              <span className="text-base font-semibold text-[#111111]">{s.label}</span>
              <span className="shrink-0 font-mono text-sm text-[#666666]">NT$ {formatTwd(s.price)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getModelCategory(slug);
  const page =
    category === "ac" ? <AcPage m={getModelBySlug(slug)!} /> :
    category === "fridge" ? <FridgePage m={getFridgeBySlug(slug)!} /> :
    category === "washer" ? <WasherPage m={getWasherBySlug(slug)!} /> :
    category === "dehumidifier" ? <DehumidifierPage m={getDehumidifierBySlug(slug)!} /> :
    category === "air-purifier" ? <AirPurifierPage m={getAirPurifierBySlug(slug)!} /> :
    category === "heater" ? <HeaterPage m={getHeaterBySlug(slug)!} /> : null;
  if (page) return (<>{page}<ModelFaqSection slug={slug} /></>);
  notFound();
}
