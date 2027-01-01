# JazzHome 每日更新制度（2026-11-29 榮德拍板：兩者都要）

每天兩件事，各自獨立排程：

1. **07:30 異動檢查**：檢查下面來源，有變才改版推上線，無變不動、不發空文。
2. **08:00 發一篇專欄**：從下方選題隊列依序取題，寫完推上線，當天回報。

## 異動檢查來源清單

| 檢查項 | 來源 | 站內對應位置 |
|---|---|---|
| 汰舊換新補助額度／期限 | 經濟部能源署 save3000.moeaea.gov.tw、中央社／經濟部新聞 | 首頁倒數、首頁 FAQ、/tools、ac-calculator、refrigerator-calculator、補助專欄、頁尾 |
| 貨物稅退稅級距／期限 | 財政部稅務入口網節能電器退還減徵貨物稅規定 | ac-calculator、refrigerator-calculator、補助專欄 |
| 勞保／最低工資等不相關法規 | 不查，與本站無關 | — |
| 品牌保固年限／型錄 | 各品牌台灣官網（大金、日立、三菱重工、富士通 GENERAL、國際牌、LG、禾聯、東元、聲寶、奇美——以 src/lib/brands.ts 的 10 家為準；三菱電機不在站內品牌庫，不要列） | ac-brand-matrix、首頁品牌表、brands.ts |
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
- 品類輪流：冷氣→冰箱→洗衣→電視循環取題，不連發同一品類（隊列順序不等於發文順序）。
- 撞題檢查：發前先對 `src/lib/articles.ts` 現有 slug 與標題，角度高度重複就改寫角度，不要硬發（前例：好市多囤貨、冰箱門寬、日系 vs 法式、直立 vs 滾筒皆已撞過舊文改題）。
- 「實測」禁令：沒有人工實測數據的題目一律寫「試算／拆解」，不寫「實測」。
- 時事題條件：標註「官方公告後才發」的題目，官方未公告就自動跳過、取下一題（前例：「2027 冷氣新規」）。
- 隊列低水位：剩餘未發題目低於 5 篇時，當天回報提醒榮德補題。
- 隊列寫完一題就在下面打勾（`[x]`），不要重複發。

## 選題隊列（依序取用，寫完打勾）

