import Link from "next/link";
import { tools } from "@/lib/tools";

// 每支工具的官方規定出處
const SOURCES: Record<string, string> = {
  "ac-calculator":
    "補助規定：經濟部能源署；退稅規定：財政部。",
  "ac-install-checklist":
    "安裝加價為市場常見區間、僅供參考，實際收費以購買通路的報價為準，建議購買前先確認標準安裝包含項目與自費項目計算方式。",
  "ac-install-cost-estimator":
    "一般標準安裝含銅管 5 米，超出另計；加價為市場常見區間、僅供參考，實際收費以購買通路的報價為準，建議購買前先確認標準安裝包含項目與自費項目計算方式。",
  "ac-brand-matrix":
    "規格與保固：各品牌原廠型錄與官方公告；價格為未含安裝之市售區間。",
  "refrigerator-calculator":
    "退稅規定：財政部；容量公式：人數 × 70L＋100L。",
  "washing-machine-calculator":
    "公斤數指引：1–2 人 7–9kg、3–4 人 10–12kg、5 人以上 13kg+。",
  "tv-distance":
    "算式：THX 40° 劇院沉浸、SMPTE 30° 日常視野。",
  "dehumidifier-calculator":
    "坪數公式：經濟部能源署（坪數 × 3.3 × 0.24）；退稅規定：財政部（未滿 9L 退 500、9–12L 退 900、12L 以上退 1,200，限 1–2 級新機）。除濕機沒有汰舊換新 $3,000 補助。",
};

export function ToolFooterNav({ currentSlug }: { currentSlug: string }) {
  const others = tools.filter((t) => t.slug !== currentSlug);
  return (
    <div className="mt-14 border-t border-black/[0.08] pt-8">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[26px] font-bold leading-snug text-[#111111]">
          繼續算下一題
        </h2>
        <Link
          href="/tools"
          className="shrink-0 text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
        >
          全部 {tools.length} 支工具 →
        </Link>
      </div>
      <div className="mt-2 divide-y divide-black/[0.08]">
        {others.map((t, i) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="group flex min-h-[56px] items-center gap-4 py-4"
          >
            <span className="font-mono text-sm font-semibold text-[#A67C52]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-bold text-[#111111] transition-colors group-hover:text-[#A67C52]">
                {t.icon} {t.name}
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-[#666666]">
                {t.summary}
              </span>
            </span>
            <span className="shrink-0 font-semibold text-[#A67C52]">→</span>
          </Link>
        ))}
      </div>
      {SOURCES[currentSlug] && (
        <p className="mt-4 text-sm leading-relaxed text-[#777777]">
          {SOURCES[currentSlug]}
        </p>
      )}
    </div>
  );
}
