import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { SELF_CHECKS } from "@/lib/self-checks";

export const metadata = buildMetadata({
  title: "家電故障自我檢測：叫師傅之前先自己查",
  description:
    "冷氣不冷、冰箱不冷、洗衣機不排水、電視黑屏，11 條症狀檢測：安全停手先問，自己能查的查完，分出自己處理、先觀察、停手叫師傅，產生一頁摘要傳給師傅。不登入、不存資料。",
  path: "/tools/appliance-check",
  keywords: ["家電故障", "家電壞了怎麼辦", "冷氣不冷", "冰箱不冷", "洗衣機不排水", "電視黑屏"],
});

const GROUPS: { label: string; slugs: string[] }[] = [
  { label: "冷氣", slugs: ["ac-not-cooling-check", "ac-dripping-check", "ac-not-running-check"] },
  {
    label: "冰箱",
    slugs: ["refrigerator-not-cold-check", "refrigerator-both-not-cold-check", "refrigerator-always-running-check"],
  },
  {
    label: "洗衣機",
    slugs: ["washer-not-draining-check", "washer-not-spinning-check", "washer-water-inlet-check"],
  },
  { label: "電視", slugs: ["tv-sound-no-picture-check", "tv-hdmi-no-signal-check"] },
];

export default function ApplianceCheckPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "家電故障自我檢測", path: "/tools/appliance-check" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: "家電故障自我檢測",
            description: "11 條家電症狀檢測，安全停手先問，綠黃紅分級，一頁摘要傳師傅。",
            path: "/tools/appliance-check",
          }),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">計算器</Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">家電故障自我檢測</span>
        </nav>

        <div className="mt-4 max-w-3xl">
          <h1 className="font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            家電壞了，叫師傅之前先自己查
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#555555]">
            挑你家的症狀，3 分鐘查完自己能查的：先確認安全，再一步步查設定、濾網、管線和線材，
            最後分出自己處理、先觀察、停手叫師傅，並給一頁摘要，複製就能傳給師傅。
            不登入、不存資料，只教說明書允許使用者操作的事。
          </p>
          <p className="mt-3 bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
            安全先講：有焦味、冒煙、跳電、漏電感、大量漏水或瓦斯味，先停手不要再開機，
            不要繼續填，也不要反覆重啟。聞到瓦斯味先離開現場，不要開關任何電器。
          </p>
        </div>

        {GROUPS.map((g) => (
          <section key={g.label} className="mt-12" aria-label={`${g.label}檢測`}>
            <h2 className="font-serif text-[26px] font-bold text-[#111111]">{g.label}</h2>
            <div className="mt-2 grid gap-x-12 border-t border-black/[0.08] lg:grid-cols-2">
              {g.slugs.map((slug) => {
                const check = SELF_CHECKS.find((c) => c.slug === slug)!;
                return (
                  <Link
                    key={slug}
                    href={`/tools/${slug}`}
                    className="group flex min-h-[44px] items-start gap-4 border-b border-black/[0.06] py-5"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-[#111111] transition-colors group-hover:text-[#A67C52]">
                        {check.title}
                      </h3>
                      <p className="mt-1 text-base leading-[1.7] text-[#555555]">
                        {check.steps.length} 步自己查，綠黃紅分級＋摘要傳師傅
                      </p>
                      <p className="mt-1.5 text-base font-bold text-[#8C6438]">開始檢測 →</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        <p className="mt-12 max-w-3xl text-base leading-relaxed text-[#555555]">
          查完師傅報價不低，先用
          <Link href="/tools/repair-or-replace" className="font-semibold text-[#8C6438] underline">
            修還是換決策器
          </Link>
          算划不划算；要換新機，型號庫 78 台有售價和補助後淨價。
          這是分流工具，不能遠端確診壞哪個零件，步驟依據品牌官方說明書與 FAQ。
        </p>

        <ToolFooterNav currentSlug="appliance-check" />
      </div>
    </>
  );
}
