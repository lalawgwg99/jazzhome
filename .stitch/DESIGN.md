# JazzHome Design System (`DESIGN.md`)

> Brand Positioning: **買家電，先算清楚。** (Taiwan Home Appliance Decision & Installation Transparency Platform)
> Aesthetic Direction: Warm Editorial Minimalism & Quiet Luxury Boutique (Alabaster Canvas + Coffee Gold Accent + Obsidian Numeric Instruments)

## 1. Visual Theme & Atmosphere
- **Mood**: Trustworthy, calm, precision-engineered, editorial Japanese-Taiwanese boutique clarity.
- **Density**: Generous whitespace with crisp 1px structural dividers; never cluttered, zero decorative gradients or generic neon SaaS glow.
- **Hierarchy**: Light warm-alabaster editorial content paired with high-contrast dark obsidian (`#111111`) numeric result panels that immediately draw the eye to calculated kW, liters, and NT$ subsidy figures.

## 2. Color Palette & Roles
| Role | Token Name | Hex / Value | Usage |
|---|---|---|---|
| Canvas Background | Warm Alabaster | `#FAF9F8` | Page background, alternating section bands, inset controls |
| Elevated Surface | Pure White | `#FFFFFF` | Primary cards, interactive forms, tables |
| Tinted Highlight | Champagne Mist | `#F7F3EE` | Eyebrow pills, active option cards, callout tips |
| Primary Accent | Coffee Gold | `#A67C52` | Icons, active borders, progress bars, key metrics, slider accents |
| Accent Text / Hover | Espresso Bronze | `#8C6438` | Accessible dark-gold text on light surfaces, inline links |
| Instrument Dark | Obsidian Charcoal | `#111111` | Primary CTA buttons, live result dashboard cards, mobile sticky result bar |
| Dark Panel Accent | Champagne Gold | `#D4AF37` | Highlighted figures and CTA text on `#111111` surfaces |
| Primary Ink | Ink Black | `#111111` | Headings, primary values, strong emphasis |
| Secondary Ink | Slate Charcoal | `#555555` | Body paragraphs, card descriptions (minimum 16px on mobile) |
| Muted Ink | Warm Gray | `#777777` | Metadata, verification dates, table captions |
| Hairline Border | Subtle Ink | `rgba(17, 17, 17, 0.08)` | Card frames, section separators, table dividers |
| Accent Border | Gold Hairline | `rgba(166, 124, 82, 0.30)` | Featured result cards, pills, active selections |

## 3. Typography & Hierarchy
- **Primary Font**: PingFang TC, Noto Sans TC, SF Pro Display, sans-serif (Traditional Chinese Taiwan localization).
- **Numeric / Technical Font**: SF Mono, Menlo, Consolas, monospace (`tabular-nums` for kW, tons, NT$ amounts, dates, dimensions).
- **Type Scale**:
  - Hero Headline (H1): 36px–40px, ExtraBold (800), tight tracking (`-0.02em`), line-height `1.25`
  - Section Headline (H2): 24px–30px, ExtraBold (800)
  - Card Title (H3): 18px–20px, Bold (700)
  - Body Copy & Table Cells: **16px minimum** (`1rem`) across desktop and 390px mobile, line-height `1.6`
  - Category Eyebrow / Badge: 12px, SemiBold (600), concise Traditional Chinese labels only (no uppercase decorative English)

## 4. Layout, Geometry & Elevation
- **Max Container Width**: `1280px` (`max-w-7xl`) for landing & directory pages; `1024px–1152px` for focused calculators and articles.
- **Border Radius**:
  - Cards & Result Panels: `12px` (`rounded-xl`)
  - Buttons & Inputs: `6px–8px` (`rounded-md` / `rounded-lg`)
  - Status Pills & Filter Tabs: `9999px` (`rounded-full`)
- **Shadows**: Flat-first editorial elevation (`0 1px 3px rgba(0,0,0,0.02)` resting; subtle warm gold shadow `0 6px 20px rgba(166,124,82,0.08)` with `1px` gold border on hover).

## 5. Signature Components
- **Sticky Navigation Bar**: Translucent `#FAF9F8/95` with subtle backdrop blur, geometric monogram logo, 5 concise Chinese links, and Obsidian/Gold `LINE 免費審圖諮詢 ↗` pill CTA.
- **Interactive Calculator Cards**: Segmented tabs, tactile range sliders in `#A67C52`, quick-select preset chips, and an Obsidian `#111111` live result panel showing calculated specs + government subsidy totals.
- **Decision Cards (3-Column Grid)**: Category pill + custom line icon + concise title + single pain-point question + explicit right-aligned action button (`開始試算 →`).
- **Mobile Sticky Result Bar**: Fixed bottom Obsidian bar (`#111111/95`) on mobile viewports showing live calculated result + anchor button (`看報告 ↓`).
- **Verification & Transparency Footer**: Official government authority cards (經濟部能源署、財政部賦稅署、標準檢驗局) with clickable verification date linking to `/changelog`.

## 6. 手機端簡便操作鐵律（2026-12-10 榮德親自訂，全站適用，不可再犯）

全文：`~/workspace/design-language/mobile-usability-checklist.md`。以後每次交件前逐項自檢，沒過不准交。

1. **長頁必須有分類導覽**：超過 3 屏，頂端放 sticky 分類導覽（橫向滑動 chips），一點就跳到那一段；每段加 `scroll-margin-top` 防遮擋；滑到哪段亮哪顆。
2. **一頁一焦點，核心操作放最前面**：最常用的操作（輸坪數、查結果）放首屏；次要內容放後面或收合。
3. **觸控目標 ≥44px**；手機沒有 hover，靠 hover 才出現的東西是壞的。
4. **390px 寬度鐵律**：一層 16px 邊距、內容寬 ≥84%（328px）；標題 ≥26px、正文 ≥14px、重點數字 ≥40px；橫向溢出 0，交件附 390px 截圖。
5. **分區靠留白不靠框**：詳見少框 24 條 `~/workspace/design-language/ui-design-prompt-less-box.md`。
6. **iPhone 先驗，每顆按鈕真的點過**：下載（iOS Safari 不吃 `<a download>`，改開新分頁長按儲存）、剪貼簿（clipboard 失敗要有 execCommand 備援）、彈窗被擋要有提示；出站前自己當第一次進來的 iPhone 使用者全部點過一遍。
7. **改完程式當場 build 才算改**：改完立即 `npm run build`，檢查新 hash 含修復關鍵字，推送後 curl 正式站確認 hash 與內容都換了。
8. **文案說人話、錯字零容忍**：重點第一句講清輸入什麼、算出什麼；出站前全文掃重複字、錯字、殘留舊文案。

交件標準：390px 截圖＋桌機截圖各一，附逐項自檢結果（8 條哪條驗過、怎麼驗的）；任何一條沒過，修好重驗再交。

> 註：§5 提到的 `LINE 免費審圖諮詢` pill CTA 已於 2026-12-10 全站移除（LINE 帳號未定），該描述已過時，恢復前以 `goals/jazzhome/hidden_files/line-removal-backup-2026-12-10.md` 為準。