### 冷氣空調
- [x] 冬天買冷氣最划算？淡季＋補助倒數的 5 個實戰判斷（2026-11-29 已發，slug: ac-winter-buying-guide）
- [x] 變頻冷氣冬天開暖氣：耗電試算與 4 個設定技巧（2026-12-03 已發，slug: ac-winter-heating-cost-calculation）
- [x] 冷氣室外機冬天保養：3 個自己就能做的檢查（2026-12-09 已發，slug: ac-outdoor-unit-winter-maintenance-checks）
- [ ] 2027 冷氣新規一次看：補助、能效、退稅有什麼變（官方公告後才發，未公告自動跳過）
- [x] 冷氣噸數買大還是買剛好？3 個真實案例算給你看（2026-12-14 已發，slug: ac-oversize-vs-right-size-guide；無實測數據，依實測禁令改寫為 3 個情境試算）
- [x] 分離式 vs 窗型冷氣：2026 年還有人該買窗型嗎（2026-12-16 榮德點題提前發，slug: split-vs-window-ac-guide）
- [x] 補助最後兩週：買機、安裝、舊機回收怎麼排才趕得上 12/31（2026-12-20 提前發佈，slug: subsidy-last-two-weeks-schedule-guide）（2026-12-17 榮德核准新隊列；標題不寫死天數，內文倒數以發文日為準）
- [x] 冷氣團來之前：電暖器安全檢查 5 件事（2026-12-24 已發，slug: heater-safety-check-before-cold-wave-guide；品類歸冷氣空調，導電暖器計算器）
- [x] 除濕機冬天除濕量為什麼變少：低溫效能與擺放（2026-12-25 已發，slug: dehumidifier-winter-low-temperature-capacity-guide；與既有除濕選購文分工，本文只談冬天低溫除霜與擺放判斷）
- [x] 公司尾牙獎品採購怎麼挑：預算分級與免安裝首選（2026-12-29 已發，slug: company-year-end-party-prize-appliance-buying-guide；冰箱與洗衣隊列已全數發完、昨日電視文併入後依輪流取冷氣本題，2027 冷氣新規未公告續跳過；查各類所得扣繳率標準、財政部除濕機退稅級距、能源署補助發票條件）
- [x] 過年前大掃除家電檢查：冷氣濾網、冰箱門封條、洗衣機槽一次查完（2026-12-21 核准補題；綜合題品類歸冷氣空調，逐項自己能做的檢查與該找師傅的界線）
- [x] 冷氣冬天開暖氣電費：寒流夜整晚開 vs 定時，帳單差多少（2026-12-30 已發，slug: ac-heating-all-night-vs-timer-electricity-cost-guide；冰箱與洗衣隊列已全數發完、電視僅剩撞題的 OLED 題跳過，依輪流回到冷氣取本題，2027 冷氣新規未公告續跳過；查台電電價表非夏月級距與「認識電價」問答，與 2026-12-03 已發 ac-winter-heating-cost-calculation 分工，本文只談整晚開的時段策略與級距跳升，不重寫 COP 公式）
- [x] 補助申請文件怎麼交：發票、回收聯單、身分證影本一次備齊（2027-01-01 已發，slug: subsidy-application-documents-checklist-guide；冰箱與洗衣隊列已全數發完、電視僅剩撞題的 OLED 題跳過，依輪流回到冷氣取本題，2027 冷氣新規未公告續跳過；查能源署問與答 D-2／H-2／H-9／E-13、申請流程頁與作業要點第 7／8／9 點；本文只談申請文件與送件流程，不重寫購買排程）
- [x] 冷氣安裝排到年後怎麼辦：補助認定看哪兩個日期（2026-12-31 已發，slug: ac-installation-delayed-to-january-subsidy-guide；冰箱與洗衣隊列已全數發完、電視僅剩撞題的 OLED 題跳過，依輪流回到冷氣，2027 冷氣新規未公告續跳過、補助申請文件題依註明留待 1 月申請期；查能源署專屬網站首頁日期、作業要點第 4／6／7／9／11 點與經濟部轉知聯單停發公告，安裝可延為依要點原文判讀並註明先向專線確認；一併補上 2026-12-30 文章已生成未掛上的主圖）
- [x] 除濕機回南天先準備：坪數對照與濾網水箱檢查（2027-01-02 已發，slug: dehumidifier-returning-humidity-preparation-guide；冰箱與洗衣隊列已全數發完、電視僅剩撞題的 OLED 題跳過，依輪流回到冷氣取本題，2027 冷氣新規未公告續跳過；查香港天文台回南天機制、標檢局除濕機選購公式與使用安全提醒；本文只談回南天前準備，不重寫選購與低溫除霜）

### 電冰箱
- [x] 冰箱冬天耗電反而高？變頻壓縮機的 3 個誤解（2026-11-30 已發，slug: refrigerator-winter-power-myths）
- [x] 除濕機選購：坪數、公升數與冬天除濕 3 個判斷（2026-12-05 已發，slug: dehumidifier-capacity-winter-buying-guide；品類依設備屬性歸冷氣空調，隊列位置不變）
- [x] 冰箱散熱留多少？左右後方預留尺寸與耗電關係（2026-12-06 已發，slug: refrigerator-ventilation-clearance-power-guide）
- [x] 冰箱壓縮機變頻 vs 定頻：電費差多少、怎麼看標示（2026-12-10 已發，slug: refrigerator-inverter-vs-fixed-frequency-power-guide）
- [x] 冰箱異味 4 大來源與除臭拆解（2026-12-11 已發，slug: refrigerator-odor-sources-deodorizing-guide）
- [x] 年終清倉冰箱怎麼看：製造年份、展示機與庫存機分辨（2026-12-18 已發，slug: refrigerator-year-end-clearance-display-stock-guide；不編折扣，講查證方法）
- [x] 尾牙獎金買家電：趕補助倒數還是等過年後清倉（2026-12-21 已發，slug: year-end-bonus-appliance-subsidy-vs-clearance-guide；補助與退稅期限已查能源署官網、財政部稅務入口網）
- [x] 冰箱年菜塞爆耗電：塞到幾成才傷、熱食進冰箱怎麼放（2026-12-21 核准補題；與冰箱冬天耗電文分工，本文只談年菜塞滿與冷流循環）
- [x] 冰箱舊換新回收聯單怎麼拿：回收流程與沒聯單怎麼辦（2026-12-26 已發，slug: refrigerator-old-unit-recycling-slip-guide；查能源署懶人包與問答 G-5/G-6/G-12/G-14、環境部資源循環署 2027 年起聯單停發公告；本文只談冰箱回收這一端，不重寫申請送件）

