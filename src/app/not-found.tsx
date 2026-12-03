import Link from "next/link";
import { BrandLogo, AcIcon, RefrigeratorIcon, WasherIcon, TvIcon } from "@/components/Icons";

const QUICK_TOOLS = [
  { href: "/tools/ac-calculator", label: "冷氣噸數試算", Icon: AcIcon },
  { href: "/tools/refrigerator-calculator", label: "冰箱容量試算", Icon: RefrigeratorIcon },
  { href: "/tools/washing-machine-calculator", label: "洗衣洗脫烘", Icon: WasherIcon },
  { href: "/tools/tv-distance", label: "電視視距換算", Icon: TvIcon },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <BrandLogo size={48} />

      <p className="mt-8 font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        ✦ 404 NOT FOUND · 頁面未尋獲
      </p>

      <h1 className="mt-3 font-serif text-[32px] font-bold leading-[1.3] text-[#111111] sm:text-[40px]">
        此頁面已搬遷或不存在
      </h1>

      <p className="mt-4 max-w-xl text-base leading-[1.8] text-[#555555]">
        您欲瀏覽的手帳頁面可能已被移動、重新編排或路徑輸入有誤。歡迎使用下方快速導引返回核心選購計算器。
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="skm-btn inline-flex min-h-[48px] items-center bg-[#111111] px-6 text-base font-semibold text-[#D4AF37] hover:bg-black"
        >
          返回首頁 ↗
        </Link>
        <Link
          href="/tools"
          className="skm-btn inline-flex min-h-[48px] items-center bg-[#F3EFE9] px-6 text-base font-semibold text-[#111111] hover:text-[#A67C52]"
        >
          選購計算器庫 ↗
        </Link>
      </div>

      <div className="mt-14 border-t border-black/[0.08] pt-8">
        <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#777777]">
          常用選購計算器
        </p>
        <div className="mt-3 border-t border-black/[0.06]">
          {QUICK_TOOLS.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-[52px] items-center gap-3 border-b border-black/[0.06] text-base font-bold text-[#111111] transition-colors hover:text-[#A67C52]"
            >
              <Icon size={20} className="text-[#A67C52]" />
              <span>{label}</span>
              <span className="ml-auto text-[#BBBBBB] transition-colors group-hover:text-[#A67C52]">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
