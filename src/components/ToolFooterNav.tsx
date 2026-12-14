import Link from "next/link";
import { tools } from "@/lib/tools";
import { SITE_VERIFICATION } from "@/lib/site-data";

// 每支工具的資料來源（與核實日一起寫在頁底，數字有出處才可信）
const SOURCES: Record<string, string> = {
  "ac-calculator":
    "來源：經濟部能源署汰舊換新補助、財政部貨物稅退稅、經濟部每坪 450 kcal/h 冷房基準（與站內 500 kcal/h 換算基準差異待核實）。",
  "ac-install-checklist":
    `來源：${SITE_VERIFICATION.lastVerifiedDate} 對台灣安裝市場行情核實（銅管、洗洞、鐵架、排水等加價區間；行情為市場訪價區間，實際報價以現場估價為準）。`,
  "ac-install-cost-estimator":
    `來源：${SITE_VERIFICATION.lastVerifiedDate} 對台灣安裝市場行情核實（銅管、洗洞、鐵架、排水等加價區間；標準安裝含銅管 5 米，超出才計價；行情為市場訪價區間，實際報價以現場估價為準）。`,
  "ac-brand-matrix":
    "來源：各品牌 2026 原廠型錄與官方保固公告；價格為未含安裝之市售區間。",
  "refrigerator-calculator":
    "來源：財政部貨物稅退稅級距、業界容量公式（人數 × 70L＋100L）。",
  "washing-machine-calculator":
    "來源：業界公斤數指引（1–2 人 7–9kg、3–4 人 10–12kg、5 人以上 13kg+）。",
  "tv-distance":
    "來源：THX 40° 劇院沉浸、SMPTE 30° 日常視野國際標準算式。",
  "dehumidifier-calculator":
    "來源：能源署坪數公式（坪數 × 3.3 × 0.24＝每日除濕公升數）、除濕機 2026 新制 EF 分級門檻（經濟部 112.11.24 公告）、財政部貨物稅退稅級距（未滿 9L 退 500、9–12L 退 900、12L 以上退 1,200，限 1–2 級新機）。除濕機沒有汰舊換新 $3,000 補助。",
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
      <p className="mt-4 text-sm leading-relaxed text-[#777777]">
        ✓ 本頁數字核實於{" "}
        <Link href="/changelog" className="font-semibold text-[#8C6438] hover:underline">
          {SITE_VERIFICATION.lastVerifiedDate}（查看更正紀錄）
        </Link>
        。{SOURCES[currentSlug] ?? ""}
      </p>
    </div>
  );
}
