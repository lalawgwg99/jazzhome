import Link from "next/link";
import {
  AC_MODELS,
  AIR_PURIFIER_MODELS,
  DEHUMIDIFIER_MODELS,
  FRIDGE_MODELS,
  WASHER_MODELS,
  computeTco,
  computeAirPurifierTco,
  computeDehumidifierTco,
  computeFridgeTco,
  computeWasherTco,
  MODEL_TIER_LABEL,
  type ModelTier,
} from "@/lib/models";
import { formatTwd } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export const metadata = buildMetadata({
  title: "型號庫：冷氣、冰箱、洗衣機、除濕機、空氣清淨機價格與總持有成本",
  description:
    "70 台主力型號（冷氣 30、冰箱 12、洗衣機 12、除濕機 8、空氣清淨機 8）：規格對能源署登錄與原廠標示、通路售價逐台查價、補助退稅後淨價與總持有成本一次算清，先算再買。",
  path: "/models",
  keywords: ["冷氣型號", "冰箱型號", "洗衣機型號", "除濕機型號", "空氣清淨機型號", "家電補助", "總持有成本"],
});

const TIER_ORDER: ModelTier[] = ["entry", "main", "flagship"];

function groupByBrand<T extends { brandName: string; tier: ModelTier }>(models: T[]) {
  const brands: { name: string; models: T[] }[] = [];
  for (const m of models) {
    const g = brands.find((b) => b.name === m.brandName);
    if (g) g.models.push(m);
    else brands.push({ name: m.brandName, models: [m] });
  }
  for (const g of brands) {
    g.models.sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier));
  }
  return brands;
}

