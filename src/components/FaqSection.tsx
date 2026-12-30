import Link from "next/link";
import { faqs } from "@/lib/faq";
import { tools } from "@/lib/tools";

export function FaqSection() {
  return (
    <section className="border-b border-black/[0.08] bg-white py-14 sm:py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 id="faq-heading" className=" font-serif text-[26px] font-bold text-[#111111] sm:text-[32px]">
          買之前最常問的 5 題
        </h2>

        <div className="mt-8 border-t border-black/[0.08]">
          {faqs.map((item) => (
            <details key={item.question} className="group border-b border-black/[0.08]">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-[#111111] transition-colors hover:text-[#8C6438] [&::-webkit-details-marker]:hidden">
                <span className="text-base leading-snug">{item.question}</span>
                <span className="shrink-0 font-mono text-2xl font-light leading-none text-[#8C6438] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-6 text-base leading-[1.8] text-[#555555]">
                <p>{item.answer}</p>
                <Link
                  href={item.toolHref}
                  className="mt-3 inline-flex min-h-[44px] items-center text-base font-bold text-[#8C6438] hover:text-[#8C6438] hover:underline"
                >
                  {item.toolLabel}
                </Link>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-[#555555]">
          <span>更多工具：</span>
          <Link
            href="/tools/washing-machine-calculator"
            className="inline-flex min-h-[44px] items-center font-semibold text-[#8C6438] hover:underline"
          >
            洗衣機選型決策器
          </Link>
          <Link
            href="/tools"
            className="inline-flex min-h-[44px] items-center font-semibold text-[#111111] hover:text-[#8C6438] hover:underline"
          >
            全部 {tools.length} 支計算器
          </Link>
        </div>
      </div>
    </section>
  );
}
