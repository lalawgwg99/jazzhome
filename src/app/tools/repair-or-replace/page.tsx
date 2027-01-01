import Link from "next/link";
import { RepairOrReplace } from "@/components/tools/RepairOrReplace";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "家電修還是換決策器：維修費與使用年限一起算",
  description:
    "輸入家電種類、已使用年數、維修報價與同級新機價格，用維修費占比與參考使用年限算出傾向維修、兩者皆可或傾向更換。年限為一般經驗參考，價格以實際報價為準。",
  path: "/tools/repair-or-replace",
  keywords: ["家電維修還是換新", "冷氣修還是換", "冰箱維修費用", "家電使用年限", "維修費划算嗎"],
});

export default function RepairOrReplacePage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "修還是換決策器", path: "/tools/repair-or-replace" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: getToolBySlug("repair-or-replace")!.name,
            description: getToolBySlug("repair-or-replace")!.description,
            path: "/tools/repair-or-replace",
          }),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#666666]">
          <Link href="/" className="hover:text-[#8C6438] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#8C6438] transition-colors">
            計算器
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">修還是換決策器</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <h1 className="font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            家電修還是換決策器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            家電壞了先別急著換新的。把用了幾年、修理要多少錢、新機多少錢填進去，看這次修理划不划算。經驗抓法：維修費接近新機價 7 成，通常傾向換新；還在保固內先修。決定換新之後，新機價格可以到
            <Link href="/models" className="font-semibold text-[#8C6438] underline">
              型號庫
            </Link>
            逐台比；冷氣和冰箱換 1–2 級新機還有貨物稅退稅可以扣（汰舊換新補助購買已截止，2026/12/31 前買好並回收的
            <Link href="/subsidy-2026" className="font-semibold text-[#8C6438] underline">
              申請至 2027/1/31
            </Link>
            ）。
          </p>
        </div>

        <div className="mt-8">
          <RepairOrReplace />
        </div>

        <ToolFooterNav currentSlug="repair-or-replace" />
      </div>
    </>
  );
}
