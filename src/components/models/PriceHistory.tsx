import priceHistoryData from "@/lib/price-history.json";
import { formatTwd } from "@/lib/site-data";

interface PricePoint {
  date: string;
  price: number;
}

const PRICE_HISTORY = priceHistoryData as Record<string, PricePoint[]>;

function daysBetween(a: string, b: string): number {
  return Math.round(
    (new Date(`${b}T00:00:00+08:00`).getTime() -
      new Date(`${a}T00:00:00+08:00`).getTime()) /
      86400000,
  );
}

export function PriceHistory({ slug, currentPrice }: { slug: string; currentPrice: number }) {
  const points = PRICE_HISTORY[slug] ?? [];
  if (points.length === 0) return null;

  const first = points[0];
  const last = points[points.length - 1];
  const spanDays = daysBetween(first.date, last.date);
  const accumulating = points.length < 2 || spanDays < 7;

  // 近 30 天（以最後一個資料點日期為基準）
  const recent = points.filter((p) => daysBetween(p.date, last.date) <= 30);
  const recentPrices = recent.map((p) => p.price);
  const min30 = Math.min(...recentPrices, currentPrice);
  const max30 = Math.max(...recentPrices, currentPrice);
  const diffFromMin = currentPrice - min30;
  const diffPct = min30 > 0 ? (diffFromMin / min30) * 100 : 0;

  // SVG 折線（時間軸 x、價格 y）
  const W = 640;
  const H = 180;
  const PAD_X = 12;
  const PAD_Y = 16;
  const allPrices = points.map((p) => p.price);
  const yMin = Math.min(...allPrices);
  const yMax = Math.max(...allPrices);
  const yPad = Math.max((yMax - yMin) * 0.15, yMax * 0.01, 100);
  const totalDays = Math.max(spanDays, 1);
  const x = (date: string) =>
    PAD_X + (daysBetween(first.date, date) / totalDays) * (W - PAD_X * 2);
  const y = (price: number) =>
    H - PAD_Y - ((price - (yMin - yPad)) / (yMax + yPad - (yMin - yPad))) * (H - PAD_Y * 2);
  const linePoints = points.map((p) => `${x(p.date).toFixed(1)},${y(p.price).toFixed(1)}`).join(" ");

  return (
    <section className="mt-12 border-t border-black/[0.08] pt-8">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8C6438]">
        價格歷史 · 每日查價累積
      </p>
      <h2 className="mt-1 text-[26px] font-bold leading-snug text-[#111111]">
        這台的價格走勢
      </h2>
      <p className="mt-2 text-base leading-relaxed text-[#444444]">
        {accumulating ? (
          <>價格歷史累積中——本站每日複查售價，資料從 {first.date} 開始存，滿 7 天後這裡會算近 30 天最低價給你對照真假降價。</>
        ) : diffFromMin === 0 ? (
          <>
            現在 <strong className="font-mono text-[#111111]">NT$ {formatTwd(currentPrice)}</strong>，
            是近 30 天最低。近 30 天最高 NT$ {formatTwd(max30)}，高低差 NT$ {formatTwd(max30 - min30)}。
          </>
        ) : (
          <>
            現在 <strong className="font-mono text-[#111111]">NT$ {formatTwd(currentPrice)}</strong>，
            比近 30 天最低 NT$ {formatTwd(min30)} 貴 NT$ {formatTwd(diffFromMin)}（{diffPct.toFixed(1)}%）。
            不急的話可以等券檔回來再下手。
          </>
        )}
      </p>

      {points.length >= 2 ? (
        <div className="mt-5">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            role="img"
            aria-label={`價格走勢圖：${first.date} NT$ ${formatTwd(first.price)}，${last.date} NT$ ${formatTwd(last.price)}`}
          >
            <line x1={PAD_X} y1={y(min30)} x2={W - PAD_X} y2={y(min30)} stroke="rgba(17,17,17,0.12)" strokeDasharray="4 4" />
            <polyline points={linePoints} fill="none" stroke="#A67C52" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {points.map((p, i) => (
              <circle
                key={`${p.date}-${i}`}
                cx={x(p.date)}
                cy={y(p.price)}
                r={i === points.length - 1 ? 5 : 3.5}
                fill={i === points.length - 1 ? "#111111" : "#A67C52"}
              />
            ))}
          </svg>
          <div className="mt-1 flex items-baseline justify-between font-mono text-xs text-[#777777]">
            <span>{first.date} · NT$ {formatTwd(first.price)}</span>
            <span>{last.date} · NT$ {formatTwd(last.price)}</span>
          </div>
          <div className="mt-3 divide-y divide-black/[0.08] border-t border-black/[0.08]">
            <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
              <span className="text-base text-[#333333]">近 30 天最低</span>
              <span className="font-mono text-base font-bold text-[#111111]">NT$ {formatTwd(min30)}</span>
            </div>
            <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
              <span className="text-base text-[#333333]">近 30 天最高</span>
              <span className="font-mono text-base font-bold text-[#111111]">NT$ {formatTwd(max30)}</span>
            </div>
            <div className="flex min-h-[48px] items-baseline justify-between gap-4 py-3">
              <span className="text-base text-[#333333]">紀錄期間</span>
              <span className="font-mono text-base font-bold text-[#111111]">
                {first.date} 起 · {points.length} 個變價點
              </span>
            </div>
          </div>
        </div>
      ) : null}
      <p className="mt-3 text-sm leading-relaxed text-[#666666]">
        價格為本站每日查價的通路售價（含券後價，條件見上方價格備註），實際以通路頁面為準。虛線是近 30 天最低價。
      </p>
    </section>
  );
}
