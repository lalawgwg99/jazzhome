import Link from "next/link";
import { RepairOrReplace } from "@/components/tools/RepairOrReplace";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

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
    { name: "選購計算器總覽", path: "/tools" },
    { name: "修還是換決策器", path: "/tools/repair-or-replace" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">
            選購計算器總覽
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">修還是換決策器</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          <h1 className="font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            家電修還是換決策器
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#555555]">
            家電故障時，把已使用年數、維修報價和同級新機價格放在一起算，看看這次維修大概划不划算。結果是參考，實際狀況仍以你的使用情形與報價為準。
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