function ModelRow({
  slug,
  tier,
  title,
  sub,
  netPrice,
  netLabel,
}: {
  slug: string;
  tier: ModelTier;
  title: string;
  sub: string;
  netPrice: number;
  netLabel: string;
}) {
  return (
    <Link
      href={`/models/${slug}`}
      className="group flex min-h-[56px] flex-wrap items-center gap-x-4 gap-y-1 py-4"
    >
      <span className="w-14 shrink-0 font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
        {MODEL_TIER_LABEL[tier]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base font-bold text-[#111111] group-hover:underline">{title}</span>
        <span className="block text-sm text-[#666666]">{sub}</span>
      </span>
      <span className="text-right">
        <span className="block font-mono text-lg font-bold text-[#111111]">NT$ {formatTwd(netPrice)}</span>
        <span className="block text-xs text-[#666666]">{netLabel}</span>
      </span>
    </Link>
  );
}

export default function ModelsIndexPage() {
  const acBrands = groupByBrand(AC_MODELS);
  const fridgeBrands = groupByBrand(FRIDGE_MODELS);
  const washerBrands = groupByBrand(WASHER_MODELS);
  const dehumidifierBrands = groupByBrand(DEHUMIDIFIER_MODELS);
  const airPurifierBrands = groupByBrand(AIR_PURIFIER_MODELS);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 規格對能源署登錄 · 售價逐台查價
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        型號庫：先算總持有成本，再決定買哪台
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#444444]">
        冷氣 30 台、冰箱 12 台、洗衣機 12 台、除濕機 8 台、空氣清淨機 8 台，共 70 台現行主力型號。每台規格以經濟部能源署登錄或原廠型錄為準，售價逐台開通路商品頁查價，淨價把補助與退稅都算進去（洗衣機與空氣清淨機無補助退稅、除濕機只有貨物稅退稅無汰舊換新補助，頁面明講）。還沒算規格的，先用
        <Link href="/tools" className="font-semibold text-[#8C6438] underline">
          選購計算器
        </Link>
        算出你需要的規格再回來挑。
      </p>

      <h2 className="mt-14 text-[28px] font-bold text-[#111111]">冷氣 · 30 台</h2>
      {acBrands.map((g) => (
        <section key={g.name} className="mt-8 border-t border-black/[0.08] pt-6">
          <h3 className="text-[22px] font-bold text-[#111111]">{g.name}</h3>
          <div className="mt-1 divide-y divide-black/[0.08]">
            {g.models.map((m) => (
              <ModelRow
                key={m.slug}
                slug={m.slug}
                tier={m.tier}
                title={`${m.series} ${m.indoorModel}`}
                sub={`${m.kw} kW · CSPF ${m.cspf ?? "待核實"}${m.energyGrade ? ` · ${m.energyGrade} 級` : " · 級數待核實"} · ${m.channel.name}`}
                netPrice={computeTco(m).netPrice}
                netLabel="補助後淨價"
              />
            ))}
          </div>
        </section>
      ))}

      <h2 className="mt-16 text-[28px] font-bold text-[#111111]">冰箱 · 12 台</h2>
      {fridgeBrands.map((g) => (
        <section key={g.name} className="mt-8 border-t border-black/[0.08] pt-6">
          <h3 className="text-[22px] font-bold text-[#111111]">{g.name}</h3>
          <div className="mt-1 divide-y divide-black/[0.08]">
            {g.models.map((m) => (
              <ModelRow
                key={m.slug}
                slug={m.slug}
                tier={m.tier}
                title={`${m.series} ${m.model}`}
                sub={`${m.liters}L · ${m.doorType}${m.energyGrade ? ` · ${m.energyGrade} 級` : " · 級數待核實"} · ${m.channel.name}`}
                netPrice={computeFridgeTco(m).netPrice}
                netLabel="補助後淨價"
              />
            ))}
          </div>
        </section>
      ))}

      <h2 className="mt-16 text-[28px] font-bold text-[#111111]">洗衣機 · 12 台</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#666666]">
        台灣洗衣機沒有 1–5 級能源分級，以省水標章與節能標章呈現；洗衣機不在政府補助與退稅範圍，價格為入手總價。
      </p>
      {washerBrands.map((g) => (
        <section key={g.name} className="mt-8 border-t border-black/[0.08] pt-6">
          <h3 className="text-[22px] font-bold text-[#111111]">{g.name}</h3>
          <div className="mt-1 divide-y divide-black/[0.08]">
            {g.models.map((m) => (
              <ModelRow
                key={m.slug}
                slug={m.slug}
                tier={m.tier}
                title={`${m.series} ${m.model}`}
                sub={`${m.kg}kg · ${m.formFactor}${m.dryKg ? ` · 洗脫烘 ${m.dryKg}kg` : ""} · ${m.waterLabel} · ${m.channel.name}`}
                netPrice={computeWasherTco(m).netPrice}
                netLabel="入手總價"
              />
            ))}
          </div>
        </section>
      ))}

      <h2 className="mt-16 text-[28px] font-bold text-[#111111]">除濕機 · 8 台</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#666666]">
        除濕機沒有住宅家電汰舊換新 $3,000 補助（該補助只涵蓋 1 級冷氣與冰箱），只有 1–2 級新機可申請貨物稅退稅 $500–$1,200；2026 新制分級下，舊制 1 級可能只剩 3 級、退稅歸零，買前先看等級是新制還是舊制。
      </p>
      {dehumidifierBrands.map((g) => (
        <section key={g.name} className="mt-8 border-t border-black/[0.08] pt-6">
          <h3 className="text-[22px] font-bold text-[#111111]">{g.name}</h3>
          <div className="mt-1 divide-y divide-black/[0.08]">
            {g.models.map((m) => (
              <ModelRow
                key={m.slug}
                slug={m.slug}
                tier={m.tier}
                title={`${m.series} ${m.model}`}
                sub={`${m.litersPerDay}L/日 · EF ${m.ef} · 新制 ${m.energyGrade} 級 · ${m.channel.name}`}
                netPrice={computeDehumidifierTco(m).netPrice}
                netLabel="退稅後淨價"
              />
            ))}
          </div>
        </section>
      ))}

      <h2 className="mt-16 text-[28px] font-bold text-[#111111]">空氣清淨機 · 8 台</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#666666]">
        空氣清淨機不在住宅家電汰舊換新補助與貨物稅退稅範圍，價格為 5 年總持有成本（售價＋濾網年成本＋年電費）；濾網年成本查不到的機種只列售價並註明。台灣法定指標為 CASR（CNS 16098），CADR 為品牌標示值，兩者測試方法不同。
      </p>
      {airPurifierBrands.map((g) => (
        <section key={g.name} className="mt-8 border-t border-black/[0.08] pt-6">
          <h3 className="text-[22px] font-bold text-[#111111]">{g.name}</h3>
          <div className="mt-1 divide-y divide-black/[0.08]">
            {g.models.map((m) => {
              const tco = computeAirPurifierTco(m);
              return (
                <ModelRow
                  key={m.slug}
                  slug={m.slug}
                  tier={m.tier}
                  title={`${m.series} ${m.model}`}
                  sub={`${m.cadr != null ? `CADR ${m.cadr} m³/h` : "官方未標示 CADR"}${m.casr != null ? ` · CASR ${m.casr} cmm` : ""} · ${m.channel.name}`}
                  netPrice={tco.fiveYearCost ?? tco.price}
                  netLabel={tco.fiveYearCost != null ? "5 年總持有成本" : "售價（濾網成本待核實）"}
                />
              );
            })}
          </div>
        </section>
      ))}

      <AffiliateDisclosure className="mt-12" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        售價為各型號頁標示之查價日通路價（含安裝與否逐台標明），實際以通路頁面為準；補助與退稅須符合當期辦法，不保證領得到。
      </p>
    </main>
  );
}
