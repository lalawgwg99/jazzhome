import Link from "next/link";
import { tools } from "@/lib/tools";
import { SITE_VERIFICATION } from "@/lib/site-data";

// 每支工具的資料來源（與核實日一起寫在頁底，數字有出處才可信）
const SOURCES: Record<string, string> = {
  "ac-calculator":
    "來源：經濟部能源署汰舊換新補助、財政部貨物稅退稅、經濟部每坪 450 kcal/h 冷房基準（與站內 500 kcal/h 換算基準差異待核實）。",
  "ac-install-checklist":
    `來源：${SITE_VERIFICATION.lastVerifiedDate} 對台灣安裝市場行情核實（銅管、洗洞、鐵架、排水等加價區間；行情為市場訪價區間，實際報價以現場估價為準）。`,
  "ac-brand-matrix":
    "來源：各品牌 2026 原廠型錄與官方保固公告；價格為未含安裝之市售區間。",
  "refrigerator-calculator":
    "來源：財政部貨物稅退稅級距、業界容量公式（人數 × 70L＋100L）。",
  "washing-machine-calculator":
    "來源：業界公斤數指引（1–2 人 7–9kg、3–4 人 10–12kg、5 人以上 13kg+）。",
  "tv-distance":
    "來源：THX 40° 劇院沉浸、SMPTE 30° 日常視野國際標準算式。",
};

export function ToolFooterNav({ currentSlug }: { currentSlug: string }) {
  const others = tools.filter((t) => t.slug !== currentSlug);
  return (
    <div className="mt-10 border-t border-black/[0.06] pt-6">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-[#111111]">繼續算下一題</h2>
        <Link
          href="/tools"
          className="text-sm font-semibold text-[#8C6438] hover:text-[#A67C52] hover:underline"
        >
          全部 6 支工具 →
        </Link>
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((t) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="skm-card group p-4 bg-white"
          >
            <div className="flex items-center gap-2 text-sm">
              <span>{t.icon}</span>
              <span className="font-bold text-[#111111] group-hover:text-[#A67C52] transition-colors">
                {t.name}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
              {t.summary}
            </p>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-[#777777]">
        ✓ 本頁數字核實於{" "}
        <Link href="/changelog" className="font-semibold text-[#8C6438] hover:underline">
          {SITE_VERIFICATION.lastVerifiedDate}（查看更正紀錄）
        </Link>
        。{SOURCES[currentSlug] ?? ""}
      </p>
    </div>
  );
}
