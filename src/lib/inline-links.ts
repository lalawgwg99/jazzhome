// 專欄內文連結解析：只支援站內路徑的 markdown 式錨點，外部連結不解析、原樣顯示。
// 純函式、無相依，scripts/check-inline-links.mjs 直接 import 做回歸檢查。

export type InlineSegment =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string };

// 站內路徑：/ 開頭、非 //（protocol-relative 外連）、只允許安全字元
const INTERNAL_PATH = /^\/(?!\/)[A-Za-z0-9\-_/#?=&%]*$/;
const LINK_PATTERN = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

export function isInternalPath(href: string): boolean {
  return INTERNAL_PATH.test(href);
}

export function parseInlineLinks(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [raw, label, href] = match;
    if (!isInternalPath(href)) continue; // 外部/不合法路徑：不解析，留在文字裡
    const start = match.index;
    if (start > lastIndex) {
      segments.push({ type: "text", text: text.slice(lastIndex, start) });
    }
    segments.push({ type: "link", text: label, href });
    lastIndex = start + raw.length;
  }
  if (lastIndex < text.length) {
    segments.push({ type: "text", text: text.slice(lastIndex) });
  }
  if (segments.length === 0) segments.push({ type: "text", text });
  return segments;
}
