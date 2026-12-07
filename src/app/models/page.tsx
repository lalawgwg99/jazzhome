import Link from "next/link";
import { AC_MODELS, computeTco, MODEL_TIER_LABEL, type ModelTier } from "@/lib/models";
import { AC_BRANDS } from "@/lib/brands";
import { formatTwd } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export const metadata = buildMetadata({
  title: "冷氣型號庫：30 台主力型號價格、補助與總持有成本",
  description:
    "10 大品牌 × 3 價位帶共 30 台現行主力冷氣型號：CSPF 與能效級數對能源署登錄、通路售價逐台查價、補助退稅後淨價與 10 年總持有成本一次算清。",
  path: "/models",
  keywords: ["冷氣型號", "冷氣價格", "冷氣補助", "CSPF", "總持有成本"],
});

const TIER_ORDER: ModelTier[] = ["entry", "main", "flagship"];

export default function ModelsIndexPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        型號庫 · 規格對能源署登錄 · 售價逐台查價
      </p>
      <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
        冷氣型號庫：先算總持有成本，再決定買哪台
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#444444]">
        10 大品牌 × 3 價位帶共 30 台現行主力型號。每台的 CSPF 與級數以經濟部能源署登錄為準，售價逐台開通路商品頁查價，淨價把汰舊換新補助與貨物稅退稅都算進去。還沒算坪數的，先用
        <Link href="/tools/ac-calculator" className="font-semibold text-[#8C6438] underline">
          冷氣坪數計算器
        </Link>
        算出 kW 再回來挑。
      </p>

      {AC_BRANDS.map((brand) => {
        const models = AC_MODELS.filter((m) => m.brandId === brand.id).sort(
          (a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier),
        );
        if (models.length === 0) return null;
        return (
          <section key={brand.id} className="mt-12 border-t border-black/[0.08] pt-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-[26px] font-bold text-[#111111]">{brand.name}</h2>
              <span className="text-sm text-[#666666]">{brand.chineseName} · {brand.tierLabel}</span>
            </div>
            <div className="mt-2 divide-y divide-black/[0.08]">
              {models.map((m) => {
                const tco = computeTco(m);
                return (
                  <Link
                    key={m.slug}
                    href={`/models/${m.slug}`}
                    className="group flex min-h-[56px] flex-wrap items-center gap-x-4 gap-y-1 py-4"
                  >
                    <span className="w-14 shrink-0 font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6438]">
                      {MODEL_TIER_LABEL[m.tier]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-bold text-[#111111] group-hover:underline">
                        {m.series} {m.indoorModel}
                      </span>
                      <span className="block text-sm text-[#666666]">
                        {m.kw} kW · CSPF {m.cspf ?? "待核實"}
                        {m.energyGrade ? ` · ${m.energyGrade} 級` : " · 級數待核實"} · {m.channel.name}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block font-mono text-lg font-bold text-[#111111]">
                        NT$ {formatTwd(tco.netPrice)}
                      </span>
                      <span className="block text-xs text-[#666666]">補助後淨價</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <AffiliateDisclosure className="mt-12" />
      <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
        售價為各型號頁標示之查價日通路價（含安裝與否逐台標明），實際以通路頁面為準；補助與退稅須符合當期辦法，不保證領得到。
      </p>
    </main>
  );
}