### 洗衣機
- [x] 冬天厚被子洗不動？洗衣機公斤數挑錯的 3 個徵兆（2026-12-01 已發，slug: washing-machine-winter-blanket-capacity-signs）
- [x] 洗脫烘烘不乾的 5 個原因：從裝機位置查起（2026-12-07 已發，slug: washer-dryer-not-drying-troubleshooting）
- [x] 洗衣機脫水震動大？陽台地面與水平調整 3 招（2026-12-12 已發，slug: washing-machine-spin-vibration-leveling-guide）
- [x] 洗衣機陽台水電檢查：買之前先量這 4 個尺寸（2026-12-15 已發，slug: washing-machine-balcony-measure-before-buying-guide；與既有陽台水電安裝指南分工，本文只談買前量測）
- [x] 滾筒洗衣機冬天門圈發霉：洗完這 3 個動作差很多（2026-12-19 已發，slug: front-load-washer-door-gasket-mold-winter-guide）
- [x] 洗衣機洗羽絨衣：水溫、洗劑與烘乾蓬鬆的順序（2026-12-22 已發，slug: washing-machine-down-jacket-washing-guide；先對衣物洗標與洗衣機手冊，不寫通用保證）
- [x] 洗衣機過年大洗棉被：公斤數怎麼看、洗標與烘乾（2026-12-27 已發，slug: washing-machine-lunar-new-year-blanket-washing-guide；查 Panasonic NA-V170MDH／NA-V150MDH 手冊大件行程上限與不可洗清單、三星台灣大型衣物注意事項、織品標示基準洗標；本文只談過年大洗實作順序）

### 智慧電視
- [x] 冬天客廳換電視：尺寸與距離的 3 個速算（2026-12-02 已發，slug: tv-winter-living-room-size-quick-calc）
- [x] 電視尺寸升級：從 55 吋換 75 吋，客廳要先量哪 3 處（2026-12-08 已發，slug: tv-upgrade-55-to-75-measurements）
- [ ] OLED vs QLED 2026 選購決策：客廳光線是關鍵（與既有專欄 tv-oled-vs-qled 角度高度重複，2026-12-13 依撞題檢查跳過，待改角度再發）
- [x] 尾牙抽中家電怎麼辦：保固起算、發票名義與轉賣注意（2026-12-20 已發，slug: year-end-party-prize-appliance-warranty-invoice-guide；退稅與補助資格已查財政部稅務入口網、能源署作業要點、消保法第 25 條）
- [x] 電視壁掛 vs 電視櫃：安裝費用與安全檢查（2026-12-13 已發，slug: tv-wall-mount-vs-tv-stand-cabinet-guide）
- [x] 75 吋電視搬運實戰：電梯、樓梯、門寬 3 關（2026-12-16 已發，slug: tv-75-inch-delivery-elevator-stairs-door-guide；冰箱與洗衣隊列已全數發完，依輪流順序跳至電視取本題）
- [x] 電視看春節節目：全家一起看的距離與畫質設定（2026-12-23 已發，slug: tv-spring-festival-family-viewing-guide；多人側邊座位視角＋節目畫質設定，與尺寸速算文分工）
- [x] 電視春節後清倉怎麼看：製造年份、展示機與保固起算（2026-12-28 已發，slug: tv-clearance-display-stock-warranty-guide；冰箱與洗衣隊列已全數發完、依輪流跳至電視取本題，OLED 撞題題續跳過；查電器及電子商品標示基準、消保法第 25 條、Sony Store／LG 台灣官方保固範例、Samsung 官方展示模式說明；本文只談電視清倉查證，不編折扣）

## 配圖規範（2026-12-04 榮德拍板全站推廣）

- 每篇專欄一張主圖：AI 扁平編輯插畫，場景貼合主題；風格＝米白底 #FAF9F8＋墨線＋咖啡金 #A67C52、紙紋、16:9、圖內不放任何文字/數字/logo。
- 檔案：public/images/articles/<slug>.webp，寬 1280、WEBP quality 80（約 40–120KB）；Article 物件填 image 與 imageAlt（一句繁中描述）。
- 工具頁示意圖用手刻 SVG 線稿（src/components/tools/diagrams.tsx），標註字級以 390px 手機可讀為準（viewBox 720 寬時字 ≥21 單位），圖下附一句說明。
- 產圖後逐張目視自檢：無亂碼、無變形、色票正確；不合格重生（上限 1 次），仍不行先無圖發文並註明。
