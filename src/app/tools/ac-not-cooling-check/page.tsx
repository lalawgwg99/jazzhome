import Link from "next/link";
import { AcNotCoolingCheck } from "@/components/tools/AcNotCoolingCheck";
import { JsonLd } from "@/components/JsonLd";
import { ToolFooterNav } from "@/components/ToolFooterNav";
import {
  buildMetadata,
  buildBreadcrumbJsonLd,
  buildWebApplicationJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "冷氣有風不冷怎麼辦：3 分鐘自己先查",
  description:
    "冷氣有風卻不冷，先別急著叫修。安全停手先問，再查模式溫度、濾網、室外機遮擋與運轉，分出自己處理、先觀察、停手叫師傅，並產生一頁摘要複製傳給師傅。不登入、不存資料。",
  path: "/tools/ac-not-cooling-check",
  keywords: ["冷氣有風不冷", "冷氣不冷怎麼辦", "冷氣吹常溫風", "冷氣不冷自己查", "冷氣故障排除"],
});

const FAQS = [
  {
    q: "冷氣有風不冷，最常見的原因是什麼？",
    a: "先查自己能處理的：模式切到送風或除濕、設定溫度高於室溫、濾網塞住、室外機周圍被擋。這些都正常還是不冷，問題多半在冷媒、壓縮機或感測零件，要師傅現場檢測，不要自己補冷媒。",
  },
  {
    q: "什麼狀況要立刻停機，不要再開？",
    a: "焦味、冒煙、跳電、漏電感、大量漏水，任一出現就先關機斷電，聯絡購買商店或品牌服務站；聞到瓦斯味不要開關任何電器，先離開現場再聯絡瓦斯公司或 119。",
  },
  {
    q: "還在保固內，可以自己查嗎？",
    a: "可以查設定和濾網這類說明書允許使用者操作的事，但不要拆機。保固內直接走品牌報修通常不用錢，把檢測摘要一起傳過去，師傅比較快判斷。",
  },
  {
    q: "故障碼怎麼看？",
    a: "各品牌、各機型的故障碼不通用，以該機型說明書為準。檢測時把遙控器畫面、面板燈號和機身型號銘牌拍照，報修時提供給客服，不要用網路上別的品牌的代碼表猜。",
  },
];

export default function AcNotCoolingCheckPage() {
  const tool = getToolBySlug("ac-not-cooling-check")!;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "首頁", path: "/" },
    { name: "計算器", path: "/tools" },
    { name: "冷氣有風不冷檢測", path: "/tools/ac-not-cooling-check" },
  ]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb,
          buildWebApplicationJsonLd({
            name: tool.name,
            description: tool.description,
            path: "/tools/ac-not-cooling-check",
          }),
          buildFaqJsonLd(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="flex items-center gap-1.5 text-sm text-[#777777]">
          <Link href="/" className="hover:text-[#A67C52] transition-colors">
            首頁
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#A67C52] transition-colors">
            計算器
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">冷氣有風不冷檢測</span>
        </nav>

        <div className="mt-4 max-w-3xl">
          <h1 className="font-serif text-[32px] font-bold leading-tight text-[#111111] sm:text-[40px]">
            冷氣有風不冷怎麼辦
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#555555]">
            先講答案：有風不冷，先查模式和溫度、濾網、室外機有沒有被擋，這三處自己就能處理；
            都正常還是不冷，多半是冷媒或零件問題，要叫師傅，不要自己補冷媒。
            下面 3 分鐘檢測會一步步帶你查，最後給一頁摘要，複製就能傳給師傅。
          </p>
          <p className="mt-3 bg-[#F7F3EE] p-4 text-base leading-relaxed text-[#111111]">
            安全先講：有焦味、冒煙、跳電、漏電感、大量漏水或瓦斯味，先停手不要再開機，
            不要繼續填，也不要反覆重啟。
          </p>
        </div>

        <div className="mt-10">
          <AcNotCoolingCheck />
        </div>

        <section className="mt-14 max-w-3xl" aria-label="常見問題">
          <h2 className="font-serif text-[26px] font-bold text-[#111111]">常見問題</h2>
          {FAQS.map((f) => (
            <div key={f.q} className="border-t border-black/[0.06] py-4">
              <h3 className="text-base font-bold text-[#111111]">{f.q}</h3>
              <p className="mt-1 text-base leading-relaxed text-[#555555]">{f.a}</p>
            </div>
          ))}
          <p className="mt-4 text-base leading-relaxed text-[#555555]">
            查完要換新機或算補助，先看
            <Link href="/tools/ac-calculator" className="font-semibold text-[#8C6438] underline">
              冷氣坪數計算器
            </Link>
            和
            <Link href="/models" className="font-semibold text-[#8C6438] underline">
              型號庫
            </Link>
            ；修理費報出來後，用
            <Link href="/tools/repair-or-replace" className="font-semibold text-[#8C6438] underline">
              修還是換決策器
            </Link>
            算划不划算。
          </p>
        </section>

        <ToolFooterNav currentSlug="ac-not-cooling-check" />
      </div>
    </>
  );
}
