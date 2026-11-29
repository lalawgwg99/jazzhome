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
import { SCRAP_SUBSIDY, SITE_VERIFICATION } from "@/lib/site-data";

export const metadata = buildMetadata({
  title: "家電選購與施工評估計算器手帳",
  description:
    "冷氣坪數噸數試算、10大施工檢核表、電視觀看距離、冰箱容量公升數、洗衣機公斤數選型決策器。免登入，解決選購家電不知怎麼挑的焦慮。",
  path: "/tools",
  keywords: ["家電計算器", "冷氣坪數計算", "電視距離計算", "冰箱容量試算", "洗衣機公斤數", "施工檢核表"],
});

export default function ToolsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "選購計算器", path: "/tools" },
  ]);

  const toolIcons: Record<string, React.ReactNode> = {
    "ac-calculator": <AcIcon size={28} className="text-[#A67C52]" />,
    "ac-install-checklist": <ChecklistIcon size={28} className="text-[#A67C52]" />,
    "ac-brand-matrix": <BoutiqueIcon size={28} className="text-[#A67C52]" />,
    "refrigerator-calculator": <RefrigeratorIcon size={28} className="text-[#A67C52]" />,
    "washing-machine-calculator": <WasherIcon size={28} className="text-[#A67C52]" />,
    "tv-distance": <TvIcon size={28} className="text-[#A67C52]" />,
  };

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Header Banner */}
      <section className="border-b border-black/[0.08] bg-[#FAF9F8] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 font-mono text-sm text-[#777777]">
            <Link href="/" className="hover:text-[#111111] transition-colors">
              首頁
            </Link>
            <span>/</span>
            <span className="text-[#111111] font-semibold">選購計算器總覽</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8C6438] bg-[#F7F3EE] px-3 py-1 rounded-full border border-[#A67C52]/30 shadow-2xs">
              <span>✦</span>
              <span className="font-semibold">2026 全站選購計算器</span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              家電選購與施工評估計算器
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              買家電，先算清楚。先用計算器精準試算規格與 2026 政府節能補助，再用檢核表核對安裝加價行情，把預算精準花在刀口上。
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#777777]">
              資料更新 {SITE_VERIFICATION.lastVerifiedDate}。汰舊換新補助購買期限至 {SCRAP_SUBSIDY.purchaseDeadline}、申請至 {SCRAP_SUBSIDY.applyDeadline}，{SCRAP_SUBSIDY.quotaNote}，詳見{" "}
              <a href={SCRAP_SUBSIDY.officialUrl} target="_blank" rel="noreferrer" className="font-semibold text-[#8C6438] underline">{SCRAP_SUBSIDY.officialName}補助官網</a>。
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, idx) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="skm-card group flex flex-col justify-between p-6 bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FAF9F8] border border-black/[0.06] shadow-2xs group-hover:border-[#A67C52]/40 transition-colors">
                    {toolIcons[tool.slug] || <AcIcon size={28} className="text-[#A67C52]" />}
                  </div>
                  <span className="font-mono text-xs text-[#777777]">
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-bold tracking-wide text-[#111111] group-hover:text-[#A67C52] transition-colors">
                  {tool.name}
                </h2>

                <p className="mt-2 text-base leading-relaxed text-[#555555]">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end border-t border-black/[0.05] pt-3.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FAF9F8] px-3.5 py-2 text-sm font-bold text-[#111111] border border-black/[0.08] group-hover:border-[#A67C52]/60 group-hover:text-[#A67C52] transition-colors">
                  <span>開啟試算</span>
                  <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
