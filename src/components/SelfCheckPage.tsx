import Link from "next/link";
import { SelfCheckFlow } from "@/components/tools/SelfCheckFlow";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import {
  buildMetadata,
  buildBreadcrumbJsonLd,
  buildWebApplicationJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";
import { getSelfCheck } from "@/lib/self-checks";

export function selfCheckMetadata(slug: string) {
  const check = getSelfCheck(slug)!;
  return buildMetadata({
    title: check.metaTitle,
    description: check.description,
    path: `/tools/${slug}`,
    keywords: check.keywords,
  });
}

export function SelfCheckPage({ slug }: { slug: string }) {
  const check = getSelfCheck(slug)!;
  const tool = getToolBySlug(slug)!;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "家電故障自我檢測", path: "/tools/appliance-check" },
    { name: check.title, path: `/tools/${slug}` },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: tool.name,
            description: tool.description,
            path: `/tools/${slug}`,
          }),
          buildFaqJsonLd(check.faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">計算器</Link>
          <span>/</span>
          <Link href="/tools/appliance-check" className="hover:text-[#A67C52] transition-colors">
            家電故障自我檢測
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">{check.title}</span>
        </nav>

        <div className="mt-4 max-w-3xl">
          <h1 className="font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            {check.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#555555]">{check.lead}</p>
          <p className="mt-3 bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
            安全先講：有焦味、冒煙、跳電、漏電感、大量漏水或瓦斯味，先停手不要再開機，
            不要繼續填，也不要反覆重啟。
          </p>
        </div>

        <div className="mt-10">
          <SelfCheckFlow check={check} />
        </div>

        <section className="mt-14 max-w-3xl" aria-label="常見問題">
          <h2 className="font-serif text-[26px] font-bold text-[#111111]">常見問題</h2>
          {check.faqs.map((f) => (
            <div key={f.q} className="border-t border-black/[0.06] py-4">
              <h3 className="text-base font-bold text-[#111111]">{f.q}</h3>
              <p className="mt-1 text-base leading-relaxed text-[#555555]">{f.a}</p>
            </div>
          ))}
          <p className="mt-4 text-base leading-relaxed text-[#555555]">
            其他症狀先看
            <Link href="/tools/appliance-check" className="font-semibold text-[#8C6438] underline">
              家電故障自我檢測總入口
            </Link>
            ；修理費報出來後，用
            <Link href="/tools/repair-or-replace" className="font-semibold text-[#8C6438] underline">
              修還是換決策器
            </Link>
            算划不划算
            {check.relatedLinks.map((l) => (
              <span key={l.href}>
                ；<Link href={l.href} className="font-semibold text-[#8C6438] underline">{l.label}</Link>
              </span>
            ))}
            。
          </p>
        </section>

        <ToolFooterNav currentSlug={slug} />
      </div>
    </>
  );
}
