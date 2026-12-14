// 每日價格歷史累積：讀 src/lib/models.ts 目前每台 price，
// 與 src/lib/price-history.json 最後一點比對，不同才 append 今天（Asia/Taipei）的點。
// 同日重跑不重複：今天已有點時改更新該點價格。
// 用法：node scripts/update-price-history.mjs（每日異動檢查改完 models.ts 後跑）
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const modelsPath = join(root, "src/lib/models.ts");
const historyPath = join(root, "src/lib/price-history.json");

function parsePrices(text) {
  const out = new Map();
  const matches = [...text.matchAll(/slug:\s*"([^"]+)"/g)];
  for (let i = 0; i < matches.length; i++) {
    const slug = matches[i][1];
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    const pm = text.slice(start, end).match(/^\s*price:\s*(\d+),/m);
    if (pm) out.set(slug, Number(pm[1]));
  }
  return out;
}

const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const current = parsePrices(readFileSync(modelsPath, "utf8"));
const history = JSON.parse(readFileSync(historyPath, "utf8"));

let added = 0;
let updated = 0;
for (const [slug, price] of current) {
  const pts = history[slug] ?? (history[slug] = []);
  const last = pts[pts.length - 1];
  if (!last) {
    pts.push({ date: today, price });
    added++;
  } else if (last.date === today) {
    if (last.price !== price) {
      last.price = price;
      updated++;
    }
  } else if (last.price !== price) {
    pts.push({ date: today, price });
    added++;
  }
}

writeFileSync(historyPath, JSON.stringify(history, null, 2) + "\n");
console.log(
  `price-history: ${current.size} 台比對，新增 ${added} 點、更新同日 ${updated} 點（${today}）`,
);
