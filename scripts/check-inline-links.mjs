// 內鏈回歸檢查（shift-left）：
// 1. 解析器單元斷言：站內連結要解析、外部連結不解析、壞格式原樣保留。
// 2. 全站死鏈掃描：src 內所有 /blog/<slug>、/tools/<slug>、[錨點](/path)
//    目標必須存在（專欄 slug、工具 slug、已知靜態頁、型號庫分類錨點）。
// 有死鏈或解析行為退化就 exit 1。用法：node scripts/check-inline-links.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseInlineLinks, isInternalPath } from "../src/lib/inline-links.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`FAIL ${msg}`);
};

// --- 1. 解析器單元斷言 ---
const cases = [
  ["前文[補助頁](/subsidy-2026)後文", [
    { type: "text", text: "前文" },
    { type: "link", text: "補助頁", href: "/subsidy-2026" },
    { type: "text", text: "後文" },
  ]],
  ["[型號庫](/models#ac)", [{ type: "link", text: "型號庫", href: "/models#ac" }]],
  ["[外部](https://example.com)不解析", [{ type: "text", text: "[外部](https://example.com)不解析" }]],
  ["[外連](//evil.example)不解析", [{ type: "text", text: "[外連](//evil.example)不解析" }]],
  ["壞格式[只有錨點]保留", [{ type: "text", text: "壞格式[只有錨點]保留" }]],
  ["沒有連結的純文字", [{ type: "text", text: "沒有連結的純文字" }]],
];
for (const [input, expected] of cases) {
  const got = parseInlineLinks(input);
  if (JSON.stringify(got) !== JSON.stringify(expected)) {
    fail(`parseInlineLinks(${JSON.stringify(input)}) = ${JSON.stringify(got)}，預期 ${JSON.stringify(expected)}`);
  }
}
if (isInternalPath("https://example.com") || isInternalPath("//example.com")) {
  fail("isInternalPath 不應接受外部路徑");
}

// --- 2. 目標存在性掃描 ---
const articlesSrc = readFileSync(join(root, "src/lib/articles.ts"), "utf8");
const toolsSrc = readFileSync(join(root, "src/lib/tools.ts"), "utf8");
const articleSlugs = new Set([...articlesSrc.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]));
const toolSlugs = new Set([...toolsSrc.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]));
const modelAnchors = new Set(["ac", "fridge", "washer", "dehumidifier", "air-purifier", "heater"]);
const staticPages = new Set(["/", "/models", "/subsidy-2026", "/tools", "/blog", "/faq"]);

function targetExists(href) {
  const [path, hash] = href.split("#");
  if (staticPages.has(path)) {
    if (path === "/models" && hash) return modelAnchors.has(hash);
    return true;
  }
  const blog = path.match(/^\/blog\/([a-z0-9-]+)$/);
  if (blog) return articleSlugs.has(blog[1]);
  const tool = path.match(/^\/tools\/([a-z0-9-]+)$/);
  if (tool) return toolSlugs.has(tool[1]);
  if (/^\/topics\/[a-z0-9-]+$/.test(path) || /^\/models\/[a-z0-9-]+$/.test(path)) return true;
  return false;
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

let checked = 0;
for (const file of walk(join(root, "src"))) {
  if (!/\.(tsx?|md)$/.test(file)) continue;
  const src = readFileSync(file, "utf8");
  const hrefs = new Set();
  for (const m of src.matchAll(/href="(\/[^"]*)"/g)) hrefs.add(m[1]);
  for (const m of src.matchAll(/\]\((\/[^)\s]+)\)/g)) hrefs.add(m[1]);
  for (const href of hrefs) {
    if (href.startsWith("/images/") || href.includes("${")) continue;
    checked++;
    if (!targetExists(href)) {
      fail(`${file.replace(root + "/", "")} 連到不存在的目標 ${href}`);
    }
  }
}

// relatedToolSlug 必須是存在的工具
for (const m of articlesSrc.matchAll(/relatedToolSlug:\s*"([a-z0-9-]+)"/g)) {
  if (!toolSlugs.has(m[1])) fail(`articles.ts relatedToolSlug 不存在：${m[1]}`);
}

if (failures > 0) {
  console.error(`check-inline-links：${failures} 項失敗（掃了 ${checked} 條站內連結）`);
  process.exit(1);
}
console.log(`check-inline-links OK：解析器 ${cases.length} 案通過，${checked} 條站內連結目標全存在`);
