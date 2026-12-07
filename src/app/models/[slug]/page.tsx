import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AC_MODELS,
  computeTco,
  getModelBySlug,
  MODEL_TIER_LABEL,
} from "@/lib/models";
import { AC_BRANDS } from "@/lib/brands";
import { formatTwd } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { TcoBlock } from "@/components/models/TcoBlock";
import { BuyButton } from "@/components/models/BuyButton";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function generateStaticParams() {
  return AC_MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = getModelBySlug(slug);
  if (!m) return {};
  const tco = computeTco(m);
  return buildMetadata({
    title: `${m.brandName} ${m.indoorModel} 價格、補助與總持有成本`,
    description: `${m.brandName}${m.series} ${m.indoorModel}/${m.outdoorModel}：${m.kw}kW、CSPF ${m.cspf ?? "待核實"}、${m.energyGrade ? `${m.energyGrade} 級能效` : "級數待核實"}。通路售價 NT$ ${formatTwd(m.price)}，補助退稅後淨價 NT$ ${formatTwd(tco.netPrice)}，年電費與 10 年總持有成本一次算清。`,
    path: `/models/${m.slug}`,
    keywords: [
      `${m.indoorModel} 價格`,
      `${m.brandName}${m.series} 評價`,
      `${m.indoorModel} 補助`,
      `${m.kw}kW 冷氣推薦`,
    ],
  });
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-black/[0.08] py-3 last:border-b-0">
      <span className="text-sm text-[#666666]">{label}</span>
      <span className="text-right font-mono text-base font-semibold text-[#111111]">{value}</span>
    </div>
  );
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = getModelBySlug(slug);
  if (!m) notFound();
  const tco = computeTco(m);
  const brand = AC_BRANDS.find((b) => b.id === m.brandId);
  const siblings = AC_MODELS.filter((x) => x.brandId === m.brandId && x.slug !== m.slug);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${m.brandName} ${m.series} ${m.indoorModel}/${m.outdoorModel} 變頻冷暖分離式冷氣`,
    description: `${m.kw}kW、CSPF ${m.cspf ?? "待核實"}、${m.energyGrade ? `能源效率第 ${m.energyGrade} 級` : "能效級數待核實"}`,
    brand: { "@type": "Brand", name: m.brandName },
    offers: {
      "@type": "Offer",
      priceCurrency: "TWD",
      price: m.price,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/models/${m.slug}`,
    },
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · {m.brandName} · {MODEL_TIER_LABEL[m.tier]}帶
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
              <p className="font-mono text-[44px] font-bold leading-none text-[#111111]">
                NT$ {formatTwd(tco.netPrice)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">CSPF</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">
                {m.cspf ?? "待核實"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6438]">冷房能力</p>
              <p className="font-mono text-[28px] font-bold leading-none text-[#111111]">
                {m.kw} kW
              </p>
            </div>
          </div>

          <div className="mt-8">
            <SpecRow label="能源效率級數" value={m.energyGrade ? `第 ${m.energyGrade} 級` : "待核實"} />
            <SpecRow
              label="CSPF"
              value={m.cspf != null ? `${m.cspf}${m.cspfVerified ? "" : "（待明細複核）"}` : "待核實"}
            />
            <SpecRow label="額定冷房能力" value={`${m.kw} kW`} />
            {m.heatingKw ? <SpecRow label="額定暖房能力" value={`${m.heatingKw} kW`} /> : null}
            <SpecRow
              label="年耗電量"
              value={
                m.annualKwh != null
                  ? `約 ${formatTwd(m.annualKwh)} 度${m.annualKwhSource === "estimate" ? "（估算）" : ""}`
                  : "待核實"
              }
            />
            {brand ? (
              <SpecRow
                label="保固"
                value={`壓縮機 ${brand.warranty.compressor} · 全機 ${brand.warranty.allParts}`}
              />
            ) : null}
            <SpecRow label="查價通路" value={`${m.channel.name} · ${m.priceCheckedAt} 查價`} />
          </div>
          {m.gradeNote ? (
            <p className="mt-3 text-sm leading-relaxed text-[#7C2D12]">{m.gradeNote}</p>
          ) : null}
          {m.priceNote ? (
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">價格備註：{m.priceNote}</p>
          ) : null}

          <h2 className="mt-10 text-[26px] font-bold text-[#111111]">優缺點講白</h2>
          <div className="mt-3 space-y-2">
            {m.pros.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[#333333]">
                <span className="font-bold text-[#8C6438]">＋ </span>
                {p}
              </p>
            ))}
            {m.cons.map((c) => (
              <p key={c} className="text-base leading-relaxed text-[#7C2D12]">
                <span className="font-bold">− </span>
                {c}
              </p>
            ))}
          </div>
          <p className="mt-4 text-base leading-relaxed text-[#333333]">
            <strong className="text-[#111111]">適合誰：</strong>
            {m.bestFor}
          </p>
          {brand ? (
            <p className="mt-3 text-sm leading-relaxed text-[#666666]">
              保固細節：{brand.warranty.note}
            </p>
          ) : null}
        </div>

        <div>
          <TcoBlock model={m} />
          <div className="mt-6">
            <BuyButton
              modelSlug={m.slug}
              modelName={`${m.brandName} ${m.indoorModel}`}
              platform={m.channel.platform}
              channelName={m.channel.name}
              rawUrl={m.channel.url}
              price={m.price}
              source="model-page"
            />
            <AffiliateDisclosure className="mt-3" />
          </div>

          <div className="mt-10 border-t border-black/[0.08] pt-6">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
              還沒算坪數？
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#444444]">
              先用
              <Link href="/tools/ac-calculator" className="font-semibold text-[#8C6438] underline">
                冷氣坪數計算器
              </Link>
              算出你的房間需要幾 kW，kW 不足的機種本站不推；安裝加價再用
              <Link href="/tools/ac-install-checklist" className="font-semibold text-[#8C6438] underline">
                安裝檢核表
              </Link>
              對一遍。
            </p>
          </div>

          {siblings.length > 0 ? (
            <div className="mt-10 border-t border-black/[0.08] pt-6">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
                同品牌其他價位帶
              </p>
              <div className="mt-2 divide-y divide-black/[0.08]">
                {siblings.map((s) => {
                  const st = computeTco(s);
                  return (
                    <Link
                      key={s.slug}
                      href={`/models/${s.slug}`}
                      className="flex min-h-[48px] items-center justify-between gap-3 py-3 hover:underline"
                    >
                      <span className="text-base font-semibold text-[#111111]">
                        {MODEL_TIER_LABEL[s.tier]} · {s.series} {s.indoorModel}
                      </span>
                      <span className="font-mono text-sm text-[#666666]">
                        NT$ {formatTwd(st.netPrice)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <p className="mt-12 border-t border-black/[0.08] pt-4 text-xs leading-relaxed text-[#8E8E93]">
        來源：{m.sources}。規格以能源署登錄與原廠型錄為準，售價為查價日通路價，實際以通路頁面與商品保證書為準。
      </p>
    </main>
  );
}
