import Link from "next/link";
import { faqs } from "@/lib/faq";

export function FaqSection() {
  return (
    <section className="py-14 sm:py-16 border-b border-black/[0.08] bg-white" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#8C6438] bg-[#F7F3EE] px-3 py-1 rounded-full border border-[#A67C52]/30 shadow-2xs">
            <span>✦</span>
            <span>常見問答 · 選購與施工避坑</span>
          </div>
          <h2 id="faq-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
            台灣家電選購與施工避坑問答
          </h2>
          <p className="mt-2 text-base text-[#555555]">
            精選 5 題最常卡關的規格與施工問題，細節直接進入對應工具頁試算
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="skm-card group overflow-hidden border border-black/[0.08] bg-white transition-all shadow-2xs"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 sm:px-6 py-4.5 font-bold text-[#111111] transition-colors hover:text-[#A67C52] [&::-webkit-details-marker]:hidden">
                <span className="text-base leading-snug">{item.question}</span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FAF9F8] border border-black/[0.08] text-xs font-bold text-[#777777] transition-transform duration-200 group-open:rotate-45 font-mono">
                  +
                </span>
              </summary>
              <div className="border-t border-black/[0.05] bg-[#FAF9F8]/50 px-5 sm:px-6 pt-4 pb-5 text-base leading-relaxed text-[#555555]">
                <p>{item.answer}</p>
                <div className="mt-3">
                  <Link
                    href={item.toolHref}
                    className="inline-flex items-center text-base font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
                  >
                    {item.toolLabel}
                  </Link>
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-base text-[#555555]">
          <span>想算洗衣機洗脫烘或看更多工具？</span>
          <Link
            href="/tools/washing-machine-calculator"
            className="font-semibold text-[#8C6438] hover:underline"
          >
            洗衣機選型決策器 →
          </Link>
          <Link
            href="/tools"
            className="font-semibold text-[#111111] hover:text-[#A67C52] hover:underline"
          >
            全部 6 支計算器 →
          </Link>
        </div>
      </div>
    </section>
  );
}
