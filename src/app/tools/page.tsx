import Link from "next/link";
import { tools } from "@/lib/tools";
import { JsonLd } from "@/components/JsonLd";
import {
  AcIcon,
  RefrigeratorIcon,
  WasherIcon,
  TvIcon,
  ChecklistIcon,
  BoutiqueIcon,
} from "@/components/Icons";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SCRAP_SUBSIDY } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "家電計算器：買之前先算一遍",
  description:
    "冷氣幾坪買多大、安裝會多收多少、冰箱幾公升、洗衣機幾公斤、電視幾吋，填數字就出結果，不用登入。",
  path: "/tools",
  keywords: ["家電計算器", "冷氣坪數計算", "電視距離計算", "冰箱容量試算", "洗衣機公斤數", "施工檢核表"],
});

export default function ToolsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "選購計算器", path: "/tools" },
  ]);

  const toolIcons: Record<string, string> = {
    "ac-calculator": "/images/categories/air-conditioner.webp",
    "ac-install-checklist": "/images/categories/air-conditioner.webp",
    "ac-brand-matrix": "/images/categories/air-conditioner.webp",
    "refrigerator-calculator": "/images/categories/refrigerator.webp",
    "washing-machine-calculator": "/images/categories/washing-machine.webp",
    "tv-distance": "/images/categories/tv.webp",
    "dehumidifier-calculator": "/images/categories/dehumidifier.webp",
    "air-purifier-calculator": "/images/categories/air-purifier.webp",
  };

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Header Banner */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 font-mono text-sm text-[#666666]">
            <Link href="/" className="hover:text-[#111111] transition-colors">
              首頁
            </Link>
            <span>/</span>
            <span className="text-[#111111] font-semibold">計算器</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <h1 className=" font-serif text-[32px] font-bold leading-[1.3] text-[#111111] sm:text-[40px]">
              買家電前，先算一遍
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              挑一支，填你家的數字。
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#666666]">
              汰舊換新補助購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}、申請至 {SCRAP_SUBSIDY.applyDeadline}，{SCRAP_SUBSIDY.quotaNote}，詳見{" "}
              <a href={SCRAP_SUBSIDY.officialUrl} target="_blank" rel="noreferrer" className="font-semibold text-[#8C6438] underline">{SCRAP_SUBSIDY.officialName}補助官網</a>。
            </p>
          </div>
        </div>
      </section>

      {/* Tools Index — numbered rows */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-x-12 border-t border-black/[0.08] lg:grid-cols-2">
          {tools.filter((tool) => !tool.slug.endsWith("-check")).map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex items-start gap-4 border-b border-black/[0.06] py-6"
            >
              <div className="min-w-0 flex-1">
                <h2 className="flex items-center gap-2.5 text-lg font-bold text-[#111111] transition-colors group-hover:text-[#8C6438]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={toolIcons[tool.slug] ?? "/images/categories/air-conditioner.webp"}
                    alt=""
                    width={640}
                    height={640}
                    className="h-11 w-11 shrink-0 rounded-md object-cover transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <span>{tool.name}</span>
                </h2>
                <p className="mt-1.5 text-base leading-[1.7] text-[#555555]">
                  {tool.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-14" aria-label="家電故障自我檢測">
          <h2 className="font-serif text-[26px] font-bold text-[#111111]">家電壞了？叫師傅之前先自己查</h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#555555]">
            11 條症狀檢測，查完給一頁摘要複製傳師傅。
            <Link href="/tools/appliance-check" className="font-semibold text-[#8C6438] underline">
              挑症狀
            </Link>
          </p>
          <div className="mt-4 grid gap-x-12 border-t border-black/[0.08] lg:grid-cols-2">
            {tools
              .filter((tool) => tool.slug.endsWith("-check") && tool.slug !== "appliance-check")
              .map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-black/[0.06] py-4"
                >
                  <span className="min-w-0">
                    <span className="block text-base font-bold text-[#111111] transition-colors group-hover:text-[#8C6438]">
                      {tool.name}
                    </span>
                    <span className="block text-sm text-[#666666]">{tool.summary}</span>
                  </span>
                  
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
