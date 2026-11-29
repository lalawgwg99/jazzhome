# JazzHome 每日更新制度（2026-11-29 榮德拍板：兩者都要）

每天兩件事，各自獨立排程：

1. **07:30 異動檢查**：檢查下面來源，有變才改版推上線，無變不動、不發空文。
2. **08:00 發一篇專欄**：從下方選題隊列依序取題，寫完推上線，當天回報。

## 異動檢查來源清單

| 檢查項 | 來源 | 站內對應位置 |
|---|---|---|
| 汰舊換新補助額度／期限 | 經濟部能源署 save3000.moeaea.gov.tw、中央社／經濟部新聞 | 首頁倒數、ac-calculator、補助專欄、頁尾 |
| 貨物稅退稅級距／期限 | 財政部稅務入口網節能電器退還減徵貨物稅規定 | ac-calculator、refrigerator-calculator、補助專欄 |
| 勞保／最低工資等不相關法規 | 不查，與本站無關 | — |
| 品牌保固年限／型錄 | 各品牌台灣官網（大金、日立、三菱電機、三菱重工、富士通 GENERAL、國際牌、聲寶、奇美） | ac-brand-matrix、首頁品牌表、brands.ts |
| 安裝行情（銅管、鐵架、洗洞、拆舊機） | 搜尋近期報價＋榮德店內實價（以店內實價為準） | ac-install-checklist、ac-calculator |
| 電視距離／尺寸公式 | THX / SMPTE 標準（不常變，月查一次即可） | tv-distance |
| 冰箱／洗衣機容量指引 | 各品牌官網容量建議（不常變，月查一次即可） | refrigerator / washing-machine 計算器 |

## 改版規則（鐵律）

- **有變才改**：數字變了才動檔案，改完更新該頁「核實日」與 `sitemap lastModified`。
- **無變不動**：檢查無異動時靜默，只記 log，不發訊息、不推空 commit。
- **來源優先**：改數字前先看官方來源全文，中央社／官網報導交叉確認；查不到就標「待核實」，不腦補。
- **不動 workflow**：`.github/workflows/*` 只能走 GitHub 網頁手改，API 推送推不動（token 缺 workflow scope）。
- **推送流程**：先 fetch 拿遠端 HEAD 完整 SHA → 本地 commit → API 推送（`python3 ~/workspace/bin/github_api_push.py lalawgwg99/jazzhome main <SHA>`）→ 推送後再 fetch 才 reset → 線上 curl 驗證。push 失敗絕對不要 `reset --hard origin/main`（會洗掉未推送的 commit）。
- **建置**：`npm run build` 通過才推；`package-lock.json` 被 npm 改名／刪欄位時，push 前 `git checkout -- package-lock.json` 還原。

## 專欄發文規格

- 寫進 `src/lib/articles.ts` 的 `articles` 陣列，格式照既有文章：slug、title、description、category（air-conditioner / refrigerator / washing-machine / tv）、keywords、publishedAt（發文當天 YYYY-MM-DD）、readingMinutes、takeaways（3–4 條）、sections（3–5 節，可含 table / callout）、relatedToolSlug、verification（lastVerified＝發文當天，specSource 寫官方來源名稱）。
- 數字寫作鐵律：補助、退稅、級距、保固年限一律對官方來源；不編造折扣、價格、銷量；「通常」「一般來說」類推論要標示為推論，不寫成事實。
- 寫完後本機 `npm run build` 通過才推，推完線上驗證該篇文章 URL 能開、標題正確。
- 隊列寫完一題就在下面打勾（`[x]`），不要重複發。

## 選題隊列（依序取用，寫完打勾）

### 冷氣空調
- [x] 冬天買冷氣最划算？淡季＋補助倒數的 5 個實戰判斷（2026-11-29 已發，slug: ac-winter-buying-guide）
- [ ] 變頻冷氣冬天開暖氣：耗電實測與 4 個設定技巧
- [ ] 冷氣室外機冬天保養：3 個自己就能做的檢查
- [ ] 2027 冷氣新規一次看：補助、能效、退稅有什麼變
- [ ] 冷氣噸數買大還是買剛好？3 個真實案例算給你看
- [ ] 分離式 vs 窗型冷氣：2026 年還有人該買窗型嗎

### 電冰箱
- [ ] 冰箱冬天耗電反而高？變頻壓縮機的 3 個誤解
- [ ] 好市多大冷凍囤貨術：容量怎麼算才不買錯
- [ ] 冰箱門寬量測實戰：電梯、樓梯、大門 3 關檢查表
- [ ] 日系多門 vs 法式對開：5 年使用成本對比
- [ ] 冰箱異味 4 大來源與除臭實測

### 洗衣機
- [ ] 冬天厚被子洗不動？洗衣機公斤數挑錯的 3 個徵兆
- [ ] 洗脫烘烘不乾的 5 個原因：從裝機位置查起
- [ ] 直立式 vs 滾筒：陽台空間決定一切
- [ ] 洗衣機陽台水電檢查：買之前先量這 4 個尺寸

### 智慧電視
- [ ] 冬天客廳換電視：尺寸與距離的 3 個速算
- [ ] OLED vs QLED 2026 選購決策：客廳光線是關鍵
- [ ] 電視壁掛 vs 電視櫃：安裝費用與安全檢查
- [ ] 75 吋電視搬運實戰：電梯、樓梯、門寬 3 關
