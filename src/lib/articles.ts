import type { CategorySlug } from "./categories";
import type { AffiliateProduct } from "./monetization";
import type { ArticleVerification } from "./trust";
import {
  AC_FORMULA,
  AC_INSTALL_FEES,
  COMBINED_SUBSIDY_MAX,
  SCRAP_SUBSIDY,
  TAX_REFUND,
  formatTwd,
} from "./site-data";

export interface ArticleSection {
  heading: string;
  body: string[];
  callout?: {
    type: "tip" | "warning" | "note";
    title: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  keywords: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  featured?: boolean;
  image?: string; // 專欄主圖（public/images/articles/ 下的 webp）
  imageAlt?: string;
  imagePortrait?: boolean; // 直式主圖：文章頁整張完整顯示不裁切，卡片用 contain
  takeaways?: string[]; // 30秒重點摘要 (Apple Newsroom / Wirecutter 專業可讀性)
  sections: ArticleSection[];
  affiliateProducts?: AffiliateProduct[];
  verification?: ArticleVerification;
  relatedToolSlug?: string;
}

export const articles: Article[] = [
  {
    slug: "ac-2026-subsidies-and-tax-refund",
    image: "/images/articles/ac-2026-subsidies-and-tax-refund.webp",
    imageAlt: "在家算冷氣補助與退稅的插畫：計算機、存錢筒與新冷氣",
    title: `2026 冷氣補助與退稅怎麼申請？最多領 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元，兩筆分開領`,
    description:
      `買 1 級冷氣可以領兩筆錢：汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元（舊機要回收），加貨物稅退稅最高 ${formatTwd(TAX_REFUND.maxAmount)} 元（不用舊機也能領）。兩筆要分開申請，發票和回收聯單先留好，就不會被退件。`,
    category: "air-conditioner",
    keywords: ["冷氣補助", "冷氣退稅", "貨物稅退稅", "汰舊換新補助", "節能家電補助2026", "廢四機回收聯單"],
    publishedAt: "2026-08-18",
    updatedAt: "2026-08-18",
    readingMinutes: 6,
    featured: true,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      `1 級冷氣最多領 ${formatTwd(COMBINED_SUBSIDY_MAX)} 元：補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元＋退稅最高 ${formatTwd(TAX_REFUND.maxAmount)} 元，兩筆分開申請、分別入帳。`,
      "補助那筆要有舊冷氣回收才領得到。安裝當天記得拿「廢四機回收聯單」第三聯（就是回收證明，自己留的那張）。",
      "發票要寫清楚品牌和室內外機型號，只寫「家電一批」會被退件。",
      `退稅那筆線上就能辦：買後 ${TAX_REFUND.applyWindowMonths} 個月內申請，錢直接匯進你的存摺。`,
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "經濟部能源署節能補助專區與財政部稅務入口網節能電器退還減徵貨物稅規定",
      lastVerified: "2026-08-18",
      note: "依 2026 年度政府最新公布之節能與減稅方案實務編撰。",
    },
    sections: [
      {
        heading: "兩筆錢各領多少？誰可以領",
        body: [
          "台灣目前購買一級能效冷氣，主要享有兩筆互不衝突的政府補助與減稅，兩者可以「同時申請」。還在猶豫來不來得及，先看[補助最後幾天還來得及嗎，先看兩個日期](/subsidy-2026)：",
          `1. 經濟部【住宅家電汰舊換新節能補助】：每台補助新台幣 ${formatTwd(SCRAP_SUBSIDY.amount)} 元。條件是必須『汰舊換新』（買新冷氣同時報廢一台舊冷氣），且新機必須為能源效率 1 級產品。`,
          `2. 財政部【購買節能電器退還減徵貨物稅】：依冷房能力退稅 ${formatTwd(TAX_REFUND.ac.lowAmount)} 元至 ${formatTwd(TAX_REFUND.ac.highAmount)} 元。不論有無舊機報廢，只要購買符合一二級能效之新冷氣皆可退稅。噸數決定退稅級距，[先算你家要幾 kW 再挑機型](/tools/ac-calculator)。`,
        ],
        table: {
          headers: ["補助項目", "主管機關", "補助/退稅金額", "必備條件", "申請期限"],
          rows: [
            ["住宅家電汰舊換新", SCRAP_SUBSIDY.officialName, `固定 NT$ ${formatTwd(SCRAP_SUBSIDY.amount)} / 台`, "需有舊機報廢回收單 + 1級能效", `購買至 ${SCRAP_SUBSIDY.purchaseDeadline}、申請至 ${SCRAP_SUBSIDY.applyDeadline}`],
            [`減徵貨物稅 (額定冷房 < ${TAX_REFUND.ac.thresholdKw}kW)`, "財政部國稅局", `NT$ ${formatTwd(TAX_REFUND.ac.lowAmount)} / 台`, "一級或二級能效新機", `購買日起 ${TAX_REFUND.applyWindowMonths} 個月內（政策至 ${TAX_REFUND.policyDeadline}）`],
            [`減徵貨物稅 (額定冷房 ≥ ${TAX_REFUND.ac.thresholdKw}kW)`, "財政部國稅局", `NT$ ${formatTwd(TAX_REFUND.ac.highAmount)} / 台`, "一級或二級能效新機", `購買日起 ${TAX_REFUND.applyWindowMonths} 個月內（政策至 ${TAX_REFUND.policyDeadline}）`],
            ["合計最高現省", "中央雙重補助", `最高 NT$ ${formatTwd(COMBINED_SUBSIDY_MAX)} / 台`, "符合上述兩項條件", "依個別規定"],
          ],
        },
      },
      {
        heading: "安裝當天先拿好這幾張紙",
        body: [
          "許多消費者因現場漏拿單據而無法申請，建議在安裝當天向店家與師傅索取：",
          "1. 統一發票或電子發票證明聯：發票備註欄或品名必須清楚打上『室內機與室外機完整型號』，不可只寫冷氣一台。",
          "2. 廢四機回收聯單（第三聯消費者存查聯）：舊機拆走時，回收師傅必須當場填寫並簽名交付第三聯，上面需記載舊機回收地點與日期。聯單怎麼拿、沒拿到怎麼辦，[回收聯單第三聯怎麼拿](/blog/refrigerator-old-unit-recycling-slip-guide)有完整流程。",
          "3. 保證書/保固卡：需加蓋經銷商或安裝店章，並拍照上傳機身序號標籤。",
          "4. 申請人身分證正反面影本、存摺封面影本、最近一期台電電費單（電號戶名需與裝機地址相符）。",
        ],
        callout: {
          type: "warning",
          title: "常見被退件原因",
          text: "發票無詳細機型型號、或廢四機回收地址與新裝機地址不符，是國稅局與能源署退件率最高的前兩名原因！請開立發票時建議逐字核對型號字母。",
        },
      },
      {
        heading: "線上申請 3 步，錢匯進存摺",
        body: [
          "步驟 1：至『住宅家電汰舊換新節能補助』官網，以手機號碼驗證並上傳身分證、存摺、發票、電費單與廢四機聯單拍照檔，完成 3,000 元申請。",
          "步驟 2：至『財政部稅務入口網 - 購買節能電器退還減徵貨物稅專區』，免用憑證或使用健保卡/自然人憑證，填寫發票號碼與機號，完成 1,600~2,000 元退稅申請。",
          "步驟 3：約 15~30 個工作天審核通過後，退稅款將直接匯入指定的銀行或郵局存摺帳戶。還沒挑機的，[型號庫 30 台冷氣的補助後淨價](/models#ac)攤開對照再決定。",
        ],
      },
    ],
  },
  {
    slug: "ac-brand-comparison-taiwan",
    image: "/images/articles/ac-brand-comparison-taiwan.webp",
    imageAlt: "賣場展示牆上一排不同設計的冷氣插畫",
    title: "冷氣品牌怎麼選？大金、日立、國際牌、三菱電機、三菱重工差在哪",
    description:
      "五個日系冷氣品牌差在哪？先看你最在意什麼：安靜、省電、防霉，還是維修方便。CSPF 是省電分數，數字越高越省電。下面照需求對品牌，售價各通路不同，實際以購買通路報價為準。",
    category: "air-conditioner",
    keywords: ["冷氣品牌推薦", "大金冷氣", "日立冷氣", "國際牌冷氣", "三菱電機冷氣", "三菱重工冷氣", "冷氣比較"],
    publishedAt: "2026-08-18",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    featured: true,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "想要安靜、客廳又長：可以看三菱重工（送風距離長）和大金（溫度濕度一起控制、低速運轉穩定）。",
      "在意維修方便和防霉：可以看國際牌 Panasonic（服務站多、nanoeX 抑菌除臭）。",
      "想自己拆洗方便：可以看三菱電機（出風葉片可以掀開清）。",
      "在意規格齊全、維修方便：可以看日立 Hitachi（有凍結洗淨功能）。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "台灣各大品牌 2026 原廠型錄、CSPF 標章登錄數據與第一線維修工程技師反饋",
      lastVerified: "2026-12-06",
      note: "客觀評析各品牌系列定位，不偏袒單一廠商。2026-12-06 對各品牌官方型錄頁更正系列世代標籤，並加註富士通台灣銷售年底結束聲明。",
    },
    sections: [
      {
        heading: "五個品牌各有什麼特色？對照表",
        body: [
          "在台灣冷氣市場，日系品牌佔據超過 80% 的家用高階份額。各品牌的核心強項與性格差異非常鮮明。保固是挑品牌關鍵，[品牌保固年限對照](/tools/ac-brand-matrix)先看再比功能：",
        ],
        table: {
          headers: ["品牌", "2025/2026 現行最新主力系列", "核心技術亮點", "優勢", "選購注意點"],
          rows: [
            ["大金 Daikin", "橫綱 Z / 橫綱 Y 系列 (取代舊X/V)", "溫濕雙控 (Hybrid Cooling)、閃流放電、康達氣流", "恆溫極佳、體感不濕黏、低頻穩定 19dB", "室外機體積偏大，陽台需預留安裝空間"],
            ["國際牌 Panasonic", "VX / UX / UJ 系列 / UK-U 標準", "離線智能聲控、nanoe™ X 48兆、彩色LCM面板", "省電分數 CSPF 最高 7.42、服務站多", "部分入門款需注意風切聲調校"],
            ["日立 Hitachi", "尊榮 NTB/NJF / 頂級 N/JP1 系列", "凍結洗淨 3.0⁺ (室內外機油污加熱軟化)、iWarm 暖房", "自體清潔完善、在地維修成熟、規格齊全", "選購需注意頂級與入門款產地用料差異"],
            ["三菱重工 MHI", "未來 ZSXT2 / 晴空 ZST2 / 朝日 ZTLT2", "JET 航太噴射氣流 (送風達17m)、壓縮機15年保固", "超長距離送風、冷房速度極快、耐操", "全台展示點較少、以專業經銷商為主"],
            ["富士通 / 日本將軍", "nocria Z / 高級·優級系列", "自動清濾網機器人、全機 7 年保固（2026年起）、0.5℃溫控", "免手動洗濾網、全機7年保固", "台灣銷售 2026 年底結束（官方聲明保固售後持續）；旗艦款機身較厚實"],
          ],
        },
      },
      {
        heading: "照你家情況挑：臥室、客廳、防霉",
        body: [
          "1. 淺眠怕吵的臥室：可以看三菱電機 GR 系列或大金橫綱 Z/Y 系列，低速運轉音約 19dB（很小聲）。",
          "2. 長型客餐廳、挑高大客廳：可以看三菱重工晴空 ZRT2 / ZST2 系列，送風距離約 12～17 公尺。",
          "3. 在意防霉、家中有過敏兒：可以看國際牌 VX/UX 系列或日立尊榮 NTB 系列，有抑菌和自動洗淨功能。",
          "4. 租屋處 / 小資預算優先：選擇【國際牌 UJ/UK-U 標準系列】或各大二線一級能效變頻（如禾聯、聲寶、東元），兼顧預算與節能補助。[補助 3,000 元 12/31 前要完成買機與回收](/subsidy-2026)，買機時點先排好。品牌定下來之後，看[同噸數三家旗艦 10 年總持有差多少](/blog/daikin-hitachi-panasonic-36kw-compare)，再到[30 台冷氣型號與淨價一次看](/models#ac)。",
        ],
        callout: {
          type: "tip",
          title: "技師提醒",
          text: "冷氣耐用度有 70% 決定在安裝品質（抽真空、排水坡度、銅管喇叭口）。安裝品質會影響漏水、漏冷媒等問題，施工方式值得事先了解。",
        },
      },
    ],
  },
  {
    slug: "air-conditioner-tonnage-guide",
    image: "/images/articles/air-conditioner-tonnage-guide.webp",
    imageAlt: "用捲尺量客廳坪數選冷氣噸數的插畫",
    title: "冷氣坪數怎麼算？幾坪買幾噸（kW），西曬、頂樓要買大一點嗎？",
    description:
      "買太小吹不涼、買太大又多花錢。先量房間幾坪，再對照表看要買幾噸；kW 是冷氣大小的單位，數字越大吹的坪數越大。頂樓、西曬的房間要再買大一點，下面一次算給你看。",
    category: "air-conditioner",
    keywords: ["冷氣坪數", "冷氣噸數", "1坪幾噸冷氣", "冷氣容量計算", "kW換算", "變頻冷氣挑選"],
    publishedAt: "2026-08-01",
    updatedAt: "2026-08-18",
    readingMinutes: 6,
    featured: true,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "先抓大概：一般房間每坪約需要 0.55～0.58 kW。5 坪房間大約買 2.8～3.6kW 那一級。",
      "頂樓、西曬、大落地窗的房間比較熱，要買大 15%～20%，不然中午會吹不涼、電費也更高。",
      "挑機型看 kW 數字，不要只聽「幾噸」的俗稱——同一句「1 噸」，各家 kW 可能不一樣。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "各大品牌原廠型錄冷房能力 (kW) 與 CSPF 能源效率標示",
      lastVerified: "2026-08-18",
      note: "依台灣經濟部能源署能效標準與第一線冷氣安裝工程經驗整理，非廠商業配。",
    },
    sections: [
      {
        heading: "為什麼大小買對，比挑品牌更重要？",
        body: [
          "買冷氣時，消費者常把焦點放在品牌或功能，但實務上「噸數選錯」才是最常見的後悔原因。",
          "噸數過小：壓縮機長時間全速超頻運轉，房間永遠降不到設定溫度，不僅耗電量暴增，壓縮機壽命也會大幅縮短。",
          "噸數過大：冷房雖快，但壓縮機頻繁降頻或停止除濕，導致室內忽冷忽熱且體感潮濕悶熱，初期購機成本也平白多花數千至上萬元。",
        ],
        callout: {
          type: "warning",
          title: "記住這一句",
          text: "冷氣容量宜「寧大勿小」，但僅需抓在安全餘裕（多 10%～15%），切勿盲目買過大機種。",
        },
      },
      {
        heading: "幾坪買多大？對照表在這裡",
        body: [
          "在台灣，傳統習慣稱「噸」，但原廠規格與能效標章皆以「kW（千瓦）」為標準單位。",
          "基礎冷房能力計算公式：每 1 坪一般空間約需 500 kcal/h（約合 2.3 kW / 4 坪，即每坪約需 0.58 kW 冷房能力）。",
          "換算簡便速記：1 坪 ≈ 0.55～0.6 kW（約 0.2 台灣噸，以市售慣用 2.8 kW ≈ 1 噸換算）。懶得自己乘，[輸入坪數直接算建議 kW](/tools/ac-calculator)。",
        ],
        table: {
          headers: ["房間坪數", "空間類型", "建議冷房能力 (kW)", "建議市售噸數標示"],
          rows: [
            ["3～4 坪", "單人臥室 / 書房", "2.2 kW ～ 2.8 kW", "約 0.8～1.0 噸 (2.2~2.8kW)"],
            ["4～6 坪", "主臥房 / 一般雅房", "2.8 kW ～ 3.6 kW", "約 1.0～1.3 噸 (2.8~3.6kW)"],
            ["6～8 坪", "主臥加衛浴 / 小客廳", "4.1 kW ～ 5.0 kW", "約 1.5～1.8 噸 (4.1~5.0kW)"],
            ["8～10 坪", "客餐廳開放空間", "5.0 kW ～ 6.3 kW", "約 1.8～2.3 噸 (5.0~6.3kW)"],
            ["10～14 坪", "大客廳 / 透天大空間", "7.1 kW ～ 8.5 kW", "約 2.5～3.0 噸 (7.1~8.5kW)"],
          ],
        },
      },
      {
        heading: "這 4 種房間要買大一點",
        body: [
          "如果你的空間有以下情況，請在基礎需求上主動上調冷房能力：",
          "1. 頂樓加蓋或頂樓戶：上方無遮蔽，烈日直曬天花板聚熱嚴重，建議增加 15%～20%。",
          "2. 西曬嚴重：午後陽光直射大面積玻璃窗，建議增加 15%～20%。",
          "3. 挑高空間或客餐廳開放式：空間體積較大，且連接廚房熱源或走道，建議增加 10%～15%。",
          "4. 玻璃帷幕或大面積落地窗：熱輻射穿透率高，建議增加 10%。加完還是拿不定主意，[噸數買大一級還是剛好，情境試算](/blog/ac-oversize-vs-right-size-guide)幫你判斷。算完[照噸數看型號庫冷氣清單](/models#ac)，[1 級冷氣補助到 12/31，先排安裝](/subsidy-2026)。",
        ],
        callout: {
          type: "tip",
          title: "試算建議",
          text: "可直接使用「冷氣坪數與噸數計算器」，勾選環境條件即可自動算出精確 kW 與建議市售機型。",
        },
      },
    ],
  },
  {
    slug: "ac-install-pitfalls",
    image: "/images/articles/ac-install-pitfalls.webp",
    imageAlt: "技師站梯子安裝冷氣室內機的插畫",
    title: "冷氣安裝要注意什麼？標準安裝含什麼、哪些項目要另外加錢",
    description:
      "冷氣買回家，安裝還可能另外花錢：銅管太長、要裝鐵架、牆壁要洗洞，都不在標準安裝裡。先看懂哪些含、哪些另外算，安裝當天才不會手忙腳亂。市場常見區間、僅供參考，各通路報價不同，實際以購買通路報價為準。",
    category: "air-conditioner",
    keywords: ["冷氣安裝", "冷氣注意事項", "冷氣施工", "冷氣加價行情", "室外機散熱", "抽真空", "銅管超長"],
    publishedAt: "2026-08-17",
    updatedAt: "2026-08-18",
    readingMinutes: 8,
    featured: true,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "標準安裝只含基本項目；銅管超長、洗洞、鐵架另外算，常見再加約 3,000～8,000 元（僅供參考）。買之前先問清楚每一項多少錢。",
      "抽真空（把管子裡的空氣和水氣抽乾）至少要抽 15～20 分鐘，這一步做確實，冷氣才耐用。",
      "裝完先倒 500～1,000cc 水試排水：水順順流出去、牆面沒漏水，再簽收。",
    ],
    verification: {
      levels: ["field-tested", "myth-busted"],
      specSource: "冷氣安裝標準作業規範",
      lastVerified: "2026-08-18",
      note: "整理常見施工注意事項，購買前與安裝當日可先了解。",
    },
    sections: [
      {
        heading: "哪些項目要另外付錢？常見行情",
        body: [
          `各通路的「標準安裝」通常包含 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管、明管施工與一般電源插座，超出部分另外計費；包含項目與自費計算方式各通路不同。以下為市場常見區間（${AC_INSTALL_FEES.pendingRetailNote}）：`,
        ],
        table: {
          headers: ["常見自費項目", "規格說明", "市場常見區間 (新台幣，僅供參考)"],
          rows: AC_INSTALL_FEES.items.map((fee) => [fee.item, fee.spec, fee.price]),
        },
      },
      {
        heading: "安裝當天，盯好這 3 件事",
        body: [
          "1. 抽真空時間確認：新冷媒對水分與空氣敏感。標準工法是使用真空泵抽真空至少 15～20 分鐘，並靜置觀察壓力表是否回升，確認管路無漏氣與水氣。",
          "2. 銅管喇叭口製作：銅管接頭處喇叭口若擴管不均或扭力板手鎖附力道不對，極易在使用 1～2 年後慢速漏冷媒。",
          "3. 排水防漏測試：完工後可在室內機集水盤倒入 500cc～1000cc 清水，確認水流從室外排水端順暢流出，室內機接縫與牆面無滲水。報價細節先看[銅管、鐵架、洗洞各加多少錢](/blog/ac-quote-redline-breakdown)，再用[安裝加價先用預判器估一遍](/tools/ac-install-cost-estimator)。外牆施工先確認要不要通報：[2027 起三種高風險施工要先通報](/blog/ac-install-dangerous-work-notification-2027)。趕補助的，[補助期限卡安裝排程，先看日期](/subsidy-2026)。",
        ],
      },
    ],
  },
  {
    slug: "refrigerator-japanese-vs-french-door",
    image: "/images/articles/refrigerator-japanese-vs-french-door.webp",
    imageAlt: "日系多門冰箱與法式對開冰箱並排比較的插畫",
    title: "冰箱日系多門 vs 法式對開怎麼選？蔬果室在中間好用嗎",
    description:
      "日系多門（Panasonic、日立、三菱）和法式四門對開（LG、Samsung、Whirlpool）差在哪？看蔬果室位置、製冰管路好不好清、大湯鍋放不放得下，還有你家廚房寬不寬。",
    category: "refrigerator",
    keywords: ["日系多門冰箱", "法式對開冰箱", "蔬果室在中間", "自動製冰清潔", "冰箱收納", "日本原裝冰箱"],
    publishedAt: "2026-08-18",
    updatedAt: "2026-08-18",
    readingMinutes: 7,
    featured: true,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "常煮飯、常拿青菜：蔬果室在中間的機種比較順手（如 Panasonic、日立特定系列），不用一直彎腰蹲下。",
      "常放大湯鍋、整隻雞：法式十字對開上方比較寬、沒有中間隔板，大東西比較好放。",
      "在意冰塊味道：日系多門多半有獨立製冰室、給水管路可以拆洗，冰塊比較不容易沾到生肉海鮮味。",
      "廚房不大：日系多門有窄身機種，約 60～65cm 寬就能做到 500L 左右。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "Panasonic、Hitachi、Mitsubishi Electric、LG 台灣官方技術手冊與展示機量測",
      lastVerified: "2026-08-18",
    },
    sections: [
      {
        heading: "兩種門型差在哪？5 件事一次比",
        body: [
          "台灣家庭在選購高階冰箱時，最常陷入「日系窄身多門」與「大器法式十字門」的選擇困難。門型之前[先算幾個人要幾公升](/tools/refrigerator-calculator)，容量定了再比門型：",
        ],
        table: {
          headers: ["評比項目", "日系五門 / 六門 (日本原裝)", "法式十字四門 (美韓系大寬幅)"],
          rows: [
            ["廚房寬度佔用", "機身較窄（約 60～68.5cm）", "機身較寬 (約 83~91cm)，需大廚房空間"],
            ["蔬果室位置", "多配置在『中層』或可自選，免彎腰好拿取", "通常在冷藏室最下方抽屜，拿重菜需微蹲"],
            ["自動製冰與防臭", "獨立獨立冰室，管路與濾網可全拆洗防發霉", "部分與冷凍室共用或整合於門冰水系統"],
            ["大鍋具/整盒蛋糕收納", "層板可折疊，但橫向寬度受限 (約 50~58cm)", "無中梁超寬大平層 (橫寬 70~80cm+)，大鍋直接進"],
            ["保鮮功能", "微凍結 (-3°C)、瞬冷凍、白金蔬果睡眠保鮮", "多重立體冷流、對稱分區溫控、敲敲門透視"],
          ],
        },
      },
      {
        heading: "自動製冰管路要清，不然冰塊會有味道",
        body: [
          "台灣氣候潮濕炎熱，冰箱自動製冰機的「給水盒、供水管路、製冰盤」若無法拆卸清洗，容易滋生黑斑與水垢。",
          "日系三大品牌（Panasonic、Hitachi、Mitsubishi）目前皆已做到『全管路可拆洗』，供水幫浦與濾網可整組拆下沖洗，給家人喝冰水最安心。",
          "購買時建議確認給水路徑是否標明『清潔可拆』，並定期每週清洗給水箱與更換淨水濾芯。擺放前[廚房散熱空間要留多少](/blog/refrigerator-ventilation-clearance-power-guide)先量好，再到[12 台冰箱型號與淨價](/models#fridge)挑機；[冰箱補助 3,000 元到 12/31](/subsidy-2026)，舊機回收排程別壓線。",
        ],
      },
    ],
  },
  {
    slug: "refrigerator-costco-stocking-guide",
    image: "/images/articles/refrigerator-costco-stocking-guide.webp",
    imageAlt: "把好市多大量採買食材放進冰箱的插畫",
    title: "常去好市多，冰箱冷凍庫要買多大？先看冷凍佔比",
    description:
      "常買好市多牛排、冷凍水餃和炸物，冷凍庫總是塞不下？先看冷凍庫佔整台的比例，再看 -3°C 微凍結（肉不完全凍硬、好切）這類功能用不用得上。",
    category: "refrigerator",
    keywords: ["Costco冰箱", "大冷凍冰箱", "好市多採買", "微凍結", "瞬冷凍", "生鮮保鮮"],
    publishedAt: "2026-08-18",
    updatedAt: "2026-08-18",
    readingMinutes: 6,
    featured: false,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "常去好市多買冷凍食品，冷凍庫建議至少 160L，佔整台約 30%～38% 比較夠放。",
      "-3°C 微凍結：肉不會完全凍硬，不用先解凍就能切片，血水比較不會流失。",
      "急凍鋁盤：用金屬盤快速降溫，肉汁比較留得住。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "日本水產研究保鮮數據與各大品牌大冷凍室容量登錄表",
      lastVerified: "2026-08-18",
    },
    sections: [
      {
        heading: "冷凍庫要佔多少才夠放？",
        body: [
          "傳統冰箱通常冷藏佔 75%、冷凍僅佔 25%。但如果你習慣每兩週去一次 Costco 採購牛小排、鮭魚切片、大包水餃與冷凍蔬菜，傳統冷凍庫一定會爆滿溢出。總容量怎麼抓，先看[幾個人買幾公升速查](/blog/refrigerator-capacity-guide)。",
          "建議選擇「大冷凍比例機型」（如三菱電機會有超大冷凍室設計，或具備彈性變溫室可整格切換為冷凍的日系六門款式）。拿不定主意的，[輸入人數算建議公升數](/tools/refrigerator-calculator)，再對照[型號庫冰箱冷凍容量](/models#fridge)挑機。",
        ],
        table: {
          headers: ["採買頻率與生活型態", "建議總容量", "建議最低冷凍庫容量", "推薦配置"],
          rows: [
            ["平日外食，偶爾好市多買零食", "400L ～ 500L", "約 110L ～ 130L", "標準雙門 / 三門"],
            ["每月 1 次好市多大採購", "500L ～ 600L", "約 150L ～ 180L", "日系五門/六門大冷凍款"],
            ["每週 1 次好市多大量生鮮囤貨", "600L ～ 750L+", "約 200L ～ 260L+", "法式四門 / 專屬冷凍櫃搭配"],
          ],
        },
      },
    ],
  },
  {
    slug: "refrigerator-capacity-guide",
    image: "/images/articles/refrigerator-capacity-guide.webp",
    imageAlt: "冰箱裝滿食材、全家在餐桌用餐的廚房插畫",
    title: "冰箱公升數怎麼挑？幾個人買幾公升，常去好市多要加大嗎？",
    description:
      "買太小天天塞不下，買太大佔廚房又多花電費。先看家裡幾個人、多久煮一次、常不常大量採買，再決定要幾公升；最後量一下門進不進得去、旁邊要留多少散熱空間。",
    category: "refrigerator",
    keywords: ["冰箱容量", "冰箱公升數", "冰箱推薦", "對開冰箱", "多門冰箱", "冰箱選購", "冰箱尺寸丈量"],
    publishedAt: "2026-08-08",
    updatedAt: "2026-08-18",
    readingMinutes: 7,
    featured: true,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "先用這個公式抓大小：人數 × 70L ＋ 常備食材 100L ＋ 預留空間 70L。4 人家庭大約 450L 起跳。",
      "常去好市多買肉和冷凍食品，冷凍庫要佔整台 35% 以上，總容量再加大 100～150L 才夠放。",
      "冰箱旁邊要留散熱縫：日系機種左右各留 0.5～1cm 就夠；美韓系對開兩側留 2～5cm、上方留 5～10cm。",
      "下單前量門：電梯門、大門、廚房門的實際可過寬度，要比冰箱最窄的那一邊再寬 5 公分以上，才不會送到家進不去。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "Panasonic、Hitachi、Mitsubishi 日本原廠容量手冊與台灣物流配送實務規範",
      lastVerified: "2026-08-18",
      note: "依台灣家庭採買習慣與都會住宅格局精準推算，非一般空泛理論。",
    },
    sections: [
      {
        heading: "幾個人買幾公升？速查表",
        body: [
          "冰箱是全天 24 小時不間斷運轉的家電，容量過小會塞到 100% 滿載阻礙冷流循環導致耗電，容量適中（維持 70% 儲存率）保鮮效果最好且最省電。",
          "以下為台灣家庭依居住人數與烹飪習慣之標準建議容量：",
        ],
        table: {
          headers: ["家庭結構", "採買與烹飪習慣", "建議公升數 (L)", "推薦門型與特色"],
          rows: [
            ["單身外食族", "外食為主、冰飲料零食、少量水果", "150L ～ 250L", "雙門簡約款 / 兩門一級變頻"],
            ["2 人新婚小家庭", "平日外食，週末自煮、全聯每週補貨", "350L ～ 480L", "日系三門 / 窄身五門 (約60cm寬)"],
            ["3～4 人核心家庭", "每週自煮 3~5 天、偶爾好市多大採買", "500L ～ 600L", "日系五門/六門 (獨立蔬果與製冰)"],
            ["5 人以上大家庭", "天天開伙、大量冷凍肉品、常備湯鍋", "600L ～ 750L+", "法式十字四門 / 美式對開大容量"],
          ],
        },
      },
      {
        heading: "常囤貨的人，冷凍庫要夠大",
        body: [
          "傳統雙門冰箱的冷凍室通常僅佔總容量的 20%~25%，冷藏室佔 75% 以上。如果平常習慣去全聯買當日菜肉，傳統比例尚可應付。",
          "但若每 2~3 週去一次 Costco 採購牛小排、鮭魚切片、大包水餃與冷凍蔬菜，冷凍室一定會在 3 天內塞爆。建議選擇「大冷凍比例機型」（如三菱電機大冷凍室、日立獨立冷凍抽屜、或法式對開雙下冷凍室），冷凍容量需達到 160L~220L 以上。[常囤貨冷凍佔比怎麼抓](/blog/refrigerator-costco-stocking-guide)有採買頻率對照。",
        ],
        callout: {
          type: "tip",
          title: "加分功能",
          text: "可優先挑選具備「-3°C 微凍結 / 瞬冷凍」技術之機種，生鮮肉品免完全凍硬結冰，免解凍即可直接下刀切片，血水肉汁不流失。",
        },
      },
      {
        heading: "送到家進不去怎麼辦？先量這 3 個地方",
        body: [
          "台灣每年因「進不去門」導致的退貨率高居家電之冠。建議在下單前丈量以下 3 個位置的淨尺寸：",
          "1. 電梯門淨寬：門全開寬度需比機身寬度多 5cm，且電梯內箱對角線深度需大於冰箱外箱長度。",
          "2. 住家大門玄關：防盜外鐵門若無法開到 90 度以上，實際可用門縫寬度會大幅縮減，需扣除門鎖把手突出厚度。",
          "3. 廚房走道與水龍頭：廚房門寬度雖然足夠，但進門後若有一字型流理台水龍頭阻擋，冰箱可能無法轉向旋轉定位。尺寸細節看[大門電梯進得去嗎，先量尺寸](/blog/refrigerator-kitchen-clearance-guide)，量完到[12 台冰箱淨價清單](/models#fridge)挑機；[舊換新補助 12/31 前完成回收](/subsidy-2026)。",
        ],
      },
    ],
  },
  {
    slug: "inverter-vs-fixed-ac",
    image: "/images/articles/inverter-vs-fixed-ac.webp",
    imageAlt: "變頻冷氣平穩送風與定頻冷氣間歇運轉對比插畫",
    title: "變頻冷氣 vs 定頻冷氣電費差多少？每天開 8 小時算給你看",
    description:
      "變頻就是冷氣會自己調整出力：涼了就小力運轉、不停機；定頻只有全開和停機兩種，忽冷忽熱又耗電。每天開 8 小時，每月電費差多少、換新機幾年回本，下面用數字算給你看。CSPF 是省電分數，數字越高越省電。",
    category: "air-conditioner",
    keywords: ["變頻冷氣", "定頻冷氣", "CSPF能效", "冷氣電費試算", "變頻冷氣省電", "冷氣回本年限"],
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-18",
    readingMinutes: 7,
    featured: false,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "定頻只有全開、停機兩種；變頻涼了之後用 15%～30% 的小出力繼續吹，不用一直重新啟動，所以省電。",
      "5 坪房間（3.6kW）每天開 8 小時：1 級變頻比舊定頻每月省約 800～1,400 元，夏天 4 個月省約 3,500～5,500 元。",
      "再加補助 $3,000＋退稅 $2,000（最多領回 $5,000，事後申請入帳、不是現場折價），換新機多花的錢通常 1.5～2 年靠省下的電費就回本。",
    ],
    verification: {
      levels: ["spec-verified", "myth-busted"],
      specSource: "經濟部能源署 CSPF 標章測試數據與台電夏月階梯電價試算表",
      lastVerified: "2026-08-18",
      note: "以台灣夏季平均室溫 33°C 與室內設定 26°C 為基準條件量測。",
    },
    sections: [
      {
        heading: "為什麼定頻比較耗電？",
        body: [
          "1. 定頻冷氣（Fixed-Speed）：壓縮機只有「全速 100% 輸出」與「完全停機 0%」兩種狀態。開機後壓縮機全速運轉直到室溫降至設定溫度（例如 26°C），隨即停機；約 5~10 分鐘後室溫回升到 27.5°C，壓縮機再度全載啟動。頻繁啟動瞬間電流高達正常運轉的 4~6 倍，造成大量電力浪費且室內忽冷忽熱。",
          "2. 變頻冷氣：剛開機先全力降溫，涼了之後自動降到小出力（約 15%～25%）慢慢吹，溫度比較穩，也比較省電。",
        ],
        table: {
          headers: ["評比項目", "一級能效變頻冷氣", "傳統定頻冷氣"],
          rows: [
            ["CSPF 能源效率比", "高達 6.5 ～ 7.42 kWh/kWh", "僅約 2.8 ～ 3.4 kWh/kWh"],
            ["耗電量 (開8小時/天)", "約 2.5 ～ 3.8 度電 / 天", "約 7.5 ～ 11.0 度電 / 天"],
            ["室內溫差體感", "恆溫穩定 (溫差 ±0.5°C)", "忽冷忽熱 (溫差 ±2°C)，半夜容易被冷醒或熱醒"],
            ["運轉噪音", "低頻運轉極安靜 (約 19~24 dB)", "壓縮機反覆啟閉喀噠聲明顯 (約 40~50 dB)"],
            ["2026 政府補助", "可享汰舊換新+退稅最高 $5,000", "無任何補助與退稅資格"],
          ],
        },
      },
      {
        heading: "每天吹 8 小時，每月差多少錢？",
        body: [
          "以台灣都會區最常見的 5 坪臥室（安裝 3.6kW 一級能效冷氣）為例，台電夏月住宅平均每度電以 4.5 元計算：",
          "• 定頻冷氣：每天開 8 小時約耗電 8.5 度，單月電費約 NT$ 1,148 元。",
          "• 一級變頻：每天開 8 小時約耗電 2.8 度，單月電費約 NT$ 378 元。",
          "• 單月差額：每台每月直接現省 NT$ 770 元！若家中有 3 台冷氣且夏月每天開 10~12 小時，一整個夏季（6~9月）電費差價高達 NT$ 12,000 元以上！換機前[先算坪數對應的噸數](/tools/ac-calculator)，再到[型號庫看年耗電量挑機](/models#ac)；變頻多為 1 級，[1 級變頻補助與退稅怎麼領](/subsidy-2026)先確認期限。",
        ],
        callout: {
          type: "tip",
          title: "什麼情況可以先不換？",
          text: "一年開機天數少於 15 天的純儲藏室、或每週僅使用 1~2 小時的客房。只要是臥室睡眠或日常客廳，一律強烈建議直上一級變頻。",
        },
      },
    ],
  },
  {
    slug: "washing-machine-drum-vs-top",
    image: "/images/articles/washing-machine-drum-vs-top.webp",
    imageAlt: "滾筒洗衣機與直立式洗衣機並排的插畫",
    title: "滾筒洗衣機 vs 直立洗衣機怎麼選？用水、洗多久、陽台空間一次比",
    description:
      "滾筒是把衣服舉起來再摔下去洗，像用手拍打；直立是靠水流搓揉。哪種比較省水、洗一趟多久、衣服會不會打結、陽台放不放得下，下面一次比給你看。",
    category: "washing-machine",
    keywords: ["滾筒洗衣機", "直立洗衣機", "洗衣機推薦", "洗脫烘一體", "熱泵乾衣機", "洗衣機比較", "陽台空間"],
    publishedAt: "2026-08-10",
    updatedAt: "2026-08-18",
    readingMinutes: 8,
    featured: true,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "滾筒：用水約少一半，衣服不打結、比較不磨損，還能用 40～60°C 溫水洗。襯衫、針織、嬰兒衣服適合這種。",
      "直立：洗得快（35～45 分鐘），隨時可以掀蓋加衣服，價格也比較便宜。運動服、沾泥沙的衣服適合這種。",
      "先量陽台：滾筒門往前開，前面要留 70～80cm；直立蓋往上掀，上面要留 40～50cm，不能有釘死的層架擋住。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "經濟部水利署省水標章測試數據與台灣紡織品耐洗性實驗",
      lastVerified: "2026-08-18",
      note: "依台灣水質硬度、陽台通風環境與常見洗劑特性深度評比。",
    },
    sections: [
      {
        heading: "兩種怎麼洗？6 件事一次比",
        body: [
          "滾筒洗衣機與直立式洗衣機在洗滌原理上有根本性的差異。比之前先[幾個人洗幾公斤先算](/tools/washing-machine-calculator)，想連烘衣一起解決的，[洗脫烘一體適合哪些家庭](/blog/who-should-not-buy-washer-dryer)先評估；型號看[型號庫洗衣機清單](/models#washer)：",
        ],
        table: {
          headers: ["評比項目", "滾筒式洗衣機 (Front-Load)", "直立式洗衣機 (Top-Load)"],
          rows: [
            ["洗淨原理", "重力落差「摔打式」，模擬棒槌拍打", "底盤渦輪旋轉「水流搓揉式」"],
            ["耗水量", "極低（約 40～70 公升/次，省水 50%+）", "較高（約 110～180 公升/次）"],
            ["衣物保護與打結", "極佳，衣物完全不打結、毛球磨損極低", "易打結拉扯，細緻衣物需裝洗衣袋"],
            ["洗程時間", "較長（標準約 60～90 分鐘，含溫水加溫）", "快速（標準約 35～45 分鐘）"],
            ["溫水洗淨與除蟎", "內建電熱管，支援 40°C去油/60°C殺菌", "多數僅支援冷水（少數高階款需接熱水管）"],
            ["烘衣整合功能", "支援洗脫烘一體或上方堆疊熱泵乾衣機", "僅有簡易冷風乾燥（無法真正烘乾衣物）"],
          ],
        },
      },
      {
        heading: "陽台放得下嗎？先量開門空間",
        body: [
          "選購時許多人只看機身寬度，卻忽略了「開門後的實際操作空間」：",
          "1. 滾筒洗衣機：機身為前方側開門。除了機身深度（約 65~75cm）外，前方必須保留至少 75 公分以上的開門半徑與蹲下取衣空間。若陽台走道狹窄（寬度小於 100cm），開門時人會卡在欄杆與門片之間。",
          "2. 直立洗衣機：機身為上方掀蓋。機身上方需預留 45~55 公分的掀蓋高度。若陽台上方已安裝熱水器、升降曬衣架或固定式系統置物吊櫃，會導致上蓋無法完全直立開啟。下單前[陽台水電與尺寸先量](/blog/washing-machine-balcony-measure-before-buying-guide)，免得買回來卡住。",
        ],
        callout: {
          type: "warning",
          title: "排水先檢查",
          text: "滾筒洗衣機排水為「瞬時強制高揚程泵浦排水」，排水速度極快。若陽台落水孔直徑較小或管路老舊，容易因泡沫瞬間回堵導致陽台淹水，建議更換為「滾筒專用防臭防溢落水接頭」。",
        },
      },
    ],
  },
  {
    slug: "tv-size-distance-guide",
    image: "/images/articles/tv-size-distance-guide.webp",
    imageAlt: "在沙發上看大電視的客廳插畫",
    title: "電視觀看距離怎麼算？沙發離電視 2～3.5 公尺，買幾吋剛好",
    description:
      "買 65 吋怕太近、買 55 吋怕太小？先量沙發到電視幾公尺，再對照表挑吋數。看電影想要包覆感（THX 40°）和日常看電視舒服（SMPTE 30°）有兩種距離，下面都列給你。",
    category: "tv",
    keywords: ["電視尺寸", "電視幾吋", "電視觀看距離", "65吋電視距離", "75吋電視", "4K電視尺寸計算", "電視壁掛高度"],
    publishedAt: "2026-08-12",
    updatedAt: "2026-08-18",
    readingMinutes: 7,
    featured: true,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "現在電視多是 4K（畫面很細），坐近一點也看不到格子，距離只要以前 1080P 的一半就夠。",
      "想要像電影院的包覆感：沙發離電視 2.0 公尺選 65 吋、2.3 公尺選 75 吋、2.6 公尺選 85 吋。",
      "量距離別量牆到牆：扣掉沙發厚度（約 80cm）和電視櫃深度（約 45cm），剩下才是你眼睛到電視的距離。",
      "電視掛多高？螢幕中心大約跟坐下時的眼睛一樣高（離地約 100～110 公分），掛太高脖子會痠。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "THX Certified Cinema 規範與 SMPTE（電影電視工程師協會）標準視角計算公式",
      lastVerified: "2026-08-18",
      note: "依 16:9 4K UHD 面板解析度與人眼視網膜視角極限量測編撰。",
    },
    sections: [
      {
        heading: "沙發幾公尺，買幾吋？對照表",
        body: [
          "過去買 1080P 電視時，若坐太近會看到粗糙的像素格點；但在 4K UHD（3840×2160）世代，即便近距離觀看畫面依然銳利無比。",
          "選擇電視尺寸應依據觀看視角（Field of View, FOV）。懶得對表的，[輸入距離算建議吋數](/tools/tv-distance)：",
          "• THX 40° 劇院沉浸視角：如同坐在電影院最佳帝王位，觀賞 Netflix、4K 電影與 PS5 3A 遊戲沉浸感最震撼。",
          "• SMPTE 30° 日常舒適視角：視野涵蓋全畫面，長時間觀看新聞、綜藝節目與 YouTube 眼睛不易疲勞。",
        ],
        table: {
          headers: ["電視吋數", "螢幕本體寬度 (cm)", "THX 劇院沉浸距離 (40°)", "SMPTE 日常舒適距離 (30°)", "推薦使用空間"],
          rows: [
            ["50 吋", "約 110 公分", "約 1.5 公尺", "約 2.0 公尺", "主臥房 / 個人小套房"],
            ["55 吋", "約 121 公分", "約 1.7 公尺", "約 2.3 公尺", "小客廳 / 臥室大套房"],
            ["65 吋", "約 144 公分", "約 2.0 公尺", "約 2.7 公尺", "台灣大樓主流客廳 (2.0~2.8m)"],
            ["75 吋", "約 166 公分", "約 2.3 公尺", "約 3.1 公尺", "中大型客廳 / 獨立影音劇院室"],
            ["85 吋", "約 188 公分", "約 2.6 公尺", "約 3.5 公尺", "透天大客廳 / 豪宅開放格局"],
            ["98 吋+", "約 216 公分", "約 3.0 公尺", "約 4.1 公尺", "頂級私人家用劇院"],
          ],
        },
      },
      {
        heading: "多數人量錯距離：要扣掉沙發和電視櫃",
        body: [
          "許多人在買電視時看建商平面圖寫「客廳面寬 3.5 米」，就誤以為觀看距離是 3.5 米。實務上必須扣除以下裝潢硬體厚度：",
          "• 總面寬 3.5 米 - 沙發深度與靠背（約 85cm）- 電視櫃深度（約 45cm）- 電視壁掛離牆（約 10cm）= **實際眼距僅剩約 2.1～2.2 米！**",
          "眼距 2.2 公尺，65 吋剛好；預算夠也可以考慮 75 吋，先用紙膠帶在牆上貼出大小感受一下。吋數定了，面板照光線挑：[OLED、Mini-LED、QLED 照光線挑](/blog/tv-oled-vs-qled)；想上 75 吋的，[75 吋搬得進家嗎先量三關](/blog/tv-75-inch-delivery-elevator-stairs-door-guide)。",
        ],
        callout: {
          type: "tip",
          title: "多數人後悔買太小",
          text: "全台電視退換貨調研顯示，買電視「後悔買太小」的比例高達 82%，「後悔買太大」的比例不到 3%。只要空間與預算允許，建議一律選擇大一階尺寸！",
        },
      },
      {
        heading: "壁掛掛多高？牆面要夠力",
        body: [
          "1. 黃金高度標準：請坐在沙發上自然平視前方，人眼平視高度（通常離地約 100~110 公分）應剛好落在電視螢幕的「中心點或中心偏下 1/3 處」，切忌掛得像餐廳看板一樣高，否則長時間抬頭會造成頸椎嚴重負擔。",
          "2. 牆面承重加固：65 吋以上電視重量達 20~35 公斤以上。若牆面為輕隔間石膏板、矽酸鈣板或木作電視牆，內部必須有 6 分木心板結構加固，或使用原廠認證之水泥重型膨脹螺栓（壁虎）。",
        ],
      },
    ],
  },
  {
    slug: "tv-oled-vs-qled",
    image: "/images/articles/tv-oled-vs-qled.webp",
    imageAlt: "兩台電視同播星空夜景、深黑與鮮豔對比的插畫",
    title: "電視 OLED vs Mini-LED vs QLED 怎麼選？看客廳亮不亮",
    description:
      "客廳很亮、落地窗西曬，還是習慣關燈看電影？面板選錯，白天畫面會灰灰的。OLED 黑色最深，Mini-LED 比較亮，下面照你家客廳光線挑，也講烙印和打電動要注意什麼。",
    category: "tv",
    keywords: ["OLED電視", "Mini-LED", "QLED", "電視面板比較", "電視烙印", "HDR峰值亮度", "電視反光"],
    publishedAt: "2026-08-15",
    updatedAt: "2026-08-18",
    readingMinutes: 8,
    featured: false,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "客廳採光大、有西曬落地窗：Mini-LED 比較適合，亮度約 2,000～4,000 nits（亮度單位，數字越大越亮），白天看也清楚，也沒有烙印問題。",
      "習慣關燈看電影：OLED 黑色最深（每個像素自己發光），側邊坐著看顏色也不太變。",
      "預算有限、主要看第四台：QLED 或直下式分區控光機種通常比較便宜，也比較耐用。",
    ],
    verification: {
      levels: ["spec-verified", "myth-busted"],
      specSource: "RTINGS 專業量測數據庫與各大面板廠（LG Display、Samsung Display）技術白皮書",
      lastVerified: "2026-08-18",
      note: "依台灣客廳常見採光條件與串流影音 HDR 規格客觀評比。",
    },
    sections: [
      {
        heading: "三種面板差在哪？對照表",
        body: [
          "目前市場頂級電視主要由「OLED（自發光）」與「Mini-LED（高密度分區背光）」兩大陣營分庭抗禮。面板之前先定吋數：[沙發距離決定吋數先算](/blog/tv-size-distance-guide)，或用[距離試算工具](/tools/tv-distance)直接算：",
        ],
        table: {
          headers: ["評比項目", "OLED (自發光有機發光二極體)", "Mini-LED (微米級分區背光)", "傳統 QLED / LED"],
          rows: [
            ["發光機制", "每個像素點獨立自發光 (829萬獨立光源)", "數千顆微型 LED 燈珠 + 數百至數千分區", "側光式或數十區直下式背光"],
            ["純黑黑位與對比", "絕對純黑 (0 nits)，對比度無限大", "極黑 (分區控光)，極端暗景字體周圍微有光暈", "黑位偏灰 (漏光)，對比度一般"],
            ["峰值亮度 (HDR)", "約 1,000 ～ 1,800 nits", "超高亮度 (約 2,000 ～ 4,000+ nits)", "約 400 ～ 800 nits"],
            ["大採光抗反光能力", "適合弱光/暗室，強光下黑位會受環境光影響", "極強！大落地窗採光也能輕鬆壓制反光", "普通，強光下容易泛白看不清"],
            ["烙印風險 (Burn-in)", "長時間靜止畫面有微小老化風險 (現已有像素位移與降溫散熱片防護)", "零烙印風險，純無機發光材質", "零烙印風險"],
            ["可視角度", "極寬 (近 180° 不偏色不泛白)", "良好 (側看約 45° 對比度略微下降)", "普通 (側看泛白較明顯)"],
          ],
        },
      },
      {
        heading: "照你家客廳光線挑",
        body: [
          "1. 採光超好、有大片落地窗的明亮客廳：強烈推薦【Mini-LED】（如 Sony BRAVIA 9/7、Samsung Neo QLED、TCL 旗艦系列）。高達 2,000~3,000 nits 的超高爆發亮度能徹底穿透日光反光，即便白天不拉窗簾看球賽或 Netflix 依然立體鮮明。",
          "2. 習慣晚上關燈觀影、追求電影院膠卷質感：強烈推薦【OLED】（如 LG OLED G4/C4 系列、Sony OLED 系列）。在暗室中，星空、黑夜街景的黑白層次深邃無比，字體周圍完全沒有背光光暈，是最純粹的發燒級畫質享受。面板定了，再決定[壁掛還是放電視櫃](/blog/tv-wall-mount-vs-tv-stand-cabinet-guide)。",
        ],
        callout: {
          type: "tip",
          title: "遊戲玩家選購重點",
          text: "PS5 或電競 PC 玩家，請確認電視具備 2 組以上「HDMI 2.1 滿血 48Gbps 接口」，並支援 4K 120Hz/144Hz、VRR 可變刷新率與 ALLM 自動低延遲模式。",
        },
      },
    ],
  },
  {
    slug: "ac-copper-pipe-leak-pitfalls",
    image: "/images/articles/ac-copper-pipe-leak-pitfalls.webp",
    imageAlt: "技師用壓力錶檢查室外機銅管的插畫",
    title: "冷氣裝完漏水、不冷？先查沼氣、抽真空、排水坡度 3 件事",
    description:
      "冷氣裝沒多久就漏水、變不冷，常見原因有三個：排水管沼氣腐蝕銅管、抽真空沒抽乾淨、排水管坡度不夠。安裝前先知道，比較好跟師傅確認。",
    category: "air-conditioner",
    keywords: ["冷氣漏水", "冷氣沼氣", "冷氣抽真空", "冷氣銅管", "冷氣安裝注意事項", "冷氣不冷"],
    publishedAt: "2026-08-18",
    readingMinutes: 6,
    featured: true,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "大樓排水管若直通污水幹管，硫化氫沼氣會沿管路倒灌腐蝕冷氣銅管造成漏冷媒（安裝時必做存水彎或阻氣閥）。",
      "抽真空必須使用電子數位壓力表，抽滿至少 15 分鐘且壓力達 -0.1MPa (750 microns 以下)，並靜置 5 分鐘確認不回升。",
      "室內機排水管斜度至少要維持 1:100（每 1 米下降 1 公分），轉彎處不得有凹陷波浪，避免積水滋生果凍狀生物膜倒灌發霉。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "台灣冷凍空調工程施工規範",
      lastVerified: "2026-08-18",
      note: "整理常見的冷氣安裝工程問題與防範方式。",
    },
    sections: [
      {
        heading: "排水管沼氣會腐蝕銅管，裝存水彎擋住",
        body: [
          "在台灣都會大樓或透天厝，冷氣排水管如果直接插入大樓污水幹管或化糞池排氣管，下水道揮發的硫化氫（H2S）沼氣就會順著排水管一路向上竄進室內機。",
          "硫化氫接觸冷氣銅管與鋁鰭片會產生化學腐蝕反應，導致銅管發黑、變脆並產生肉眼難見的針孔，冷媒在 1~2 年內漏光，這類環境因素造成的損壞，保固認定依原廠條款為準。這類施工細節先看[標準安裝含什麼、哪些另外加錢](/blog/ac-install-pitfalls)，簽約前比較好跟師傅逐項確認。",
        ],
        callout: {
          type: "warning",
          title: "防範方式",
          text: "安裝時可施作「存水彎（利用水封隔絕氣體）」或加裝「防臭防沼氣逆止閥（沼氣盒）」。品牌方面可挑選具備沼氣防護塗層之機種（如禾聯 SL 尊榮系列、日立尊榮銅管防腐蝕處理）。",
        },
      },
      {
        heading: "抽真空沒抽乾淨，冷氣容易壞",
        body: [
          "R32 / R410A 冷媒怕水氣和空氣。管路內若殘留空氣與水氣，會與冷凍油化學反應產生酸化物質，使毛細管堵塞、壓縮機線圈絕緣破壞並提早燒毀。",
          "若抽真空時間不足（例如僅 2~3 分鐘）或只做排空，不符合 R32 系統的標準工法，建議事先確認施工方式。安裝當天照[安裝當天檢核表](/tools/ac-install-checklist)逐項看，抽真空時間與保壓結果都當場確認。",
        ],
        table: {
          headers: ["檢查項目", "標準工法", "時間不足的情況"],
          rows: [
            ["抽真空時間", "至少 15 分鐘（視管長增加）", "僅抽 2~3 分鐘即關機"],
            ["壓力表規格", "電子數位真空計（< 750 microns）", "傳統指針表，精度較低"],
            ["保壓測試", "關泵靜置 5 分鐘指針不回升", "抽完立刻開閥放冷媒"],
          ],
        },
      },
      {
        heading: "排水管要斜著走，水才流得出去",
        body: [
          "冷氣運轉每小時會產生數百毫升冷凝水。排水軟管若拉太長卻沒有固定好，中間會因重力自然下垂形成「波浪 U 型管」，水流停滯後會聚集空氣中灰塵滋生果凍狀黏稠生物膜，可能造成排水堵塞與室內機漏水。",
          "若天花板空間有限無法做到 1/100 洩水坡度，可評估加裝排水泵浦，避免平管排水不順。裝完之後一年看一次[室外機冬天自己能查的 3 件事](/blog/ac-outdoor-unit-winter-maintenance-checks)，排水與支架有沒有鬆動先發現。",
        ],
      },
    ],
  },
  {
    slug: "refrigerator-kitchen-clearance-guide",
    image: "/images/articles/refrigerator-kitchen-clearance-guide.webp",
    imageAlt: "搬運工用推車把冰箱推進窄門框的插畫",
    title: "冰箱尺寸怎麼量？大門、電梯進得去嗎，廚房要留多少散熱空間",
    description:
      "冰箱退貨最常見的原因不是不好用，是送到家進不去。下單前先量電梯門、大門和廚房門實際能過的寬度，再確認冰箱旁邊散熱縫留得夠不夠。",
    category: "refrigerator",
    keywords: ["冰箱尺寸", "冰箱搬運", "冰箱散熱", "電梯冰箱", "冰箱大門寬度", "日系冰箱寬度"],
    publishedAt: "2026-08-18",
    readingMinutes: 5,
    featured: false,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "每個門都要量：實際能過的寬度，要比冰箱最窄的那一邊再寬 5～8 公分以上，才不會卡在門框。",
      "老公寓走樓梯搬：先看轉角平台夠不夠大、扶手會不會擋。轉角對角線要比冰箱外箱對角線長 15 公分以上，才轉得過去。",
      "散熱縫：日系冰箱左右各留 0.5～1 公分就夠；美式、韓系大對開兩側留 2～5 公分。還要試開門 90 度，抽屜拉不拉得出來。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "台灣各大物流配送安裝規範與原廠散熱技術手冊",
      lastVerified: "2026-08-18",
    },
    sections: [
      {
        heading: "先量這 3 個門",
        body: [
          "購買冰箱前請拿出捲尺，依序丈量以下 3 個關卡的「淨寬（扣除門片厚度與把手突出後的實際可用寬度）」：量完門寬，散熱縫也要一起算，[散熱空間官方數字與耗電試算](/blog/refrigerator-ventilation-clearance-power-guide)有各品牌建議距離。",
        ],
        table: {
          headers: ["檢查關卡", "安全裕度標準", "常見退貨卡死盲區"],
          rows: [
            ["1. 大樓電梯門", "門淨寬 > 機身最小寬 + 5cm、高度 > 機身高 + 10cm", "電梯內對角線深度不足，大雙門冰箱進不去"],
            ["2. 住家大門 / 玄關", "門淨寬 > 機身最小寬 + 5cm", "門後有固定鞋櫃或大門防盜外鐵門無法 90 度全開"],
            ["3. 廚房門口 / 中島走道", "走道淨寬 > 機身最小寬 + 8cm", "廚房門寬夠，但旁邊是一字型流理台水龍頭擋住轉向"],
          ],
        },
      },
      {
        heading: "日系窄身和法式對開，要的空間差多少？",
        body: [
          "1. 日系多門（Panasonic、日立、三菱）：寬約 60～68.5cm、深約 65～74cm，門打開需要的空間比較小，適合不大的廚房。",
          "2. 法式十字四門 / 美式對開（LG、三星、惠而浦）：寬度通常在 83cm ~ 91cm 以上，開門需雙向對開。前方走道必須預留至少 90 公分以上空間，否則站在冰箱前開門會卡住身體。還沒決定容量的人先[算幾個人要幾公升](/tools/refrigerator-calculator)，公升數定了再回來對門寬；廚房窄的直接看[窄身冰箱型號清單](/models#fridge)，先挑寬度進得去的。",
        ],
      },
    ],
  },
  {
    slug: "washing-machine-balcony-plumbing-guide",
    image: "/images/articles/washing-machine-balcony-plumbing-guide.webp",
    imageAlt: "陽台洗衣機排水管接到地排的插畫",
    title: "陽台裝洗衣機先查水電：電壓夠不夠、排水會不會淹、乾衣機怎麼疊",
    description:
      "陽台裝洗衣機，最怕買回來才發現電壓不合、排水淹水。先查三件事：插座是 110V 還是 220V、排水孔會不會回堵、乾衣機疊上去要不要固定架。",
    category: "washing-machine",
    keywords: ["洗衣機安裝", "陽台水電", "熱泵乾衣機220V", "洗衣機堆疊", "陽台排水孔", "洗衣機水龍頭"],
    publishedAt: "2026-08-18",
    readingMinutes: 6,
    featured: false,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "先看電壓：瓦斯型乾衣機要排氣管和天然氣管；美規、歐規熱泵乾衣機多半要 220V 專用迴路；日系洗脫烘多半是 110V 插頭。",
      "排水要防淹水：滾筒排水很快，軟管直接插一般落水頭容易回堵淹陽台，建議換洗衣機專用防臭防溢接頭。",
      "乾衣機疊在洗衣機上，要用原廠堆疊固定架，不要直接放上去，脫水震動時可能掉下來。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "台灣室內配線法規與各大品牌洗乾衣機原廠安裝手冊",
      lastVerified: "2026-08-18",
    },
    sections: [
      {
        heading: "買之前先查這 3 件事：電、排水、堆疊",
        body: [
          "買洗脫烘或乾衣機之前，請先確認陽台牆面具備以下規格：",
          "水電查完，[買之前先量 4 個尺寸](/blog/washing-machine-balcony-measure-before-buying-guide)，門寬、深度與排水位置一次量好。公斤數還沒定的，先用[公斤數試算](/tools/washing-machine-calculator)算；滾筒還是直立沒想清楚的，看[滾筒直立先選型](/blog/washing-machine-drum-vs-top)再回來查水電。",
        ],
        table: {
          headers: ["水電項目", "標準需求", "注意事項"],
          rows: [
            ["供電插座", "110V / 220V 獨立接地專用插座（附漏電斷路器）", "高功率加熱（1200W~2000W）嚴禁使用一般延長線"],
            ["給水水龍頭", "4 分長栓或快速卡扣水龍頭、水壓 1.5~3 kg/cm²", "老屋水壓不足需加裝小型加壓馬達"],
            ["地板排水口", "直徑 2 吋（50mm）排水專用孔", "落水孔不可低於地面過多，排水管不可有折角"],
          ],
        },
      },
    ],
  },
  {
    slug: "ac-winter-buying-guide",
    image: "/images/articles/ac-winter-buying-guide.webp",
    imageAlt: "冬天在賣場看冷氣展示的插畫",
    title: "冬天買冷氣划算嗎？補助截止前先想清楚 5 件事",
    description:
      "汰舊換新補助購買期限只到 2026/12/31，冬天又是冷氣淡季。檔期鬆、師傅有空、補助還在，這三件事同時成立的時間一年只有一次，買之前先對這 5 個判斷。",
    category: "air-conditioner",
    keywords: ["冬天買冷氣", "冷氣淡季", "汰舊換新補助2026", "冷氣補助期限", "冷氣安裝淡季", "冷氣退稅"],
    publishedAt: "2026-11-29",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "汰舊換新補助 $3,000 購買期限到 2026/12/31、申請到 2027/01/31，經費用罄可能提前截止。",
      "貨物稅退稅另計：冷氣未滿 3.6kW 退 $1,600、3.6kW（含）以上退 $2,000，購買後 6 個月內申請。",
      "能效門檻別漏：汰舊換新補助的新機須為能源效率第 1 級，貨物稅退稅的新機須為第 1 級或第 2 級，買之前先上能源效率分級標示管理系統查型號。",
      "冬天買的好處通常是安裝檔期較鬆、時間較充裕，價格不一定較低：報價仍建議逐項確認，銅管與加價項目淡季不會自動消失。",
      "噸數先算再買：0.58 kW／坪是基準，頂樓或西曬各加 20%、開放空間或挑高各加 15%，合計上限 40%，買錯噸數省下的補助錢會用電費還回去。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "經濟部能源署節能補助專區（save3000.moeaea.gov.tw）與財政部稅務入口網節能電器退還減徵貨物稅規定",
      lastVerified: "2026-11-29",
      note: "補助期限與退稅級距依官方規定；淡季檔期與議價空間為市場通則，非保證價格。",
    },
    sections: [
      {
        heading: "補助有兩個期限，不要只記一個",
        body: [
          "2026 年的汰舊換新補助有兩個不同的截止日，搞混其中一個，錢就拿不回來。購買與回收要在 2026/12/31 之前完成，申請可以晚到 2027/01/31。但經費用罄可能提前截止，中央社 2026 年 10 月報導額度剩不到兩成，等到 12 月底才動手，有可能遇到額度用完。",
          "貨物稅退稅是另一筆錢，期限寬鬆得多：購買日起 6 個月內申請。冷氣未滿 3.6kW 退 $1,600、3.6kW（含）以上退 $2,000，兩筆加起來最高 $5,000。",
          "兩項補助都有效能門檻，買錯級距等於白跑：汰舊換新補助的新機須為能源效率第 1 級，貨物稅退稅的新機須為第 1 級或第 2 級。簽約前先上能源效率分級標示管理系統查型號，不要只聽口頭保證。[補助兩個日期一次看清](/subsidy-2026)，排程照[補助最後兩週排程順序](/blog/subsidy-last-two-weeks-schedule-guide)走。",
        ],
        table: {
          headers: ["項目", "金額", "期限"],
          rows: [
            ["汰舊換新補助（需舊機回收）", "$3,000", "購買與回收至 2026/12/31，申請至 2027/01/31"],
            ["貨物稅退稅（未滿 3.6kW）", "$1,600", "購買後 6 個月內申請"],
            ["貨物稅退稅（3.6kW（含）以上）", "$2,000", "購買後 6 個月內申請"],
          ],
        },
      },
      {
        heading: "冬天買的好處：檔期鬆、時間多",
        body: [
          "第一，師傅檔期鬆。夏天旺季安裝要排一到兩週，冬天通常幾天內就能排上，急著換舊機的人不用等。",
          "第二，安裝不趕工。旺季一天排四、五場是常態，淡季一場能留的時間比較多，銅管走法、排水坡度、室外機固定這些細節比較不容易被趕掉。安裝品質的差別，三年後才看得出來。",
          "第三，舊機回收不用排隊。汰舊換新補助要有一台舊機報廢，夏天回收車也要排，冬天流程順得多。",
        ],
      },
      {
        heading: "兩個容易誤會的地方",
        body: [
          "淡季不等於自動便宜。報價還是要逐項對：標準安裝含銅管 5 米，超過的部分 2 分 3 分管約 $300–450／米、2 分 4 分或 5 分管約 $450–600／米；鐵架鍍鋅約 $1,000–1,500、不鏽鋼約 $2,500–3,500；洗洞約 $800–1,500。這些加價項目淡季不會自己消失，報價單上沒寫的，簽約前問清楚。",
          "補助不是折價。汰舊換新 $3,000 是事後申請、撥款到帳戶，不是現場直接扣。報價單上如果寫「已含補助」，要問清楚是業者先墊、還是說法。",
        ],
        callout: {
          type: "warning",
          title: "發票品名先檢查",
          text: "發票上要載明完整品牌與室內外機型號，不能只寫「家電一批」。品名寫錯，補助與退稅都可能被退件，領錢之前先看一眼發票。",
        },
      },
      {
        heading: "先算噸數，不要先問價格",
        body: [
          `噸數算錯，補助省的錢會用電費還回去。基準是每坪 ${AC_FORMULA.baseKwPerPing} kW，頂樓或西曬各加 ${AC_FORMULA.heatFactors.topFloor * 100}%、開放空間或挑高各加 ${AC_FORMULA.heatFactors.openSpace * 100}%，多項熱源合計最多加 ${AC_FORMULA.maxHeatPercent}%，換算噸數用市售慣用的 ${AC_FORMULA.kwPerTaiwanTon} kW 約等於 1 噸。`,
          "舉例：5 坪客廳有西曬，需求約 5 × 0.58 × 1.2 = 3.48 kW，建議直上 3.6kW 機種。[先算噸數再問價格](/tools/ac-calculator)，才不會被「買大一點比較涼」帶走。",
        ],
      },
      {
        heading: "冬天買的盲點：保固先起跑、冷房測不了",
        body: [
          "冬天買單冷機有兩個實務代價。第一，保固從安裝日開始起算，冬天裝好放到夏天才真正用，保固期等於先跑了幾個月。第二，冬天氣溫低，裝完無法實測高溫下的冷房力，有問題要等夏天才會現形。",
          "解法很簡單：買冷暖機型，當天就能開暖氣驗機，冷房與暖房一次測完；買單冷機型，安裝時請師傅做完整試運轉並留下施工與測試紀錄，夏天第一次開機有問題才有憑據。",
        ],
      },
      {
        heading: "照這 5 步走",
        body: [
          `第一步：用冷氣坪數計算器算出需求 kW 與噸數。第二步：確認家裡有沒有一台舊冷氣可以報廢，拿汰舊換新 $${formatTwd(SCRAP_SUBSIDY.amount)} 的資格。第三步：問兩家以上報價，逐項對銅管米數、鐵架材質、洗洞與拆舊機費用。第四步：確認發票品名有完整型號、索取廢四機回收聯單第三聯。第五步：安裝完 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成購買與回收，${SCRAP_SUBSIDY.applyDeadline} 前送出補助申請，退稅 ${TAX_REFUND.applyWindowMonths} 個月內辦。還沒挑機的到[型號庫冷氣淨價](/models#ac)對照。`,
        ],
      },
    ],
  },
  {
    slug: "refrigerator-winter-power-myths",
    image: "/images/articles/fridge-winter.webp",
    imageAlt: "冬天把採買食材放進冰箱的廚房插畫",
    title: "冰箱冬天耗電反而高？變頻壓縮機的 3 個誤解",
    description:
      "冬天氣溫低，冰箱壓縮機理應更輕鬆，為什麼有人覺得電費沒降？拆解環境溫度、變頻與定頻壓縮機的運作差異，以及太冷的陽台反而讓冷凍室升溫的盲點。",
    category: "refrigerator",
    keywords: ["冰箱冬天耗電", "變頻冰箱省電", "冰箱壓縮機", "冰箱溫度設定", "冷凍室不冷", "冰箱省電方法"],
    publishedAt: "2026-11-30",
    readingMinutes: 5,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "冬天冰箱通常更省電：環境溫度低、箱內外溫差小，壓縮機運轉時間自然縮短，耗電跟著下降。",
      "變頻壓縮機的價值在溫度穩定（LG 官方量測溫波約 ±0.5°C），不是冬天多省幾成電；省電幅度看能源效率標示的年耗電量，不要聽信固定百分比。",
      "冷藏應低於 7°C、冷凍應低於 -18°C（衛福部食品衛生安全原則），食物填充量約 6 成最利於冷流循環（LG 台灣官方建議）。",
      "太冷的環境反而是盲點：冰箱長時間處於約 10°C 以下的陽台或儲藏室，壓縮機很少啟動，冷凍室可能升溫、食物解凍。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "LG 台灣官方知識中心、Whirlpool 原廠 Garage-Ready 產品說明、衛福部食品衛生安全原則",
      lastVerified: "2026-11-30",
      note: "耗電機制為熱力學通則；溫度標準、填充量與變頻溫波數據引自官方來源，未引用未經證實的省電百分比。",
    },
    sections: [
      {
        heading: "冬天冰箱通常比較省電",
        body: [
          "冰箱耗電的最大變數是「環境溫度」。壓縮機的工作是把箱內的熱搬到箱外，環境溫度越低、箱內外溫差越小，壓縮機需要運轉的時間就越短。夏天廚房 32°C 時壓縮機幾乎不停，冬天廚房 18°C 時啟停間隔明顯拉長，耗電自然跟著下降。",
          "那為什麼有人冬天覺得電費沒降？先排除三個常見原因：第一，電費單是全戶總和，冬天開暖氣、熱水器與除濕機的用電增加，單看總電費無法歸因到冰箱身上；第二，冰箱塞太滿（超過 8 成）會擋住冷流循環，壓縮機被迫加班；第三，散熱空間不足或門封條老化漏冷氣，壓縮機全年無休。",
          "一句話結論：同樣的使用習慣，冬天冰箱耗電通常比夏天低。如果冬天電費異常，先檢查塞滿程度、散熱空間與門封條，而不是懷疑天氣。",
        ],
        callout: {
          type: "tip",
          title: "怎麼確認自家冰箱冬天耗電正不正常",
          text: "看能源效率標示上的「年耗電量」（度／年），除以 365 就是平均每日耗電的參考值。冬天實測明顯低於這個平均值是正常的，夏天高於平均值也是正常的，重點是不要拿夏天的數字去要求冬天。",
        },
      },
      {
        heading: "變頻冬天一直低速轉，會更耗電嗎？",
        body: [
          "變頻與定頻的差別不在「轉不轉」，而在「怎麼轉」。定頻壓縮機只有全速與停機兩種狀態，溫度到了就停、回升就全速再啟動，箱內溫度上下波動大；變頻壓縮機可以降到低轉速持續運轉，用剛好的冷量維持溫度，溫度波動小。LG 台灣官方量測，搭載智慧變頻壓縮機的機種溫度波動可維持在 ±0.5°C 左右。",
          "冬天環境溫度低，變頻壓縮機確實會長時間處於低轉速，但低轉速的耗電本來就低，「一直轉」不等於「一直耗電」。真正該比較的不是轉速，而是維持同樣箱溫所需的總耗電——而這個數字就寫在能源效率標示的年耗電量上。",
          "「變頻省電 30%」這類固定百分比說法需留意適用條件：省多少取決於容量、使用習慣與環境溫度，沒有一個數字適用所有家庭。看標示、看年耗電量，再對照家裡的開門頻率與填充量，才是實在的比較方法。變頻與定頻的電費差怎麼算，[變頻定頻電費差多少](/blog/refrigerator-inverter-vs-fixed-frequency-power-guide)有完整對照。",
        ],
        table: {
          headers: ["比較項目", "變頻壓縮機", "定頻壓縮機"],
          rows: [
            ["運轉方式", "按需調速，低負載時低轉速持續運轉", "只有全速與停機，頻繁啟停"],
            ["箱內溫度波動", "小（LG 官方量測約 ±0.5°C）", "較大，忽冷忽熱"],
            ["冬天表現", "低轉速維持溫度，耗電本來就低", "啟停間隔拉長，但每次啟動都是全速"],
            ["壓縮機保固", "LG 智慧變頻壓縮機提供 10 年保固", "依品牌與機種而定，購買前確認保固條款"],
          ],
        },
      },
      {
        heading: "太冷的陽台，冰箱反而可能出問題",
        body: [
          "這是冬天最容易踩的盲點，而且方向跟直覺相反：太冷的環境，冰箱反而可能「不夠冷」。多數家用冰箱的冷藏室溫控器是整台機器的啟動開關，環境溫度太低時，冷藏室很快就達到設定溫度，壓縮機很少啟動，連帶冷凍室也得不到冷量，溫度慢慢回升，冷凍食品可能悄悄解凍。",
          "Whirlpool 原廠的 Garage-Ready 說明寫得很直接：非對應機種放在寒冷環境，壓縮機可能很少啟動甚至不啟動，導致冷凍室升溫、食物解凍；對應機種則有專用的 Garage Mode，適用環境溫度約 3–13°C，並對冷凍室做獨立溫控。",
          "台灣室內廚房冬天通常不會長時間低於 10°C，所以客廳、廚房裡的冰箱不用擔心這件事。真正要留意的是「第二台冰箱」：放在陽台、頂樓加蓋、未隔熱儲藏室的那台，冬天夜裡溫度可能掉到 10°C 以下，冷凍室的肉品與水餃要定期檢查有沒有變軟出水。",
        ],
        callout: {
          type: "warning",
          title: "陽台第二台冰箱的冬天檢查",
          text: "寒流來時摸一下冷凍室裡的食材：如果包裝變軟、出水或結霜異常，代表冷凍溫度已經不夠低。短期解法是把溫度設定調低一檔、減少開門次數；長期解法是把冰箱移回室內，或換成有低溫環境對應設計的機種。",
        },
      },
      {
        heading: "冬天真正該做的 3 件事",
        body: [
          "第一，對溫度，不要憑感覺。衛福部食品衛生安全原則的標準是冷藏低於 7°C、冷凍低於 -18°C，冬天可以把冷藏設定調高一檔省電，但不要調到超過 7°C，省下的電費抵不過食物壞掉的損失。",
          "第二，留 4 成空間。LG 台灣官方建議冰箱內食物填充量約為總容量的 6 成，留出冷流循環的通道；塞到 9 成滿的冰箱，冬天一樣耗電。",
          "第三，檢查門封條與散熱。拿一張紙夾在門縫，抽得出來代表封條已經不密合；冰箱後方與兩側的散熱空間被雜物擋住，壓縮機冬天也要加班。這兩項檢查不用花錢，十分鐘做完。散熱空間留多少才夠，[散熱不好一年多花多少](/blog/refrigerator-ventilation-clearance-power-guide)有試算；打算換機的人，先用[年耗電量挑冰箱](/models#fridge)對照各型號標示。",
        ],
      },
    ],
  },
  {
    slug: "washing-machine-winter-blanket-capacity-signs",
    image: "/images/articles/washing-machine-winter-blanket-capacity-signs.webp",
    imageAlt: "把厚冬被放進大容量洗衣機的插畫",
    title: "冬天厚被子洗不動？洗衣機公斤數挑錯的 3 個徵兆",
    description:
      "冬天厚被塞進洗衣機，洗完還是濕、脫水轉不動、只能拆開分兩次洗——多半不是機器壞了，是公斤數買錯了。對照 LG 官方的裝載規則與容量建議，用 3 個徵兆一次判斷。",
    category: "washing-machine",
    keywords: ["洗衣機公斤數", "冬天洗棉被", "洗衣機容量挑選", "厚被子洗衣機", "洗衣機脫水不平衡", "洗衣機裝太滿"],
    publishedAt: "2026-12-01",
    readingMinutes: 5,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "含棉被等大型衣物的混合衣物，乾重應低於洗衣機最大容量的 1/2；無大型衣物的一般衣物最多裝到內桶 2/3（LG 官方使用手冊）。",
      "LG 官方建議：一般家庭 8–9 公斤；大家庭或常洗大量衣物選 11–13 公斤，大容量機種可洗到 King size 棉被。",
      "厚被洗不動的 3 個徵兆：脫水異常震動或中途停機、被子洗完仍有洗劑殘留、一次只能拆開分兩次洗。",
      "買之前先確認：家裡最常洗的大件是哪一件、被子能不能整件放進內桶、陽台放不放得下對應尺寸的機身。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "LG 官方使用手冊（裝載量指引）與 LG 官網洗衣機容量 FAQ",
      lastVerified: "2026-12-01",
      note: "裝載上限（1/2、2/3 規則）與容量建議引自 LG 官方來源；被子吸水增重、脫水不平衡的描述為一般使用推論，已在內文明示；對照表的應用欄是依官方規則換算的選購判斷，不是廠商標示。",
    },
    sections: [
      {
        heading: "脫水震很大，甚至中途停機",
        body: [
          "厚被吸水後重量會明顯變重（這是材質吸水的一般現象，不是廠商標示的數字），整件被子偏向內桶一側時，脫水轉速一拉高就容易失衡：機器震動變大、發出撞擊聲，嚴重的會自動停機、顯示不平衡錯誤。",
          "LG 使用手冊寫得很直接：不要把兩件尺寸差很多的被子一起洗，「可能無法正常脫水」。尺寸、重量不對稱的負載，是脫水失衡最常見的原因。",
          "如果只是偶爾一次，可以先把被子重新鋪平、對折均勻再脫水；但如果每到冬天、每次洗被子都這樣，問題通常不在擺放方式，而是內桶裝不下這件被子——公斤數買小了。",
        ],
        callout: {
          type: "tip",
          title: "先排除地面問題再怪公斤數",
          text: "脫水震動也可能來自機器沒調水平、陽台地面不平。先確認機身四腳都著地、水平儀居中；地面沒問題、只有洗被子才震，公斤數才是主因。",
        },
      },
      {
        heading: "被子洗完還有洗劑味",
        body: [
          "滾筒洗衣機靠衣物在桶內摔打翻動來洗淨，內桶塞太滿，被子幾乎沒有翻動空間，洗劑和水流進不去纖維深處，洗完摸起來滑滑的、還帶著洗劑味，就是洗不透的訊號。",
          "LG 使用手冊的裝載指引是：含大型衣物的混合衣物，乾重應低於最大容量的 1/2；沒有大型衣物的一般衣物，最多裝到內桶的 2/3。超過這個量，洗淨效果會明顯下降，過多泡沫也會進一步影響洗淨。",
          "冬天特別容易踩線，因為厚被體積大、看起來「只佔半桶」，實際乾重加上吸水後的重量，早已超過內桶能有效翻動的範圍。判斷標準不是看起來滿不滿，而是被子在桶裡能不能自由翻動。",
        ],
      },
      {
        heading: "厚被塞不下，只能分兩次洗",
        body: [
          "最直接的徵兆：雙人厚被要拆成被套、被胎分開洗，或一件被子得分兩次才洗得完。LG 手冊的被子行程一次只洗 1 件單人尺寸，代表即使是官方設計的被子行程，也不是拿來一次塞兩件的。",
          "分兩次洗不只是麻煩：被胎單獨洗時吸水更重、更難脫水，洗劑用量與用水量也跟著翻倍。冬天被子換洗頻率本來就低，一次洗不乾淨，晾不乾還容易有霉味。",
          "出現這個徵兆，代表家裡最大件的被子已經超過這台機器的實用容量。下次換機時，應該以「最大件被子能整件放進去、還留翻動空間」為選購基準，而不是以平常的衣物量來估。過年要大洗棉被的，[過年大洗棉被一次一條的順序](/blog/washing-machine-lunar-new-year-blanket-washing-guide)照著走比較不塞車。",
        ],
        table: {
          headers: ["家庭型態", "LG 官方建議容量", "冬天厚被怎麼看"],
          rows: [
            ["1–2 人小家庭", "8–9 公斤", "單人被可整件洗，雙人厚被要看機種"],
            ["3–4 人一般家庭", "8–9 公斤", "單人被沒問題；雙人厚被建議用被子行程、一次一件"],
            ["5 人以上大家庭", "11–13 公斤", "大容量機種可洗到 King size 棉被"],
            ["常洗大件（被單、床包）", "11–13 公斤", "含大型衣物的混合負載，乾重應低於容量 1/2"],
          ],
        },
      },
      {
        heading: "公斤數不是越大越好",
        body: [
          "公斤數要對齊家裡「最大件」的需求，而不是人數。先量家裡最厚的那件被子：能不能整件放進內桶、蓋上蓋子後還留一拳左右的翻動空間；放不進去，再大的數字都沒用。人數與洗滌頻率先丟進[公斤數試算工具](/tools/washing-machine-calculator)，算出的公斤數再拿最大件被子來驗證。",
          "LG 官方的容量建議是：一般家庭 8–9 公斤，大家庭或常洗大量衣物選 11–13 公斤，大容量機種可洗到 King size 棉被。這個建議的前提是「一般衣物」，冬天厚被要再往上抓一級，因為被子的體積與吸水重量都比一般衣物大得多。",
          "最後量陽台：公斤數越大機身通常越深，確認陽台深度、門寬與排水位置放得下再下單。公斤數買對了，冬天洗被子就是一次洗淨、一次脫乾，不用分兩次、不用重洗。換機前到[洗衣機型號清單](/models#washer)對照各型號公斤數與機身尺寸。",
        ],
      },
    ],
  },
  {
    slug: "tv-winter-living-room-size-quick-calc",
    image: "/images/articles/tv-winter-living-room-size-quick-calc.webp",
    imageAlt: "冬天全家裹毯子在客廳看電視的插畫",
    title: "冬天客廳換電視：尺寸與距離的 3 個速算",
    description:
      "冬天客廳常多人一起看，尺寸挑錯不是太小看不清、就是側邊座位看得吃力。先量眼距，再用 SMPTE 30° 與 THX 40° 兩個標準速算，三步算出適合的吋數。",
    category: "tv",
    keywords: ["冬天換電視", "電視尺寸速算", "電視觀看距離", "65吋電視距離", "電視幾吋", "客廳電視尺寸"],
    publishedAt: "2026-12-02",
    readingMinutes: 5,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "決定尺寸的是「眼距」——坐下時眼睛到螢幕面的距離，不是建商平面圖上的客廳面寬，也不是客廳坪數。",
      "兩個標準速算：眼距（吋）× 0.625 是 SMPTE 30° 日常觀看的下限尺寸，× 0.835 是 THX 40° 沉浸觀看的尺寸，落在區間內挑就好。",
      "眼距 2.5 公尺約對應 62–82 吋：65 吋偏日常舒適，75 吋偏沉浸；眼距 3 公尺約對應 74–99 吋，75 吋起跳才夠看。",
      "冬天多人一起看，側邊座位的視角比正中間小，尺寸取區間偏大一端通常較吃香（選購推論）；下單前再用螢幕寬度對一次牆面與電視櫃。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "THX 40° 與 SMPTE 30° 觀看視角標準（依 16:9 螢幕幾何換算）",
      lastVerified: "2026-12-02",
      note: "距離與螢幕寬度為幾何換算值（螢幕寬＝對角線 × 0.8716，距離＝螢幕半寬 ÷ tan(視角/2)）；實際機身寬含邊框與底座，請以各機種規格表為準。多人座位的尺寸取捨為選購推論，已在內文明示。",
    },
    sections: [
      {
        heading: "先量眼距，不要量牆到牆",
        body: [
          "電視尺寸算錯，第一名的原因是量錯距離。建商平面圖寫「客廳面寬 3.5 米」，指的是牆到牆的總寬，但你看電視的位置不是貼在牆上：沙發有深度、電視櫃有深度，眼睛到螢幕面的實際距離，通常比面寬少掉 1 公尺上下（這是家具深度的一般推估，每戶不同，實量為準）。",
          "正確量法很簡單：坐在平常看電視的位置，眼睛平視前方，請家人用捲尺量「眼睛到電視預定位置螢幕面」的直線距離。這個數字就是眼距，後面兩個速算都用它。",
          "也不要用「客廳幾坪」換吋數。坪數包含走道、餐廳與家具佔位，兩個同坪數的客廳，眼距可以差到 1 公尺以上，適合的尺寸自然完全不同。",
        ],
        callout: {
          type: "warning",
          title: "量到電視櫃前緣還不夠",
          text: "螢幕面通常在電視櫃後緣附近，壁掛則離牆約 10 公分上下。量距離時量到「螢幕會在的那個平面」，不要量到櫃子前緣，否則眼距會多算 30–40 公分，尺寸跟著算大一級。",
        },
      },
      {
        heading: "眼距乘兩個數字，尺寸就出來",
        body: [
          "國際上常用的兩個觀看視角標準：SMPTE 建議螢幕至少佔據約 30° 水平視野，畫面完整入眼、長時間看不累；THX 建議約 40°，接近電影院好座位的沉浸感。換算成 16:9 螢幕的速算係數：眼距（吋）× 0.625 ＝ 30° 的下限尺寸，× 0.835 ＝ 40° 的沉浸尺寸。",
          "舉例：眼距 2.5 公尺（約 98 吋），× 0.625 約 62 吋、× 0.835 約 82 吋，代表 65 吋是日常舒適的選擇，75 吋沉浸感明顯更強，85 吋就超過 40°、看字幕與快節奏畫面要頻繁轉動眼睛。",
          "落在區間內的尺寸都「正確」，差別在看什麼：新聞、綜藝、長時間開著看，靠 30° 那一端；電影、球賽、遊戲，靠 40° 那一端。先決定家裡主要看什麼，再在區間內選，不要先看價格再回頭遷就尺寸。想看逐距離的尺寸區間，[距離對照表完整版](/blog/tv-size-distance-guide)有完整對照。",
        ],
        table: {
          headers: ["眼距（眼睛到螢幕面）", "SMPTE 30° 下限尺寸", "THX 40° 沉浸尺寸", "常見對應機種"],
          rows: [
            ["2.0 公尺", "約 49 吋", "約 66 吋", "50–65 吋"],
            ["2.5 公尺", "約 62 吋", "約 82 吋", "65–75 吋"],
            ["3.0 公尺", "約 74 吋", "約 99 吋", "75–85 吋"],
            ["3.5 公尺", "約 86 吋", "約 115 吋", "85–98 吋"],
          ],
        },
      },
      {
        heading: "再用螢幕寬度對牆面和座位",
        body: [
          "算出尺寸區間後，還要過牆面這一關：16:9 螢幕寬約為對角線 × 0.8716，65 吋寬約 144 公分、75 吋約 166 公分、85 吋約 188 公分。量一下電視牆可用寬與電視櫃寬，螢幕寬加上兩側各留的邊距放不下，尺寸就要往下修，或改壁掛。",
          "冬天換電視多了一個變數：看的人變多。過年團聚、家人一起追劇時，側邊座位離螢幕軸線偏，實際感受到的視角比正中間小，畫面也更容易偏色泛白（偏色程度因面板而異，選購時要現場側看確認）。這是選購推論而非標準規定：常多人一起看的家庭，尺寸取區間偏大一端，側邊座位通常較吃香。座位先排好再決定尺寸，[春節全家看電視座位排法](/blog/tv-spring-festival-family-viewing-guide)可以一起對。",
          "反過來，如果平常只有一兩個人正對著看，取區間中段就夠，省下的預算拿去升級面板或音響，感受通常比多 10 吋更明顯。",
        ],
        table: {
          headers: ["電視吋數", "螢幕寬（約）", "THX 40° 距離", "SMPTE 30° 距離"],
          rows: [
            ["55 吋", "122 公分", "約 1.7 公尺", "約 2.3 公尺"],
            ["65 吋", "144 公分", "約 2.0 公尺", "約 2.7 公尺"],
            ["75 吋", "166 公分", "約 2.3 公尺", "約 3.1 公尺"],
            ["85 吋", "188 公分", "約 2.6 公尺", "約 3.5 公尺"],
          ],
        },
      },
      {
        heading: "下單前最後對兩件事",
        body: [
          "第一，高度。坐下平視時，視線應落在螢幕中心附近；電視櫃太高或壁掛太高，長時間抬頭看，脖子先抗議。先坐下量眼睛離地高度，再回推櫃高或壁掛位置。",
          "第二，搬運路線。75 吋以上先量電梯門寬、樓梯轉角與大門寬，紙箱尺寸比螢幕本體再大一圈。尺寸算對了但搬不進門，是冬天換電視最掃興的結局。",
          "三個速算跑完：眼距量對、區間算出、寬度對過，就可以帶著數字去看機種。用站上的[吋數試算工具](/tools/tv-distance)輸入眼距，能直接得到對照結果，不用自己乘係數。",
        ],
      },
    ],
  },
  {
    slug: "ac-quote-redline-breakdown",
    image: "/images/articles/ac-quote-redline-breakdown.webp",
    imageAlt: "用放大鏡與紅筆檢視冷氣報價單的插畫",
    title: "冷氣安裝報價怎麼看？銅管超長、鐵架、洗洞各加多少錢",
    description:
      "標準安裝通常只含 5 米銅管，超過的部分、鐵架、洗洞、排水泵浦、拆舊機都要另外算錢。每一項常見行情多少、買之前要問什麼，下面逐項列給你。市場常見區間、僅供參考，實際以購買通路報價為準，購買前先確認標準安裝包含項目與自費計算方式。",
    category: "air-conditioner",
    keywords: [
      "冷氣報價單",
      "冷氣安裝加價",
      "冷氣標準安裝內容",
      "冷氣銅管超長費用",
      "冷氣鐵架費用",
      "冷氣洗洞費用",
      "一對一 vs 一對多安裝",
      "拆舊機費用",
      "冷氣安裝注意事項",
    ],
    publishedAt: "2026-12-02",
    readingMinutes: 6,
    featured: true,
    relatedToolSlug: "ac-install-cost-estimator",
    takeaways: [
      "標準安裝含 5 米銅管；超過 5 米、鐵架、洗洞（在鋼筋水泥牆鑽孔）、排水泵浦、拆舊機，幾乎都要另外算。",
      "三件容易搞混的事先分清：回收舊機和拆舊機工資是兩筆錢；銅管含 5 米、超出另算；鐵架分鍍鋅和不鏽鋼，價格不一樣。",
      "抽真空（把管內空氣抽乾）和發票寫型號也要先確認：前者影響冷氣耐不耐用，後者影響補助退稅能不能領（最多 NT$ 5,000）。",
      "一對多不一定比較貴：看的是銅管總長、室外機放哪、要洗幾個洞。先量每條管多長，再比較。",
      "買的時候請店家把每一項和單價寫清楚，雙方都看懂了，再約安裝。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "台灣安裝市場行情區間",
      lastVerified: "2026-12-15",
      note: "文中情境為常見安裝條件的估算範例，非單一業者報價；行情數字僅供參考，各賣場／通路報價不同，實際費用依現場條件與報價為準。",
    },
    sections: [
      {
        heading: "先看一件事：他算的是總長，還是只算超出的部分？",
        body: [
          "標準安裝含 5 米銅管，超過的才另外算——所以報價單先看一件事：他算的是總長，還是只算超出的部分。差 5 米，就是兩三千塊。",
          "買冷氣的時候，機器價格通常不是最後的價格。標準安裝一般包含 5 米銅管、基本定位和抽真空（把管子裡的空氣抽乾，冷氣才耐用）；你家條件不一樣，超長銅管、鐵架、洗洞這些就會另外算。各通路的標準安裝內容可能不同，買之前先確認，雙方看懂了再約安裝，比較不會有理解落差。",
          "拿一個常見情境來算：一台 5.0 kW 客廳冷氣，管線總長 10 米，超出的就是 5 米。逐項大概是這樣（市場常見區間、僅供參考，實際以購買通路報價為準，購買前先確認標準安裝包含項目與自費計算方式）：",
        ],
        table: {
          headers: ["報價單項目", "行情參考區間", "買之前確認什麼"],
          rows: [
            [
              "超長銅管（2分4分／5分管，大台冷氣用的管徑）",
              `超長 5 米約 $${formatTwd(AC_INSTALL_FEES.items[1].minPrice * 5)} ～ $${formatTwd(AC_INSTALL_FEES.items[1].maxPrice * 5)}`,
              "先扣掉標準安裝含的 5 米，只算超出的",
            ],
            [
              "室外機鐵架",
              `鍍鋅 ${AC_INSTALL_FEES.items[2].price}；不鏽鋼 ${AC_INSTALL_FEES.items[3].price}`,
              "寫明材質，兩種價格差一倍多",
            ],
            [
              "洗洞（在鋼筋水泥牆鑽孔讓管線過）",
              AC_INSTALL_FEES.items[4].price,
              "幾個洞、位置避開主樑和水電管",
            ],
            [
              "排水泵浦（水沒辦法自然往下流時，把水打出去的小馬達）",
              AC_INSTALL_FEES.items[5].price,
              "室內機比排水出口低、或排水要往上走才需要",
            ],
            [
              "排水管／電源線延長",
              `排水管 ${AC_INSTALL_FEES.items[7].price}；電源線 ${AC_INSTALL_FEES.items[6].price}`,
              "兩種單價不同，各延長幾米分開算",
            ],
            [
              "化妝管槽（把外露管線包起來的外蓋）",
              AC_INSTALL_FEES.items[8].price,
              "美觀防曬用，做幾米、含不含在報價裡",
            ],
            [
              "拆舊機",
              `工資 ${AC_INSTALL_FEES.items[9].price}`,
              "拆機工資和舊機回收是兩筆錢，回收後留好廢四機聯單第三聯",
            ],
          ],
        },
      },
      {
        heading: "另外 3 件事，買之前先問",
        body: [
          "抽真空有沒有做滿。R32／R410A 系統的標準工法是抽真空約 15 分鐘，用冷媒排空代替，長期可能影響運轉品質——這件事完工後看不出來，所以買之前先問施工方式。",
          "外牆施工要不要另外算。外牆沒地方站、需要吊掛作業時，常見行情約 $1,000 ～ $4,000／次，要不要這項看現場條件，先確認再施工。",
          `發票有沒有寫完整型號。2026 年汰舊換新補助 $${formatTwd(SCRAP_SUBSIDY.amount)}（購買至 ${SCRAP_SUBSIDY.purchaseDeadline}）加貨物稅退稅最高 $${formatTwd(TAX_REFUND.maxAmount)}，發票要載明室內外機完整型號，只寫「冷氣一批」可能不符合申請規定。最多 5,000 元，別卡在發票這一步。`,
        ],
      },
      {
        heading: "買之前，先確認這 6 件事",
        body: [
          "1. 報價單有沒有先扣掉標準安裝含的 5 米銅管？",
          "2. 銅管管徑（2分3分還是 2分4分／5分）和每米單價有沒有寫明？",
          "3. 室外機架是鍍鋅還是不鏽鋼？價格對不對應材質？",
          "4. 要不要洗洞、排水泵浦、外牆施工？各自單價多少？",
          "5. 拆舊機工資多少？舊機回收當場有沒有給廢四機回收聯單第三聯？",
          "6. 完工含不含抽真空滿 15 分鐘、注水測漏、完整型號發票？",
          "先用[安裝加價預判器先估總價](/tools/ac-install-cost-estimator)依你家條件估個區間，心裡有底，再跟通路逐項確認明細。[標準安裝包含項目清單](/blog/ac-install-pitfalls)先對一遍，[補助排程別被安裝拖過 12/31](/subsidy-2026)。",
        ],
      },
      {
        heading: "一對一還是一對多，哪種自費比較少？",
        body: [
          "先講結論：加價多寡看施工條件，不看一對一還是一對多。差別在三件事——銅管總長、室外機放哪、洗幾個洞——量出來就能比。以下數字沿用本站安裝行情區間，屬條件推論，實際以購買通路報價為準。",
          `一對多是一台室外機分路連到多台室內機，每條管各自算長度；室外機放陽台、房間分散在兩端，個別管路容易超過標準安裝含的米數，超出的逐米算（2分3分${AC_INSTALL_FEES.items[0].price}、2分4分／5分${AC_INSTALL_FEES.items[1].price}）。多組一對一是每台室外機就近對一個房間，單條管通常較短，但室外機台數多，陽台放不下要掛外牆，鐵架就以組計算（鍍鋅${AC_INSTALL_FEES.items[2].price}、不鏽鋼${AC_INSTALL_FEES.items[3].price}）。`,
          `洗洞也一樣：一對多室外機只有一台，鐵架和外牆施工通常只發生一次，但管路穿的牆可能更多，每個洞${AC_INSTALL_FEES.items[4].price}；一對一每台各自出牆，洞數跟台數成正比，動線比較單純。排水泵浦跟形式無關，哪台室內機沒辦法自然洩水，哪台就可能要加（${AC_INSTALL_FEES.items[5].price}）。`,
          "實務上這樣比：先定室外機位置，量到每個房間的管長，扣掉標準安裝含的米數，超出的乘每米區間；再數洗洞數、確認鐵架材質與台數、排水要不要泵浦。兩種配置各算一次，自費區間就出來了。一對多省的是室外機空間和鐵架台數，可能多的是銅管總長和洗洞數——[一對多適不適合你家](/blog/why-avoid-multi-split-ac)，看格局，不看形式。",
        ],
      },
    ],  },
  {
    slug: "why-avoid-multi-split-ac",
    image: "/images/articles/why-avoid-multi-split-ac.webp",
    imageAlt: "一台室外機銅管分路連到三個房間的房屋剖面插畫",
    title: "「一對多」冷氣適合哪些情況？3 個先評估的重點",
    description:
      "陽台空間有限時，一對二／一對三是常見選項。先評估共用室外機的影響、單開一房的運轉效率與管線長度，再判斷是否適合自家條件。",
    category: "air-conditioner",
    keywords: [
      "一對多冷氣缺點",
      "一對一 vs 一對多",
      "冷氣一對二推薦嗎",
      "冷氣室外機空間",
      "冷氣省電迷思",
    ],
    publishedAt: "2026-12-02",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "室外機放得下多台時，多組一對一通常比較好維修；一對多比較適合陽台真的放不下多台的情況。",
      "一對多最大的風險是『單點故障』：夏天最熱時只要室外機主機板或壓縮機掛掉，2～3 個房間同時沒冷氣吹。",
      "多數家庭白天只開書房、晚上只開主臥，一對多的大室外機長時間低負載運轉，省電效率往往不如獨立小噸數一對一（實務常見現象）。",
      "一對多所有室內機都要拉銅管回同一台外機，遠端房間很容易超出標準 5 米，光超長銅管與管槽加價就可能多出數千元。",
    ],
    verification: {
      levels: ["field-tested"],
      specSource: "台灣冷氣安裝實務與各品牌一對一／一對多規格結構差異",
      lastVerified: "2026-12-02",
      note: "耗電表現依各品牌低頻能力與實際同時開啟率而異，文內省電與維修風險屬第一線實務歸納與選購推論。",
    },
    sections: [
      {
        heading: "室外機壞了，幾個房間一起沒冷氣",
        body: [
          "買冷氣最怕的不是貴，而是 8 月晚上 33 度冷氣壞掉、原廠維修要排 5 天。如果你裝的是兩組「一對一」，客廳壞了還能進臥室吹、主臥壞了還能先睡次臥。",
          "但「一對二」或「一對三」共用同一顆室外機與壓縮機，只要外機故障、漏冷媒或機板異常，所有連著的房間同時停擺，全家連躲的地方都沒有。如果連分離式都放不下，[分離式與窗型怎麼選](/blog/split-vs-window-ac-guide)再一起評估。",
        ],
      },
      {
        heading: "管線比較長，安裝費可能比較高",
        body: [
          "一對多常被以為「少一台外機比較便宜」，但實務上主機單價未必比兩台獨立一對一便宜多少，而且離陽台較遠的房間必須拉更長的冷媒銅管與排水管。報價單拿到後，[安裝費為什麼比較高，報價怎麼看](/blog/ac-quote-redline-breakdown)先對一遍銅管與洗洞的算法。",
          `超出標準 ${AC_INSTALL_FEES.standardCopperPipeMeters} 米銅管每米約 $300 ～ $600（視管徑），加上化妝管槽 ${AC_INSTALL_FEES.items[8].price}，光是遠端拉管就可能把原本省下的空間優勢吃掉。`,
        ],
        table: {
          headers: ["比較維度", "多組一對一（優先推薦）", "一對二／一對三（空間受限才選）"],
          rows: [
            ["故障風險", "單房獨立，壞一台不影響其他房間", "共用室外機，外機故障全部停擺"],
            ["單開一房耗電", "小噸數獨立低頻運轉，效率通常較佳", "大外機拉單一小房，低負載效率易打折"],
            ["日後汰換彈性", "哪房壞了換哪台，預算分散", "外機老舊常被迫整組評估更換"],
            ["適用情境", "陽台或外牆放得下（可疊放）", "大樓管委會嚴格限制只能放一台外機"],
          ],
        },
      },
      {
        heading: "什麼情況適合一對多？",
        body: [
          "只有一個理由：**陽台與外牆空間真的完全放不下**（包含評估過上下雙層架仍會嚴重散熱回風、或社區管委會明文規定每戶限裝一台室外機）。",
          "如果不確定你家工作陽台能不能透過「上下疊放架」塞進兩台一對一，下單前先拍陽台照片並量出寬度與深度，先照本篇的散熱動線檢查法自己核對，別急著聽業務的話直接簽一對多。簽約前也先把[每間房噸數先分開算](/tools/ac-calculator)，確認每台室內機噸數沒有被共用外機牽著走。",
        ],
      },
    ],
  },
  {
    slug: "who-should-not-buy-washer-dryer",
    image: "/images/articles/who-should-not-buy-washer-dryer.webp",
    imageAlt: "小陽台放洗脫烘、衣服晾不乾的插畫",
    title: "「洗脫烘一體」適合哪些家庭？3 種情況先評估",
    description:
      "洗脫烘一體很方便，但適合度依家庭而異。整理烘乾容量、棉絮清理與電壓限制 3 個評估重點，幫助判斷該選洗脫烘、洗烘堆疊還是直立式。",
    category: "washing-machine",
    keywords: [
      "洗脫烘缺點",
      "洗脫烘烘不乾",
      "洗脫烘 vs 熱泵乾衣機",
      "滾筒洗衣機推薦",
      "陽台洗衣機選購",
    ],
    publishedAt: "2026-12-02",
    readingMinutes: 5,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "洗脫烘一體的『烘乾容量』通常只有『洗衣容量』的 5～6 成；12kg 機種往往只能烘 6～7kg，塞滿照洗容易烘不乾。",
      "4 人以上天天洗衣服的家庭，買一體機很容易塞車（洗＋烘一輪動輒 3～5 小時），改用『滾筒＋獨立熱泵乾衣機堆疊』效率差一倍。",
      "歐美系獨立熱泵乾衣機多需要 220V 專用插座，台灣老陽台常只有 110V，沒先看插座買了也裝不上去。",
      "不是洗脫烘不好，而是『1～3 人小家庭／無陽台潮濕族』才最吃香；買前先對照自家人口與陽台條件。",
    ],
    verification: {
      levels: ["spec-verified", "field-tested"],
      specSource: "各主流品牌洗脫烘規格表（洗衣／烘衣額定容量比）與台灣陽台水電實務",
      lastVerified: "2026-12-02",
      note: "實際烘乾容量與耗時依各機種（溫風／冷凝／熱泵）規格為準；文內家庭效率比較為選購實務推論。",
    },
    sections: [
      {
        heading: "4 人以上、天天洗滿桶，容易塞車",
        body: [
          "最多人買完洗脫烘一體後抱怨「烘 4 小時還是濕的」，九成不是機器壞掉，而是**塞超過烘乾上限**。標示 12kg 的洗脫烘，烘乾額定容量通常只有 6～7kg，一旦塞滿 4 口之家兩天份的衣物加浴巾，熱風根本穿不透。",
          "此外，洗脫烘一輪常需 3～5 小時，第二桶衣服得乾等。如果你家 4 人以上且天天洗，能上下堆疊就直上「滾筒洗衣機＋獨立熱泵乾衣機」，洗跟烘同時跑，家事時間直接砍半。買前先用[公斤數與烘衣量試算](/tools/washing-machine-calculator)把洗衣量和烘衣量分開算。",
        ],
      },
      {
        heading: "先查陽台電壓、門寬和排水",
        body: [
          "滾筒洗脫烘與獨立熱泵乾衣機的機身深度普遍比直立式深（常達 65～80cm，且前開門需預留開門半徑）。台灣許多工作陽台寬度不到 90cm，買之前沒扣掉熱水器與水管凸出，可能放不下或開門受阻。還沒決定型式的人，[滾筒直立怎麼選](/blog/washing-machine-drum-vs-top)先看完再量陽台。",
          "另外，歐美系熱泵乾衣機常要求 220V 電源；台灣陽台多半只有 110V 插座，下單前建議先看配電箱與插座規格。",
        ],
      },
      {
        heading: "濾網和門圈要定期清",
        body: [
          "洗脫烘在烘乾過程會產生大量細棉絮，若長期沒清排水濾網與風道，烘乾時間會越拉越長甚至出現悶臭味。日系高階熱泵機種雖有自動沖洗輔助，但仍需定期清濾網。已經烘不乾的，先照[烘不乾先查裝機位置](/blog/washer-dryer-not-drying-troubleshooting)逐項自檢，不用急著叫修。",
        ],
        table: {
          headers: ["家庭與陽台條件", "最推薦方案", "為什麼"],
          rows: [
            ["1～3 人、陽台潮濕或無陽台", "日系洗脫烘一體（熱泵優先）", "免搬移衣物、一鍵洗完直接穿，單人／小家庭不塞車"],
            ["4 人以上、天天洗衣、陽台夠高", "滾筒洗衣機 ＋ 獨立熱泵乾衣機", "洗烘同步不排隊、獨立乾衣機濾網好清且烘乾快"],
            ["陽台通風採光極佳、預算優先", "變頻直立式大容量（13kg+）", "洗程快、免彎腰、同預算買得到更大洗被單容量"],
          ],
        },
      },
    ],
  },
  {
    slug: "ac-winter-heating-cost-calculation",
    image: "/images/articles/ac-winter-heating.webp",
    imageAlt: "變頻冷氣開暖氣的客廳插畫：窗外寒流、室內暖風",
    title: "冷氣開暖氣耗電嗎？一小時多少錢、一個冬天多少錢",
    description:
      "冷氣暖氣不是用電熱絲發熱，而是把室外熱量搬進室內。用台電非夏月電價與暖房 COP 試算：一小時多少錢、一整個冬天多少錢，以及寒流時為什麼會變貴。",
    category: "air-conditioner",
    keywords: [
      "冷氣暖氣耗電",
      "變頻冷氣暖氣電費",
      "冷氣開暖氣一小時多少錢",
      "熱泵暖房 COP",
      "冷氣暖氣設定溫度",
      "電暖器 vs 冷氣暖氣",
    ],
    publishedAt: "2026-12-03",
    readingMinutes: 6,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "冷氣暖氣省不省電，看暖房 COP：COP 4 代表用 1 度電搬進約 4 度熱量；電阻式電暖器是 1 度電換 1 度熱，輸出同樣熱量時，電費約差 COP 倍。",
      "試算範例：輸出 3.6kW 熱量、COP 4 時每小時用電 0.9 度，以台電非夏月 331–500 度級距每度 3.13 元計，約 2.8 元／小時；同樣熱量用電阻式加熱約 11.3 元／小時。",
      "冬天開暖氣要用非夏月電價算（10 月 1 日至隔年 5 月 31 日），而且暖氣多用的度數落在你家最高的那一級級距，不要用平均電價估。",
      "寒流低溫高濕時，暖房能力會下降，室外機還會除霜、暫停送暖約 5–15 分鐘，省電優勢會縮小；設定溫度別拉太高、風向朝下、短暫離開別頻繁重開機。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "台灣電力公司電價表（2025-10-01 起實施之住宅用電非夏月費率）與三菱重工、富士通原廠使用說明書之暖房原理與除霜說明；經濟部能源署「省電36計」節電原則",
      lastVerified: "2026-12-03",
      note: "文中金額為試算：以額定暖房輸出與 COP 情境乘上台電非夏月級距單價，非特定機型量測值。實際耗電隨外氣溫、房屋隔熱、設定溫度與運轉負載而異，請以自家機型規格表之暖房能力與暖房消耗電力代入公式重算。",
    },
    sections: [
      {
        heading: "一小時暖氣多少錢？公式只有一條",
        body: [
          "冷氣開暖氣耗不耗電，先看一個數字：暖房 COP，也就是「搬進多少熱量 ÷ 用掉多少電」。查法不用猜，翻你家機型的規格表，用暖房能力（kW）除以暖房消耗電力（kW）就是 COP。COP 4 的意思是，每用 1 度電，約有 4 度電的熱量被送進房間，差額是從室外空氣搬進來的熱，不是機器憑空變出來的。",
          "有了 COP，每小時電費就是一條公式：每小時用電（度）＝ 暖房輸出（kW）÷ COP，再乘上你家那一級的每度單價。冬天屬於台電非夏月（10 月 1 日至隔年 5 月 31 日），住宅用電採累進級距，暖氣多用的度數會落在你家用電量最高的那一級，所以要用「邊際級距」算，不要拿整張帳單的平均電價來估，那會低估暖氣的實際成本。",
        ],
        table: {
          headers: ["台電住宅非夏月級距（每月）", "每度單價", "暖氣試算怎麼用"],
          rows: [
            ["120 度以下", "1.78 元", "全家月用電不超過 120 度才用這一級"],
            ["121–330 度", "2.26 元", "小家庭常見的邊際級距"],
            ["331–500 度", "3.13 元", "本文試算的基準級距"],
            ["501–700 度", "4.24 元", "用電量大的家庭，暖氣度數多半落在此級"],
            ["701–1,000 度", "5.27 元", "先看自家帳單落在哪一級再套公式"],
            ["1,001 度以上", "7.03 元", "級距越高，同樣暖氣越貴"],
          ],
        },
        callout: {
          type: "warning",
          title: "不要拿 CSPF 算暖氣電費",
          text: "能效標示上的 CSPF 講的是冷房的季節效率，拿它來算暖房耗電會算錯。暖房效率要另外看規格表的暖房能力與暖房消耗電力，兩者相除才是暖房 COP。",
        },
      },
      {
        heading: "同樣暖一間房，冷氣和電暖器差多少",
        body: [
          "用一個講清楚假設的例子：房間需要 3.6kW 的熱量輸出，連續開 1 小時。冷氣暖氣在 COP 3、4、5 三種情境下，每小時用電分別是 1.2 度、0.9 度、0.72 度。電阻式電暖器（電熱絲、陶瓷、油汀這類靠電直接發熱的）原理上是 1 度電換 1 度熱，輸出同樣 3.6kW 熱量就要用 3.6 度電。這不是品牌差異，是加熱原理的定義差異：熱泵是搬熱，電阻是發熱。",
          "把三種常見邊際級距套進去，差距一眼看得出來。以下金額是試算，不是特定機型的量測值；你家的 COP 請用自家規格表算，級距請看自家帳單。還在選的看[電暖器 vs 冷暖冷氣先看開多久](/blog/heater-vs-heat-pump-ac-winter-cost)，電暖器先算[電暖器幾坪要幾瓦](/tools/heater-calculator)。",
        ],
        table: {
          headers: ["輸出 3.6kW 熱量開 1 小時", "每小時用電", "以 2.26 元計", "以 3.13 元計", "以 4.24 元計"],
          rows: [
            ["冷氣暖氣 COP 3", "1.20 度", "約 2.7 元", "約 3.8 元", "約 5.1 元"],
            ["冷氣暖氣 COP 4", "0.90 度", "約 2.0 元", "約 2.8 元", "約 3.8 元"],
            ["冷氣暖氣 COP 5", "0.72 度", "約 1.6 元", "約 2.3 元", "約 3.1 元"],
            ["電阻式電暖器（COP 1）", "3.60 度", "約 8.1 元", "約 11.3 元", "約 15.3 元"],
          ],
        },
        callout: {
          type: "note",
          title: "電暖器不是一無是處",
          text: "上面的比較是「把整間房暖到同樣熱量」的試算。若只是坐在書桌前暖手腳、一台小電暖器對著人吹，加熱的空間小得多，實際用電自然少（這是使用情境的推論）。冷氣暖氣的優勢在暖整個房間；只暖一個人時，兩者的比較前提不同，不要直接套表。",
        },
      },
      {
        heading: "一整個冬天多少錢？",
        body: [
          "把小時試算放大到一個冬天：假設冬天開 60 天、每天 6 小時，共 360 小時。沿用前面的例子，額定暖房輸出 3.6kW、COP 4，額定耗電 0.9kW。若整段時間都以額定全速運轉，總用電是 324 度，以 3.13 元計約 1,014 元。但這個數字是上限試算，不是帳單預測：變頻機在房間暖起來之後會降轉維持溫度，平均耗電通常低於額定值（降多少隨隔熱與外氣溫而異，這裡用情境呈現，不寫成保證值）。",
          "若平均負載是額定的六成，360 小時約用 194 度、約 608 元；若是五成，約 162 度、約 507 元。還要注意級距效應：暖氣用電會把全家月用電往上推，可能把你家推到下一級級距，邊際單價跟著變貴，所以冬天帳單漲幅會比「度數乘上原級距」再多一點。先看自家非夏月帳單落在哪一級，再代入這張表，估出來才準。",
        ],
        table: {
          headers: ["360 小時情境（60 天 × 每天 6 小時）", "總用電", "以 3.13 元計"],
          rows: [
            ["額定全速運轉（上限試算）", "324 度", "約 1,014 元"],
            ["平均負載為額定六成（情境推論）", "約 194 度", "約 608 元"],
            ["平均負載為額定五成（情境推論）", "約 162 度", "約 507 元"],
          ],
        },
      },
      {
        heading: "4 個設定，暖得快又省電",
        body: [
          "技巧一，溫度先設 20–22°C 這個區間試起，不要一開機就拉到 28–30°C 求快熱。原廠說明書都提醒，熱泵暖房需要一段時間才能把整個房間帶暖，設定拉得再高，升溫速度不會等比例變快，只會讓機器長時間高負載、房間還容易過熱再降溫。「調高 1 度貴百分之幾」沒有假精確數字可給：那個比例隨房屋隔熱與室外溫度變，沒有一體適用的值。方向倒是確定的：設定越高，室內外溫差越大、熱散失越快、負載越重。先設在舒適的下緣，覺得不夠再往上微調 1 度。",
          "技巧二，風向朝下，風速用自動或中速。熱空氣比冷空氣輕、會往上浮，暖氣出風口朝下送，才能把熱風送到人活動的高度再往上循環；風向朝上，熱會先堆在天花板，腳邊還是冷，人就會忍不住再把溫度調高。風速太低，熱送不遠；自動風速讓機器自己在升溫與維持之間切換，通常比固定微風更有效率（這是依送風原理的推論，各機種控制邏輯不同）。",
          "技巧三，短暫離開別關機重開，長時間不用才關。每次重開機，機器都要重新把房間從冷帶到暖，這段升溫期是高負載運轉；短暫出門一兩個小時又關又開，等於把升溫成本付兩次。反過來，整天不在家還開著維持溫度，就是白耗電。分界點隨房屋保溫程度而異，這是推論而非定律：離開不久就維持低負載運轉，離開大半天就關機或用定時提前開啟。",
          "技巧四，先把房間封好，再談省電。能源署的節電原則講得很直白：空調區域要與外氣隔離、緊閉門窗，過濾網約每兩週清洗一次。暖房同樣適用：門窗縫隙漏進的冷風就是持續的熱負載，濾網堵塞讓送風量下降、機器要更費力才能送出同樣熱量。室外機周圍也要保持暢通，堆滿雜物會妨礙換熱與除霜。先做這三件小事，再來抱怨暖氣不夠暖或太耗電。",
        ],
        callout: {
          type: "tip",
          title: "睡前用定時，不要整夜高溫",
          text: "睡覺時棉被保暖，房間不需要維持白天的溫度。用定時或舒眠模式讓暖氣在入睡後降溫或關閉，是最直接的一招：少開的每一小時，就是整段負載直接歸零，比任何微調都有效。",
        },
      },
      {
        heading: "寒流時暖氣會變弱，也會暫停除霜",
        body: [
          "熱泵暖房有個物理限制，原廠說明書寫得很清楚：室外氣溫越低，暖房能力越低。寒流來時，室外空氣裡能搬的熱變少，機器要更費力，COP 跟著下滑，前面的試算優勢會縮小。若室外低溫又高濕，室外機熱交換器還會結霜，機器會自動除霜：除霜期間暖房暫停、室內外風扇停止，約 5–15 分鐘（依機種而異），室外機冒水氣或滴水是除霜的正常現象，不是故障。除霜結束後暖房會自動恢復，先等它跑完，不要在除霜中反覆開關機。",
          "什麼時候冷氣暖氣不夠用？寒流低溫、房間太大或噸數買太小、門窗漏風嚴重，這三種情況疊加時，原廠的建議就是併用其他暖房設備，不要硬撐。噸數先用站上的冷氣坪數計算器核對一次：暖房能力要看規格表的暖房 kW，不要只看冷房噸數就下單。最後把自家規格表的暖房能力與暖房消耗電力算出 COP，套上自家電費級距，前面三張表你就能自己重算，冬天開暖氣之前，心裡先有底。想換冷暖機的，[冬天買冷暖機補助到 12/31](/subsidy-2026)，安裝排程先確認。",
        ],
      },
    ],
  },
  {
    slug: "dehumidifier-capacity-winter-buying-guide",
    image: "/images/articles/dehumidifier-capacity-winter-buying-guide.webp",
    imageAlt: "冬天客廳裡除濕機吹著暖風、旁邊晾衣架晾著衣服，窗玻璃凝結水珠的插畫",
    title: "除濕機買幾公升？照坪數算，再看電費",
    description:
      "公升數是每日除濕能力、不是水箱大小。先用坪數公式算起點，再看 EF 值算電費，最後用冬天低溫衰減與退稅級距做最後檢查，挑對容量不買錯。",
    category: "air-conditioner",
    keywords: [
      "除濕機推薦",
      "除濕機買幾公升",
      "除濕機坪數換算",
      "除濕機電費試算",
      "能源因數值 EF",
      "除濕機退稅",
      "冬天除濕",
      "除濕機乾衣",
    ],
    publishedAt: "2026-12-05",
    readingMinutes: 6,
    relatedToolSlug: "dehumidifier-calculator",
    takeaways: [
      "公升數先看「額定除濕能力（公升/日）」，那是機器一天能除多少水；水箱公升數只決定幾小時要倒一次水，兩者不要混為一談。",
      "坪數起點公式：所需公升數約等於坪數乘以 0.8（坪數 × 3.3 × 0.24），10 坪約 8 公升、15 坪約 12 公升；一樓反潮、冬天結露或要室內乾衣，再往上選一級（加量為推論，理由見內文）。",
      "省不省電看能源因數值 EF（每度電除幾公升）：2026 新基準 1 級門檻依容量級距為 2.24 至 2.98；試算每天除 4 公升水，EF 2.74 每月約 44 度電，EF 1.80 約 67 度。",
      `冬天額定值會打折：標示值在室溫 27°C 測得，低溫除濕量下降、約 15°C 以下還會自動除霜。除濕機買 1、2 級新機可退貨物稅 ${formatTwd(TAX_REFUND.dehumidifier.smallAmount)} 至 ${formatTwd(TAX_REFUND.dehumidifier.largeAmount)} 元（發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請），但沒有冷氣、冰箱的汰舊換新 3,000 元補助。`,
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署除濕機能源效率分級基準公告（經能字第 11258024850 號）與節能標章基準、財政部稅務入口網節能電器退稅專區、經濟部標準檢驗局除濕機使用安全提醒、台灣電力公司電價表、Panasonic 與三菱電機原廠規格與使用說明書、美國環保署（EPA）室內濕度指引",
      lastVerified: "2026-12-05",
      note: "坪數公式為估算起點（經驗公式，與原廠適用坪數標示互核），潮濕加量與冬天選購建議為標明之推論。電費與水箱數字為試算：假設寫在各表註明處，實際除水量與耗電隨室溫、濕度、設定濕度與運轉時間而異，請以自家機型標示之額定除濕能力與 EF 值代入公式重算。",
    },
    sections: [
      {
        heading: "公升數是除濕能力，不是水箱大小",
        body: [
          "除濕機規格表上有兩個「公升」，買錯多半是把兩者搞混。第一個是額定除濕能力，單位是公升/日，意思是機器在標準試驗條件下，一天最多能從空氣中除掉多少公升水。台灣的試驗依 CNS 12492，原廠規格多以室溫 27°C、相對濕度 60% 標示這個數字，它決定機器「除得快不快、顧得了多大的空間」。第二個是水箱容量，單位是公升，只決定「幾小時要倒一次水」。一台標示 12 公升的機器，指的是每天除濕 12 公升，水箱通常只有 4 至 6 公升上下；把水箱大小當成除濕能力買回家，就會出現「機器一直轉、濕度卻降不下來」的狀況。",
          "比較不同品牌時，先確認公升數的測試條件。有些型錄會同時列出室溫 30°C、相對濕度 80% 條件下的除濕量，同一台機器在這個條件下的數字可以比 27°C、60% 時大上近一倍（原廠手冊即有雙條件對照例）。條件不同、數字就不能直接比，認明 27°C、60% 這組標示再下手，才不會被大數字誤導。水箱則用試算抓倒水頻率：在標準條件滿載運轉下，12 公升/日的機器配 5 公升水箱，約 10 小時滿水；濕度降下來之後除水變慢，實際間隔會拉長，這是滿載上限試算，不是保證值。",
        ],
        table: {
          headers: ["額定除濕能力", "水箱容量（例）", "標準條件滿載約幾小時滿水", "使用提醒"],
          rows: [
            ["8 公升/日", "4 公升", "約 12 小時", "小房間一天倒一次水上下"],
            ["12 公升/日", "5 公升", "約 10 小時", "客廳主力機，梅雨季倒水次數增加"],
            ["16 公升/日", "5 公升", "約 7.5 小時", "除得快但水箱先滿，建議評估連續排水"],
          ],
        },
        callout: {
          type: "warning",
          title: "型錄公升數先確認測試條件",
          text: "下單前先看清楚公升數旁邊寫的是哪組溫濕條件。27°C、60% 是台灣標示的常見基準；若賣場頁面只給一個很大的公升數、沒寫條件，先去原廠規格頁或能源署分級標示管理系統核對額定除濕能力，再比較價格。",
        },
      },
      {
        heading: "幾坪買幾公升？公式算給你看",
        body: [
          "容量起點用一條估算公式：所需公升數約等於坪數乘以 3.3（每坪平方公尺數）再乘以 0.24（每平方公尺每日除濕量經驗值），化簡後約是坪數乘以 0.8。10 坪約 8 公升、15 坪約 12 公升、20 坪約 16 公升。這條公式是估算起點，不是官方保證值；拿它跟原廠標示互核，Panasonic 台灣規格中 13 公升/日機型標示適用 16 坪、12 公升/日標示 15 坪，每公升約對應 1.25 坪，換算回來正是每坪約 0.8 公升，兩邊對得起來，可以放心當起點用。不想自己乘，[坪數對公升數試算](/tools/dehumidifier-calculator)輸入坪數就有起點。",
          "算出起點之後，再依屋況決定要不要往上選一級。以下加量是推論，邏輯是水氣來源越多、低溫衰減越明顯，機器需要的餘裕越大：一樓或地下室地板反潮、頂樓或浴室旁水氣重、冬天窗面與牆面結露、要在室內晾衣乾衣，這四種情況常見的經驗抓法是比公式值多抓 2 至 4 公升，或直接往上選一個容量級距。反過來說，臥室關門除濕、屋況乾燥的家庭，照公式選就夠，買太大只是多花錢、多佔空間，水箱還要更常倒。",
          "還要注意除濕機顧的是「關起來的空間」。房門全開、想一台顧整層樓，濕氣會從其他房間不斷補進來，效果打折（這是依空氣流動的推論）。實務上兩種配置都成立：主要潮濕的房間固定一台；兩間房輪流用，就選有輪子與定時功能的機型搬著用。冬天要在室內乾衣的人，把乾衣視為額外水氣負荷，容量往上選一級，並看乾衣模式與出風角度能不能對著衣物吹，會比單看公升數更準（推論建議）。",
        ],
        table: {
          headers: ["空間坪數", "公式估算（公升/日）", "建議選購起點", "常見空間"],
          rows: [
            ["6 坪", "約 4.8", "6 公升", "單人房、小孩房"],
            ["8 坪", "約 6.3", "8 公升", "主臥"],
            ["10 坪", "約 7.9", "8 至 10 公升", "主臥加更衣間、小客廳"],
            ["12 坪", "約 9.5", "10 至 12 公升", "客廳"],
            ["15 坪", "約 11.9", "12 公升", "客餐廳"],
            ["20 坪", "約 15.8", "16 公升", "客餐廳打通"],
            ["25 坪", "約 19.8", "20 公升", "開放式公共空間"],
          ],
        },
        callout: {
          type: "tip",
          title: "坪數用實際要除濕的空間算",
          text: "客餐廳打通就合計坪數，臥室關門除濕就只算臥室。量測時用「機器運轉時實際關閉的那個空間」，公式算出來的起點才不會失真。",
        },
      },
      {
        heading: "省不省電看 EF，數字越大越省",
        body: [
          "除濕機省不省電，不看瓦數、看能源因數值 EF，單位是公升/千瓦小時，意思是每用 1 度電能除掉幾公升水，數字越高越省電。只看瓦數會誤判：瓦數大的機器除得快、運轉時間短，總耗電未必比較多；瓦數小但 EF 低的機器，反而要轉更久才除掉同樣的水。EF 依 CNS 12492 試驗，法規明定實測值不得低於容許耗用能源基準，且須在產品標示值的 95% 以上，標示數字有法規把關，可以直接拿來比較。",
          "2026 年起適用新分級基準（經濟部 2023 年 11 月 24 日修正公告，2026 年 1 月 1 日起適用），1 級門檻全面調高，而且依容量級距不同：6 公升/日以下 1 級要 EF 2.24 以上，高於 12 公升/日要 2.98 以上。這裡需要注意：同樣標榜一級，舊制登錄與新制門檻不同，舊制時期的一級機放到新制可能只剩二、三級。買之前到經濟部能源署能源效率分級標示管理系統查型號是否為 115 年新基準登錄，直接比較 EF 實際數字，比看賣場寫的「一級」兩個字可靠。",
          "標示上的年耗電量有官方公式：額定除濕能力除以 EF 再乘以 22.5 天。以 12 公升/日機型為例，EF 2.74（新制 1 級門檻）的標示年耗電量約 99 度，EF 1.80（該級距容許基準下限）約 150 度。22.5 天是標示計算基準，用途是同級距橫向比較，不是你家一年的實際用量。自家電費自己算：每月用電度數等於每月除水公升數除以 EF。用「每天除 4 公升水、一個月 30 天」的情境試算，EF 2.74 每月約 44 度，EF 1.80 約 67 度；冬天屬台電非夏月，用你家帳單最高的邊際級距單價乘上去，就是除濕機的每月電費。試算假設講清楚：實際除水量隨濕度與設定濕度而變，冬天低溫時 EF 的實際表現也會打折（方向為推論），這張表是標準條件下的比較基準。",
        ],
        table: {
          headers: ["額定除濕能力（公升/日）", "1 級 EF 門檻", "2 級 EF 門檻", "5 級下限（容許基準）"],
          rows: [
            ["6 以下", "2.24 以上", "2.08 以上", "1.58"],
            ["高於 6、9 以下", "2.60 以上", "2.42 以上", "1.80"],
            ["高於 9、12 以下", "2.74 以上", "2.50 以上", "1.80"],
            ["高於 12", "2.98 以上", "2.72 以上", "1.96"],
          ],
        },
        callout: {
          type: "note",
          title: "變頻字樣不等於省電保證",
          text: "變頻除濕機的優勢在低轉速維持濕度與噪音表現（推論），但省不省電最後還是回到 EF 數字。順序建議：先用坪數公式定容量級距，再在同級距內比 EF，最後才看變頻、清淨、App 這些功能要不要加錢。",
        },
      },
      {
        heading: "冬天除濕要注意：太冷效果會打折",
        body: [
          "判斷一，低溫除濕量會打折。額定除濕能力是在室溫 27°C 測得的；原廠使用說明書普遍載明，室溫與相對濕度越低，除濕量越少，室溫降到約 15°C 起，機器會自動進入除霜運轉：壓縮機暫停、只送風把結霜化掉，期間不除濕（頻率與時間依機種而異）。適用室溫下限也依機種不同，常見規格表寫 5°C 起，山區或寒流時室溫更低的家庭，買之前先核對這一欄。結論是推論但邏輯直接：冬天是主要戰場的家（一樓反潮、牆面結露、室內乾衣），低溫衰減加除霜停機，實際除濕速度比標示慢，容量往上選一級就是買這個餘裕。",
          "判斷二，冷氣的除濕模式冬天幫不上忙。冷氣除濕靠降溫把水氣凝結出來，夏天順手；冬天室溫本來就低，機器降一點溫就到設定值停機，水除不多，人還覺得更冷（這是依冷氣除濕原理的解釋）。除濕機的原理不同：它把除濕後的空氣加熱送回室內，密閉房間長時間運轉，室溫約上升 2 至 4°C（原廠說明書載明，依空間大小而異），冬天不會越開越冷。分工建議是推論：夏天用冷氣除濕順手帶過，冬天把除濕主力交給除濕機；冷氣噸數與冷房能力夠不夠，先用站上的冷氣坪數計算器核對一次再分工。",
          "判斷三，濕度目標先壓到 60% 以下。美國環保署（EPA）的黴菌防治指引建議，室內相對濕度保持在 60% 以下、理想 30% 至 50%。台灣冬天實務上，先把濕度壓到 60% 以下防霉與結露，日常設定 50% 上下是常見折衷（建議值為推論）；設定拉太低，機器要更費力才能維持，皮膚與喉嚨也容易覺得乾。結露的成因是高濕空氣碰到冰冷的牆面與窗面：除濕降濕度、適度通風、讓冷牆面不要長期潮濕，三件事一起做才有效。若某一面牆或天花板持續潮濕、除濕機開幾天還是濕，那是漏水或滲水的源頭問題，除濕機除不完，先找源頭再談買幾公升。",
        ],
        table: {
          headers: ["冬天情境", "判斷", "做法"],
          rows: [
            ["一樓、地下室地板反潮", "水氣從地坪持續補入，低溫再打折", "容量往上選一級，水箱小就接連續排水"],
            ["窗面、牆面結露", "濕度高加表面冰冷，單除濕不夠", "濕度先壓到 60% 以下，配合通風與冷牆面乾燥"],
            ["室內晾衣乾衣", "衣物是額外水氣負荷", "容量往上選，衣物掛出風方向、與機身保持距離"],
            ["臥室睡覺想除濕", "標檢局提醒無人看管與睡覺時不用", "睡前先除濕 1 至 2 小時，定時關機再睡"],
          ],
        },
        callout: {
          type: "tip",
          title: "除霜停機不是故障",
          text: "冬天室溫低時，機器偶爾只送風、不除濕，多半是自動除霜：壓縮機暫停把冷排上的霜化掉，結束後自動恢復。先等它跑完，不要反覆開關機；若長時間完全不除水，再對照說明書檢查濾網與適用溫度。",
        },
      },
      {
        heading: "買之前最後檢查：退稅和安全",
        body: [
          `退稅先確認：除濕機是貨物稅退稅涵蓋的三類節能電器之一，購買能源效率 1 級或 2 級的新機，依額定除濕能力退還 ${formatTwd(TAX_REFUND.dehumidifier.smallAmount)} 至 ${formatTwd(TAX_REFUND.dehumidifier.largeAmount)} 元，購買期間至 ${TAX_REFUND.policyDeadline}，須在發票或收據開立日期次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請，線上申請走財政部稅務入口網專區。11 公升與 12 公升機型退稅差 ${formatTwd(TAX_REFUND.dehumidifier.largeAmount - TAX_REFUND.dehumidifier.midAmount)} 元，選容量時順手對照即可，不必為了退稅硬買大一台。反過來，除濕機沒有能源署的住宅家電汰舊換新 3,000 元補助，該補助只涵蓋 1 級能效的冷氣與冰箱，規劃預算時不要把 3,000 元算進除濕機。新制分級與退稅級距的完整算法在[2026 新制分級與退稅一次算](/blog/dehumidifier-buying-guide-2026)。`,
          "安全檢查照標準檢驗局的提醒做：選購時認明商品檢驗標識，核對廠商名稱、電壓、消耗功率與型號標示是否清楚；使用時不可放在密閉衣櫥或更衣間運轉，衣物不可覆蓋在機身上（乾衣是把衣物掛在出風方向、與機身保持距離，不是蓋住機器），與牆壁、家具、窗簾保持距離讓它散熱；濾網定期清洗或更換，灰塵堵塞會讓進風量不足、內部零件在高溫下運轉，既影響除濕能力也增加危險性；無人看管或晚上睡覺時不要使用，長時間離開就關機拔插頭。使用超過 10 年的舊機，標檢局建議定期請廠商檢查；家裡若有舊除濕機，先到商品安全資訊網查是否在瑕疵召回名單（12 個品牌共 54 個型號）內，在名單內就立即停用、聯絡品牌檢修，不要繼續開。",
          "擺放與使用細節決定效果：放在空氣流通處、運轉時關閉門窗，衣櫃與櫥櫃門打開減少濕氣死角；機身怕水，浴室除濕把機器放在門外、開門運轉，不要讓機身淋到水（推論建議，實際依各機型說明書為準）。機器顯示的濕度與獨立濕度計有落差是原廠說明書載明的常見現象，感測位置不同、讀數就不同；臥室、琴房、儲藏間這類在意濕度的空間，另放一支濕度計互核，再決定設定值。最後把順序收束一次：坪數公式定起點、屋況決定加量、同級距比 EF、冬天再確認低溫與除霜規格、買完當週辦退稅——五步走完，除濕機就不容易買錯。最後到[8 台除濕機型號清單](/models#dehumidifier)對照公升數與 EF 值挑機。",
        ],
        table: {
          headers: ["額定除濕能力（公升/日）", "退還減徵貨物稅", "條件"],
          rows: [
            [`未達 ${TAX_REFUND.dehumidifier.midMinLitersPerDay} 公升`, `${formatTwd(TAX_REFUND.dehumidifier.smallAmount)} 元`, "能源效率 1 級或 2 級新機"],
            [
              `${TAX_REFUND.dehumidifier.midMinLitersPerDay} 公升以上、未達 ${TAX_REFUND.dehumidifier.largeMinLitersPerDay} 公升`,
              `${formatTwd(TAX_REFUND.dehumidifier.midAmount)} 元`,
              `發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請`,
            ],
            [`${TAX_REFUND.dehumidifier.largeMinLitersPerDay} 公升以上`, `${formatTwd(TAX_REFUND.dehumidifier.largeAmount)} 元`, `購買期間至 ${TAX_REFUND.policyDeadline}`],
          ],
        },
        callout: {
          type: "warning",
          title: "退稅 6 個月是硬期限",
          text: "財政部明定申請期限為發票或收據開立日期次日起 6 個月內，逾期無法申請。建議買完當週就線上辦好，不要等換季想起來才發現過期；發票品名與型號記得逐字核對，申請時要填廠牌、型號與製造號碼。",
        },
      },
    ],
  },
  {
    slug: "refrigerator-ventilation-clearance-power-guide",
    image: "/images/articles/refrigerator-ventilation-clearance-power-guide.webp",
    imageAlt: "冰箱立在廚房角落、左右與上方留有空隙，熱氣沿機身兩側與頂部上升散出的插畫",
    title: "冰箱散熱空間留多少？左右、後方、上方的官方數字與耗電試算",
    description:
      "散熱空間沒有一個通用數字：現代日系機左右 5mm 就夠，韓系機與舊機型要 5 公分。對照 Panasonic、日立、三菱、LG 原廠手冊數字，算給你看散熱不良一年多花多少電費、又該先修哪一處。",
    category: "refrigerator",
    keywords: [
      "冰箱散熱空間",
      "冰箱離牆距離",
      "冰箱散熱不良",
      "冰箱耗電",
      "冰箱安裝尺寸",
      "冰箱櫃體預留",
    ],
    publishedAt: "2026-12-06",
    readingMinutes: 6,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "沒有通用數字：現代日系機左右 5mm、上方 50mm、後方 0 至 50mm 就達標；LG 手冊要求各面 50mm 以上；舊機型手冊甚至要上方 30 公分。先查自家型號說明書的安裝頁，不要拿別人的數字套自己家。",
      "散熱不良的代價方向確定、幅度因機而異：原廠手冊明寫距離太小會降低冷凍能力、增加電費。以標示年耗電 260 度試算，多耗 10% 一年約多 26 度、約 81 至 110 元；真正貴的是壓縮機長時間高負載運轉與夏天不夠冷。",
      "運轉中摸側板溫熱是正常排熱（原廠載明環境 30°C 時側面約 50 至 60°C）；該熱的地方被悶住散不出去，才是問題。櫃體凹槽封死上方、吊櫃壓頂、頂部堆物，是最常見的三種悶法。",
      "量測順序：先量左右與上方淨空，再看後方距離與門開角度（靠牆側門縫未達 15mm，門開不到 90 度），最後清格柵積塵、避開爐灶與日曬。換新機前先用冰箱容量計算器定容量，再回頭核對櫃體淨空。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "台灣松下電器冰箱使用說明書（NR-F658WX-X1）、日立家電台灣官方規格與使用說明書、三菱電機冰箱使用說明書、LG 電子冰箱使用說明書、經濟部能源局節能指引（環境部電子報轉引）、日本省エネルギーセンター試算（IEEI 轉引）、台灣電力公司電價表",
      lastVerified: "2026-12-06",
      note: "各品牌淨空數字為各型號說明書或官方規格標示之例，實際以自家型號手冊為準。耗電金額為情境試算：基準取標示年耗電 260 度，增幅 5%、10%、15% 為假設情境而非量測值，實際增幅依冷凝器設計、櫃體封閉程度與室溫而異，請以自家能源效率標示之年耗電量代入重算。",
    },
    sections: [
      {
        heading: "熱從哪裡散出去，決定要留多少空間",
        body: [
          "冰箱不製造冷，它是搬熱的機器：箱內的蒸發器吸熱，箱外的冷凝器放熱，壓縮機驅動冷媒在兩端之間循環。所以「散熱空間留多少」的答案，取決於你家這台的冷凝器把熱交給哪一面空氣。傳統設計把冷凝管盤在箱體兩側鋼板內壁，運轉時兩側板面溫熱，熱靠空氣自然對流從側面散掉；底部風扇式設計把冷凝器集中在機身底部，靠風扇從前格柵進氣排熱，兩側幾乎不承擔散熱；Panasonic 的頂置壓縮機設計則把壓縮機移到冷藏室上方，熱從頂部與後方出去。熱的出口不同，要留的空間自然不同。",
          "原廠手冊對「發熱」寫得很直白：Panasonic 台灣手冊載明，電源開啟時冰箱周圍及側面可能發熱，環境溫度 30°C 時約 50 至 60°C，屬正常現象；三菱手冊也載明外壁熱積聚可達 50 至 60°C 以上。摸起來溫熱、甚至燙手，是它在工作；真正要警覺的是該熱的地方被櫃體、雜物或積塵悶住，熱排不出去。判斷自家機型的方法有三個：翻說明書安裝頁的淨空圖、運轉中摸兩側與頂部哪裡最熱、看底部前格柵是不是主要出風口。三個線索對起來，就知道哪一面最不能堵。",
          "經濟部能源局的節能指引曾給過一條通則：電冰箱放置應預留離牆 10 公分之散熱空間，包括側面。這條通則對應的是舊世代以側面與背部自然散熱為主的機型，留 10 公分確實安全；但現代日系機的散熱路徑已經改到上方與前方，硬套 10 公分會白白吃掉廚房深度。通則可以當上限參考，不能當每台機的規格——下一節把四家原廠的實際數字攤開看，差距大到十倍，原因就在這裡。",
        ],
        table: {
          headers: ["散熱設計", "熱從哪裡出去", "空間重點", "常見機型特徵"],
          rows: [
            ["側板散熱", "兩側鋼板內壁的冷凝管，靠自然對流", "左右淨空最關鍵，側面不可貼櫃", "傳統雙門、舊世代機型，側板運轉中明顯溫熱"],
            ["底部風扇散熱", "底部冷凝器加風扇，前格柵進氣排熱", "底部格柵不可被踢腳板、地毯、雜物封死", "現代多門與對開機型，兩側較不熱"],
            ["頂置壓縮機散熱", "壓縮機在冷藏室上方，熱從頂部與後方散出", "上方淨空最關鍵，頂部不可堆物", "Panasonic 日系多門系列"],
          ],
        },
        callout: {
          type: "note",
          title: "側板燙手不是故障，悶住才是",
          text: "運轉中側面 50 至 60°C 是原廠載明的正常排熱。要處理的不是「讓它不熱」，而是讓熱有路出去：該留的淨空留出來、格柵與後方積塵清掉、頂部不要堆東西。該熱的地方完全不熱、箱內又不冷，那是另一回事，先查冷媒與壓縮機，不要在散熱上打轉（排查順序為推論建議）。",
        },
      },
      {
        heading: "各家手冊數字差很多，先查自家型號",
        body: [
          "把四家原廠手冊與官方規格的數字放在一起看，範圍寬得驚人。Panasonic 台灣主力六門機 NR-F658WX-X1 的手冊寫：上方距離 50mm 以上、左右距離 5mm 以上，背面靠牆放置沒有問題，但若擔心振動聲響、牆壁變色或背面結露，就離牆 30mm 以上；靠牆那一側，門與牆的縫隙要 15mm 以上，否則門開不到 90 度、玻璃架也卸不下來。日立日製五門 R-HS49NJ 的官方規格標示左右各 5mm、上方 50mm、後方 0mm；同品牌其他型號（HRBN5366DF、R-G41B）則標示左右各 10mm、上方 50mm、後方 50mm。三菱的數字依系列而分：MR-CGX 系列手冊寫左右 2 公分以上、上方 10 公分以上、後方 5 公分以上，MR-EX574X 則是左右 0.5 公分、上方 2.5 公分以上。LG 手冊最保守：與各相鄰牆面保持 50mm 以上。而日立舊機型 R-Z396 的手冊寫的是上方至少 30 公分、後方 10 公分、兩側各 5 公分——同一品牌，世代不同，數字差了六倍。",
          "這些數字不是誰對誰錯，是冷凝器設計不同。後方標示 0mm 的機型，熱主要從上方與前方走，背部貼牆不礙事；但 0mm 有前提：上方與前方的氣流路徑必須暢通（這是依散熱路徑的推論）。把一台後方 0mm 的冰箱塞進上方也封死的櫃體凹槽，熱照樣積在裡面。反過來，舊機型與側板散熱機型若照新機的 5mm 貼櫃安裝，等於把主要散熱面堵死。買二手冰箱沿用舊櫃體、或新機要塞進舊櫃體時，這一步最容易出錯：先查候選型號的手冊淨空，再量櫃體，不要反過來。",
          "還有兩個手冊裡的細節常被忽略。三菱手冊提醒，冰箱太靠近牆壁會使運轉聲音變大，並要清除縫隙中的灰塵——淨空不足不只耗電，還更吵。日立手冊提醒安裝時不要讓機身壓住背後的電源插頭，並要求使用室溫 10°C 至 43°C 的環境，太熱或太冷都達不到預期製冷效果。量淨空的時候，後方距離要把插頭與電線的突出算進去，機背到牆的直線距離夠、插頭被壓住，照樣不合格。",
        ],
        table: {
          headers: ["來源（型號或指引）", "左右", "上方", "後方", "備註"],
          rows: [
            ["Panasonic NR-F658WX-X1 手冊", "5mm 以上", "50mm 以上", "靠牆可；顧慮振動、變色、結露時 30mm 以上", "靠牆側門縫 15mm 以上，否則門開不到 90 度"],
            ["日立 R-HS49NJ 官方規格", "各 5mm", "50mm", "0mm", "日製五門，熱主要從上方與前方散出"],
            ["日立 HRBN5366DF、R-G41B 官方規格", "各 10mm", "50mm", "50mm", "同品牌不同系列，後方要求不同"],
            ["三菱 MR-CGX 系列手冊", "2 公分以上", "10 公分以上", "5 公分以上", "太靠近牆壁聲音變大，縫隙灰塵要清除"],
            ["三菱 MR-EX574X 手冊", "0.5 公分以上", "2.5 公分以上", "—", "熱從頂部與兩側散出"],
            ["LG 冰箱手冊", "各面 50mm 以上", "各面 50mm 以上", "50mm 以上", "手冊明寫距離太小會降低冷凍能力、增加電費"],
            ["日立舊機型 R-Z396 手冊", "各 5 公分", "30 公分", "10 公分", "舊世代設計，數字不可套用到新機"],
            ["能源局節能指引（通則）", "離牆 10 公分（含側面）", "—", "離牆 10 公分", "舊通則，當上限參考，不當個別機型規格"],
          ],
        },
        callout: {
          type: "warning",
          title: "不要拿新機的 5mm 套舊機",
          text: "淨空數字綁的是冷凝器設計，不是品牌。舊機型、側板散熱機型照新機的 5mm 貼櫃，等於堵死主要散熱面；新機照舊通則留 10 公分，則是白吃廚房深度。換機或換櫃體之前，先查候選型號說明書的安裝頁，把左右、上方、後方三個數字抄下來再量櫃體。",
        },
      },
      {
        heading: "散熱不好，一年多花多少電費？",
        body: [
          "散熱不良會增加耗電，這件事有原廠手冊直接背書：LG 手冊寫明，與相鄰物品距離太小可能降低冷凍能力並增加電費；Panasonic 手冊寫散熱不好時製冷量可能下降，並把冰箱放在遠離熱氣、避免日曬的位置，理由正是降低冷卻效能減弱與電力浪費。原理不複雜（以下為物理推論）：冷凝器排不掉熱，冷媒凝結溫度上升，壓縮機要以更高壓縮比運轉、運轉時間拉長，才能把箱內維持在設定溫度；箱內標示的年耗電量是在標準試驗條件下測得的，塞進悶熱櫃體等於離開試驗條件，實際耗電高於標示，方向確定，幅度依機型、封閉程度與室溫而異，沒有一體適用的百分比。",
          "幅度用情境試算呈現，假設講清楚。市售 1 級機的標示年耗電量依容量與型號常見落在 240 至 264 度上下，取 260 度為試算基準。散熱不良使耗電增加 5%、10%、15% 三種情境，一年分別多用 13 度、26 度、39 度。以台電住宅非夏月邊際級距 3.13 元計，約多 41 元、81 元、122 元；以 4.24 元計，約多 55 元、110 元、165 元。日本省エネルギーセンター的試算（經 IEEI 轉引）估計，冰箱與牆面保持適當間隔一年約省 990 日圓，量級與這裡的試算互相印證：電費差距一年在百元上下，不值得為它大改櫃體，但拉開距離、清積塵這些免費動作，值得順手做。",
          "真正貴的不是電費，是製冷餘裕。散熱不良先吃掉的是冷凍能力：夏天廚房室溫高、熱食放進去、家人頻繁開門的時候，製冷變弱的冰箱先表現出「不夠冷、壓縮機一直轉」；壓縮機長時間高負載運轉，噪音跟著變大（三菱手冊亦提醒太靠近牆壁聲音變大），櫃體內積熱還可能讓機背與牆面結露、發霉（Panasonic 手冊把結露列為離牆 30mm 的理由之一）。所以判斷順序是推論建議：先看製冷與噪音有沒有異常，再算電費；電費是結果，不是警報。",
        ],
        table: {
          headers: ["情境（基準年耗電 260 度）", "一年多用", "以 3.13 元計", "以 4.24 元計"],
          rows: [
            ["散熱不良使耗電增加 5%（情境假設）", "約 13 度", "約 41 元", "約 55 元"],
            ["散熱不良使耗電增加 10%（情境假設）", "約 26 度", "約 81 元", "約 110 元"],
            ["散熱不良使耗電增加 15%（情境假設）", "約 39 度", "約 122 元", "約 165 元"],
          ],
        },
        callout: {
          type: "tip",
          title: "試算代入自家數字",
          text: "把基準換成自家冰箱能源效率標示上的年耗電量，單價換成自家電費帳單最高的邊際級距（夏月與非夏月級距不同），三行情境自己重算。標示年耗電量是標準條件下的比較值，實際用量隨開門次數、食物量與室溫而變，這張表用來判斷「值不值得動手調整」，不是帳單預測。",
        },
      },
      {
        heading: "最常見 3 種悶法：封頂、卡門、靠熱源",
        body: [
          "第一種悶法是櫃體凹槽把上方封死。左右淨空達標、上方卻被吊櫃壓到只剩幾公分，是系統櫃廚房最常見的狀況。熱空氣往上走（物理推論），頂置散熱與上方出風的機型最怕這一招：熱積在機頂與吊櫃之間的小空間裡，散不出去，櫃體內溫度越積越高。檢查方法很直接：量機頂到吊櫃底的淨空，對照手冊的上方數字；不足時，實務上的解法是讓凹槽上方留氣流出口（例如櫃體背板上方開孔或吊櫃底與機頂之間保留手冊淨空），這是依氣流路徑的推論建議，動工前先確認櫃體結構與保固條件，不要為了散熱把櫃子拆出安全問題。",
          "第二種悶法是靠牆卡門。冰箱貼著側牆擺，散熱淨空或許達標，門卻開不滿：Panasonic 手冊明寫，靠牆側門與牆縫隙未達 15mm，門無法開啟 90 度以上，玻璃架也可能卸不下來。門開不滿的代價不只拿東西不方便——蔬果抽屜拉不出來、層架拆不下來清潔，久了連門封條的密合都受影響（推論）。量測時把門開到 90 度、把最下層抽屜全拉出來，兩項都通過才算擺對位置；前方走道也要能讓人站在冰箱前把抽屜拉到底，搬運動線與開門迴旋的量法，[大門電梯尺寸先量](/blog/refrigerator-kitchen-clearance-guide)有完整拆解。",
          "第三種悶法是把冰箱放在熱源旁邊。爐灶、烤箱旁邊的牆面位置看似順手，實際上等於讓冰箱全年在高溫環境工作；日曬窗邊同理。日立手冊要求冰箱用於室溫 10°C 至 43°C 環境，Panasonic 與三菱手冊都把「遠離熱氣、避免日曬、通風良好」列為安裝位置的第一原則，理由是冷卻效能與電費。室溫越高、冰箱越耗電，方向是推論但邏輯直接：冷凝器要把熱排給更熱的空氣，壓縮機負載自然加重。頂部堆物是同一類問題：Panasonic 手冊明寫請勿在電冰箱頂部放置物品，頂部堆滿紙箱與雜物，等於親手把上方散熱面蓋住。",
        ],
        table: {
          headers: ["悶法情境", "典型症狀", "先做什麼"],
          rows: [
            ["櫃體凹槽上方被吊櫃封死", "櫃內悶熱、機頂燙、壓縮機長時間運轉", "量機頂到吊櫃底淨空對照手冊；上方留氣流出口或調整櫃體（推論建議）"],
            ["貼側牆擺放、門縫不足", "門開不到 90 度、抽屜拉不出、層架卸不下", "機身往外移至門縫 15mm 以上，開門與抽屜全拉各測一次"],
            ["爐灶、烤箱或日曬窗邊", "夏天不夠冷、電費偏高、機身側面異常燙", "換位置優先；無法換位就隔開熱源、做窗面遮熱（推論建議）"],
            ["頂部堆物、後方積塵", "噪音變大、櫃內結露、製冷變弱", "移開頂部物品，清底部格柵與後方積塵，後方拉出手冊距離"],
          ],
        },
      },
      {
        heading: "拿捲尺量 4 個數，十分鐘做完",
        body: [
          "調整的順序建議照手冊走。第一步，查自家型號說明書的安裝頁，把左右、上方、後方三個淨空數字抄下來；手冊遺失就到品牌台灣官網以型號查電子版。第二步，捲尺量四個數：左淨空（機身左側到牆或櫃側板）、右淨空、上淨空（機頂到吊櫃底或天花板）、後淨空（機背到牆，含插頭與電線突出）。四個數與手冊逐項對照，不足的那一項就是要修的那一項。第三步，開門測試：門開到 90 度、蔬果抽屜全拉出、玻璃架試卸，靠牆側門縫不足 15mm 就把機身往外移。第四步，清潔與固定：清底部前格柵與後方積塵（三菱手冊提醒清除縫隙灰塵），轉動調整腳讓機身水平穩固（各家手冊都要求水平固定，避免振動與噪音、門片傾斜），確認機背沒有壓住插頭。",
          "量到不達標，先做免費的：把機身往前拉出 2 至 3 公分、移開頂部堆物、清掉格柵積塵，常常就回到手冊範圍（實務建議）。櫃體凹槽上方淨空不足是唯一可能要動櫃子的狀況，先評估氣流出口的改法，再決定要不要花錢；只為了一年百元上下的電費差距大改櫃體，不划算，但製冷已經變弱、夏天不夠冷的，就不要拖——那是冷凍能力被吃掉的訊號，不是電費問題（判斷為推論建議）。換機前先用[容量試算工具](/tools/refrigerator-calculator)定公升數，再到[冰箱型號與年耗電](/models#fridge)對照淨空與耗電挑機。",
          `換新機時把順序倒過來：先用站上的冰箱容量計算器依人口與採買習慣定容量級距，再拿候選型號的手冊淨空回頭量櫃體，確認放得下、門開得滿，才下單。順帶一提補助：購買 1 級能效冰箱並回收舊機，住宅家電汰舊換新補助每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，購買期間至 ${SCRAP_SUBSIDY.purchaseDeadline}（需取得廢四機回收聯單第三聯，經費用罄可能提前截止）；貨物稅退稅依容量級距為 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 至 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元，須於發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請。補助與退稅的級距與期限以經濟部能源署與財政部公告為準，下單前先核對一次，不要把補助當成選機的唯一理由——容量與櫃體淨空對了，補助才是加分。`,
        ],
        callout: {
          type: "tip",
          title: "十分鐘檢查清單",
          text: "抄手冊三個淨空數字 → 量左、右、上、後四個淨空 → 門開 90 度與抽屜全拉測試 → 清格柵與後方積塵 → 調整腳水平、確認插頭未被壓住。四項都過，散熱這一關就結案；有一項不過，先修那一項再觀察一週的製冷與噪音，不要同時改三個變數（排查方法為推論建議）。",
        },
      },
    ],
  },
  {
    slug: "washer-dryer-not-drying-troubleshooting",
    image: "/images/articles/washer-dryer-not-drying-troubleshooting.webp",
    imageAlt: "陽台洗脫烘門開著、槽內毛巾仍潮濕，機頂放水平儀、旁邊有分好的衣物籃與拆下的濾網插畫",
    title: "洗脫烘烘不乾？從裝機位置查起的 5 個原因與自檢順序",
    description:
      "烘不乾多半不是機器壞掉，而是水平、排水、烘乾上限、脫水與濾網五處有一處沒過關。對照 Panasonic 與日立原廠手冊的容量與保養數字，照順序自己查，先修不用花錢的那一處。",
    category: "washing-machine",
    keywords: [
      "洗脫烘烘不乾",
      "洗脫烘 烘不乾 原因",
      "滾筒洗衣機 烘乾濾網 清潔",
      "洗脫烘 脫水不足",
      "洗衣機 水平調整",
      "烘衣容量",
    ],
    publishedAt: "2026-12-07",
    readingMinutes: 6,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "先查裝機再怪機器：水平儀氣泡要居中、排水管中間高起不超過 10 公分、機背離牆 1 公分以上且吸排氣口不可遮擋。裝機不過關，脫水先被迫降速，烘乾跟著受害（因果鏈為依手冊敘述的推論）。",
      "烘乾上限不是洗衣上限：官方標示例有洗衣 12 公斤烘 6 公斤、17 公斤烘 10 公斤、11 公斤烘 8 公斤，換算約 50% 至 73%；毛毯與大件行程再降到 3 公斤。照洗衣量塞滿，熱風穿不透，烘不透是必然。",
      "脫水是烘乾的前半場：日立手冊明寫未脫水就烘乾會在半乾狀態結束，Panasonic 建議不容易乾的衣物把脫水設到最長時間。偏心、泡沫過多、低振動降速，都會讓脫水先打折。",
      "濾網要分三層查：烘乾濾網每次烘乾後清、網孔阻塞要用溫水洗淨並充分晾乾、插入口深處與排水口的線屑另行清除。原廠明寫堵塞會讓烘乾時間拉長，甚至一直烘不完。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "台灣松下電器 NA-LX128EL／NA-LX128ER 滾筒式洗衣乾衣機使用說明書、Panasonic 台灣官網洗烘衣機規格（NA-V170RPH、NA-V190RDH）、日立 BD-SG110GJ 全自動洗衣乾衣機使用說明書、日立 BD-NX125FH 使用說明書、LG 乾衣機使用說明書（脫水轉速與大件衣物翻動敘述）",
      lastVerified: "2026-12-07",
      note: "容量比例為各型號官方標示之洗衣量與乾衣量換算，行程上限、排水尺寸、保養頻率與故障對策皆出自上述原廠手冊，實際以自家型號手冊為準。排查順序與「裝機不良先拖累脫水、再拖累烘乾」的因果鏈，為依手冊分別敘述水平、偏心、脫水與烘乾關係所作的推論建議，非原廠量測結論。",
    },
    sections: [
      {
        heading: "先查裝機位置：水平、排水、離牆距離",
        body: [
          "烘不乾的排查要從機身腳下開始，因為烘乾的前一步是脫水，而脫水最怕機身站不穩。日立手冊把「機體是否水平、水平器氣泡是否在圓圈中央」列為脫水停止或異常振動的首要檢查，並在無法脫水的對策裡再次要求確認機體不搖晃、沒有設置在傾斜地面；Panasonic 手冊同樣寫明利用機體水平儀，氣泡在圓的內側才算水平，並把設置傾斜列為振動變大的原因之一。機身傾斜或四腳有一腳懸空時，滾筒在高速脫水前會反覆做偏心修正，運轉時間拉長，嚴重時直接中止脫水——衣物帶著一身水進到烘乾段，後面再怎麼烘都追不回來（此因果鏈為依兩家手冊分別敘述水平、偏心修正與脫水中止關係的推論）。脫水時整台震動移位的，[脫水震動大先調水平](/blog/washing-machine-spin-vibration-leveling-guide)有調腳順序。",
          "排水管是第二個裝機檢查點，而且數字很具體。日立手冊要求排水管高度在 10 公分以下、超過門檻時全長在 2 公尺以下，並在無法排水的對策裡逐項點名：排水管是否放倒、頭端是否浸泡在水中、中間有沒有高起 10 公分以上、延長管是否超過 5 公尺；Panasonic 的 U11 無法排水對策也問同一組問題，延長管門檻寫的是 2 公尺。排水不順不只影響洗衣：日立手冊在自動運轉無法烘乾的對策裡要求正確安裝排水管，並提醒排水口或排水管被線屑堵塞會影響烘乾動作。陽台排水口若常年積線屑、排水管被雜物壓出一個高起的彎，烘乾段排不出冷凝水，時間就會越拖越長（影響方向有手冊背書，幅度依堵塞程度而異）。",
          "第三個檢查點是機身周圍的空氣。Panasonic 手冊要求機體背面與牆壁距離 1 公分以上，並問機身是否設置於密閉狹窄的地方；同一份手冊把乾衣過濾網定義為吸氣口，要求不可在上方放置物品、不可用衣物覆蓋排氣口。日立手冊則提醒為了有效率地烘乾衣物，請充分保持空氣流通，並禁止把機體裝在帶輪子的台子或不穩定的地面上。搬家後把洗脫烘塞進櫃體凹槽、機頂堆滿雜物、排氣口被曬衣架垂下的衣物擋住，都是這一類。最後補一個新機才會犯的錯：Panasonic 手冊提醒運輸用固定螺栓沒有卸下時機體可能會移動，非常危險；新機烘不乾又整台跳動，先蹲下來看機背螺栓拆了沒有，不要先拆濾網。",
        ],
        table: {
          headers: ["裝機檢查點", "官方數字或判準", "不過關的典型症狀"],
          rows: [
            ["水平", "水平儀氣泡在圓圈中央（日立、Panasonic）", "脫水前反覆修正、振動大、脫水中止"],
            ["排水管高度與長度", "高起不超過 10 公分；越門檻全長 2 公尺以下（日立）", "排水慢、烘乾時間拉長、出現排水異常顯示"],
            ["排水管頭端", "不可浸泡在水中、不可放倒（日立、Panasonic）", "排水不完全、槽內殘水、異味逆流"],
            ["機背與牆距離", "1 公分以上（Panasonic）", "振動傳牆、機身移位、噪音變大"],
            ["吸氣口與排氣口", "過濾網上方不放物品、排氣口不覆蓋（Panasonic）", "烘乾時間拉長、局部未乾"],
            ["運輸固定螺栓", "新機安裝後必須卸下（Panasonic）", "整台跳動移位、脫水異常振動"],
          ],
        },
        callout: {
          type: "warning",
          title: "先量水平，再談烘乾",
          text: "用手機水平儀或機身水平儀確認氣泡居中，四腳逐一按壓確認沒有懸空，再看排水管有沒有高起超過 10 公分的彎、頭端有沒有泡在排水口的水裡。這三項不過關，後面清濾網、調行程都只是在補洞（排查順序為推論建議）。調整腳時先鬆開鎖緊螺母、調平後再鎖緊，鎖不緊的腳幾週後又會跑掉。",
        },
      },
      {
        heading: "塞太滿：能洗的公斤數不等於能烘的",
        body: [
          "洗脫烘最容易被誤讀的數字，是機身正面那個大大的洗衣公斤數。烘乾容量永遠小於洗衣容量，而且各家比例差很多：Panasonic 日製 NA-LX128 標示最大洗衣量 12.0 公斤、最大乾衣量 6.0 公斤，換算正好一半；同品牌 NA-V170RPH 洗衣 17 公斤、乾衣 10 公斤，約 59%；NA-V190RDH 洗衣 19 公斤、乾衣 11 公斤，約 58%。日立 BD-SG110GJ 標示最大洗衣量 11.0 公斤、最大乾衣量 8.0 公斤，約 73%；BD-NX125FH 洗衣 12.5 公斤、洗脫烘上限 8 公斤，約 64%。所以「烘乾容量約洗衣量六成」只能當粗估，真正的上限要查自家型號規格頁那一行乾衣量，而且公斤數指的是乾燥衣物重量，不是濕衣服的重量。",
          "更細的上限藏在行程表裡。日立 BD-SG110GJ 的洗脫烘標準行程上限 8 公斤，但除菌行程降到 5 公斤、毛毯行程 3 公斤、夜間行程 4.5 公斤；Panasonic NA-LX128 的乾衣標準上限 6 公斤，夜靜 4.5 公斤、大件 3 公斤、高級衣只有 0.4 公斤。換句話說，同一台機器，選的行程不同，能烘的量就不同。用夜間行程烘一整桶毛巾、或用大件行程塞兩條雙人毯，超載在按下啟動的那一刻就成立了。Panasonic 手冊把後果寫得很直白：放入容量以上的衣物，會出現乾衣時間拉長、局部未乾、出現皺褶；日立手冊則有專門的烘衣過量閃爍顯示，衣量超過烘乾容量時就會亮。",
          "超載有兩種，一種是重量超標，一種是體積塞爆。羽絨被、毛毯、床單這類大件，重量可能沒超標，但塞進槽裡無法翻動，熱風只能繞著外層走，中心永遠是潮的。日立手冊要求大件洗滌物不要折疊或堆疊放入、不要單獨洗大件或厚重衣物，要 2、3 件一起洗或與其他洗滌物一起；Panasonic 手冊提醒大量毛巾進行洗衣-乾衣運轉時，毛巾會因脫水沾黏在洗衣槽上而不容易乾，建議多加入 2 至 3 成其他衣物一起運轉。LG 乾衣機手冊也寫明大床單或被套捲成一團時氣流不均、烘不均勻，必要時要中途取出重新放入。自檢方法不用儀器：用體重計秤乾衣總重對照乾衣上限，再看衣物進槽後還能不能鬆鬆翻動；兩項有一項不過，就分兩批烘（分批判斷為實務建議）。常常分批烘的家庭，先評估[洗脫烘適合哪些家庭先評估](/blog/who-should-not-buy-washer-dryer)，容量上限在買之前就要算進去。",
        ],
        table: {
          headers: ["官方標示例", "最大洗衣量", "最大乾衣量", "換算比例", "特殊行程上限例"],
          rows: [
            ["Panasonic NA-LX128EL／ER", "12.0 公斤", "6.0 公斤", "約 50%", "夜靜 4.5 公斤、大件 3 公斤、高級衣 0.4 公斤"],
            ["Panasonic NA-V170RPH", "17 公斤", "10 公斤", "約 59%", "依各行程表為準"],
            ["Panasonic NA-V190RDH", "19 公斤", "11 公斤", "約 58%", "依各行程表為準"],
            ["日立 BD-SG110GJ", "11.0 公斤", "8.0 公斤", "約 73%", "除菌 5 公斤、毛毯 3 公斤、夜間 4.5 公斤"],
            ["日立 BD-NX125FH", "12.5 公斤", "8 公斤", "約 64%", "毛毯 3.6 公斤、化纖快速 1 公斤、夜間 4.5 公斤"],
          ],
        },
        callout: {
          type: "tip",
          title: "秤一次乾衣重，勝過猜十次",
          text: "把平常一桶的乾衣放上體重計秤一次，對照自家型號的乾衣量與所選行程上限。日立手冊附了每件衣物重量標準可粗估：內衣褲約 50 公克、襪子約 100 公克、毛巾約 200 公克、浴巾約 400 公克、褲子約 500 公克，實際依材質與大小而異。秤出來的數字比手感準得多，也能順便發現自己是不是天天在超載。",
        },
      },
      {
        heading: "脫水沒脫夠，烘乾就先輸一半",
        body: [
          "烘乾段要蒸發的水量，由脫水段決定。日立手冊在有乾燥斑點未烘乾的對策裡寫明：如果在未脫水時進行烘乾，可能會在半乾的情況下結束運轉，請先進行一次脫水運轉再烘乾；Panasonic 手冊同樣建議不容易乾的衣物把脫水設定為最長時間，毛衣等衣物先脫水運轉 3 分鐘後再乾衣，脫水後要把衣物甩開、鬆開再放入。LG 乾衣機手冊把原理寫成一句話：衣物在洗衣時沒有高速脫水，耗電與烘乾時間都會增加。三份手冊指向同一件事：脫水打折，烘乾就用時間和電費還債，折扣大到一個程度，自動烘乾會在衣物還潮的時候判定結束。",
          "脫水打折最常見的原因是偏心。衣物在槽裡偏向一邊時，機器會自動進行修正動作，運轉時間變長，脫水過程中可能因振動較大而中止運轉，這是日立手冊的原話；同份手冊提醒，即使看上去均勻，含水變重的棉紡織物聚集在一邊，平衡就會變差。單獨洗一件牛仔褲、只洗洗衣網裡的衣物、用 40 公分以上的大洗衣網、把防水性衣物放進槽裡，都是手冊點名的偏心來源。Panasonic 手冊的對策一致：不要把過多衣物塞進洗衣網、不要只洗放入洗衣網的衣物、毛巾布床單或柔道服要和其他洗滌物分開，只洗 1 件毛衣時多放入 1 至 2 條浴巾幫助平衡。烘乾前若發現衣物纏成一團，兩家手冊都要求先拋鬆再烘，纏著烘只會烘出乾燥斑點。",
          "第二個打折原因是泡沫。洗劑放太多產生大量泡沫時，日立手冊寫明會出現不能脫水，請進行清洗之後再脫水；Panasonic 手冊提醒泡沫會因脫水旋轉移動到乾衣過濾網，附著後使網孔阻塞，烘乾跟著受害。第三個原因是設定被調弱：日立手冊提供脫水狀態強、標準、弱三段調整，以及洗脫烘烘乾段脫水轉速高速、中速、低速切換，中速與低速會延長運轉時間，低振動模式同樣以時間換安靜。為了半夜安靜把轉速調低、或為了減少皺褶把脫水調弱，都是合理的取捨，但代價要認：進烘乾段的水變多了。烘不乾時先回想自己是不是動過這些設定，恢復標準或強再試一桶，不要同時改三個變數（排查方法為推論建議）。",
        ],
        table: {
          headers: ["脫水打折的症狀", "手冊指出的原因", "自檢動作"],
          rows: [
            ["脫水前反覆轉動、時間拉長", "衣物偏向一邊，自動修正中（日立）", "停機把衣物拋鬆均勻放回；大件與小件混放"],
            ["脫水直接中止或顯示不能脫水", "單獨洗厚重衣物、洗衣網單獨洗、防水衣物（日立、Panasonic）", "追加 2、3 件其他衣物；防水衣物取出不要機洗脫水"],
            ["槽內泡沫很多、脫水不順", "洗劑過量（日立、Panasonic）", "先清洗去除泡沫再脫水；下一桶減少洗劑量"],
            ["脫水後衣物仍滴水、烘很久", "脫水設定被調弱或低振動降速（日立）", "脫水調回標準或強；不容易乾的衣物設最長時間"],
            ["烘完有乾燥斑點", "纏繞成團直接烘、未脫水就烘（日立、Panasonic）", "脫水後拋鬆、甩開再烘；先脫水再烘乾"],
          ],
        },
      },
      {
        heading: "濾網堵住，熱風進不去",
        body: [
          "烘乾靠的是熱風穿過衣物帶走水氣，風道堵住，熱就進不去、水氣也出不來。日立手冊對烘乾濾網的要求是每次進行烘乾運轉之後加以保養，並明寫烘乾濾網堵塞時烘乾時間變長、有可能一直烘乾運轉，自動運轉無法烘乾的對策第一項就是確認烘乾濾網或插入口有沒有堵塞。Panasonic 手冊同樣要求乾衣過濾網每次乾衣後保養，網孔阻塞時乾衣時間會拉長，剩餘時間 1 小時以上沒有減少，可能是乾衣過濾網網孔阻塞或脫水時間不夠。LG 乾衣機手冊補上機制：棉絮累積在冷凝器上會影響烘乾性能，清潔棉絮濾網能減少烘乾時間與耗電。濾網表面看起來只有薄薄一層線屑，不代表風道是通的——Panasonic 手冊特別提醒，即使清除碎屑，網孔仍可能阻塞，要用溫水徹底洗淨再充分晾乾。",
          "堵塞有三個層次，要分開查。第一層是濾網表面與網孔，棉類、毛巾、刷毛衣物烘得多，累積就快；水洗過的濾網一定要充分晾乾再裝回，潮濕的濾網放著不管會滋生黴菌，這是日立手冊的提醒。第二層是濾網插入口深處：日立手冊寫明烘乾濾網顯示未熄燈、出現 C06 錯誤，可能是安裝部分裡面沾附線屑，要拆下隔板清除插入口深處的灰塵，但不可在電源打開時把手或棍棒伸入深處。第三層是排水路徑的線屑：日立手冊要求排水口每月大概保養一次，或烘衣時間較長、顯示 C02、C18 時保養，並明寫排水口或排水管被線屑堵塞會影響烘乾動作；線屑濾網則定期 1 至 2 週保養，堵塞會導致排水困難。只清表面濾網、從不清排水口，是烘乾逐月變慢的典型劇本（劇本歸納為推論，保養頻率與影響方向出自手冊）。",
          "保養動作有兩個安全邊界。第一，烘乾運轉中不可拆下烘乾濾網：日立手冊寫明拆下烘乾濾網會使滾筒槽內部壓力不同、烘乾狀況不佳，烘乾中濾網也不能取出；Panasonic 手冊同樣要求不在運轉中拆下排水過濾網，拆下前建議先進行脫水運轉確認水已排光。第二，濾網與橡膠襯墊破損要馬上更換，否則會成為漏水或故障原因，這是日立手冊對線屑濾網的提醒。把這三層依頻率排進生活：烘乾濾網每次烘後清、線屑濾網 1 至 2 週清、排水口每月清，插入口深處在顯示異常或烘乾明顯變慢時再拆清。做到這一步還烘不乾，問題就不在風道了。",
        ],
        callout: {
          type: "note",
          title: "表面乾淨不等於網孔通暢",
          text: "把濾網對著光看：網孔透光均勻才算通；有一片片霧濛濛的區域，就是網孔被細線屑與洗劑殘留糊住了。Panasonic 手冊的處理是用溫水徹底洗淨再充分晾乾；日立手冊則提醒附著洗衣漿的衣物不要烘乾，會使烘乾濾網堵塞。泡沫過多也會把網孔糊住，洗劑減量與濾網水洗要一起做（合併建議為推論）。",
        },
      },
      {
        heading: "最後再調行程和衣物組合",
        body: [
          "前面四關都過了，才輪到行程與環境。行程選錯的典型是厚薄混烘：牛仔褲、運動衫、厚毛巾這類不容易乾的衣物，Panasonic 手冊建議選擇厚衣乾衣模式，棉類衣物多時定時追加乾衣時間；日立手冊提供乾燥狀態強、標準、弱三段調整，烘乾後出現較多斑點時把乾燥狀態設定為強。反過來，少量衣物用自動行程也會出問題：Panasonic 手冊寫明少量 1 公斤以下或半乾的衣物建議使用定時功能，用定時以外的方式乾衣會使運轉時間變長；LG 乾衣機手冊同樣寫明負載小於 1 公斤時請用溫風或手動定時行程。感測器在衣量太少時判讀不穩，是這兩份手冊共同的邏輯（判讀機制為依手冊對策的推論）。",
          "烘乾方式不同，環境的影響也不同。Panasonic 的熱泵乾衣以約 65°C 的低溫風烘乾，手冊寫明室溫 5°C 以下可能會不容易乾；日立手冊則提醒根據洗滌物組合及設置場所的溫度，可能會發生烘乾不均。台灣陽台冬天清晨低溫、梅雨季高濕的組合，對熱泵機型是雙重考驗：熱泵靠冷媒循環把水氣冷凝出來，環境太冷時除濕效率下降（效率方向為推論，手冊只給 5°C 門檻）。水冷凝機型則依賴進水冷卻：日立 BD-SG110GJ 標準用水量洗衣 86 公升、洗脫烘 200 公升，差額主要花在烘乾段的冷卻用水，手冊明寫烘乾期間也會以水用於冷卻，不給水會造成烘乾時間延長或一直烘不乾。烘乾前確認水龍頭打開、給水口網口沒有堵塞，是這類機型的基本功；Panasonic 熱泵機型同樣在乾衣準備步驟要求打開水龍頭，以水流動沖洗乾衣路徑累積的線屑。",
          "最後兩個習慣決定烘完的體感。第一，運轉中途不要頻繁開門：Panasonic 手冊要求開關門蓋控制在最少次數，門開得久，槽內熱氣散掉，時間就往後延（熱氣散失為推論，手冊只給次數建議）。第二，烘完立即取出：日立手冊寫明剛洗脫烘完或半乾溫熱的洗滌物靜置不理可能會產生異味，運轉結束後請立即取出；溫熱衣物悶在槽裡冷卻，摸起來會有返潮感，容易誤判成沒烘乾（返潮感判讀為推論）。把五個原因照順序走完一輪：裝機水平與排水、乾衣量與行程上限、脫水強度與偏心、濾網三層、行程與環境，多數烘不乾會在前四關現形。若錯誤顯示在檢查後仍多次出現，或伴隨異常振動、異音、漏水、燒焦味，日立與 Panasonic 手冊都要求中止使用並洽詢服務中心，不要自行拆機。換機或重新規劃洗衣量時，先用站上的洗衣機容量與選型決策器依人口與被單頻率定公斤數，再回頭核對候選型號的乾衣量與行程上限，烘乾這一關在買的時候就先過一半。公斤數拿不準的，先跑[公斤數試算](/tools/washing-machine-calculator)。",
        ],
        table: {
          headers: ["自檢順序", "查什麼", "過關標準", "不過關先做什麼"],
          rows: [
            ["1 裝機", "水平、排水管、背牆距離、吸排氣口", "氣泡居中；高起不超過 10 公分；背牆 1 公分以上", "調平鎖緊腳座；重排排水管彎折；移開遮擋物"],
            ["2 乾衣量", "乾衣總重對照乾衣量與行程上限", "不超過乾衣量；毛毯大件不超過 3 公斤級上限", "分兩批烘；大件與小件混放幫助翻動"],
            ["3 脫水", "脫水強度、偏心、泡沫、纏繞", "脫水完成不中止；衣物拋鬆不纏團", "脫水調回標準或強；先清洗去泡沫；拋鬆再烘"],
            ["4 濾網", "烘乾濾網、網孔、插入口、排水口", "網孔透光；排水順暢無線屑堆積", "溫水洗淨晾乾；清插入口深處；清排水口線屑"],
            ["5 行程環境", "厚衣模式、乾燥狀態、室溫、水龍頭", "厚衣選厚衣；少量用定時；水龍頭打開", "乾燥狀態調強；追加定時；避開低溫時段烘乾"],
          ],
        },
        callout: {
          type: "tip",
          title: "一輪只改一個變數",
          text: "照順序查到哪一關不過關，就只修那一關，下一桶用相同衣量與行程驗證。五關全過仍烘不乾，把症狀記下來：是整桶潮、局部斑點、還是時間無限延長，不同症狀指向不同故障，帶著紀錄找原廠服務站，比自己拆機快得多（紀錄方法為推論建議）。",
        },
      },
    ],
  },
  {
    slug: "tv-upgrade-55-to-75-measurements",
    image: "/images/articles/tv-upgrade-55-to-75-measurements.webp",
    imageAlt: "坐在沙發上拿捲尺量大電視、牆上貼著膠帶框出升級尺寸的客廳插畫",
    title: "從 55 吋換 75 吋，客廳先量哪 3 處？寬度、底座與中心高度一次算清",
    description:
      "55 吋換 75 吋不是把舊電視放大一點：機身寬多約 44 公分、高多約 25 公分，重量接近翻倍，底座深度與壁掛孔距也可能整組換掉。用 Sony 與 Samsung 同系列官方規格對照，先量眼距、電視櫃與中心高度三處，再決定要不要升級。",
    category: "tv",
    keywords: [
      "55吋換75吋",
      "75吋電視尺寸",
      "電視尺寸升級",
      "75吋電視寬度",
      "電視櫃寬度",
      "電視底座尺寸",
      "VESA 孔距",
      "電視中心高度",
    ],
    publishedAt: "2026-12-08",
    readingMinutes: 6,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "先看增量再看吋數：16:9 螢幕從 55 吋到 75 吋，畫面寬約 121.8 公分變 166.0 公分（多約 44 公分），高約 68.5 公分變 93.4 公分（多約 25 公分），畫面面積約變 1.86 倍；含邊框的機身增量與此接近。",
      "量處一是眼距：沙發不動時，眼距 2.5 公尺的水平視角約從 27° 變 37°，正好從 SMPTE 30° 下方跨進舒適區；眼距 2.0 公尺則約從 34° 變 45°，超過 THX 40° 沉浸上限，75 吋反而可能太壓迫（視角為幾何換算，壓迫感為選購推論）。",
      "量處二是電視櫃與底座落點：櫃寬、櫃深、底座寬深要分開量。官方例中，Sony BRAVIA 7 II 含底座深度從 20.9 公分變 38.6 公分，Samsung QN70F 中央底座深度從 24.74 公分變 33.15 公分；櫃深不夠，電視放得下也站不穩。",
      "量處三是中心高度與壁掛孔距：同一張電視櫃上，75 吋螢幕中心約比 55 吋高 12 至 13 公分；VESA 孔距可能不變（Sony 例同為 300×300），也可能整組改變（Samsung 例 200×200 變 400×400），舊壁掛架能不能沿用要逐項對，不能假設。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Sony 日本官方 BRAVIA 7 II（XR70M2 系列）主要規格頁與 SU-WL900 適用表（K-55XR70M2、K-75XR70M2 機身尺寸、含底座尺寸、重量、VESA 與包裝尺寸）、Sony 官方規格表（底座寬度 343mm）、Samsung QN70F 系列尺寸規格表（55 吋與 75 吋機身、中央底座、VESA、重量與包裝尺寸）、SMPTE 30° 與 THX 40° 觀看視角標準（依 16:9 幾何換算）",
      lastVerified: "2026-12-08",
      note: "螢幕寬高與視角為 16:9 幾何換算值（寬＝對角線×0.8716、高＝對角線×0.4903、視角＝2×atan（半寬÷眼距））；機身、底座、VESA、重量與包裝尺寸出自上述官方規格，實際以候選型號規格表為準。壓迫感、櫃體承重與舊壁掛架沿用判斷為依尺寸與重量數字所作的選購推論，已在內文明示。",
    },
    sections: [
      {
        heading: "75 吋比 55 吋大多少？先看寬和高",
        body: [
          "升級尺寸最容易被低估的地方，是「只大 20 吋」聽起來不多。把對角線換成寬和高，增量就具體了：16:9 畫面寬約為對角線乘 0.8716、高約為對角線乘 0.4903。55 吋畫面約寬 121.8 公分、高 68.5 公分；75 吋約寬 166.0 公分、高 93.4 公分。寬多約 44 公分，相當於左右各多出約 22 公分；高多約 25 公分；畫面面積是 55 吋的約 1.86 倍。含邊框的機身增量與畫面增量接近：Sony BRAVIA 7 II 官方規格中，55 型機身寬 122.8 公分、高 70.4 公分，75 型寬 167.1 公分、高 95.3 公分，寬多 44.3 公分、高多 24.9 公分；Samsung QN70F 55 吋機身寬 123.29 公分、高 70.92 公分，75 吋寬 167.75 公分、高 96.07 公分，增量幾乎相同。",
          "重量增量更不能忽略。同系列對照下，Sony BRAVIA 7 II 含底座重量從 21.4 公斤變 42.1 公斤，接近翻倍；Samsung QN70F 含底座從 15.0 公斤變 30.9 公斤，同樣約兩倍。重量翻倍牽動三件事：電視櫃的承重與穩定、壁掛架的額定載重、搬運時的人力與包裝尺寸。包裝也跟著放大：Sony 例紙箱從 135.0×83.1×20.8 公分變 179.0×116.1×19.6 公分，Samsung 例從 136.9×81.9×14.2 公分變 181.5×108.0×16.4 公分。搬運路線的細節是另一題，這裡先記住：下單前量包裝尺寸，不是量機身尺寸。紙箱進不進得了電梯，[75 吋紙箱進電梯先量](/blog/tv-75-inch-delivery-elevator-stairs-door-guide)逐關對。",
          "下面的三處量測，就是把這三組增量——寬高、底座與重量、中心與孔距——逐一對回自家客廳。量測工具只要捲尺和紙膠帶，順序不要顛倒：眼距決定 75 吋值不值得，櫃體決定放不放得下，中心高度與孔距決定裝好之後舒不舒服、舊架能不能沿用。",
        ],
        table: {
          headers: ["對照項", "55 吋", "75 吋", "增量"],
          rows: [
            ["16:9 畫面寬×高（幾何換算）", "約 121.8×68.5 公分", "約 166.0×93.4 公分", "寬 +44.2 公分、高 +24.9 公分"],
            ["畫面面積", "約 8,339 平方公分", "約 15,507 平方公分", "約 1.86 倍"],
            ["Sony BRAVIA 7 II 機身（官方）", "122.8×70.4 公分", "167.1×95.3 公分", "寬 +44.3 公分、高 +24.9 公分"],
            ["Samsung QN70F 機身（官方）", "123.29×70.92 公分", "167.75×96.07 公分", "寬 +44.46 公分、高 +25.15 公分"],
            ["含底座重量（官方例）", "Sony 21.4 公斤／Samsung 15.0 公斤", "Sony 42.1 公斤／Samsung 30.9 公斤", "約兩倍"],
            ["包裝尺寸（官方例）", "Sony 135.0×83.1 公分", "Sony 179.0×116.1 公分", "寬 +44 公分、高 +33 公分"],
          ],
        },
        callout: {
          type: "tip",
          title: "紙膠帶先貼出 75 吋的框",
          text: "量測之前，先用紙膠帶在牆上或電視櫃上方貼出候選機種的機身寬高（約 167×95 公分級距），坐回沙發看一晚。框會直接回答三件事：左右有沒有吃到窗簾與音響位置、上緣有沒有逼近吊櫃或天花板、視覺上是不是壓迫。這是選購推論的試法，成本只有一捲膠帶，卻比在賣場盯著展示機猜準得多。",
        },
      },
      {
        heading: "量眼距：沙發不動，會不會太壓迫",
        body: [
          "升級的第一個問題不是牆放不放得下，而是沙發的位置配不配得上 75 吋。量法與新購相同：坐在平常的位置，量眼睛到螢幕預定平面的直線距離，也就是眼距；不要量牆到牆的面寬，沙發深度與電視櫃深度會讓眼距比面寬少約 1 公尺上下（家具深度的一般推估，實量為準）。眼距量好後，用水平視角判讀：視角等於 2×atan（螢幕半寬÷眼距）。SMPTE 建議螢幕至少佔約 30° 水平視野，畫面完整入眼、長時間看不累；THX 建議約 40°，接近電影院好座位的沉浸感。55 吋與 75 吋在同一眼距下的視角差，就是升級的實際體感差。",
          "數字攤開看，升級的甜蜜點很清楚。眼距 2.5 公尺時，55 吋視角約 27.4°，還在 SMPTE 30° 下方，看字幕與細節偏吃力；換 75 吋約 36.7°，落在 30° 與 40° 之間，電影、球賽、遊戲的沉浸感明顯升級，日常節目也不至於要轉頭。眼距 3.0 公尺時，55 吋約 22.9°、75 吋約 30.9°，升級等於把畫面從「偏小」拉回舒適下限。眼距 3.5 公尺時，75 吋也只有約 26.7°，還不到 30°，這時升級 75 吋改善有限，把沙發往前移或考慮 85 吋級距才是對症（選購推論）。反過來，眼距只有 2.0 公尺時，75 吋視角約 45.1°，超過 THX 40°；快節奏畫面與字幕會頻繁落到視野邊緣，長時間看容易累（壓迫感為依視角數字所作的推論，每個人耐受不同，膠帶框試看最準）。",
          "換算成距離門檻更好記：75 吋達到 THX 40° 的眼距約 2.28 公尺，達到 SMPTE 30° 約 3.10 公尺。眼距落在約 2.3 至 3.1 公尺之間，75 吋是標準意義上的升級；短於 2.3 公尺先想清楚自己看什麼——以電影與遊戲為主、能接受沉浸壓迫感的人可以換，以新聞綜藝長時間開著看為主的人，65 吋級距可能更合適（選購推論）。眼距長於 3.1 公尺，75 吋仍在舒適區下方，升級前先試著把沙發前移 30 至 50 公分再量一次，免費的距離調整常常比多買 10 吋有效。眼距量好後用[眼距試算工具](/tools/tv-distance)換算吋數區間。",
        ],
        table: {
          headers: ["眼距（眼睛到螢幕面）", "55 吋水平視角", "75 吋水平視角", "判讀"],
          rows: [
            ["2.0 公尺", "約 33.9°", "約 45.1°", "75 吋超過 THX 40°，先膠帶框試看壓迫感"],
            ["2.5 公尺", "約 27.4°", "約 36.7°", "升級甜蜜點：從 30° 下方跨進舒適區"],
            ["3.0 公尺", "約 22.9°", "約 30.9°", "55 吋明顯偏小，75 吋回到舒適下限"],
            ["3.5 公尺", "約 19.7°", "約 26.7°", "75 吋仍不到 30°，先移沙發或考慮更大級距"],
          ],
        },
        callout: {
          type: "warning",
          title: "眼距量到螢幕面，不是量到櫃子前緣",
          text: "座式擺放時螢幕面約在電視櫃後半部，壁掛時約離牆 10 公分上下。量距離要量到螢幕會在的那個平面；量到櫃子前緣會把眼距多算 30 至 40 公分，視角跟著算錯，2.3 公尺的門檻判斷就會翻盤。量完把數字代進站上的電視觀看距離與尺寸計算器交叉確認一次。",
        },
      },
      {
        heading: "量電視櫃：寬、深、底座分開量",
        body: [
          "第二處量的是電視櫃，但要拆成三個數字：櫃寬、櫃深、底座落點。櫃寬對的是機身寬：75 吋機身約 167 公分，櫃寬小於機身寬不一定不能放——中央底座的機種，底座落在櫃面中央，螢幕左右懸空在櫃外是常見擺法（實務推論）；但視覺比例、兩側音響與擺飾位置會被吃掉，櫃寬與機身寬的差最好先用膠帶框看過。真正卡住的是底座落點：底座寬與底座深必須完整落在櫃面上，櫃深要扣掉後方線材與插頭的空間，不能剛好等於底座深。",
          "官方規格把底座增量寫得很清楚，而且兩家走不同路線。Sony BRAVIA 7 II 是中央立架，底座寬 343mm 兩種尺寸相同，但含底座深度從 55 型的 20.9 公分變 75 型的 38.6 公分，多了約 17.7 公分；Samsung QN70F 同為中央底座，底座寬深從 55 吋的 26.39×24.74 公分變 75 吋的 35.48×33.15 公分，寬多約 9 公分、深多約 8.4 公分。換句話說，55 吋時代櫃深 30 公分綽綽有餘的櫃子，換 75 吋的 Sony 例會直接不夠深；櫃深是升級時最常被漏量的數字，因為大家只量寬度。另一種底座型式是雙腳式，兩支腳落在機身兩端附近，腳距可能接近機身寬的大半（依型號而異，查規格表的底座寬度欄位），這種機種櫃寬必須大於腳距，櫃寬不足就只能改壁掛或換櫃（選購推論）。",
          "重量是櫃體的第三關。含底座重量從 15 至 21 公斤級距變 31 至 42 公斤級距，櫃面承重與櫃體穩定要重新評估：薄板層板、懸空壁櫃、老舊櫃體的鉸鏈與腳座，先確認承重再放機（承重判斷為推論建議，櫃體規格以家具廠商標示為準）。量測順序建議照這樣走：先量櫃寬與櫃深，扣掉後方線材空間；再查候選型號規格表的含底座尺寸與底座寬深，三個數字逐項對；最後把底座落點用膠帶貼在櫃面上，確認四個邊都不懸空、櫃門與抽屜開關不被底座擋住。三項有一項不過，先決定改壁掛還是換櫃，再下單，不要等電視到家才發現站不穩。",
        ],
        table: {
          headers: ["官方規格例", "55 吋", "75 吋", "量測含義"],
          rows: [
            ["Sony BRAVIA 7 II 含底座尺寸", "122.8×78.4×20.9 公分", "167.1×103.4×38.6 公分", "櫃深需求多約 17.7 公分"],
            ["Sony 底座寬（官方規格表）", "343mm", "343mm", "中央立架，寬不變、深變大"],
            ["Samsung QN70F 含底座尺寸", "123.29×76.57×24.74 公分", "167.75×101.62×33.15 公分", "櫃深需求多約 8.4 公分"],
            ["Samsung 中央底座寬×深", "26.39×24.74 公分", "35.48×33.15 公分", "落點寬深都要重貼膠帶確認"],
            ["含底座重量", "Sony 21.4／Samsung 15.0 公斤", "Sony 42.1／Samsung 30.9 公斤", "櫃面承重重新評估"],
          ],
        },
        callout: {
          type: "tip",
          title: "櫃深量法：櫃面深度減線材空間",
          text: "櫃深不要量櫃體外深，要量櫃面可用的前後距離，再扣掉機身後方插頭、線材彎折與散熱的空間。含底座深度 38.6 公分的機種，櫃深 40 公分只是勉強，線材會被擠在機背與牆之間；櫃深與底座深至少留出能伸手插拔線材的餘裕（餘裕大小為實務推論，依自家線材數量調整）。",
        },
      },
      {
        heading: "量中心高度和壁掛孔距",
        body: [
          "第三處量的是螢幕中心高度。算法很簡單：中心高度等於櫃高，加上底座把機身抬高的距離（即含底座高度減機身高度），再加機身高的一半。Sony 例中，55 型含底座高 78.4 公分、機身高 70.4 公分，抬高約 8.0 公分；75 型含底座高 103.4 公分、機身高 95.3 公分，抬高約 8.1 公分。放在 45 公分高的電視櫃上，55 吋中心約在離地 88.2 公分，75 吋約 100.8 公分，中心升高約 12.6 公分，上緣則從約 123.4 公分升到約 148.4 公分。Samsung 例同理，45 公分櫃上中心約從 86.1 公分升到 98.6 公分。升級後中心升高 12 至 13 公分是幾何必然：機身高多約 25 公分，中心就多約一半。",
          "中心高不高，要對照自己的眼睛。坐回沙發平視，請家人量眼睛離地高度；中心與眼睛高度的落差除以眼距，就是視線要上仰或下俯的角度。以眼睛離地 105 公分、眼距 2.5 公尺試算，中心 88.2 公分約下俯 3.8°，中心 100.8 公分約下俯 1.0°，兩者都在舒適範圍，75 吋反而更接近平視；但櫃高若是 55 公分級距，75 吋中心會升到約 110.8 公分，變成上仰約 1.3°，仍可接受，卻要確認上緣不撞吊櫃、下方 soundbar 不擋畫面下緣（角度為幾何試算，舒適判斷為推論，眼睛高度請實量自家沙發，不要套用 105 公分）。壁掛時算法相同，只是把櫃高換成壁掛位置：先決定中心高度，再回推支架的安裝高度，不要沿用舊電視的支架位置直接掛，75 吋中心會比預期高約 12 公分。",
          "壁掛還有孔距與載重兩關，而且孔距不一定沿用。Sony BRAVIA 7 II 的 55 型與 75 型 VESA 同為 300×300mm，孔距這一關不用換；Samsung QN70F 的 55 吋是 200×200mm、75 吋是 400×400mm，孔距整組改變，舊支架的孔位對不上就必須換。就算孔距相同，載重也要重對：不含底座重量 Sony 例從 18.4 公斤變 36.6 公斤，Samsung 例從 14.2 公斤變 29.6 公斤，支架額定載重與牆面結構（混凝土、磚牆、輕隔間）都要重新確認，輕隔間牆需要補強或改用落地方式（牆面判斷為推論建議，施工前請安裝人員確認牆體）。舊支架沿用的條件是三項全過：孔距相同、額定載重高於新機重量、牆面固定點完好；有一項不過就換新架，不要用轉接硬湊（選購推論）。壁掛與放櫃還沒決定的，[壁掛牆面承重先查](/blog/tv-wall-mount-vs-tv-stand-cabinet-guide)一起評估。",
        ],
        table: {
          headers: ["中心高度試算（櫃高 45 公分）", "55 吋", "75 吋", "差異"],
          rows: [
            ["Sony 例：底座抬高", "約 8.0 公分", "約 8.1 公分", "抬高幾乎不變"],
            ["Sony 例：螢幕中心離地", "約 88.2 公分", "約 100.8 公分", "中心 +12.6 公分"],
            ["Sony 例：螢幕上緣離地", "約 123.4 公分", "約 148.4 公分", "上緣 +25.0 公分"],
            ["Samsung 例：螢幕中心離地", "約 86.1 公分", "約 98.6 公分", "中心 +12.5 公分"],
            ["VESA 孔距（官方例）", "Sony 300×300／Samsung 200×200", "Sony 300×300／Samsung 400×400", "可能不變，也可能整組改變"],
            ["不含底座重量（官方例）", "Sony 18.4／Samsung 14.2 公斤", "Sony 36.6／Samsung 29.6 公斤", "支架載重重新對"],
          ],
        },
        callout: {
          type: "note",
          title: "中心高度公式，代自家數字",
          text: "中心離地高度＝櫃高＋（含底座高度－機身高度）＋機身高度÷2。三個數字都在候選型號規格表裡，櫃高自己量。算完坐回沙發，把眼睛離地高度一起量出來：中心比眼睛高或低幾公分、眼距幾公尺，落差÷眼距就是視線角度。壁掛時把櫃高換成支架讓機身下緣離地的高度，公式不變。",
        },
      },
      {
        heading: "量完再決定買不買",
        body: [
          "把三處量測收成一張下單前清單。第一，眼距：量眼睛到螢幕面的距離，代入視角換算或站上的電視觀看距離與尺寸計算器，確認 75 吋落在約 30° 至 40° 之間，或自己能接受的範圍。第二，櫃體：量櫃寬與可用櫃深，對候選型號的含底座尺寸與底座寬深，把底座落點貼膠帶確認不懸空，並評估櫃面承重。第三，中心與孔距：用公式算中心離地高度，對照實量眼睛高度；壁掛者再對 VESA 孔距、支架額定載重與牆面結構。三處都過，75 吋升級在空間上成立；有一處不過，先處理那一處——移沙發、換櫃、改壁掛、換支架——再下單，順序不要顛倒。",
          "最後補兩個容易漏的對照。包裝尺寸要另外量搬運路線：75 吋紙箱寬約 179 至 182 公分、高約 108 至 116 公分（官方例），電梯門寬、樓梯轉角與大門寬用紙箱數字對，不要用機身數字對。舊電視的去向也要先想：55 吋移去臥室的話，臥室的眼距與櫃體用同一套三處量測再跑一次，不要把客廳淘汰的問題搬進臥室。量測全部做完再看機種：先定 75 吋的空間條件，再在符合條件的型號裡挑面板與功能，尺寸這一關在買的時候就先過完，裝機那天只剩享受大畫面。",
        ],
        table: {
          headers: ["量測順序", "量什麼", "過關標準", "不過關先做什麼"],
          rows: [
            ["1 眼距", "眼睛到螢幕面距離", "75 吋視角約 30° 至 40°（眼距約 2.3 至 3.1 公尺）", "移沙發再量；太近考慮 65 吋級距，太遠考慮更大級距"],
            ["2 櫃寬與櫃深", "櫃寬、可用櫃深、底座落點", "底座寬深完整落在櫃面，後方留線材空間", "改壁掛或換櫃；雙腳式機種先確認腳距"],
            ["3 櫃面承重", "含底座重量對櫃體規格", "重量約 31 至 42 公斤級距，櫃體承重足夠", "換櫃或改壁掛，不要硬放薄板櫃"],
            ["4 中心高度", "櫃高＋抬高＋機身高÷2，對眼睛高度", "中心接近平視，上緣不撞吊櫃", "換低櫃、調整壁掛高度，公式重算"],
            ["5 壁掛孔距與載重", "VESA 孔距、支架額定載重、牆面結構", "孔距相同、載重高於新機、固定點完好", "換支架或補強牆面，安裝前請師傅確認"],
            ["6 包裝與搬運", "紙箱寬高對電梯、樓梯、門寬", "紙箱約 179 至 182 公分寬能通過路線", "先確認搬運方案再下單"],
          ],
        },
        callout: {
          type: "tip",
          title: "升級成立的條件只有一句話",
          text: "眼距配得上、櫃體放得下、中心對得準，75 吋就是升級；三處有一處沒量，就是賭博。捲尺與膠帶量完這三處，答案通常自己就出來了，不需要先付訂金再回來量。",
        },
      },
    ],
  },
  {
    slug: "ac-outdoor-unit-winter-maintenance-checks",
    image: "/images/articles/ac-outdoor-unit-winter-maintenance-checks.webp",
    imageAlt: "冬天在陽台拿手電筒與捲尺檢查冷氣室外機、旁邊清出一堆落葉、機底滴著除霜水的插畫",
    title: "冷氣室外機冬天保養：自己能做的 3 個檢查，先清淨空、看排水、查支架",
    description:
      "冬天開暖氣，室外機的工作比夏天更吃力：要從冷空氣搬熱、還要除霜排水。自己能做的是三個不用拆機的檢查——進出風淨空量一量、除霜水有沒有路走、支架站得穩不穩。清洗線圈、拆殼、動管線不是自己能做的事，先把邊界分清楚。",
    category: "air-conditioner",
    keywords: [
      "冷氣室外機保養",
      "室外機冬天檢查",
      "冷氣室外機清洗",
      "室外機淨空距離",
      "冷氣除霜排水",
      "室外機支架檢查",
      "冷氣冬天保養",
    ],
    publishedAt: "2026-12-09",
    readingMinutes: 6,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "檢查一是淨空：進風與出風不被擋。原廠安裝例的數字隨機型而異（富士通例後方 100mm 以上、前方 250mm 以上；大金 R32 例進風側大於 100mm、出風側大於 350mm），自家機型的安裝說明書才是標準；量不到標準，先移開堆放物與落葉，不要先懷疑機器壞了。",
      "檢查二是排水：暖房除霜約 5–15 分鐘，期間室內外風扇停止、室外機冒水氣是正常現象（三菱重工手冊）。守一次除霜，看水從底盤排水孔順利流走、排水管向下傾斜沒有上翻積水，就算過關；底盤長期積水、水無路可走，就要請人處理。",
      "檢查三是支架：原廠手冊要求定期檢查安裝支架有無損壞、長期使用後檢查支撐結構。用眼睛看鏽蝕、鬆動、機身傾斜與異常震動即可，不要爬出陽台去鎖螺絲；支架有問題是請師傅的理由，不是自己動手的理由。",
      "三個禁止動作先講清楚：不要用水沖洗機身、不要用高壓清洗機打鋁鰭片、不要觸摸熱交換器鋁片（鋒利會割傷、高壓水會打壞鰭片）。室外機內部線圈的定期清潔，原廠手冊寫的是諮詢經銷商或服務中心，不是自己拆。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "三菱重工變頻冷暖空調使用說明書（除霜 5–15 分鐘、勿用水清洗與高壓清洗機損傷鋁片、勿觸摸熱交換器鋁片、室外機周圍勿堆放物品與樹葉、長期使用後檢查支撐結構、清潔時停止運轉並關閉電源）、富士通 GENERAL 使用手冊（保持室外機周圍清潔整齊、勿遮擋進氣口與出氣口、檢查安裝支架損壞、冬天長時間停用後重啟前至少提前 12 小時開啟電源）、富士通 GENERAL 室外機安裝手冊安裝尺寸例（後方 100mm 以上、前方 250mm 以上、多台間隔 250mm 以上，空間不足會造成短路循環與性能不足）、大金 R32 分離式安裝手冊安裝空間要求（進風側大於 100mm、出風側大於 350mm、機身傾斜 3° 以內、排水孔被底座擋住時腳座加墊至少 30mm）、Panasonic 使用手冊（室外機內部線圈須定期清潔並諮詢經銷商或服務中心、清潔前關機斷電、金屬邊緣與鰭片鋒利）、東芝與 Samsung 安裝手冊（底盤排水孔供暖房除霜水排出、排水管向下傾斜、確認排水充足）、經濟部能源署「省電36計」（空氣過濾網每二週清洗一次）",
      lastVerified: "2026-12-09",
      note: "淨空距離為上述原廠安裝例的數字，不同品牌與機型的安裝圖要求不同，文中已明示以自家機型安裝說明書為準，不以單一品牌數字套用所有機型。除霜時間、排水孔功能與支架檢查要求出自原廠手冊；「守一次除霜畫出水路」「一輪只改一個變數」等排查順序為依手冊要求所作的推論建議，非原廠量測結論。耗電影響方向（遮擋造成短路循環、性能不足）出自安裝手冊，本文不給未經量測的省電百分比。",
    },
    sections: [
      {
        heading: "自己能做的只有看、量、移開堆放物",
        body: [
          "室外機冬天保養最容易做錯的，是把「保養」理解成「清洗」。原廠手冊的邊界其實寫得很清楚，而且三家一致：三菱重工手冊寫明請勿直接用水清洗空調機（可能引起觸電），使用高壓清洗機可能造成鋁片受損、效能降低，也不要觸摸熱交換器上的鋁片（可能會受傷）；Panasonic 手冊寫明室外機內部線圈與其他組件必須定期清潔，但做法是諮詢經銷商或服務中心，並提醒某些金屬邊緣與鰭片很鋒利、清潔前建議關機斷電，因為風扇高速旋轉時靠近會有觸電或受傷風險。換句話說，線圈深層清潔是專業保養的範圍，自己能做的是不拆機、不碰鰭片、不沖水的那一層：看淨空、看排水、看支架。",
          "動手前先做兩個安全動作。第一，清潔或檢查前停止運轉並關閉電源（三菱重工手冊的要求），不要在風扇還轉著的時候把手伸向進出風口，富士通手冊也寫明不要把手指或物品伸進出氣口與進氣格柵。第二，只在能安全站立、雙腳踩穩的位置檢查；室外機裝在外牆高處、需要爬出陽台或踩欄杆才看得到底部的，那台機器從一開始就不是自己保養的對象，拍照記錄異常、請師傅處理。冬天另有一個重啟細節：富士通手冊提醒，冬天長時間停用後重新啟動，要至少提前 12 小時開啟電源開關。入冬第一次開暖氣前先通電待機，再開機運轉，不要通電的同一秒就要求它全速暖房。",
          "把邊界分好，下面三個檢查全部不需要工具箱：一支捲尺、一支手電筒、一支手機（拍照記錄）。每個檢查都只回答一個問題，過關就往下一個走，不過關先處理那一項，不要三項同時亂改。",
        ],
        callout: {
          type: "warning",
          title: "三個禁止動作",
          text: "不要用水沖洗室外機、不要用高壓清洗機打鰭片、不要用手或硬物碰熱交換器鋁片。鋁鰭片薄又鋒利，高壓水柱會把鰭片打彎、反而擋住風道；手冊明寫高壓清洗可能造成鋁片受損、效能降低。表面浮塵與落葉用手或軟刷在斷電狀態下移除即可，線圈深層髒污請原廠或專業保養處理。",
        },
      },
      {
        heading: "檢查進出風有沒有被擋住",
        body: [
          "室外機的工作方式是把室外空氣吸進來、換熱後再吹出去，冬天暖房時吸進來的是冷空氣、吹出去的是更冷的空氣。進出風被擋住，機器吸到的就是自己剛吹出去的冷風，原廠安裝手冊把這種情況叫做短路循環（short circuit），後果寫得很直接：性能不足。富士通手冊的日常要求也一樣：保持室外機周圍清潔整齊、不要在周圍放置物品，不要遮擋或覆蓋進氣口與出氣口。三菱重工手冊還多寫了一個很少人注意的理由：不要讓樹葉匯集在室外機周圍，因為小動物可能進入機內、接觸電氣零件，導致故障、冒煙或起火。冬天陽台正是最容易堆東西的季節：曬衣架、盆栽、儲物箱、落葉，隨手往室外機旁邊一放，淨空就被吃掉了。",
          "量法是把進風側、出風正前方與上方三個方向的淨距量出來，跟自家機型的安裝說明書對。先講清楚數字怎麼讀：不同品牌與機型的安裝圖要求不同，沒有一個數字適用所有機器。富士通 GENERAL 的安裝例（上方開放時）要求後方障礙物距離 100mm 以上、前方 250mm 以上，多台室外機並排時彼此至少間隔 250mm；大金 R32 分離式的安裝空間要求是進風側大於 100mm、出風側大於 350mm，出風側牆高 1,200mm 以下。兩家的數字不同，但方向一致：後方進風至少要留出 10 公分級距，前方出風要留得比後方多，空間越大運轉越有效率（大金手冊明寫在場地允許下盡量多留空間）。自家說明書找不到時，先用「後方約 10 公分、前方約 25 至 35 公分以上」當警戒線量一次，低於警戒線就先移開遮擋物，再決定要不要請師傅確認安裝空間（警戒線為依兩家安裝例所作的推論整理，正式標準以自家機型說明書為準）。",
          "量完之後看兩個細節。第一，出風口前方不要正對曬衣區與常有人停留的位置：冬天吹出的是冷風，衣服掛在出風口正前方不但擋風、還會被冷風吹得更難乾（擋風方向為推論，衣物難乾為使用情境推論）。第二，機身頂部不要放東西：富士通手冊寫明不要爬上、放置物品或吊掛物品在機器上，頂部堆放雜物與積水都不是保養，是給機器加負擔。淨空這一關過關的標準很簡單：三個方向量得到說明書的距離、進出風口前方沒有可移動的遮擋物、周圍沒有落葉堆積。過不了關，先移開自己能移的東西，移完再量一次，不要直接跳到「機器是不是壞了」。",
        ],
        table: {
          headers: ["量測方向", "原廠安裝例（依機型而異）", "自己檢查的過關標準"],
          rows: [
            ["後方進風側", "富士通例 100mm 以上；大金 R32 例大於 100mm", "量得到約 10 公分以上，且無落葉、塑膠袋貼在進風面"],
            ["前方出風側", "富士通例 250mm 以上；大金 R32 例大於 350mm", "出風正前方約 25 至 35 公分內無障礙物，冷風散得掉"],
            ["多台並排間隔", "富士通例至少 250mm", "兩台之間留得出手掌寬以上的通道，不互相吃對方的出風"],
            ["機身傾斜", "大金例：前後左右傾斜 3° 以內", "目視機身大致水平；明顯傾斜請師傅調整，不要自己墊"],
            ["出風側牆高", "大金例：1,200mm 以下", "陽台女兒牆高於機身出風口太多時，請師傅評估導風或移位"],
          ],
        },
        callout: {
          type: "tip",
          title: "冬天先清陽台，再談機器",
          text: "入冬檢查的第一步不是看機器，是看陽台：曬衣架、盆栽、儲物箱、落葉，有沒有一樣擋在進風面或出風口正前方。先把可移動的東西移開、落葉清掉，再開機觀察暖房表現。很多「冬天暖氣變弱」的第一個嫌疑犯是淨空，不是冷媒（排查順序為推論建議）。",
        },
      },
      {
        heading: "檢查除霜的水流不流得出去",
        body: [
          "冬天暖房的室外機多了一件夏天沒有的工作：除霜。室外溫度低而濕度高時，熱交換器會被霜覆蓋、暖房效率下降，機器會自動除霜。三菱重工手冊寫明除霜期間暖房運轉停止 5 到 15 分鐘，室內與室外風扇都停止，室外機可能產生一些蒸氣，這是除霜過程的正常現象、不是故障，除霜結束後暖房立即恢復。先把這個正常現象認清楚，才不會在除霜的那幾分鐘反覆開關機、或誤判成機器壞掉。霜化成水之後，水要離開機器：東芝安裝手冊寫明室外機底盤設有排水孔，專門讓暖房運轉產生的除霜水有效排出；Samsung 手冊要求在除霜過程中確認冷凝排水是否充足，並把排水管向下傾斜、連接緊密。所以排水檢查的核心只有一句話：水從底盤出來之後，有沒有一路順暢地走掉。",
          "自己檢查的方法是守一次除霜（觀察方法為依手冊排水要求所作的推論建議）。挑一個低溫高濕、暖氣開著的時段，看室外機開始冒水氣、風扇停下來的那幾分鐘：水應該從底盤排水孔或排水管流出，落點在陽台排水口或接水盤的引流路徑上，而不是在機底積成一攤、往牆面或樓下亂滴。接著看三個容易出問題的點：第一，排水管有沒有被壓扁、上翻或垂落在地面積水——管路只要有一段往上翹，水就走不過去；第二，底盤排水孔周圍有沒有被落葉、泥沙糊住；第三，機身是否大致水平——大金手冊要求機身傾斜 3° 以內，並寫明排水孔若被底座或地面擋住，要在腳座下加墊至少 30mm 高的墊塊。機身偏斜時，底盤總有一角的水排不乾淨，冬天夜裡殘水反覆結霜、化霜，排水只會越來越慢（殘水結霜的連鎖反應為依排水原理所作的推論）。",
          "這一關的自己能做與不能做要分清：看得到的水路問題（排水管被雜物壓住、落點被落葉堵住、接水盤滿了）可以自己排除；排水孔深處堵塞、機身傾斜需要重新調平、底盤積冰要用硬物敲的，全部停手請師傅。冰層下方往往就是排水孔與換熱部件，硬敲可能造成損傷（損傷風險為推論警告）。過關標準：除霜時水流得走、機底不積水、排水管全程向下、落點不滴到樓下與走道。排水管落點長期滴到樓下陽台或人行通道，不只是禮貌問題，冬天水在通道結冰是滑倒風險（結冰風險為推論），這類改管與增設接水盤的工程請師傅一次做到位。室內機也漏水不冷的，[漏水不冷先查排水坡度](/blog/ac-copper-pipe-leak-pitfalls)。",
        ],
        table: {
          headers: ["看什麼", "過關標準", "不過關先做什麼"],
          rows: [
            ["除霜表現", "暖房暫停約 5–15 分鐘、風扇停轉、冒水氣後自動恢復", "先等它跑完，不要反覆開關機；頻繁除霜又暖不起來請師傅檢查"],
            ["底盤排水孔", "除霜水從排水孔流出，機底不積水", "斷電後移除孔口表面落葉雜物；深處堵塞請師傅"],
            ["排水管走向", "全程向下傾斜、連接緊密、沒有壓扁上翻", "移開壓管的雜物；管路需重拉或改坡度請師傅"],
            ["機身水平", "目視大致水平（原廠例傾斜 3° 以內）", "不要自己墊機身；請師傅調平並確認腳座墊高"],
            ["排水落點", "落入陽台排水口或接水盤，不滴樓下與走道", "清落點雜物；需增設接水盤或改管請師傅"],
          ],
        },
        callout: {
          type: "note",
          title: "除霜冒煙不是燒掉",
          text: "除霜時室外機冒出白色水氣、機底滴水，室內暖氣暫停幾分鐘，是手冊寫明的正常除霜現象。真正的異常是燒焦味、冒煙伴隨異味、除霜後長時間不恢復暖房。富士通手冊的處置寫得很清楚：出現燒焦味等異常時，立即停止運轉、關閉斷路器，並諮詢授權服務人員。",
        },
      },
      {
        heading: "檢查支架站得穩不穩",
        body: [
          "第三個檢查看的是機器站得穩不穩。原廠手冊對支架的要求出現在兩個地方：富士通手冊寫明檢查安裝支架的狀況有無損壞；三菱重工手冊寫明長期使用後，應定期檢查本機的支撐結構，若不立即修理損壞，本機可能掉落並導致人員受傷。大金安裝手冊則要求檢查安裝面的強度與水平、確保機身不會移動，有掉落危險時使用地腳螺栓或鋼索固定。支架這一關不需要工具，需要的是眼睛和手機：站在安全位置用手電筒照支架與牆面固定點，看有沒有明顯鏽蝕、螺栓鬆脫、支架變形、牆面固定處龜裂；再看機身四腳是否都落在支架上、有沒有一腳懸空。看得到的異常先拍照，不要伸手去搖機器試鬆緊——搖晃測試本身就可能讓鬆動的固定更鬆（操作風險為推論）。",
          "運轉中的震動與聲音是支架狀態的間接訊號（判讀方法為推論建議）。冬天暖房負載高、運轉時間長，支架鬆動或腳墊老化的機器會在這個季節先現形：開機後震動明顯比去年大、出現規律的金屬敲擊聲、機身跟著運轉節奏抖動。自己能做的是記錄：聲音什麼時候出現、是啟動瞬間還是持續運轉、震動傳到室內牆面的程度。把紀錄帶給師傅，比自己爬出去鎖螺絲有用得多。銅管與電線的外觀也順手看一遍：保溫材破損、管線被拉扯移位、電線外皮龜裂，這些都不是自己修的項目，拍照、記錄、請師傅處理；三菱重工手冊寫明電線受損應聯絡經銷商或專業安裝員更換，不更換可能導致故障或起火。老機修不修先算分數，[修還是換先算分數](/tools/repair-or-replace)再決定要不要花這筆。",
          "最後補一個室內的配對檢查，成本五分鐘：經濟部能源署「省電36計」寫明空氣過濾網每二週清洗一次，太髒會造成電力浪費。冬天暖房時室內機濾網堵塞，送風量下降、機器要更費力才能送出同樣熱量，跟室外機淨空被擋是同一類問題：一邊吸不到氣、一邊送不出風。室外三個檢查做完，順手把室內濾網洗了再裝回，暖房這一季的風路就兩頭都通了。",
        ],
        callout: {
          type: "warning",
          title: "支架異常不要自己鎖",
          text: "看到支架鏽蝕、螺栓鬆脫或機身傾斜，正確動作是拍照、停用評估、請師傅，不要爬出陽台或踩欄杆去鎖螺絲。室外機支架承載整台機器的重量與運轉震動，固定點的扭力與牆體狀態需要專業判斷；手冊把支撐結構損壞列為掉落受傷風險，不是 DIY 項目。",
        },
      },
      {
        heading: "照順序檢查完，再決定要不要請人",
        body: [
          "把三個檢查收成一輪：先淨空（量三個方向、移開遮擋與落葉），再排水（守一次除霜、看水路三個點），最後支架（看固定點、聽震動、記錄異常）。順序不要顛倒：淨空與排水是自己能排除的，支架與線圈是請人的；先做自己能做的，排除掉最常見的變數，請師傅時才能講清楚「已經查過什麼、還剩什麼」。一輪只改一個變數也是同樣的道理：移開遮擋物之後先開機觀察一晚，再判斷暖房有沒有改善，不要同時移東西、改設定、又懷疑冷媒，改完不知道是哪一項生效（排查方法為推論建議）。",
          "什麼情況直接跳過自己檢查、請師傅？燒焦味或異常冒煙（立即停機斷電）、支架鏽蝕鬆動或機身明顯傾斜、除霜後長時間不恢復暖房、底盤積冰排水完全不通、震動與異音逐週變大、電線或銅管外觀受損。這些每一項都在原廠手冊的「諮詢授權服務人員」範圍內。反過來說，三個檢查都過關、暖房表現正常，冬天就不需要額外花錢保養；把檢查結果與照片存好，明年入冬同一時間再走一輪，前後對照就是最便宜的保養紀錄。安裝空間的量測標準若想一次看齊，站上的冷氣安裝驗收清單把室外機散熱空間與固定檢查列成了逐項核對表，檢查時可以對照著走。年前順手把其他家電也走一輪，[過年前大掃除家電檢查](/blog/year-end-appliance-check-before-lunar-new-year)有逐項清單。",
        ],
        table: {
          headers: ["順序", "檢查", "過關標準", "不過關的處置"],
          rows: [
            ["1", "淨空：後方、前方、上方與多台間隔", "達到自家說明書距離（例：後方約 10 公分、前方約 25–35 公分以上），無落葉堆積", "移開遮擋物再量；空間先天不足請師傅評估導風或移位"],
            ["2", "排水：守一次除霜看水路", "除霜約 5–15 分鐘自動恢復，水流得走、機底不積水、管路向下", "清表面雜物；深處堵塞、調平、改管請師傅"],
            ["3", "支架：固定點、鏽蝕、震動與異音", "支架無明顯鏽蝕鬆動，機身水平，震動與去年相近", "拍照記錄請師傅，不要自己爬出去鎖"],
            ["配對", "室內濾網（能源署：每二週清洗一次）", "濾網透光、裝回定位正確", "清洗晾乾再裝回；破損更換"],
          ],
        },
        callout: {
          type: "tip",
          title: "入冬檢查的最佳時機",
          text: "在第一次寒流來之前、暖氣還沒開始天天開的時候走完這一輪：淨空量好、排水看過、支架拍好照。等到寒流當晚才發現暖不起來，師傅的行程通常已經排滿（旺季排程為推論）。提前檢查的成本是半小時，換來的是整個冬天不用在最冷的那晚猜機器怎麼了。",
        },
      },
    ],
  },
  {
    slug: "refrigerator-inverter-vs-fixed-frequency-power-guide",
    image: "/images/articles/refrigerator-inverter-vs-fixed-frequency-power-guide.webp",
    imageAlt: "廚房裡一台對開門冰箱，放大鏡停在機身側面、地上放著一顆壓縮機馬達的扁平插畫",
    title: "冰箱變頻 vs 定頻：電費差多少、標示 5 個欄位這樣看",
    description:
      "變頻、定頻差的不只是壓縮機怎麼轉，更是整年的電費。能源效率標示本身不寫壓縮機種類——對照能源署登錄的真實標示數字，用年耗電量算出一年差幾百元，再看懂級別、能源因數值與新舊基準的差異。",
    category: "refrigerator",
    keywords: [
      "冰箱變頻 定頻",
      "冰箱電費",
      "冰箱年耗電量",
      "能源效率標示",
      "冰箱省電",
      "冰箱選購",
    ],
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-15",
    readingMinutes: 6,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "能源效率標示不寫壓縮機種類：變頻還是定頻，要看型錄與規格表有沒有寫「變頻壓縮機」；標示只給型號、有效內容積、能源因數值、級別與年耗電量。",
      "電費差距用標示年耗電量算：同容量級距約 410 公升，1 級機年耗電 276 度、4 級機 360 度，一年差 84 度、約 263 至 356 元，十年約 2,630 至 3,560 元。",
      "固定百分比說法需留意：沒有任何一組數字適用所有家庭，「變頻省電 30%」這類說法沒有標示依據，比較一律以各型號的年耗電量為準。",
      "級別不能跨基準、跨容量直接比：能源署系統已出現 116 年新基準登錄產品，舊基準的 1 級與新基準的 1 級標準不同；不同容量的機種也要比年耗電量，不要只比級別。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署能源效率分級標示管理系統（已核准產品登錄資料：OR420-RM06IH、R4151N、R4871XLS、R5653VXLH、RFN23841W）、經濟部公告電冰箱容許耗用能源基準與能源效率分級標示事項方法及檢查方式附表三、LG 變頻壓縮機官方說明、台灣電力公司電價表（114 年 10 月 1 日起實施）",
      lastVerified: "2026-12-10",
      note: "比較表機型僅為能源署登錄的標示數字範例，本文未查證各該機型的壓縮機種類，不以之代表變頻或定頻機種。電費為試算：年耗電量乘以台電住宅非夏月 331–500 度級距 3.13 元或 501–700 度級距 4.24 元，實際帳單依全戶用電落點的累進級距而定；標示年耗電量為標準試驗條件下的比較值，實際用量隨開門次數、食物量與室溫而變。",
    },
    sections: [
      {
        heading: "標示不寫變頻，要看型錄",
        body: [
          "買冰箱最常聽到的第一句話就是「這台是變頻的，比較省電」。但先講一個多數人不知道的事實：貼在冰箱正面的能源效率標示，根本不寫壓縮機是變頻還是定頻。依經濟部公告的標示事項（附表三），標示欄位只有產品型號、有效內容積、能源因數值、能源效率分級、年耗電量，以及所依據標準的公告年份與文號——沒有任何一欄寫壓縮機種類。想確認一台是不是變頻，要去看型錄與品牌官網規格頁有沒有寫「變頻壓縮機」「智慧變頻壓縮機」這類字樣，標示本身給不了答案。",
          "變頻與定頻的差別在運轉方式，不在「有沒有轉」。LG 官方說明寫得很清楚：定頻壓縮機轉速固定，只有全速運轉與停機兩種狀態，溫度到了就停、回升就全速再啟動；變頻壓縮機是變速馬達，依箱內的實際冷卻需求調整轉速，負載低時降到低轉速持續運轉。定頻像只有油門踩到底與熄火兩種狀態的車，變頻則是能跟著路況加減速。差別的結果有三個方向：溫度波動、噪音與耗電——但耗電差多少，不能從「變頻」兩個字推導出來，要看標示上的年耗電量，下一節直接拿登錄數字算給你看。",
        ],
        table: {
          headers: ["比較項目", "變頻壓縮機", "定頻壓縮機"],
          rows: [
            ["運轉方式", "依冷卻需求調速，低負載時低轉速持續運轉", "轉速固定，只有全速與停機，頻繁啟停"],
            ["箱內溫度波動", "較小，溫度維持較穩定", "較大，忽冷忽熱"],
            ["噪音與震動", "運轉較平順，啟停衝擊少", "每次啟動都是全速，啟停聲較明顯"],
            ["怎麼確認是不是變頻", "型錄或官網規格寫「變頻壓縮機」", "型錄未標示變頻，或規格表寫定頻／一般壓縮機"],
            ["電費怎麼比", "看標示年耗電量，不看「變頻」兩個字", "同樣看標示年耗電量"],
          ],
        },
        callout: {
          type: "note",
          title: "標示是結果，壓縮機是手段",
          text: "變頻是達成省電的手段之一，不是省電的保證書。同一顆變頻壓縮機，配上不同容量、隔熱與控制邏輯，年耗電量可以差到上百。選購時先看標示年耗電量，再看壓縮機種類與保固條件，順序不要顛倒。",
        },
      },
      {
        heading: "電費差多少？看年耗電量算",
        body: [
          "比較電費不需要百分比說法，只需要兩個數字：標示年耗電量（度／年）與你家電費的邊際單價。能源署分級標示管理系統登錄的數字是公開的，拿同容量級距的機種對照最準。下面五台是系統裡查得到的登錄例（型號與數字皆為登錄資料原文），容量相近的兩組直接對比：約 410 公升級距，1 級機年耗電 276 度、4 級機 360 度，一年差 84 度；約 480 至 540 公升級距，2 級機 336 度、4 級機 372 度，一年差 36 度。",
          "換算成錢：台電住宅非夏月電價，331–500 度級距每度 3.13 元、501–700 度級距每度 4.24 元（114 年 10 月 1 日起實施）。84 度的差距，一年約 263 元（以 3.13 元計）至 356 元（以 4.24 元計）；冰箱用十年，約 2,630 至 3,560 元。36 度的差距則是一年約 113 至 153 元。差距的方向很清楚：級別差兩級、同容量，一年差兩三百元；但這個差距是「這兩台標示數字」的差距，不是「變頻比定頻省多少」的通用答案——換一組型號比較，數字就跟著換。",
          "還有一個容易被忽略的細節：年耗電量是標準試驗條件下的比較值，不是你家的帳單預測。能源署系統每筆登錄都加註「年耗電以消耗電量（度／月）×12 個月估算，實際耗電量依實際使用狀況而定」。開門頻繁、塞太滿、廚房夏天高溫，都會讓實際耗電高於標示；冬天則通常低於標示。標示的用途是「同條件下比較機種」，不是預測電費單。",
        ],
        table: {
          headers: ["登錄例（能源署系統）", "有效內容積", "能源因數值", "級別", "年耗電量", "一年電費試算（3.13 元）"],
          rows: [
            ["OR420-RM06IH（107 年基準）", "420 公升", "22.2 公升／度／月", "第 1 級", "276 度", "約 864 元"],
            ["R4151N（107 年基準）", "408 公升", "16.5 公升／度／月", "第 4 級", "360 度", "約 1,127 元"],
            ["R4871XLS（107 年基準）", "480 公升", "18.3 公升／度／月", "第 4 級", "372 度", "約 1,164 元"],
            ["R5653VXLH（107 年基準）", "543 公升", "22.8 公升／度／月", "第 2 級", "336 度", "約 1,052 元"],
            ["RFN23841W（116 年新基準）", "326 公升", "17.9 公升／度／月", "第 1 級", "276 度", "約 864 元"],
          ],
        },
        callout: {
          type: "warning",
          title: "「變頻省電 30%」沒有標示依據",
          text: "任何固定百分比（省 30%、省一半）都沒有寫在標示或登錄資料裡，省多少取決於比較的兩台機種、容量與使用習慣。業務說法聽到百分比，先問一句：是跟哪一台比、年耗電量各是多少？答不出來，就是說法。",
        },
      },
      {
        heading: "標示 5 個欄位怎麼看",
        body: [
          "標示上的五個欄位，各有各的用途，讀錯欄位就會選錯機。有效內容積是實際可裝的公升數，買之前先對容量，不要拿總容量比較；能源因數值（公升／度／月）是每度電能撐多少公升、撐一個月，數字越大代表單位容積越省電，但它是容量與耗電的比值，不同容量的機種不宜只比這個數字；級別是相對於當年基準的排名，1 級最省電，但「級別」本身不告訴你一年用幾度電；年耗電量（度／年）是唯一可以直接換算成電費的數字，比較電費就看它；公告年份與文號則告訴你這張標示依哪一年的基準評級。",
          "最容易踩的坑是跨基準比級別。能源署系統裡已經出現「電冰箱（116 年新基準）」的登錄產品，代表新舊基準的標示會在市面上並存一段時間。116 年新基準的 1 級與 107 年基準的 1 級，評分標準不同，直接拿級別對比等於拿不同考卷比名次。上面表裡就有現成例子：326 公升的 116 年基準 1 級機年耗電 276 度，與 420 公升的 107 年基準 1 級機年耗電同樣是 276 度——容量差了將近 100 公升，級別一樣、年耗電一樣，單看級別完全看不出容量與效率的差異。",
          "另一個坑是跨容量比級別：543 公升的 2 級機年耗電 336 度，比 480 公升的 4 級機 372 度還省。級別低兩級、容量大一號，結果反而更省電——因為級別是同容量級距內的相對排名，不是絕對耗電量。結論只有一句：比較電費，一律看年耗電量（度／年），級別與能源因數值只當輔助參考。",
        ],
        table: {
          headers: ["欄位", "看什麼", "常踩的坑"],
          rows: [
            ["產品型號", "與型錄、報價單上的型號逐字對照", "型號差一個字母就是不同機種，標示數字不能通用"],
            ["有效內容積（公升）", "實際可裝容量，先對容量再比耗電", "拿總容量或外觀大小比，容量級距先錯，比較就失真"],
            ["能源因數值（公升／度／月）", "每度電撐多少公升、撐一個月，越大越省", "跨容量只比這個數字會失真，它是容量與耗電的比值"],
            ["能源效率分級（1–5 級）", "相對於當年基準的排名，1 級最省電", "跨基準（107 年 vs 116 年）比級別，等於不同考卷比名次"],
            ["年耗電量（度／年）", "唯一能直接換算電費的數字，比較電費就看它", "把它當帳單預測：它是標準試驗比較值，實際用量隨使用習慣而變"],
            ["依據標準公告年份與文號", "這張標示依哪一年基準評級", "忽略它，拿新舊基準的級別直接比較"],
          ],
        },
      },
      {
        heading: "先定容量，再比年耗電",
        body: [
          "順序建議照四步走。第一步，先定容量：依人口與採買習慣決定容量級距，[先定容量再比年耗電](/tools/refrigerator-calculator)，容量錯了，後面比什麼都白比。第二步，同容量比年耗電：把候選機種的標示年耗電量並排，差距乘上你家電費的邊際單價（非夏月 331–500 度級距 3.13 元、501–700 度級距 4.24 元），一年差幾百元、十年差幾千元，自己算一次就有感。第三步，確認壓縮機種類與保固：型錄寫「變頻壓縮機」才算變頻，同時問清楚壓縮機保固年限與範圍——LG 智慧變頻壓縮機提供 10 年保固（保固範圍以原廠條款為準，工資等費用可能另計），他牌的保固年限各不相同，買前逐項確認，不要只聽「保固很久」。第四步，量櫃體淨空：散熱空間留不夠，標示的年耗電量再漂亮也達不到，量測方法本站另有專文拆解。",
          `順帶一提補助：購買 1 級能效冰箱並回收舊機，住宅家電汰舊換新補助每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，購買期間至 ${SCRAP_SUBSIDY.purchaseDeadline}（需取得廢四機回收聯單第三聯，經費用罄可能提前截止）；貨物稅退稅依容量級距為 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 至 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元，須於發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請。補助與退稅的級距與期限以經濟部能源署與財政部公告為準，下單前先核對一次，不要把補助當成選機的唯一理由——容量與年耗電量對了，補助才是加分。`,
          "最後提醒：舊機換新機，不要只看電費差距決定。容量、櫃體淨空、門開方向、保固條件，任何一項不合，省下的電費都補不回每天使用的不順。電費差距是選購的參考之一，不是唯一理由。候選機到[型號庫年耗電對照挑機](/models#fridge)並排看，1 級機[1 級冰箱補助到 12/31](/subsidy-2026)。",
        ],
        callout: {
          type: "tip",
          title: "現場比價的三句話",
          text: "問業務三件事就夠了：這台的標示年耗電量是多少度、型錄哪一頁寫變頻壓縮機、壓縮機保固幾年、保固範圍包不包工資。第一句答不出來，後面兩句也不用再問，先換一台有標示可查的再比。",
        },
      },
    ],
  },
  {
    slug: "robot-vacuum-buying-guide-2026",
    image: "/images/articles/robot-vacuum-buying-guide-2026.webp",
    imageAlt: "圓形掃地機器人在木地板客廳沿著 S 形乾淨路徑前進，後方是沙發與盆栽的插畫",
    title: "掃地機器人怎麼選：吸力、拖地、基座一次看懂，附 3 台台灣在售對照",
    description:
      "掃地機器人先看吸力、拖地方式與基座，再看避障與越障：吸力 Pa 是原廠實驗室數字、拖地分拖布、滾筒、履帶三種做法，基座決定你多久才要動一次手。文末附 Dreame 三台台灣在售機種對照與蝦皮官方旗艦店價格。",
    category: "cleaning",
    keywords: [
      "掃地機器人推薦",
      "掃地機器人吸力",
      "Dreame 追覓",
      "掃拖機器人",
      "洗地機",
      "X60 Ultra",
      "Aqua 10 Roller",
    ],
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    takeaways: [
      "吸力 Pa 是原廠實驗室數字：30,000Pa 以上已是旗艦級，日常碎屑、毛髮、地毯深層灰塵都夠用，超過 40,000Pa 的差距在日常使用感受有限，先看拖地與基座再比吸力。",
      "拖地分三種：雙旋轉拖布（X60 Ultra Extreme）、滾筒活水（Aqua 10 Roller）、履帶活熱水（X60 Track）；廚房油污多、重視濕拖效果，履帶與滾筒比拖布更直接。",
      "基座決定動手頻率：自動集塵、熱水洗拖布、熱風烘乾三項齊全，基座才算全能；少了熱風烘乾，拖布悶在基座容易有異味。",
      "避障與越障看家裡：門檻高、家具低矮、地上常有線材與拖鞋，先看越障高度與避障辨識種類，不要只比吸力。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Dreame 官方產品頁（X60 Ultra 35,000Pa、Aqua10 Ultra Roller 30,000Pa、X60 Ultra Extreme 42,000Pa 吸力與 18 公分拖布外擴，COMEX 2026 新聞稿）、X60 Track 36,000Pa 與 45°C 履帶活熱水洗地（Dreame 台灣開箱實測報導）、蝦皮 Dreame 追覓台灣官方旗艦店商品頁售價（2026-12-10 實查）",
      lastVerified: "2026-12-10",
      note: "吸力 Pa 與越障高度皆為原廠實驗室數據，實際表現隨地板材質、髒污程度與家具配置而異；售價為蝦皮官方旗艦店 2026-12-10 顯示價，實際以通路為準。X50 Ultra 台灣官網在售（NT$24,980），但蝦皮官方旗艦店查無此款，本文對照表只列蝦皮在售三款。",
    },
    affiliateProducts: [
      {
        name: "Dreame 追覓 X60 Ultra Extreme 雙關節外擴掃拖旗艦機 Complete",
        platform: "shopee",
        url: "https://affsrc.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%25E3%2580%2590Dreame%25E8%25BF%25BD%25E8%25A6%2593%25E3%2580%2591X60-Ultra-Extreme-%25E9%259B%2599%25E9%2597%259C%25E7%25AF%2580%25E5%A4%2596%25E6%258E%2583%25E6%258B%2596%25E6%2597%2597%25E8%2589%A6%25E6%A9%9F-Complete%25EF%25BD%259C%25E4%B8%80%25E5%B9%B4%25E4%25BB%25BD%25E8%2580%2597%25E6%259D%2590-%25E5%258F%25B0%25E7%2581%A3%25E5%2585%25AC%25E5%258F%B8%25E8%B2%A8-i.406565249.56717891425",
        price: "$30,688",
        note: "42,000Pa、18 公分拖布外擴、雙關節外擴掃拖旗艦",
      },
      {
        name: "Dreame 追覓 X60 Track AI 藍光履帶洗地旗艦機皇 Complete",
        platform: "shopee",
        url: "https://abzcoupon.com/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%25E3%2580%2590Dreame%25E8%25BF%25BD%25E8%25A6%2593%25E3%2580%2591X60-Track-AI%25E8%2597%258D%25E5%2585%2589%25E5%B1%A5%25E5%B8%B6%25E6%B4%97%25E5%259C%B0%25E6%2597%2597%25E8%2589%A6%25E6%A9%9F%25E7%259A%2587-Complete%25EF%25BD%259C%25E4%B8%80%25E5%B9%B4%25E4%25BB%25BD%25E8%2580%2597%25E6%259D%2590-%25E5%258F%25B0%25E7%2581%A3%25E5%2585%25AC%25E5%258F%B8%25E8%B2%A8-i.406565249.48961858667",
        price: "$33,688",
        note: "36,000Pa、45°C 履帶活熱水洗地、AI 雙鏡頭",
      },
      {
        name: "Dreame 追覓 Aqua 10 Roller 滾筒式活水掃拖國民機 Complete",
        platform: "shopee",
        url: "https://afflnk.site/track/clicks/5282/c627c2bc9b0727d9fc8dec23d62e9e44256645c863b2a0f90262ba0771401de3c021e7e5593c99616c?t=https%253A%252F%252Fshopee.tw%252F%25E3%2580%2590Dreame%25E8%25BF%25BD%25E8%25A6%2593%25E3%2580%2591Aqua-10-Roller-%25E6%25BB%25BE%25E7%25AD%2592%25E5%25BC%258F%25E6%B4%25BB%25E6%25B0%25B4%25E6%258E%2583%25E6%258B%2596%25E5%259C%25B0%25E6%2597%2597%25E8%2589%A6%25E6%A9%9F-Complete%25EF%25BD%259C%25E4%B8%80%25E5%B9%B4%25E4%25BB%25BD%25E8%2580%2597%25E6%259D%2590-%25E5%258F%25B0%25E7%2581%A3%25E5%2585%25AC%25E5%258F%B8%25E8%B2%A8-i.406565249.49765559197",
        price: "$18,688",
        note: "30,000Pa、AquaRoll 滾筒活水、100°C 基座自清潔",
      },
    ],
    sections: [
      {
        heading: "吸力 Pa 怎麼看？不要只比數字",
        body: [
          "掃地機器人的吸力標示單位是 Pa（帕斯卡），數字是原廠在實驗室條件下測得的最大值，不是家裡每一次清掃的實際吸力。看規格表時先建立一個基準：2026 年旗艦機的吸力帶落在 30,000–42,000Pa，Dreame X60 Ultra Extreme 標 42,000Pa、X60 Track 36,000Pa、Aqua 10 Roller 30,000Pa，三台都在旗艦帶裡。日常使用上，30,000Pa 吸地板碎屑、毛髮、餅乾屑與地毯表層灰塵已經足夠，42,000Pa 的優勢主要在地毯深層與大顆粒，差距沒有數字看起來那麼大。",
          "真正要對照的是家裡的地板：全室木地板或磁磚，吸力 20,000Pa 以上就夠，預算可以往拖地與基座挪；家裡有厚地毯、養寵物、常有沙粒與大顆粒，吸力往 30,000Pa 以上挑才有感。還有一點常被忽略：吸力再大，邊刷與主刷把灰塵集中到吸口的能力跟不上，數字也是白搭——防纏繞雙滾刷（Dreame 三台皆有）比單一吸力數字更值得看，家裡長髮多的人尤其明顯。地板顧好了，空氣也一起顧：[空氣清淨機 CADR 怎麼看](/blog/air-purifier-buying-guide)。",
        ],
        callout: {
          type: "note",
          title: "Pa 數字不是唯一標準",
          text: "不同品牌量測條件不同，Pa 只能在同品牌、同世代比較。跨品牌比 Pa 之前，先看拖地方式、基座功能與避障，吸力夠用就好，超過 30,000Pa 之後，每多 5,000Pa 的日常體感差距很小。",
        },
      },
      {
        heading: "拖地分三種，廚房油污選滾筒或履帶",
        body: [
          "掃拖機器人的拖地分三種做法，選錯比吸力選錯更影響每天的使用感受。第一種是雙旋轉拖布（X60 Ultra Extreme）：兩塊圓形拖布高速旋轉擦地，搭配熱水洗拖布與熱風烘乾，適合一般家庭日常拖地，拖布可外擴 18 公分伸進牆角與家具邊緣，邊角覆蓋比舊款好。第二種是滾筒活水（Aqua 10 Roller）：滾筒邊轉邊以活水沖洗，髒水即時回收、拖布全程是乾淨面，拖過的地板不會越拖越髒，適合重視拖地乾淨度、家裡有小孩赤腳走路的家庭。第三種是履帶活熱水（X60 Track）：履帶式拖布以 45°C 熱水持續洗地，搭配 AI 髒污偵測，遇到油污與黏膩髒污會加強處理，適合經常下廚、廚房油污較多的家庭。",
          "怎麼挑很直接：只想每天地板有人拖、不想自己動手，三種都可以，挑預算合適的；家裡廚房油污多、拖地效果是第一優先，履帶與滾筒比拖布更直接；家裡低矮家具多、床底與沙發底要鑽得進去，先看機身高度——X60 Ultra Extreme 機身 8.9 公分，Aqua 10 Roller 滾筒機身較高，買前先量自家沙發與床底高度，不要憑感覺。",
        ],
      },
      {
        heading: "基座決定你多久動一次手",
        body: [
          "基座是掃地機器人「全自動」程度的關鍵，三項功能要分開看：自動集塵（機器回基座把灰塵吸進集塵袋）、熱水洗拖布（基座以熱水清洗拖布或滾筒）、熱風烘乾（洗完把拖布烘乾）。三項齊全，基座才算全能；少了熱風烘乾，拖布洗完悶在基座裡容易有異味，夏天尤其明顯。Dreame 三台的基座皆支援 100°C 熱水自清潔，差別在集塵袋容量與烘乾方式，買前對照商品頁的基座規格，不要只看主機。",
          "避障與越障看家裡的實際狀況：地上常有充電線、拖鞋、寵物用品，避障辨識種類越多越好，X60 系列的 AI 雙鏡頭可辨識 280 種以上物體；家裡有門檻、高低差，越障高度是硬指標——X60 Ultra Extreme 可越 8.8 公分雙層門檻，Aqua 10 Roller 為 8 公分多層門檻，買前先量自家最高門檻，超過越障高度的門檻，機器再聰明也過不去。第一次使用前先把地上線材收好、把機器走一遍完整建圖，比買最貴的避障更實際。家裡潮濕的，順手算[除濕機坪數對公升數](/tools/dehumidifier-calculator)，濕度壓下來地板也比較不黏。",
        ],
      },
      {
        heading: "三台對照：照預算和拖地需求挑",
        body: [
          "下面三台都是蝦皮 Dreame 追覓台灣官方旗艦店 2026-12-10 在售的台灣公司貨，價格為當日商品頁顯示價，實際以通路為準。X50 Ultra 台灣官網在售（NT$24,980），但蝦皮官方旗艦店查無此款，不列入對照表；L40 Ultra 與 H14 Pro 台灣官網與蝦皮官方店皆無主機在售，只有配件，本文不推薦已下架的款。",
          "照需求分：預算 3 萬左右、重視吸力與邊角覆蓋，選 X60 Ultra Extreme（42,000Pa、18 公分拖布外擴）；廚房油污多、拖地效果優先，選 X60 Track（36,000Pa、45°C 履帶活熱水）；預算 2 萬以下、要滾筒活水與高溫自清潔，選 Aqua 10 Roller（30,000Pa、100°C 基座自清潔）。三台皆為 Complete 一年份耗材組合，耗材成本第一年已含在售價裡，買前確認組合內容與保固條件，台灣公司貨保固以官方條款為準。",
        ],
        table: {
          headers: ["機種", "吸力", "拖地方式", "蝦皮官方旗艦店售價（2026-12-10）"],
          rows: [
            ["X60 Ultra Extreme", "42,000Pa", "雙旋轉拖布，18 公分外擴", "$30,688"],
            ["X60 Track", "36,000Pa", "履帶活熱水，45°C 洗地", "$33,688"],
            ["Aqua 10 Roller", "30,000Pa", "滾筒活水，100°C 自清潔", "$18,688"],
          ],
        },
        callout: {
          type: "tip",
          title: "買前先量三個數字",
          text: "沙發與床底高度、最高門檻高度、基座預留空間（寬、深、高與插座位置）。三個數字都合，機器買回來才能每天自己跑；任何一個不合，再好的規格都會卡在自家門口。",
        },
      },
    ],
  },
  {
    slug: "dehumidifier-buying-guide-2026",
    image: "/images/articles/dehumidifier-buying-guide-2026.webp",
    imageAlt: "冬天客廳裡白色除濕機放在沙發旁，窗戶結露、旁邊是室內晾衣架的插畫",
    title: "除濕機幾公升怎麼選？坪數對公升數、2026 新制分級和退稅一次算",
    description:
      "除濕機先看房間幾坪、要買幾公升，再看省不省電。EF 是每用 1 度電能抽幾公升水，數字越大越省電。2026 年分級換了新標準：舊的 1 級放到新制可能只剩 3 級，退稅就領不到。文末附 8 台對照和用 10 年的總花費。",
    category: "dehumidifier",
    keywords: [
      "除濕機推薦",
      "除濕機坪數",
      "除濕機退稅",
      "除濕機一級能效",
      "除濕機公升數",
      "除濕機 2026 新制",
      "WDH-16EN",
      "DE3306",
    ],
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    takeaways: [
      "幾坪買幾公升，用這個公式：坪數 × 3.3 × 0.24。10 坪約 8L、15 坪約 12L；住一樓、頂樓、地下室或常在室內晾衣服，再加大 2–4L。",
      "2026 分級換新標準：舊制 1 級放新制可能只剩 3 級，退稅領不到。買前看標章是不是新版（全黑字、下方寫「經濟部能源署」），再對 EF 數字。",
      "退稅只有 1–2 級新機有：未滿 9L 退 500 元、9–12L 退 900 元、12L 以上退 1,200 元，買後 6 個月內申請。除濕機沒有汰舊換新補助，預算別把那筆算進去。",
      "8 台裡這樣挑：16L 想省錢看威技 WDH-16EN（$7,288、1 級），想更省電看飛利浦 DE3306/81（EF 3.18）；大坪數看三菱 MJ-EV220KX-TW（22.5L、EF 3.56）；夏普 DW-L10FT-W 是新制 3 級，退不到稅。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "能源署 ea03「除濕機115年新基準」開放資料 CSV（2026/12/10 更新，8 台 EF／等級／年耗電逐台對過）；2026 新制分級門檻（經濟部 112 年 11 月 24 日公告，2026/01/01 生效）；貨物稅退稅級距（財政部稅務入口網，購買期間至 2029/12/31，發票次日起 6 個月內申請）；各通路售價依研究檔查價日（2026-11 至 2026-12-09）",
      lastVerified: "2026-12-10",
      note: "EF 值、等級與年耗電皆為能源署 ea03 登錄值；售價為各通路查價日顯示價，實際以通路為準。WDH-16EN 保固標示待核實，型號頁已註明；H18T、MJ-EV220KX-TW 全機 3 年已核實；F-Y12QS 水箱容量待核實（momo 頁未標示）。",
    },
    relatedToolSlug: "dehumidifier-calculator",
    sections: [
      {
        heading: "幾坪買幾公升？10 坪約 8L、15 坪約 12L",
        body: [
          "除濕機選購的第一步不是比品牌，是先算你家每天要抽多少水。經濟部能源署的公式很直接：坪數 × 3.3 × 0.24＝每日除濕能力（公升）。10 坪大約 8 公升、15 坪大約 12 公升、20 坪大約 16 公升。這個數字是一般乾燥度的基本盤，站上的[坪數試算工具](/tools/dehumidifier-calculator)就是照這個公式算，輸入坪數就給建議公升數。",
          "公式算完還要加環境加成。住一樓、頂樓、地下室，或房間在浴室旁邊、冬天容易結露反潮，往上加 2–4 公升；常在室內晾衣服的，再加 2–4 公升。兩項都中，加 5 公升左右。猶豫時買大不買小：大容量機很快把濕度拉到設定值就停機，小機器會一直轉卻拉不下來；冬天室溫常在 15°C 上下，壓縮機式除濕機的實際除濕量可能只剩標示值的三到五成，冬天要對付結露的房間，「買大不買小」比夏天更重要。冬天水量明顯變少的，先看[冬天水變少多半不是壞了](/blog/dehumidifier-winter-low-temperature-capacity-guide)，不要急著送修。",
          "還有一點常被忽略：水箱容量決定你多久倒一次水。18L 的海爾 H18T 水箱 7 公升，是 8 台裡最大；16L 的威技 WDH-16EN 與三菱 MJ-EV220KX-TW 是 5.5 公升；飛利浦 DE3306/81 只有 4 公升，放在大坪數空間要常倒水。能接管連續排水（WDH-16EN 可接管）的話，水箱大小就不用太在意；不能接管的，先看水箱再看價格。",
        ],
        callout: {
          type: "tip",
          title: "先算再比品牌",
          text: "坪數 × 3.3 × 0.24 算出基本公升數，潮濕或常晾衣再加 2–4L。容量錯了，EF 再高、品牌再大都沒用——小機器拉不下濕度，大機器買回來只開半天就停機，兩種都是浪費。",
        },
      },
      {
        heading: "2026 新制要注意：舊 1 級可能變 3 級，退稅領不到",
        body: [
          "2026 年除濕機選購多了一個需要注意的變化：能源效率分級換了新基準（2026 年 1 月 1 日生效）。舊基準實施多年後，一、二級產品市占已超過九成，經濟部全面調高門檻：12 公升以上要達到 1 級，EF 必須在 2.98 以上；9–12 公升 1 級門檻 2.74；6–9 公升 2.60；6 公升以下 2.24。同一台機身，舊制是 1 級，放新制可能只剩 2–3 級。",
          "最直接的例子是夏普 DW-L10FT-W。賣場文案寫「一級能效」，那是舊基準（舊制 9–12L 一級門檻僅 2.40）；新制下它的 EF 2.47 落在 3 級（2.27–2.49），不可申請貨物稅退稅。同一賣場的威技 WDH-16EF 也是同樣情況：外觀與 16EN 幾乎一樣，舊制 1 級、新制 3 級，下單選錯型號，1,200 元退稅直接沒了。分辨方式很簡單：看機身或商品圖上的能源效率標示是不是新版——新版標章字體全黑、下方寫「經濟部能源署」；舊版有紅字、寫「經濟部能源局」。不確定的，把型號輸入能源署能源效率分級標示管理系統，產品類別選「除濕機（115 年新基準）」查詢。",
          "8 台裡的壓線機種要特別注意：威技 WDH-16EN（EF 2.98，剛好壓 1 級門檻）、海爾 H18T（EF 2.98，剛好壓線）、伊萊克斯 ED1031WD（EF 2.74，剛好壓 9–12L 的 1 級門檻）、LG DD121MWE0（EF 2.72，剛好壓 2 級下限）。壓線不是問題——登錄值就是登錄值——但買的時候要確認型號一個字母都沒差，ED1031WD 與 ED1031WC、WDH-16EN 與 WDH-16EF，外觀一樣、等級天差地遠。",
        ],
        callout: {
          type: "warning",
          title: "「一級」要看新版標章",
          text: "賣場文案的「一級能效」可能是舊基準。以能源署 ea03 登錄的新制等級為準：新制 1 級才退稅，3 級退 0 元。DW-L10FT-W 與 WDH-16EF 就是現成的例子，型號頁已明示舊 1 級／新制 3 級。",
        },
      },
      {
        heading: "退稅退多少？電費一年差多少？",
        body: [
          "貨物稅退稅只看兩件事：新制 1 級或 2 級、買的是新機。級距按額定除濕能力分：未滿 9 公升退 500 元、9 公升以上未滿 12 公升退 900 元、12 公升以上退 1,200 元，購買期間至 2029 年 12 月 31 日，須在發票或收據開立日期次日起 6 個月內申請，逾期就沒了。8 台裡只有夏普 DW-L10FT-W（新制 3 級）退不到，其餘 7 台都能退。",
          "電費差距其實比想像中小。以標示年耗電算（每度 4.5 元）：6L 的國際 F-Y12QS 一年約 266 元、10L 的伊萊克斯約 369 元、16L 的威技約 545 元、16.5L 的飛利浦約 527 元、22.5L 的三菱約 639 元。一年差幾百元，十年差幾千元——電費是選購的參考，不是決定因素。真正拉開差距的是退稅（3 級歸零差 1,200 元）與售價（16L 帶 7,288 元到 12,900 元都有）。",
          "總持有成本這樣算：退稅後淨價＝售價 − 退稅，10 年總持有＝淨價 ＋ 年電費 × 10。除濕機沒有安裝費，也不在住宅家電汰舊換新補助範圍內——那筆補助只涵蓋 1 級冷氣與冰箱，算除濕機預算時不要把它算進去。站上的型號頁每台都有總持有成本區塊，淨價與 10 年總持有都攤開來算。",
        ],
        table: {
          headers: ["額定除濕能力", "退還金額", "資格"],
          rows: [
            ["未滿 9 公升／日", "$500", "新制 1–2 級新機"],
            ["9 公升以上、未滿 12 公升／日", "$900", "新制 1–2 級新機"],
            ["12 公升以上／日", "$1,200", "新制 1–2 級新機"],
          ],
        },
      },
      {
        heading: "8 台對照：照你家坪數挑",
        body: [
          "下面 8 台都是能源署 ea03 登錄值已核對過的機種，EF、等級、年耗電皆為登錄值，售價為各通路查價日顯示價，實際以通路為準。挑法照容量帶走：6L 套房選國際 F-Y12QS（$4,990、1 級、年耗電 59 度，momo 獨家）；10L 帶選伊萊克斯 ED1031WD（$7,436、1 級、EF 剛好壓線）；12L 帶選 LG DD121MWE0（$13,900 起、2 級但仍退 $1,200）；16L 帶預算優先選威技 WDH-16EN（$7,288、1 級），要更省電選飛利浦 DE3306/81（EF 3.18、年耗電 117 度）；18L 帶選海爾 H18T（$7,990、7L 大水箱）；22.5L 大坪數選三菱 MJ-EV220KX-TW（EF 3.56 全庫最高、$25,110）。",
          "夏普 DW-L10FT-W 放在表裡是為了說明新舊制差異：$12,900 的價格、10.5L 的容量、HEPA 清淨二合一，規格看起來不差，但新制 3 級退不到稅，淨價等於比同價 1–2 級機種貴 1,200 元。想要清淨除濕二合一，伊萊克斯 ED1031WD 同樣有前置濾網與抗菌負離子，還是 1 級、能退稅。",
          "保固方面：威技 WDH-16EN 仍待核實（威技官網查無此型號，全機 3 年、壓縮機 10 年以保證書為準）；海爾 H18T 與三菱 MJ-EV220KX-TW 全機 3 年已核實。保固以購買時保證書為準，下單前翻一次商品頁的保固欄，不要只聽賣場口頭承諾。八台的淨價與規格並排看，[8 台除濕機淨價清單](/models#dehumidifier)。",
        ],
        table: {
          headers: ["型號", "容量", "EF", "新制等級", "年耗電", "售價（查價日）", "退稅"],
          rows: [
            ["國際 F-Y12QS", "6.0L/日", "2.29", "1 級", "59 度", "$4,990（2026-12-15）", "$500"],
            ["伊萊克斯 ED1031WD", "10.0L/日", "2.74", "1 級", "82 度", "$7,436（2026-12-15）", "$900"],
            ["夏普 DW-L10FT-W", "10.5L/日", "2.47", "3 級", "96 度", "$12,900（2026-11）", "$0"],
            ["LG DD121MWE0", "12.2L/日", "2.72", "2 級", "101 度", "$13,900 起（2026-12-15）", "$1,200"],
            ["威技 WDH-16EN", "16.0L/日", "2.98", "1 級", "121 度", "$7,288（2026-12-12）", "$1,200"],
            ["飛利浦 DE3306/81", "16.5L/日", "3.18", "1 級", "117 度", "$8,999（2026-12-15）", "$1,200"],
            ["海爾 H18T", "18.0L/日", "2.98", "1 級", "136 度", "$7,990（2026-12-06）", "$1,200"],
            ["三菱 MJ-EV220KX-TW", "22.5L/日", "3.56", "1 級", "142 度", "$25,110（2026-12-12）", "$1,200"],
          ],
        },
        callout: {
          type: "tip",
          title: "下單前三件事",
          text: "第一，型號逐字對照（WDH-16EN 不是 WDH-16EF、ED1031WD 不是 ED1031WC）；第二，標章看新版（全黑字、「經濟部能源署」）；第三，保固翻保證書（WDH-16EN 保固待核實）。三件都對了，再下單。",
        },
      },
    ],
  },
  {
    slug: "refrigerator-odor-sources-deodorizing-guide",
    image: "/images/articles/refrigerator-odor-sources-deodorizing-guide.webp",
    imageAlt: "打開的冰箱插畫，層架上有檸檬與香草盆栽，旁邊是小蘇打碗與活性碳袋，放大鏡圈出後壁排水孔",
    title: "冰箱有臭味怎麼辦？先找源頭，再放除味劑",
    description:
      "冰箱有味道，先別急著買除味劑。異味多半來自腐敗食物、排水孔、接水盤與密封條四個地方：先用味道類型定位源頭，清乾淨、擦乾、通風後，除味劑才有用。附食藥署冷藏溫度建議與日常預防清單。",
    category: "refrigerator",
    keywords: [
      "冰箱異味",
      "冰箱除臭",
      "冰箱排水孔",
      "冰箱密封條發霉",
      "冰箱清潔",
      "小蘇打除臭",
      "冰箱冷藏溫度",
    ],
    publishedAt: "2026-12-11",
    readingMinutes: 5,
    takeaways: [
      "除味劑只能吸附空氣中已散出的氣味分子，不能清掉源頭。源頭不清，味道一週就回來。",
      "四大來源：腐敗食物與滲漏汁液、排水孔、接水盤、密封條褶皺霉斑。先聞味道是哪一種，再決定從哪裡下手。",
      "通排水孔用溫水加小蘇打、軟質通條輕通，絕對不要用鐵絲硬捅——排水管是軟管，捅破就要拆內膽。",
      "冷藏建議維持 0–7°C、冷凍低於 -18°C（食藥署）；7–60°C 是微生物容易孳生的危險溫度帶，熟食不要在室溫放太久。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "衛生福利部食品藥物管理署：家用冰箱冷藏建議 0–7°C、冷凍低於 -18°C，7–60°C 為微生物易孳生危險溫度帶，冰箱功能為抑制微生物生長而非殺菌（食藥署第 1034 期、第 1077 期）",
      lastVerified: "2026-12-11",
      note: "溫度數字為食藥署建議；清潔步驟為通用做法，接水盤位置與可否自行拆取依各品牌說明書為準，保固期內拆機前先問售後。",
    },
    relatedToolSlug: "refrigerator-calculator",
    sections: [
      {
        heading: "先聞是什麼味道，再找源頭",
        body: [
          "冰箱有味道，第一步不是買除味劑，是先判斷味道是哪一種。鼻子貼著門縫聞一次、再開門聞一次，兩個位置的味道差異很有訊息：開門更濃的酸腐味，多半是箱內的食物或汁液；關門後才聞到的霉味，多半在排水孔、接水盤或風道；刺鼻的塑膠味或焦糊味，則可能是電路或馬達過熱。",
          "味道分清楚，後面才不用白忙。酸腐味清食物、霉味通排水孔、焦糊味直接斷電找售後，三條路完全不同。最常犯的錯是味道還沒分清，就先噴濃香清潔劑或塞一堆除味劑——香味和腐敗味混在一起，反而更難判斷到底清乾淨了沒有。",
        ],
        table: {
          headers: ["味道特徵", "最可能的位置", "處理方向"],
          rows: [
            ["酸腐味、臭雞蛋味，開門更濃", "箱內食物汁液、抽屜底部、果蔬盒", "清空分類、拆抽屜沖洗、擦乾通風"],
            ["霉味、土腥味，關門後才明顯", "排水孔、接水盤、風道", "通排水孔、清接水盤"],
            ["刺鼻塑膠味、焦糊味", "風扇馬達、燈罩、溫控器附近", "斷電，找品牌售後，不要繼續用"],
            ["只有靠近門邊才有味", "門封條褶皺裡的霉斑", "翻開褶皺刷洗，必要時換封條"],
          ],
        },
      },
      {
        heading: "先清壞掉的食物和漏出的汁液",
        body: [
          "多數異味的起點很單純：開封後忘了密封的剩菜、過期的乳製品、爛掉的蔬果、生肉海鮮包裝破了流出的血水。先清空冷藏室，逐層檢查，尤其留意抽屜底部、擱板接縫、門架角落和密封條凹槽——湯汁乾在這些地方，味道會一直滲出來。變質或來源不明的食物直接丟掉，不要猶豫。年節塞滿時更容易漏看，[年菜塞爆冷藏七分滿](/blog/refrigerator-lunar-new-year-dishes-airflow-guide)先騰出空間再冰。",
          "清的時候有兩個細節：冷玻璃擱板不要立刻碰熱水，溫差太大可能破裂；拆下來的大掃除要先斷電，食物先移到保溫箱或放冰袋的容器，肉類、奶製品和熟食不要長時間放在室溫。食藥署提醒，7–60°C 是微生物容易孳生的危險溫度帶，剛煮熟的熱食不宜馬上放進冰箱（會拉高整箱溫度），但也不建議在室溫放太久，降到不燙手就加蓋放進去。",
          "清完不要馬上把食物塞回去。內壁、擱板、抽屜用溫水加少量中性洗潔精擦過、清水擦淨殘留，再用乾布徹底擦乾、開門通風十幾分鐘，確認內部完全乾燥再裝回。潮濕本身就是霉味的來源，沒擦乾等於白清。",
        ],
        callout: {
          type: "tip",
          title: "冰箱只能抑菌，不能殺菌",
          text: "食藥署說得很直接：冰箱的功能是抑制微生物生長，不是殺菌。食物放進冰箱前先分裝封好、去除多餘水分，熟食加蓋、生肉加托盤或密封袋，汁液不外漏，異味就少了一大半。",
        },
      },
      {
        heading: "排水孔、接水盤、密封條也要清",
        body: [
          "食物清光了、箱子擦了三遍，味道一週後又回來——這時該查排水孔。冷藏室後壁下方有一個漏斗形小孔，冷凝水經由它流到壓縮機上方的接水盤，靠壓縮機的熱自然蒸發。孔口卡了食物碎屑、盤裡長期積水混著碎屑，就會形成一層黏滑的生物膜，味道再順著風道被吹回箱內。",
          "通排水孔的做法：斷電、清空冷藏室、取出果蔬盒，找到後壁下方的小孔。用溫水（不超過 40°C）加一點小蘇打，用洗耳球或無針頭注射器往孔裡注水，看水能不能順暢流走；積在孔口不下去，用軟質塑膠通條輕輕通。絕對不要用鐵絲硬捅——冷藏室排水管是軟管，捅破就要拆內膽，得不償失。通暢後倒溫水沖一遍，再倒一點稀釋白醋靜置十分鐘，最後清水沖淨。",
          "接水盤的位置分兩種：外置的在冰箱背面下方，一個塑膠淺盤，直接抽出沖洗；內置的要拆壓縮機倉後蓋。如果你不確定能不能裝回去，或機器還在保固期，這一步交給售後，不要自己拆。密封條則是橡膠褶邊，褶裡最容易積果汁和湯漬：舊牙刷蘸小蘇打糊沿褶皺刷一遍，濕布擦淨、乾布徹底吸乾。順手做個密封測試：關門夾一張紙，輕輕一抽就滑出來，代表密封已經失效，冷氣外泄會結露、結霜、更費電，封條可以單獨買來換，型號在冰箱內壁銘牌上。過年前順手做一次[門封條密合夾紙測](/blog/year-end-appliance-check-before-lunar-new-year)，封條與散熱一起查。",
        ],
        callout: {
          type: "warning",
          title: "不要拿鐵絲捅排水孔",
          text: "排水管是軟管，鐵絲一捅就可能破。破了要拆內膽修，維修費遠超過一瓶除味劑。只用軟質通條或水壓，通不動就按說明書處理或找售後。",
        },
      },
      {
        heading: "清完擦乾通風後，再放除味劑",
        body: [
          "活性碳、竹炭、咖啡渣、柚子皮的作用，都是吸附已經散到空氣中的氣味分子，吸附量有限，飽和後反而可能成為二次污染源。小蘇打敞口放一碗進去，主要作用是吸潮，除味能力很弱。真正管用的順序永遠是：清源頭 → 乾燥 → 通風 → 再談除味。順序倒過來，就是「為什麼我家冰箱總有一股味」的答案。",
          "源頭清完、箱內徹底乾燥後，再把除味劑放進去，定期拿出來曬或更換。多久換一次沒有統一標準，看使用狀態：結塊、受潮、異味重新出現就是該換的訊號。容器要放穩，避免粉末撒進出風口和排水孔。",
          "日常預防其實就是三件事：密封、控水、定期清。熟食、切開的水果、味道重的食材放帶蓋容器；生肉海鮮加托盤或密封袋；每月擦一次內壁，每季通一次排水孔。溫度也要顧好：食藥署建議家用冰箱冷藏維持 0–7°C、冷凍低於 -18°C，箱內不要塞太滿，留空間讓冷氣流通、不要堵住出風口，溫度穩了，食物壞得慢，味道自然少。",
          "最後提醒：不要用濃香型清潔劑掩蓋異味，也不要用含氯消毒劑、酒精、強酸強鹼擦內膽——可能讓塑膠內膽、塗層或密封條褪色老化。任何清潔劑都不要混用，尤其不要把含氯產品和酸性清潔劑混在一起。清之前翻一次冰箱說明書，上面寫的才是你這台機器的正確做法。清完味道還在、機器又老了，先用[修還是換決策器](/tools/repair-or-replace)算一次再決定。",
        ],
        callout: {
          type: "tip",
          title: "預防比除味便宜",
          text: "密封、控水、每月擦一次、每季通一次排水孔——四件事做習慣了，冰箱異味多半不會再出現。等到味道出來才處理，花的時間只會更多。",
        },
      },
    ],
  },
  {
    slug: "washing-machine-spin-vibration-leveling-guide",
    image: "/images/articles/washing-machine-spin-vibration-leveling-guide.webp",
    imageAlt: "陽台上的滾筒洗衣機插畫，機頂放著水平儀，地上有扳手與衣物籃，槽門周圍有震動線條",
    title: "洗衣機脫水震動大？先查陽台地面與水平，3 招自己就能調",
    description:
      "洗衣機脫水時震到移位、撞牆，多半先查三件事：四腳有沒有一腳懸空、陽台地面與機身是否水平、衣物是否偏心或運輸螺栓未拆。照 Panasonic、Samsung、LG 原廠說明書的調平方法，一次只改一個變數，自己就能先排除大半原因。",
    category: "washing-machine",
    keywords: [
      "洗衣機脫水震動",
      "洗衣機水平調整",
      "洗衣機移位",
      "洗衣機調整腳",
      "運輸螺栓未拆",
      "洗衣機偏心",
      "陽台洗衣機",
    ],
    publishedAt: "2026-12-12",
    readingMinutes: 5,
    takeaways: [
      "先做對角按壓測試：雙手壓機頂對角兩端，兩個方向都不晃，才算四腳都著地；會晃就先調平，不要先買防震墊。",
      "調腳的正確順序是鬆開鎖緊螺母、轉調整腳到水平、再把螺母鎖緊。腳伸太長本身就會放大震動，只調到剛好水平。",
      "腳下不要墊木塊、紙箱或雜誌——Samsung 與 LG 說明書都明文禁止；地面不平要用調整腳或原廠平衡調整片處理。",
      "只有洗少量衣物或單件大毛毯才震，多半是偏心；新機或剛搬家就劇震，先查運輸螺栓拆了沒。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Panasonic 台灣洗衣機使用說明書（NA-V220KBS／NA-V200KBS／NA-V190KBS）：機身離牆至少 10 公分、水平儀氣泡進入標線內才算水平、隨附平衡調整片可調高 3mm 或 8mm；Samsung 洗衣機使用說明書：須裝在堅硬平整地面、木質地板須強化、地毯或膠貼地板不利阻震、平衡支腳調平後鎖緊螺帽、劇烈震動先查地面、運輸螺栓、接觸物與衣物是否均勻；LG 洗衣機使用說明書：四腳須平穩著地、對角按壓機頂不應晃動、勿在支腳下插入木塊、調平後鎖緊全部鎖緊螺母",
      lastVerified: "2026-12-12",
      note: "各品牌調整腳位置與可調方式不同（有的在前方左右、有的四腳可調），實際以自家型號說明書為準；排查順序為依三家手冊檢查項目整理的推論建議。",
    },
    relatedToolSlug: "washing-machine-calculator",
    sections: [
      {
        heading: "先看怎麼震，原因不一樣",
        body: [
          "洗衣機脫水本來就會有震動和聲音，高速旋轉的物理現象躲不掉。要處理的是「異常」的那一種：震到整台移位、撞牆、發出撞擊聲，或是以前不震、最近才開始震。先花一分鐘回想它是哪一種震法，後面才不用亂槍打鳥。",
          "最常見的分野是時機。只有洗某幾桶才震，問題多半在衣物；每一桶都震、甚至空槽試轉也震，問題多半在地面、水平或機器本身。新機裝好就劇震、或搬家後開始震，先懷疑運輸螺栓和重新調平這兩件安裝的事，不要急著懷疑馬達壞掉（此分類為依原廠手冊檢查項目整理的推論）。",
        ],
        table: {
          headers: ["震法", "最可能的原因", "先查什麼"],
          rows: [
            ["只有洗少量衣物、單件牛仔褲或大毛毯才震", "衣物偏心，重量全壓一側", "衣物均勻分布、增減件數"],
            ["每一桶都震，機身會移位或撞牆", "一腳懸空、地面不平、鎖緊螺母鬆了", "對角按壓測試、水平儀"],
            ["新機或剛搬家就劇震", "運輸螺栓未拆、未重新調平", "機背運輸螺栓、重新調水平"],
            ["震動伴隨金屬撞擊聲", "口袋硬幣等異物、衣物金屬飾件", "掏口袋、查濾網與槽內"],
            ["以前不震，最近才震", "調整腳跑位、地面墊材老化、接觸到牆或櫃子", "四腳與周邊接觸物逐一查"],
          ],
        },
      },
      {
        heading: "壓對角檢查：四隻腳有沒有都著地",
        body: [
          "不用工具就能做的第一個檢查，LG 說明書寫得很具體：沿對角線方向下壓機頂邊緣，兩個對角方向都壓一次，機身完全不上下晃動，才算站穩。只要有一個方向會晃，就代表有一腳沒有真正吃到地面重量——脫水時那一腳就是震動的放大器。",
          "第二個檢查是水平。Panasonic 台灣說明書要求看機身水平儀，氣泡進入標線以內才算水平，氣泡碰到標線就可能讓洗衣脫水不良；沒有內建水平儀的機型，把手機水平儀或一般水平尺放在機頂，前後、左右各量一次。順便確認機身和牆的距離：Panasonic 建議離牆至少 10 公分減少噪音，Samsung 則提醒確認洗衣機沒有觸及任何其他物體——震動時輕碰牆面或櫃子，聲音會被放大成撞擊聲，聽起來比實際嚴重。",
          "陽台還要多看一眼地面本身。Samsung 說明書要求洗衣機裝在足以承受重量的堅硬平整地面，木質地板必須強化，地毯或膠貼地板不利於阻擋震動、可能讓機器在脫水時輕微移動。台灣陽台多半是磁磚面，本身夠硬，但磁磚縫、洩水坡度或局部墊高的地磚，都可能讓某一腳剛好落在低點——這正是對角按壓會晃的常見現場（坡度影響為推論，實際以按壓與水平儀結果為準）。陽台淨寬、淨深與地面落差怎麼量，[陽台地面與尺寸檢查](/blog/washing-machine-balcony-measure-before-buying-guide)有買前量法，換機前先量一遍。",
        ],
        callout: {
          type: "tip",
          title: "先調平，再談防震墊",
          text: "防震墊和橡膠杯是原廠配件，LG 說明書說安裝橡膠杯可以減少震動，但前提是機器已經調平。有一腳懸空時墊再厚的墊子，只是把晃動藏起來，脫水照樣移位。順序永遠是：四腳著地、水平、鎖緊，最後才考慮墊材。",
        },
      },
      {
        heading: "調腳順序：鬆螺母、轉腳、再鎖緊",
        body: [
          "確認會晃或不水平之後，調腳的動作各家大同小異：先鬆開調整腳上的鎖緊螺母，轉動腳座升降到水平，再把鎖緊螺母往上鎖緊貼住機身底座。Samsung 說明書特別提醒，平衡支腳確實放在地板上、檢查機身不再搖動之後，要鎖緊螺帽；LG 也要求全部鎖緊螺母都拧緊。鎖不緊的腳，幾週後會自己跑位，震動就回來了。",
          "兩個常見錯誤要避開。第一，腳伸太長：LG 說明書明說調整腳只調到水平所需的程度即可，伸得比必要更長反而會造成震動。第二，腳下塞東西：Samsung 與 LG 都明文禁止在支腳下墊木塊或其他物件，紙箱、雜誌、折起來的紙板同理——這些材料受壓會變形，水平只維持幾天。地面落差較大時，正確做法是用原廠配件：Panasonic 隨附的平衡調整片裝在要調高的腳上，單片調高 3mm、重疊調高 8mm；其他品牌則以自家說明書的配件為準。",
          "調整時的小技巧：一次只動一支腳，動完就重做對角按壓和水平儀，兩個都過關才鎖緊。地面保持乾淨乾燥也有差，LG 說明書提醒安裝表面不要有地板蠟等潤滑塗層、支腳不要受潮，否則容易震動或移位。陽台若常有積水，先處理排水和墊高位置，不要讓腳長期泡在水裡（泡水加速橡膠老化為推論，手冊僅述受潮可能導致震動或噪音）。洗脫烘機型如果同時烘不乾，水平沒調好也是原因之一，[烘不乾也先查水平](/blog/washer-dryer-not-drying-troubleshooting)那篇有完整自檢順序。",
        ],
        callout: {
          type: "warning",
          title: "不要墊木塊，也不要把腳轉到最長",
          text: "墊木塊、紙箱是各家手冊明文禁止的做法；調整腳伸太長同樣會放大震動。地面不平就用調整腳微調加原廠平衡調整片，調到水平、對角不晃就停手鎖緊。",
        },
      },
      {
        heading: "衣物偏一邊，或運輸螺栓沒拆",
        body: [
          "地面和水平都過關、還是只有某幾桶震，回到衣物本身。Samsung 的說明很直接：洗太少（一兩件牛仔褲）或太大的衣物（幾條毛毯），脫水時桶槽偏向一側失去平衡，就會發出碰撞聲；處理方式是讓衣物均勻分布，或增減一些衣物。實務上就是：少量衣物加幾件同類的陪洗，單件大毛毯攤開不要捲成一團，厚重衣物和輕薄衣物不要混在同一桶讓重量全壓一邊（混洗影響為推論）。",
          "新機和搬家後的劇震，先查運輸螺栓。滾筒洗衣機出廠時機背有運輸螺栓固定內筒，Samsung 與 Panasonic 的說明書都要求運轉前拆除，未拆就運轉會造成異常震動。搬家時若師傅把螺栓裝回去保護內筒，到了新家也要記得再拆，並重新做一次對角按壓與調平——換了地面，舊的水平設定就不算數了。",
          "最後是停損線：調平、衣物、運輸螺栓、接觸物都查完，震動還是劇烈到移位，或伴隨金屬異音、漏水、燒焦味，就不要再自己試了，停機聯絡品牌售後。排查時一次只改一個變數、改完用平常的一桶衣物驗證，才知道是哪一招有效；同時改三件事，就算好了也不知道為什麼好，下次震回來又要從頭猜。換機或重新規劃洗衣量時，先用站上的洗衣機容量與選型決策器依人口與被單頻率定公斤數，容量選對，偏心震動的機會也少一半。老機調完還震，先用[修還是換先算](/tools/repair-or-replace)算分數，再決定要不要繼續修。",
        ],
      },
    ],
  },
  {
    slug: "tv-wall-mount-vs-tv-stand-cabinet-guide",
    image: "/images/articles/tv-wall-mount-vs-tv-stand-cabinet-guide.webp",
    imageAlt: "左右對照插畫：左邊電視壁掛在牆上、地上放著梯子與水平儀，右邊電視放在低矮電視櫃上、旁邊有盆栽與沙發",
    title: "電視壁掛還是放電視櫃？先看牆面與小孩，再算安裝費用",
    description:
      "壁掛省空間、電視櫃好搬移，但真正的分水嶺是牆面能不能承重、家裡有沒有小孩、租屋能不能鑽牆。用 Samsung、LG 原廠手冊與美國 CPSC 防傾倒建議，對照兩種放法的安全檢查與費用拆法，下單前先決定放法再選尺寸。",
    category: "tv",
    keywords: [
      "電視壁掛",
      "電視櫃",
      "電視壁掛安裝費用",
      "電視防傾倒",
      "VESA 壁掛架",
      "輕隔間壁掛電視",
      "電視安全繩",
    ],
    publishedAt: "2026-12-13",
    readingMinutes: 5,
    takeaways: [
      "先看牆、再看美觀：Samsung 手冊要求壁掛裝在與地板垂直的實心牆面，非水泥牆面要先洽詢經銷商；輕隔間沒有補強就不要硬掛。",
      "放電視櫃不等於安全：美國 CPSC 建議沒壁掛的電視也要用防傾倒裝置固定到牆上，櫃子要夠穩、夠低，電視往後推到底。",
      "費用要拆四項問：壁掛架、施工費、特殊牆面加價、藏線。只問一個總價，現場最容易被逐項追加。",
      "租屋、常搬家、牆面不明朗，先選電視櫃加防傾倒固定；自有住宅、牆面確定、想騰出櫃面空間，再考慮壁掛。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Samsung 電視使用手冊：壁掛須裝於與地板垂直的實心牆面、非水泥牆面先洽詢經銷商、四顆 VESA 螺絲鎖緊、螺絲勿超過標準長度、傾斜勿超過 15 度、電視與牆壁櫥櫃間至少留 10 公分通風；LG OLED 電視使用手冊：桌上放置離牆至少 10 公分、櫃寬應大於電視寬、使用底座須採取防傾倒措施、壁掛裝於與地板垂直的實心牆面、其他建材請合格人員安裝；美國消費品安全委員會 CPSC Anchor It!：電視只放專為電視設計的家具、未壁掛也要固定到牆上、平板電視建議壁掛或固定於家具；LG 台灣原廠配件頁：原廠壁掛架 LSW440B NT$3,500、WB24GDB NT$3,900、OLW480B NT$4,500；小米台灣智慧顯示器安裝服務頁：壁掛另收施工與壁掛架費用、大理石與特殊牆面每台另加 NT$1,000、安全繩含料每組 NT$800",
      lastVerified: "2026-12-13",
      note: "壁掛架與加價數字為上述品牌台灣官方頁面所列特定型號與服務項目，不代表所有品牌與安裝商的行情；施工費依尺寸、牆面與地區而異，本文不列未查證的市場區間。放法選擇與費用拆解順序為依原廠手冊檢查項目整理的推論建議。",
    },
    relatedToolSlug: "tv-distance",
    sections: [
      {
        heading: "你缺的是空間，還是穩定？",
        body: [
          "壁掛和電視櫃之爭，表面上是美觀問題，實際上先是兩個硬條件：牆面能不能承重、電視會不會被拉倒。這兩個條件沒過關，選哪種都只是把風險換個位置放。",
          "壁掛的好處很直接：櫃面騰空、螢幕中心高度可以自己定、電視離地小孩比較搆不到（搆不到的程度依掛高而異，屬推論）。代價是鑽牆、位置一旦定了就不好改、搬家要拆裝還要補牆孔。電視櫃的好處是彈性：換位置、換尺寸、退租搬走都簡單，櫃子還能收機上盒和遊戲主機。代價是櫃面深度吃掉眼距、底座落點要完整落在櫃面上，而且櫃子本身如果不穩，電視跟著一起危險。",
          "所以順序是：先確認牆面與防傾倒，再談好不好看。下面三節依序是壁掛的牆面檢查、電視櫃的安全檢查、費用怎麼拆開問。",
        ],
        table: {
          headers: ["比較項", "壁掛", "電視櫃"],
          rows: [
            ["先決條件", "實心牆面或已補強的牆體", "櫃體夠穩、夠低、承重足夠"],
            ["防傾倒", "支架本身就是固定，載重與孔距要對", "仍要用防傾倒裝置把電視固定到牆上"],
            ["調整彈性", "高度角度一次定案，改位置要重鑽", "搬移、換尺寸都容易"],
            ["額外費用", "壁掛架＋施工費＋特殊牆面加價＋藏線", "櫃子本身，防傾倒配件另計"],
            ["適合情境", "自有住宅、牆面確定、想騰空櫃面", "租屋、常搬家、牆面不明朗"],
          ],
        },
      },
      {
        heading: "壁掛先查牆能不能承重",
        body: [
          "Samsung 使用手冊把壁掛的前提寫得很白：壁掛架要安裝在與地板垂直的實心牆壁上，裝到非水泥牆面之前先洽詢當地經銷商，天花板或傾斜牆面不要裝。LG 的手冊同樣要求壁掛裝在與地板垂直的實心牆面，裝到其他建材時請合格人員安裝。換句話說，台灣常見的輕隔間、木作電視牆、文化石或大理石面牆，都不是「鑽下去就好」——要先確認牆體裡面有沒有能吃力的結構，或先做補強，再談支架（補強方式依牆體而異，請安裝人員現場確認）。",
          "牆過關之後是三個對位數字。第一，VESA 孔距：查候選型號規格表的壁掛孔距，支架支援範圍要涵蓋它。第二，載重：支架額定載重必須高於電視不含底座的重量，不要貼著上限用（留餘裕為推論建議，手冊僅要求正確安裝）。第三，螺絲：Samsung 手冊要求四顆 VESA 螺絲都鎖緊，並明文警告不要用比標準長度更長的螺絲，太長可能損壞電視內部；傾斜角度也不要超過 15 度。通風同樣有數字：電視與牆壁、櫥櫃等物體之間至少留 10 公分。",
          "掛高不要用猜的。坐回沙發量眼睛離地高度，螢幕中心對準平視附近，再回推支架的安裝位置；先用紙膠帶在牆上貼出機身外框，坐一晚確認不擋窗簾、不撞吊櫃，再鑽孔。鑽孔是不可逆的那一步，膠帶框是免費的後悔藥。",
        ],
        callout: {
          type: "warning",
          title: "輕隔間沒補強，不要硬掛",
          text: "原廠手冊的前提是實心牆面。輕隔間、木作牆若沒有確認內部結構與補強方式，支架螺絲只吃到表面板材，電視再輕都有掉落風險。牆面不明朗就先放電視櫃，或請安裝人員到場確認牆體後再決定。",
        },
      },
      {
        heading: "放電視櫃也要固定，防傾倒",
        body: [
          "很多人以為不壁掛就沒有掉落問題。美國消費品安全委員會 CPSC 的 Anchor It! 建議正好相反：電視只應放在專為電視設計的家具上，例如電視櫃或媒體櫃；沒有壁掛的電視，仍然要用防傾倒裝置固定到牆上；平板電視可以壁掛，或固定在家具上，防止傾倒。Samsung 手冊也提醒，拉、推、爬上電視都可能讓電視倒下，尤其要避免小孩吊掛或搖晃電視。",
          "LG 手冊對桌上放置的要求有三條很實用：離牆至少留 10 公分通風；用櫃子或層架放電視時，櫃寬應大於電視寬；使用底座時必須採取防傾倒措施，否則產品可能倒下造成傷害。CPSC 再補兩個動作：電視放在穩固的低底座上、往後推到底；遙控器、玩具不要放在電視或櫃子上方引誘小孩攀爬，線材也要收好不要讓小孩拉扯。",
          "實務檢查順序是：櫃寬大於機身寬、底座完整落在櫃面不懸空、櫃體不搖晃、電視往後推到底、防傾倒繩或固定帶把電視連到牆面。小米台灣的安裝服務頁把安全繩（防震線）列為含料每組 NT$800 的加購項目，可見這是安裝端正式提供的工項，不是自己綁條繩子就好——用哪種固定方式，以自家電視手冊與安裝人員建議為準。",
        ],
        callout: {
          type: "tip",
          title: "有小孩的家，兩種放法都要過同一關",
          text: "壁掛要過牆面與載重關，電視櫃要過櫃體穩定與防傾倒固定關。差別只在固定點的位置，不在要不要固定。先把這一關過了，再比美觀和費用。",
        },
      },
      {
        heading: "費用拆 4 項問，不要只問總價",
        body: [
          "壁掛的錢要拆開看，總價最容易藏追加項目。第一項是壁掛架本身：以 LG 台灣原廠配件頁為例，原廠壁掛架 LSW440B 標價 NT$3,500、WB24GDB NT$3,900、OLW480B NT$4,500——這是特定型號的官方標價，不是所有支架的行情，副廠固定式支架價格不同，但孔距與載重一樣要對。第二項是施工費：依尺寸、牆面與地區報價，小米台灣服務頁明寫壁掛安裝需額外收取施工及壁掛架費用，沿用舊壁掛架的施工費另列一項，表示「有架」和「沒架」是兩個價。",
          "第三項是特殊牆面加價：小米台灣服務頁列大理石牆面及特殊牆面施工每台另加 NT$1,000，大理石壁掛鑽孔另有不含安裝費的單項收費。第四項是藏線與復原：明線壓條、穿牆鑽孔、牆內埋線是不同工項，搬家拆裝與補孔又是另一筆。電視櫃這邊的費用相對單純：櫃子本身加防傾倒固定配件，但櫃寬、櫃深若配合新尺寸要換櫃，也要算進總成本（此為成本歸類的推論，實際以報價單為準）。",
          "下單前的問法就一句：請把壁掛架型號、施工費、牆面加價、藏線方式逐項寫進報價單。四項都寫明，壁掛和電視櫃的總成本才比得起來；只給一個總價的報價，現場遇到特殊牆面時最容易再往上加。如果這次是從 55 吋換到 75 吋，[55 換 75 先量中心高度](/blog/tv-upgrade-55-to-75-measurements)，壁掛孔距與櫃寬都要跟著重算。",
        ],
      },
      {
        heading: "回答 3 個問題，決定怎麼放",
        body: [
          "第一問牆面：是實心牆，或已確認補強方式的牆體嗎？不是，或不確定，先放電視櫃。第二問使用情境：租屋、兩三年內可能搬家、或常調整客廳格局嗎？是，電視櫃的彈性值回票價；自有住宅且位置確定，壁掛的騰空效果才划算（划算與否為推論，依自家使用年限判斷）。第三問安全：家裡有小孩或寵物會碰電視嗎？有，兩種放法都必須完成固定——壁掛確認載重與四顆螺絲，電視櫃加防傾倒固定並把電視推到底。",
          "放法決定之後，再回頭定尺寸：壁掛量牆面可用寬與中心高度，電視櫃量櫃寬、櫃深與底座落點，眼距都量到螢幕會在的那個平面。把眼距代進[吋數與距離先算](/tools/tv-distance)工具交叉確認一次，尺寸和放法一起定案，不要買回家才發現櫃深不夠或牆面不能掛。放法與尺寸定好之後，面板怎麼選看[面板照客廳光線挑](/blog/tv-oled-vs-qled)那篇。",
        ],
      },
    ],
  },
  {
    slug: "ac-oversize-vs-right-size-guide",
    image: "/images/articles/ac-oversize-vs-right-size-guide.webp",
    imageAlt: "左右對照插畫：左邊臥室冷氣大小剛好、涼風均勻，右邊過大的冷氣強吹小房間、床上的人裹著棉被發抖",
    title: "冷氣噸數買大一級還是買剛好？3 個情境試算給你看",
    description:
      "「買大不買小」只對一半。買太小吹不涼，買太大溫度降得快、濕氣卻來不及帶走。用每坪冷房能力公式試算 3 種房間：一般臥室、頂樓西曬、開放客餐廳，看什麼時候該跳一級、什麼時候剛好就好。",
    category: "air-conditioner",
    keywords: [
      "冷氣買大一級",
      "冷氣噸數",
      "冷氣買太大",
      "冷房能力 kW",
      "西曬冷氣",
      "頂樓冷氣噸數",
    ],
    publishedAt: "2026-12-14",
    readingMinutes: 5,
    takeaways: [
      "先算需求再談大小：臺北市政府常見問答以每坪 450 kcal/h 估算，本站計算器用每坪 500 kcal/h（約 0.58 kW），兩個數字夾出的區間就是你的需求範圍。",
      "需求落在兩個級距之間時，看熱源決定：無西曬、非頂樓選小的那級；頂樓、西曬、開放空間疊加，選大的那級才有理由。",
      "買太大不是只有多花錢：美國能源之星指出過大的冷氣運轉時間短、來不及除濕，房間會涼而潮濕。變頻能降頻緩解，但不能無限往下。",
      "大一級要有寫得出來的理由（西曬、頂樓、挑高、開放式），說不出理由的大兩級，通常只是把預算花在用不到的能力上（推論）。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "臺北市政府全球資訊網常見問答「如何正確選購與使用冷氣機」：依空間大小選購適當噸數，每坪以 0.15 冷凍噸（RT）相當於 450 kcal/h 計算；經濟部標準檢驗局冷氣機選購提醒：先請業者依空間坪數、是否西曬等使用環境評估，選擇合適冷氣能力之機種；美國環保署 ENERGY STAR「Right-Sized Air Conditioners」：過大的冷氣短週期運轉、運轉時間不足以有效除濕，影響舒適與耐用；本站冷氣計算器公式：每坪 500 kcal/h（約 0.58 kW）、頂樓與西曬各加成 20%、開放空間加成 15%、熱源加成合計上限 40%",
      lastVerified: "2026-12-14",
      note: "文中 3 個情境為依上述公式的試算，不是實測案例；實際需求受隔熱、窗戶面積、人數與設備熱源影響，選購前建議請安裝業者現場評估。變頻降頻下限依各型號規格而異，本文不列未查證的型號數字。",
    },
    relatedToolSlug: "ac-calculator",
    sections: [
      {
        heading: "「買大不買小」只對一半",
        body: [
          "買太小的下場大家都懂：正中午降不到設定溫度，壓縮機整天高轉速，涼不下來還耗電。買太大的下場比較少人講：溫度很快就到，機器停下來或降到最低頻，空氣裡的濕氣卻還沒被帶走。美國環保署能源之星的說明寫得很直白——過大的冷氣會短週期運轉，運轉時間太短，無法有效除濕，舒適度跟著打折。台灣夏天又濕又熱，涼而潮濕的房間，體感往往比溫度高一度但乾燥的房間還悶（此為依上述原理的推論）。",
          "變頻機種確實把這個問題緩解了不少：它能降頻慢跑，不像定頻只能開開停停。但降頻有下限，下限依型號而異；能力比需求大太多時，機器長期貼著下限跑，除濕與溫控的餘裕都變小（推論，實際下限請查候選型號規格表的最小冷房能力，有標示才算數）。所以正確的問法不是「大還是小」，而是「我的需求算出來多少，市售級距哪一級最接近，跳一級的理由是什麼」。",
          "需求怎麼算：臺北市政府的選購問答用每坪 450 kcal/h，本站計算器用每坪 500 kcal/h，兩者換算約每坪 0.52～0.58 kW。基礎對照看[西曬頂樓要加多少](/blog/air-conditioner-tonnage-guide)，再用[坪數試算工具直接算](/tools/ac-calculator)。用區間不用單點，是因為隔熱與日曬本來就讓每間房不一樣。下面 3 個情境都用這個區間試算。",
        ],
        table: {
          headers: ["情境", "需求試算", "剛好的一級", "跳一級的理由"],
          rows: [
            ["5 坪一般臥室", "約 2.6～2.9 kW", "2.8 kW", "無西曬非頂樓就不用跳"],
            ["6 坪頂樓＋西曬", "約 4.9 kW（含加成）", "5.0 kW", "熱源疊加，不跳會吹不涼"],
            ["10 坪開放客餐廳", "約 6.7 kW（含加成）", "7.1 kW", "開放空間加成已算進去"],
          ],
        },
      },
      {
        heading: "5 坪一般臥室：買剛好就好",
        body: [
          "5 坪、無西曬、非頂樓的臥室：5 × 450～500 kcal/h ＝ 2,250～2,500 kcal/h，換算約 2.6～2.9 kW。市售級距裡 2.8 kW 正好落在區間內，這就是「買剛好」。",
          "這時業務若勸你直上 3.6 kW，理由通常是「涼比較快、以後搬大房間還能用」。數字上 3.6 kW 比需求上限 2.9 kW 還高約 24%。涼得快是真的，但降溫後的慢跑除濕階段，機器能力明顯過剩；搬家換房更是多年後的事，屆時管線與安裝都要重做（推論）。沒有西曬、頂樓這類熱源，這一級跳得沒有依據，預算不如留給能效等級或安裝品質。",
          "反過來說，同樣 5 坪若是西曬房，需求要往上加，2.8 kW 就從「剛好」變成「偏小」，這時跳 3.6 kW 才站得住腳。差別不在坪數，在熱源。",
        ],
        callout: {
          type: "tip",
          title: "邊界題先看熱源，不看說法",
          text: "需求落在兩級之間時，逐項檢查：西曬、頂樓、挑高、開放式連通、常駐人數多。勾到兩項以上選大級，一項都沒有選小級。這是依公式加成邏輯整理的推論順序，現場評估仍以業者勘查為準。",
        },
      },
      {
        heading: "6 坪頂樓西曬：要買大一級",
        body: [
          "6 坪主臥，頂樓又西曬。基礎需求 6 × 0.58 ＝ 約 3.5 kW；本站計算器的加成是頂樓 20%、西曬 20%，合計上限 40%，需求拉到約 4.9 kW，市售級距對應 5.0 kW。",
          "若只用坪數直覺買 3.6 kW，能力只有需求的約四分之三。下午西曬熱進來、天花板又被屋頂曬熱，機器全速跑也壓不下溫度——這正是標準檢驗局提醒先依坪數與西曬等環境評估再選能力的原因。這種房間「買大」不是浪費，是把熱源算進去之後的剛好。",
          "只有單一熱源時數字又不同：6 坪只有西曬、非頂樓，加成 20% 後需求約 4.2 kW，4.1 kW 級距就接近了，不必直跳 5.0 kW。熱源一項一項算，級距才不會被一句「頂樓西曬要買大台」整包帶走。",
        ],
      },
      {
        heading: "10 坪開放客餐廳：算完加成就別再加",
        body: [
          "10 坪客餐廳開放式，連著廚房與走道。基礎需求 10 × 0.58 ＝ 5.8 kW，開放空間加成 15% 後約 6.7 kW，級距選 7.1 kW，只比需求高約 6%，是合理的餘裕。",
          "常見的過度購買是再往上跳到 9.0 kW，理由是「客廳人多、以後比較涼」。9.0 kW 比試算需求高約 35%，等於把開放加成算了兩次。人多確實是熱源，但若不是天天滿座，尖峰那幾小時的負載不該決定整台機器的大小（推論）；真家常有聚會，寧可把這點寫進需求、請業者現場評估，也不要自己先跳兩級。",
          "三個情境的共同結論：先用公式算需求區間，再把熱源一項一項加上去，最後選最接近的那一級。跳一級要有熱源當理由，跳兩級通常是把同一個理由算了兩次。把自家坪數與條件代進計算器算一輪，拿著數字再去跟報價單對，業務說「買大一點比較好」時，你就知道好在哪、貴在哪。級距定了到[照噸數看型號淨價](/models#ac)，[補助期限與安裝排程](/subsidy-2026)一起排進去。",
        ],
        callout: {
          type: "warning",
          title: "噸數只看 kW，不看俗稱",
          text: "各品牌「幾噸」的叫法不完全一致，比較時一律看規格表的額定冷房能力 kW。本文級距 2.8／3.6／4.1／5.0／7.1 kW 為本站計算器採用的市售常見級距，實際型號能力以原廠規格為準。",
        },
      },
    ],
  },
  {
    slug: "washing-machine-balcony-measure-before-buying-guide",
    image: "/images/articles/washing-machine-balcony-measure-before-buying-guide.webp",
    imageAlt: "插畫：一個人在陽台蹲著用捲尺量洗衣機旁的空間，牆上有水龍頭與插座，地上有排水孔與衣物籃",
    title: "洗衣機陽台水電檢查：買之前先量這 4 個尺寸",
    description:
      "洗衣機放不下，多半不是機身太寬，而是忘了算左右間隙、後方管線、開門或掀蓋空間，還有插座與排水孔的位置。買之前拿捲尺量 4 個尺寸：淨寬、淨深、開門（掀蓋）空間、水電點位距離，量完再對規格表。",
    category: "washing-machine",
    keywords: [
      "洗衣機陽台尺寸",
      "洗衣機安裝空間",
      "洗衣機預留空間",
      "滾筒洗衣機開門空間",
      "直立洗衣機掀蓋高度",
      "洗衣機排水管高度",
    ],
    publishedAt: "2026-12-15",
    readingMinutes: 5,
    takeaways: [
      "量的是「淨空間」不是機身：淨寬＝機身寬＋左右間隙，淨深＝含門深度＋後方管線空間。LG 安裝指南建議左右各留至少 2 公分、後方留 10 公分，但各品牌數字不同，以候選型號說明書為準。",
      "滾筒量前方、直立量上方：滾筒門要能完全打開，人還要蹲得下去拿衣服；直立上蓋掀開的總高比機身高出一截，上方有吊櫃、曬衣桿、熱水器就要先量。",
      "水電點位也是尺寸：LG 指南要求插座在機身左右 1 公尺內；排水管高度依機型差很多，滾筒與直立、泵浦與自然排水都不同，買前先查說明書，不要用舊機的高度套新機。",
      "量完 4 個尺寸再選公斤數：空間先決定放得下哪一級機身，容量計算器再決定需要哪一級，兩邊對得起來才下單。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "LG 洗衣機安裝指南（LG 官方支援頁 How to install an LG front load washing machine）：機身左右各留至少 20mm、上方至少 5mm、插座須在機身左右 1 公尺內、排水管固定高度離地 40～100 公分、機門須能完全打開；LG 香港官方安裝指南：洗脫烘左右各留至少 2 公分、後方 10 公分，直立式排水管安裝高度 90～120 公分、彎頭端離地超過 6 公分、管長小於 300 公分；Panasonic 台灣洗衣機使用說明書：機身離牆至少 10 公分；Samsung 官方支援頁（AddWash 滾筒機型）：左右各 25mm、後方 150mm、前方 50mm、上方 432mm——各品牌與機型要求不同，本文以此說明不可套用單一數字",
      lastVerified: "2026-12-15",
      note: "文中 60 公分寬、65 公分深為說明算法的假設試算，不是特定型號規格；實際間隙、排水高度與開門需求一律以候選型號的原廠說明書為準。與站上既有「陽台洗衣機水電安裝指南」分工：該篇談 220V、排水回堵與堆疊，本文只談買前量測。",
    },
    relatedToolSlug: "washing-machine-calculator",
    sections: [
      {
        heading: "先量淨空間，不要只量機身",
        body: [
          "賣場規格表寫的寬、深、高，是機身本體的尺寸。陽台要留的卻是「淨空間」：機身加上四周間隙。LG 的安裝指南建議滾筒左右各留至少 2 公分、上方至少 0.5 公分，洗脫烘機型後方留 10 公分；Panasonic 台灣說明書則要求機身離牆至少 10 公分；Samsung 某款滾筒的官方建議是左右各 2.5 公分、後方 15 公分。三家數字不一樣，正好說明一件事：間隙沒有通用值，候選型號的說明書寫多少，就留多少，別拿別牌的數字硬套（此為依上述官方文件整理的推論）。",
          "用假設數字試算一次就懂：假設看中的機身寬 60 公分、深 65 公分，左右各留 2 公分，陽台淨寬至少要 64 公分；後方留 10 公分給進水管、排水管與散熱，淨深至少要 75 公分。陽台量出來寬 62 公分、深 72 公分，看似「只差一點」，實際上左右與後方都已經吃掉間隙，脫水震動時就容易碰牆、管線也被壓住（碰牆後果為推論，間隙數字為上述官方建議）。",
          "量淨寬淨深時，要量最窄的那一段，不是平均值：牆面凸出的水管、插座盒、排水立管、磁磚收邊，都要扣掉。捲尺貼著地面量一次、貼著機身預定高度再量一次，兩個數字取小的那個，才是真正的淨空間。",
        ],
        table: {
          headers: ["要量的尺寸", "怎麼算", "最常漏掉的"],
          rows: [
            ["淨寬", "機身寬＋左右間隙（依說明書）", "牆面水管、插座盒凸出"],
            ["淨深", "含門深度＋後方管線空間", "規格深不等於含門深"],
            ["開門／掀蓋", "滾筒量前方、直立量上方總高", "吊櫃、曬衣桿、熱水器"],
            ["水電點位", "插座距離、排水高度、水龍頭位置", "用舊機高度套新機"],
          ],
        },
      },
      {
        heading: "滾筒量前面，直立量上面",
        body: [
          "滾筒的第三個尺寸在前方。LG 指南的要求很直接：把洗衣機放在機門能完全打開的位置。門開得開還不夠，人要能站在或蹲在門前把衣服拿出來，衣物籃也要有地方放（此為使用情境推論）。陽台深度扣掉淨深之後，剩下的走道寬度就是你的開門加取衣空間；剩太少，門開一半卡住欄杆或牆角，每天洗衣都要側身，這種不方便買之前量一次就能避開。",
          "直立的第三個尺寸在上方。上蓋掀開後，總高會比機身高出一截，實際多多少依型號而異，要查規格表的「上蓋打開高度」或說明書，查不到就不要用機身高猜。量法是從地面量到上方第一個障礙物：吊櫃下緣、升降曬衣桿、熱水器、冷氣管線，取最低的那個，跟上蓋打開總高比。差幾公分就是蓋子開不滿、衣服丟不進去，硬掀還會撞櫃（後果為推論）。",
          "兩種機型還有一個共同點：開門方向與站位。滾筒門往哪邊開、直立操作面板在哪一側，會決定你站在陽台的哪一邊操作、排水管往哪邊走。量尺寸時順便站在預定位置模擬一次開門、丟衣服、拿洗劑的動作，動線卡不卡，身體比捲尺先知道。",
        ],
        callout: {
          type: "tip",
          title: "用紙箱先占位",
          text: "把候選機型的寬、深用紙箱或膠帶在陽台地上貼出輪廓，再在前方（滾筒）或上方（直立）比出開門、掀蓋的範圍，走一遍洗衣動線。貼得出來、走得過去，再下單；這是量測方法的建議，不是原廠規定。",
        },
      },
      {
        heading: "插座距離和排水高度先查說明書",
        body: [
          "第四個尺寸不在機身上，在牆上和地上。先量插座：LG 指南要求牆面插座在機身左右 1 公尺內，而且直接插牆面插座、不用延長線或多孔轉接頭。插座離預定位置太遠、或被機身擋在正後方，都是買之前要先解決的事，不要等師傅到場才發現線不夠長。",
          "再量排水。排水管高度是各機型差異最大的一項：LG 滾筒指南寫排水管固定在離地 40～100 公分，LG 直立指南寫 90～120 公分，還要求彎頭端離地超過 6 公分、管長小於 300 公分。同一品牌、不同機型，數字就差這麼多，所以絕對不要用「舊機這樣裝沒事」套到新機上。買之前先量自家排水孔或排水管口的高度與位置，再對候選型號說明書的要求；對不起來，先問品牌售後或安裝業者能不能改，不要自己墊高機身硬湊（墊高影響水平與震動，為推論）。",
          "最後看水龍頭位置：進水管長度有限，水龍頭離機身太遠、或在機身正後方被擋住，安裝和日後維修都會麻煩。水龍頭、插座、排水孔三個點位，拍照加捲尺數字一起記下來，選型號時逐台對照，比只記「陽台放得下」可靠得多。220V、排水回堵與堆疊安裝的細節，[水電排水堆疊先查](/blog/washing-machine-balcony-plumbing-guide)那篇有完整檢查。",
        ],
        callout: {
          type: "warning",
          title: "排水高度沒有通用答案",
          text: "40～100 公分、90～120 公分都是 LG 官方指南的數字，差別只在機型。網路上流傳的單一高度說法不要照抄；自家排水點位量好之後，以候選型號說明書的那一頁為準。",
        },
      },
      {
        heading: "量完再選公斤數",
        body: [
          "4 個尺寸量完，你會得到一組上限：淨寬、淨深、開門或掀蓋空間、水電點位。接著才輪到容量：用[公斤數試算](/tools/washing-machine-calculator)工具，依人口、洗衣頻率與被單需求算出需要的公斤數，再回頭看那一級機身的寬深，塞不塞得進量好的淨空間。空間決定上限、需求決定下限，兩邊交集裡的機型才是能買的。",
          "如果交集是空的——需要的公斤數放不下、放得下的公斤數不夠洗——先別急著妥協。常見的解法是換機型方向（直立與滾筒的寬深比例不同）、調整陽台擺法（換一面牆、移走置物架）、或先處理水電點位（移插座、改排水）。哪一種可行，取決於你量到的那組數字；帶著數字去問賣場或安裝業者，得到的答案會比「我家陽台不大」具體得多（此為選購流程推論）。",
          "把 4 個尺寸寫在手機備忘錄裡：淨寬、淨深、開門或掀蓋上限、插座與排水點位。之後不管看哪一台，先對這組數字，過關再比功能與價格。洗衣機是天天用的機器，放得下、開得順、排水對，比多一個用不到的功能重要。量好的數字拿去對[洗衣機型號尺寸清單](/models#washer)，過關的再比功能與價格。",
        ],
      },
    ],
  },
  {
    slug: "air-purifier-buying-guide",
    image: "/images/articles/air-purifier-buying-guide.webp",
    imageAlt: "客廳裡白色空氣清淨機放在沙發旁，氣流線條流過房間、貓在地毯上休息的插畫",
    title: "空氣清淨機怎麼選：CADR 怎麼看、濾網成本、噪音與擺放",
    description:
      "空氣清淨機先看強度夠不夠：CADR 是每小時能處理多少空氣，數字越大越強，房間越大要越大。再看濾網幾年換一次、換一次多少錢——售價只是入手價，濾網才是每年固定支出。文末附 8 台對照與 5 年總花費。",
    category: "air-purifier",
    keywords: [
      "空氣清淨機推薦",
      "空氣清淨機坪數",
      "CADR",
      "CASR",
      "空氣清淨機濾網",
      "HEPA",
      "寵物空氣清淨機",
    ],
    publishedAt: "2026-12-15",
    readingMinutes: 6,
    takeaways: [
      "先算強度再比品牌：CADR（每小時能處理多少空氣）約等於坪數 × 3.3058 × 樓高 2.7m × 換氣次數。10 坪一般情境約需要 360–430 m³/h，抓這個數字去對型號標示就好。",
      "品牌標示的適用坪數上限多對應每坪 21–28 m³/h，計算條件比 CNS 與 AHAM 寬鬆。兩邊數字不同不代表誰寫錯，購買前請回到型號的 CADR／CASR 標示對照你的坪數。",
      "售價只是入手價：濾網年成本＝濾網售價 ÷ 更換年數，8 台從年約 $795 到 $3,200 不等。空氣清淨機不在汰舊換新補助與貨物稅退稅範圍，預算不要把補助算進去。",
      "CADR／CASR 標示多為最高風速數值，日常低速、靜音模式的實際淨化量較低；臥室使用先看低段噪音與低段耗電，再看最高風速規格。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "CNS 16098 第 6.8 節適用面積公式（行政院消保處抽測表引用：適用面積 m²＝CASR × 5.19）；AHAM 2/3 法則與 4.8 次/小時換氣基準（AHAM Verifide 官方文件）；補助與退稅範圍（經濟部住宅家電汰舊換新節能補助作業要點、貨物稅條例第 11 條之 1）；8 台規格以品牌台灣官網／總代理官方頁為準，售價為 2026-12-01 至 2026-12-15 各通路查價",
      lastVerified: "2026-12-15",
      note: "過敏與寵物情境的換氣次數（5–7 次/小時）為本站加嚴假設，無官方規定；樓高 2.7m 為本站假設。LG 官方未標濾網更換週期、夏普官方商城查不到濾網售價、Dyson 官方未標 CADR／CASR，型號頁皆已註明，年成本查不到者不估算。",
    },
    relatedToolSlug: "air-purifier-calculator",
    sections: [
      {
        heading: "先算 CADR：10 坪約要 360–430",
        body: [
          "空氣清淨機的淨化能力看 CADR（潔淨空氣輸出率，單位 m³/h）：數字越大，每小時能處理的空氣越多。台灣的法定指標叫 CASR（潔淨空氣提供率，單位 cmm，即每分鐘立方公尺），CNS 16098 第 6.8 節的適用面積公式是「適用面積（m²）＝ CASR × 5.19」。把公式反推回坪數，每坪約需要 38 m³/h 的 CADR；美國 AHAM 的 2/3 法則（菸霧 CADR 至少為房間平方英尺數的 2/3）換算成台灣單位，每坪約 40 m³/h。兩套基準接近，可以互相對照。",
          "[CADR 試算工具](/tools/air-purifier-calculator)用的是換氣次數算法：建議 CADR＝坪數 × 3.3058（m²/坪）× 樓高 2.7m（本站假設）× 目標換氣次數。一般情境用每小時 4.0–4.8 次，上限 4.8 次來自 AHAM 建議房間大小的計算基準（美國 EPA 引述採用）；10 坪算出來約 360–430 m³/h。過敏與養寵物情境沒有官方換氣次數規定，計算器用 5–7 次/小時是本站的加嚴假設，頁面上有明示，不是官方數字。坪數指室內實際使用面積，不是權狀坪數；開放式客餐廳、打通的空間要合併計算，挑高空間依實際樓高放大。",
        ],
      },
      {
        heading: "品牌標的坪數為什麼比較大？",
        body: [
          "同樣一台機器，品牌官網標示的適用坪數，常常比用 CNS 公式算出來的坪數大。原因是計算條件不同：多數品牌適用坪數的上限，對應每坪約 21–28 m³/h；CNS 與 AHAM 的基準約每坪 38–40 m³/h。以 LG AS601HWG0 為例，官網標示適用 18 坪、CASR 8.5 cmm，用 CNS 公式換算約 13.3 坪。國際牌的標示方式可以對照看：它同時列基準坪數與適用坪數範圍，範圍的下限坪數對應的每坪 CADR 接近 CNS／AHAM 基準，上限則是寬鬆算法。",
          "實務上這樣看：先用計算器算出你的坪數需要多少 CADR，再拿型號的 CADR／CASR 標示去對，達標再比價格與濾網成本。CADR 與 CASR 的測試方法、污染物與試驗條件不同，CASR × 60 只是單位換算估計，不代表兩套測試等價；有能源效率分級標示 CASR 的機型，優先以 CASR × 5.19 對照適用面積。另外要注意，CADR／CASR 標示值通常是最高風速下的數值，日常低速、靜音模式的實際淨化量較低，這是建議抓區間上限、或選大一級的主要理由。",
        ],
      },
      {
        heading: "濾網每年要花多少？先算清楚",
        body: [
          "空氣清淨機買回家之後，每年固定支出是濾網與電費。濾網年成本的算法很直接：濾網售價 ÷ 更換年數。站上 8 台型號庫逐台查了官方濾網售價與更換週期：小米空氣淨化器 4 Lite 濾網 $795、官方建議 6–12 個月更換，以 12 個月計年成本 $795；國際牌 F-P50LH 濾網 $2,150、2 年更換，年成本約 $1,075；飛利浦 AC3033/86 濾網 $3,990、約 3 年更換，年成本約 $1,330；Coway AP-1924A 一年份濾網 $2,980，年成本 $2,980；Dyson BP04 的 HEPA 與富鉀碳兩片濾網以官方原價計，年成本約 $3,200。入手價便宜的機種，濾網年成本不一定低，兩邊要一起看。",
          "有兩台的濾網年成本查不到，站上不估算：LG AS601HWG0 官方濾網售價 $1,780，但 LG 台灣官方未標示更換週期（依機身提醒燈號）；夏普 FP-S90T-H 官方標示濾網壽命 10 年，但官方商城查不到濾網售價。購買前建議先向通路確認這兩項，再決定。電費方面，型號庫以標示耗電（多為最高風速）× 每日 12 小時 × 4.5 元/度估算年電費，8 台約 $432–$1,202／年；實際自動或低速運轉通常較低。最後提醒：空氣清淨機不在住宅家電汰舊換新補助（只涵蓋 1 級冷氣與冰箱）與貨物稅退稅（只涵蓋冰箱、冷暖氣機與除濕機）範圍，即使機種有 1 級能源效率標示也一樣，預算不要把補助算進去。逐台售價與濾網年成本在[8 台清淨機型號與濾網成本](/models#air-purifier)清單裡，挑機時一起對。",
        ],
        table: {
          headers: ["型號", "CADR（m³/h）", "售價", "濾網年成本", "5 年總持有成本"],
          rows: [
            ["小米 空氣淨化器 4 Lite", "360", "$4,290", "$795", "$11,525"],
            ["Honeywell HPA710WTWV1", "199", "$6,111", "$2,310", "$19,931"],
            ["國際牌 F-P50LH", "288", "$8,710", "$1,075", "$16,245"],
            ["LG AS601HWG0", "480", "$6,581", "待核實（官方未標週期）", "暫不估算"],
            ["飛利浦 AC3033/86", "460", "$14,990", "$1,330", "$27,060"],
            ["Coway AP-1924A", "639", "$12,121", "$2,980", "$33,031"],
            ["夏普 FP-S90T-H", "約 609", "$17,900", "待核實（官方售價查不到）", "暫不估算"],
            ["Dyson BP04", "官方未標示", "$26,888", "$3,200", "$47,818"],
          ],
        },
        callout: {
          type: "note",
          title: "5 年總持有成本口徑",
          text: "售價＋5 年濾網年成本＋5 年年電費（標示耗電 × 每日 12 小時 × 4.5 元/度）。售價為 2026-12-01 至 2026-12-15 各通路查價，含特賣與多規格區間參考價，各通路報價不同，實際以購買通路報價為準；逐台查價通路與日期見型號頁。",
        },
      },
      {
        heading: "臥室看噪音，客廳看換氣量",
        body: [
          "噪音標示要分檔位看。臥室夜間運轉看的是低段或靜音模式：國際牌 F-P50LH 弱段 23 dBA、耗電 6W；LG AS601HWG0 低段 25 dB；夏普 FP-S90T-H 靜音 24 dBA；Coway AP-1924A 靜音模式 21 dB（最大噪音台灣官方未標示）。最高風速的噪音則是另一回事，飛利浦 AC3033/86 標示 15–66 dB(A)，上限為 8 台最高。只看單一噪音數字容易誤判，先確認標的是哪個檔位。",
          "擺放原則是讓進出風口不被遮擋：機器周邊保留空間、不要貼牆塞進家具縫隙，感應器與出風口前方不要堆放物品。開放式空間以合併坪數選規格，或分區各放一台；門窗常開的環境，換氣次數會被稀釋，效果以實際使用狀況為準。本篇與計算器的算式只處理顆粒物（粉塵、PM2.5 類）；甲醛、異味、菸味屬氣體污染，靠活性碳等濾材處理，CADR 大不代表除味效果，購買前請對照型號的濾網組成。先用計算器算出建議 CADR，再回型號庫對 8 台的規格、濾網年成本與 5 年總持有成本。家裡同時潮濕的，[除濕機幾公升怎麼選](/blog/dehumidifier-buying-guide-2026)那篇先把坪數對公升數算清楚，清淨機和除濕機不要互相代打。",
        ],
      },
    ],
  },
  {
    slug: "daikin-hitachi-panasonic-36kw-compare",
    image: "/images/articles/daikin-hitachi-panasonic-36kw-compare.webp",
    imageAlt: "三台壁掛分離式冷氣並排，下方各有盆栽與天平的插畫",
    title: "大金、日立、國際牌同噸數：年耗電量與補助後淨價差多少",
    description:
      "同樣大小（3.5–3.6kW，約 5–7 坪用）的三台旗艦冷氣，誰最省電、扣掉補助後誰入手最便宜、用 10 年總共差多少錢，一次算給你看。售價為 2026-12-14 查價，各通路報價不同，實際以購買通路報價為準。",
    category: "air-conditioner",
    keywords: [
      "大金 日立 國際牌 比較",
      "冷氣年耗電量比較",
      "3.6kW 冷氣推薦",
      "冷氣補助後淨價",
      "CSPF 比較",
    ],
    publishedAt: "2026-12-15",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "同為 3.5–3.6kW 旗艦級距，三台登錄年耗電介於 518–609 度，年電費（每度 4.5 元估算）差約 $410。",
      "補助後淨價差主要來自售價本身：三台同為 1 級、補助同為 $3,000，退稅因額定 kW 不同差 $400（3.5kW 為 $1,600、3.6kW 為 $2,000）。",
      "以 2026-12-14 查價計，10 年總持有成本（淨價＋10 年電費）三台介於約 $63,096–$71,590，價差約 $8,494。",
      "售價含標準安裝、為查價日通路價，促銷與券後價波動大；各通路報價不同，實際以購買通路報價為準。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "經濟部能源署能源效率分級標示登錄（CSPF／年耗電）；售價為型號庫 2026-12-14 通路查價",
      lastVerified: "2026-12-15",
      note: "三台皆為本站型號庫旗艦級距、含標準安裝售價；年電費以登錄年耗電 × 4.5 元/度估算，實際電費依使用時數與電價級距而異。補助與退稅資格以主管機關審核為準。",
    },
    sections: [
      {
        heading: "先講結論：用 10 年差約 $8,494，主要差在售價",
        body: [
          "同樣大小的三台旗艦冷氣，用 10 年總花費差約 $8,494，差距主要來自售價本身，不是電費——年電費三台最多差約 $410。先看你家需要多大，再看淨價，品牌放後面。大小先算對，[噸數先算對再比品牌](/tools/ac-calculator)。",
          "口徑先對齊，數字才有意義。本篇挑 3.5–3.6kW 級距（kW 是冷氣大小的單位，這個級距約適合 5–7 坪，實際依西曬、頂樓等條件調整）三品牌旗艦系列各一台：大金橫綱 Z FTXM36ZVLT（額定 3.5kW）、日立尊榮 NTB RAS-36NTB（3.6kW）、國際牌 VX 系列 CS-VX36FA2（3.6kW）。三台同為能源效率 1 級，CSPF（冷氣省電程度的分數，越高越省）和年耗電量取能源署登錄值，售價取本站型號庫 2026-12-14 查價（皆含標準安裝），補助與退稅依現行規定試算：汰舊換新補助 1 級每台 $3,000（購買與舊機回收至 2026-12-31），貨物稅退稅冷氣額定未滿 3.6kW 為 $1,600、3.6kW 以上為 $2,000。",
          "要注意的是，三台的售價來自不同通路與促銷檔期（日立為券後價），價格會隨檔期變動；下表是查價當日的對照，不是長期價格結論。各通路報價不同，實際以購買通路報價為準，購買前先確認標準安裝包含項目與自費計算方式。",
        ],
        table: {
          headers: ["項目", "大金 橫綱 Z FTXM36ZVLT", "日立 尊榮 NTB RAS-36NTB", "國際牌 VX CS-VX36FA2"],
          rows: [
            ["額定冷房能力", "3.5 kW", "3.6 kW", "3.6 kW"],
            ["CSPF（登錄值）", "6.84", "8.08", "8.25"],
            ["年耗電量（登錄值）", "609 度", "529 度", "518 度"],
            ["售價（2026-12-14 查價，含標準安裝）", "$48,780", "$44,286", "$50,400"],
            ["汰舊換新補助", "-$3,000", "-$3,000", "-$3,000"],
            ["貨物稅退稅", "-$1,600", "-$2,000", "-$2,000"],
            ["補助後淨價", "$44,180", "$39,286", "$45,400"],
            ["年電費估算（年耗電 × 4.5 元）", "約 $2,741", "約 $2,381", "約 $2,331"],
            ["10 年總持有（淨價＋10 年電費）", "約 $71,590", "約 $63,096", "約 $68,710"],
          ],
        },
      },
      {
        heading: "年耗電差 91 度，電費一年差約 $410",
        body: [
          "三台登錄年耗電最高與最低差 91 度（609 度 vs 518 度），以每度 4.5 元估算，年電費差約 $410，10 年約 $4,100。CSPF 數字與年耗電方向一致：國際牌 VX 的 CSPF 8.25 為三台最高、年耗電 518 度最低；日立尊榮 CSPF 8.08、529 度居中；大金橫綱 Z CSPF 6.84、609 度最高。",
          "登錄年耗電是依標準測試條件換算的參考值，實際用電依開機時數、設定溫度與房間條件而異。長時間開機的家庭，差距會比登錄值更明顯；只開睡前幾小時的家庭，差距則會縮小。",
          "退稅級距有一個容易忽略的細節：大金橫綱 Z 額定 3.5kW，未滿 3.6kW 門檻，退稅屬 $1,600 級距；日立與國際牌額定 3.6kW，屬 $2,000 級距。同樣標示「36」級距的機種，額定值差 0.1kW，退稅就差 $400，購買前可先確認額定冷房能力落在哪個級距。補助與退稅的完整級距與期限，[三家淨價含補助，期限到 12/31](/subsidy-2026)，先確認兩個日期都排得進去。",
        ],
      },
      {
        heading: "用 10 年總共差多少？",
        body: [
          "補助後淨價三台介於 $39,286–$45,400，最高與最低差 $6,114；這個差距主要來自售價本身（$44,286–$50,400），補助三台相同、退稅只差 $400。把 10 年電費加回去，總持有成本介於約 $63,096–$71,590，差距擴大到約 $8,494——售價較低的一台在查價當日同時也是年耗電居中的一台，所以總持有差距比淨價差距更大。",
          "但這是單日查價的結果：日立該價格為通路券後價，檔期結束後排序可能改變，不宜把單日價格當成長期結論。",
          "三台的功能取向也不同，數字之外可一併考慮：大金橫綱 Z 主打閃流放電空氣清淨，國際牌 VX 有 nanoeX 與濕度控制，日立尊榮內建雲端模組與凍結洗淨。保固年限、維修據點與安裝條件因品牌與通路而異，建議購買前一併確認。先用站上冷氣坪數計算器確認自家需要的 kW，再看[品牌特色與保固對照](/blog/ac-brand-comparison-taiwan)，到[型號庫 30 台冷氣總持有對照](/models#ac)看同級距其他機種的淨價與年耗電，最後以購買通路當日報價為準做決定。",
          "品牌先放一邊，大小算對、淨價攤開，答案通常自己浮出來。",
        ],
        callout: {
          type: "note",
          title: "查價日與口徑",
          text: "售價為 2026-12-14 型號庫查價（含標準安裝，日立為券後價），各通路報價不同，實際以購買通路報價為準；年電費為登錄年耗電 × 4.5 元/度估算；補助購買與舊機回收至 2026-12-31、申請期限與資格以主管機關公告為準。",
        },
      },
    ],  },
  {
    slug: "tv-75-inch-delivery-elevator-stairs-door-guide",
    image: "/images/articles/tv-75-inch-delivery-elevator-stairs-door-guide.webp",
    imageAlt: "兩位搬運人員抬著大型電視紙箱進家門，背景有電梯與樓梯的插畫",
    title: "75 吋電視搬得進家嗎？下單前先量電梯、樓梯轉角與大門這 3 關",
    description:
      "75 吋電視本體約 167 公分寬，但搬運時過的是紙箱：寬約 179–182 公分、高約 108–116 公分。下單前先拿官方包裝尺寸，量電梯車廂對角、樓梯轉角平台與大門淨高，送到門口才發現進不去最麻煩。",
    category: "tv",
    keywords: [
      "75吋電視搬運",
      "75吋電視電梯進得去嗎",
      "電視紙箱尺寸",
      "電視搬運樓梯轉角",
      "大電視送貨門寬",
    ],
    publishedAt: "2026-12-16",
    readingMinutes: 5,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "要量的是紙箱不是電視：75 吋機型官方包裝例寬約 179–182 公分、高約 108–116 公分、厚約 16–20 公分，各型號不同，下單前查你那台的規格表。",
      "電梯先看兩件事：電梯門淨高要高於紙箱高度，車廂地板對角線要長於紙箱長邊；對角夠長只是幾何上限，門的位置與進出轉向還會再吃掉空間。",
      "樓梯與大門卡住的通常不是直線段，是轉角：平台深度、走道對面能不能退、門開到定位後剩多少淨寬，都要量。",
      "量完把數字先給賣家或配送單位確認，並問清進不去時的處理方式與費用由誰負擔，寫在訂單備註裡，不要等送到現場再談。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Sony BRAVIA 7 II（XR70M2 系列）官方規格頁與 Samsung QN70F 系列尺寸規格表（包裝尺寸）；對角線為幾何換算",
      lastVerified: "2026-12-16",
      note: "包裝尺寸為兩款 75 吋機型的官方規格例，其他型號請以該型號規格表的包裝尺寸為準；搬運判斷為依尺寸所作的幾何推論，實際能否通過以配送單位現場評估為準。",
    },
    sections: [
      {
        heading: "先量紙箱，不是量電視",
        body: [
          "75 吋電視的機身寬約 167 公分，很多人量完客廳牆面就下單，忘了送貨那天要過電梯與大門的是紙箱。紙箱比機身再大一圈：以官方規格為例，Sony BRAVIA 7 II 75 型包裝約 179.0×116.1×19.6 公分，Samsung QN70F 75 吋包裝約 181.5×108.0×16.4 公分。也就是說，搬運路線要容得下的，是一塊長約 180 公分、高約 110 公分、厚不到 20 公分的薄板。",
          "這塊薄板的形狀決定了量法：它薄，所以過門時是「一端先進、長邊順著走的方向」，門寬通常不是問題，門高與轉向空間才是；它長，所以電梯車廂與樓梯平台要看對角與轉角，不是只看一邊的長度。先到你想買的那台的官方規格頁，把包裝尺寸三個數字抄下來，下面的量測都用這三個數字對照，不要用「75 吋大概多大」去猜。",
        ],
        table: {
          headers: ["官方規格例（75 吋）", "包裝寬（長邊）", "包裝高", "包裝厚", "長邊×高對角線（換算）"],
          rows: [
            ["Sony BRAVIA 7 II 75 型", "約 179.0 公分", "約 116.1 公分", "約 19.6 公分", "約 213 公分"],
            ["Samsung QN70F 75 吋", "約 181.5 公分", "約 108.0 公分", "約 16.4 公分", "約 211 公分"],
          ],
        },
      },
      {
        heading: "第一關電梯：門高與車廂對角",
        body: [
          "電梯量兩個地方。第一是電梯門的淨高與淨寬：門全開時實際能過的高度，要高於紙箱高度（例約 108–116 公分），這關多數電梯都過得了，但老式小電梯要實量，不要用目測。第二是車廂內部：紙箱長邊約 180 公分，車廂任何一邊通常都短於這個長度，所以要斜放，用地板對角線容納長邊。算法是對角線等於寬與深平方和的平方根：舉例來說，車廂內寬 140 公分、深 140 公分，對角線約 198 公分，長邊 180 公分在幾何上放得下；寬 150、深 130 公分，對角線約 199 公分，同樣放得下。",
          "但對角線夠長不等於一定進得去，這是推論時最容易高估的地方：紙箱不是一條線，它有約 110 公分的高度與近 20 公分的厚度，斜放時還要從門口轉進車廂，門的位置在正中間還是靠邊、門外走道能不能讓紙箱先退後再轉，都會影響。量測時把車廂內寬、內深、門淨寬、門淨高四個數字都記下來，再看門外走道的寬度；數字接近邊界時，先把這四個數字給配送單位判斷，不要自己用對角線公式宣布沒問題。",
        ],
        callout: {
          type: "warning",
          title: "對角線夠長，不等於進得去",
          text: "對角線是幾何上限，實際還要扣掉紙箱厚度、搬運人員的手位與進出轉向的空間。算出來只多幾公分餘裕時，視同邊界案例，先請配送單位確認再下單。",
        },
      },
      {
        heading: "第二、三關：樓梯轉角與大門",
        body: [
          "沒有電梯或電梯放不下時走樓梯，卡住的幾乎都是轉角平台，不是直線段。量法是看平台的寬與深：紙箱長約 180 公分，在平台上要完成一次轉向，平台越淺、樓梯越窄，轉向時紙箱兩端越容易頂到牆與扶手。把每一層平台的寬、深與樓梯淨寬量下來（扶手凸出的地方要扣掉），再注意轉角上方有沒有樑或天花板壓低高度——紙箱高約 110 公分，抬高轉向時需要的淨高比平放時多，這是現場最常被忽略的一項（搬運推論，實際依現場為準）。",
          "大門這一關量淨寬與淨高：門打開到定位後，門片本身與門框會吃掉一部分寬度，要量的是實際能過的開口，不是門片的標示尺寸。紙箱以一端先進的方式過門，門寬要容得下紙箱厚度加搬運人員的手位，門高要高於紙箱高度；更關鍵的是門外走道與門內玄關的轉向空間——門正對牆壁、走道很窄的格局，紙箱在門口轉不過來，跟門本身寬不寬無關。進家門之後到客廳的每一個轉彎（走廊、房門、玄關櫃）用同一套量法走一遍，不要只量大門就收工。",
        ],
      },
      {
        heading: "量完之後：先確認，再下單",
        body: [
          "量測數字整理成一張小表：紙箱三邊、電梯門淨寬淨高與車廂內寬內深（或樓梯平台寬深與淨寬）、大門淨寬淨高、門外走道寬。下單前把這張表給賣家或配送單位，請對方確認能不能送進屋內；如果需要樓梯搬運、吊車或其他特殊方式，先問清費用怎麼算、由誰負擔，並寫進訂單備註。各通路與配送單位的收費方式不同，本文不列金額，實際以購買通路報價為準，購買前先確認包含項目與自費計算方式。客廳那一端還沒量的，[55 換 75 客廳先量 3 處](/blog/tv-upgrade-55-to-75-measurements)，眼距、牆寬與中心高度一次量好。",
          "如果量完發現邊界很緊，還有三個退路：一是改選包裝較小的型號（同吋數不同型號的紙箱尺寸有差，先比規格表）；二是降一級尺寸，65 吋紙箱長邊明顯短一截，電梯與轉角的壓力小很多；三是請配送單位先場勘再決定，不要賭送到現場再說。有一件事不建議：為了進門在樓下先拆箱、裸機搬上樓——面板少了紙箱保護，搬運碰撞的風險與驗收爭議都會變大（推論），真要這樣做，先跟賣家確認保固與驗收責任怎麼算，白紙黑字講好再拆。尺寸還在猶豫的，先用[距離吋數試算](/tools/tv-distance)工具確認沙發距離對應的吋數，再回頭量搬運路線；搬進來之後怎麼放，[壁掛承重先查牆](/blog/tv-wall-mount-vs-tv-stand-cabinet-guide)，放電視櫃也要做防傾倒固定。",
        ],
        callout: {
          type: "tip",
          title: "用捲尺先走一遍路線",
          text: "拿捲尺拉出紙箱長邊的長度（約 180 公分），沿著大樓門口、電梯、走道、大門到客廳實際走一遍，在每個轉角試著轉向。走不順的地方，就是送貨當天會卡住的地方。",
        },
      },
    ],
  },
  {
    slug: "split-vs-window-ac-guide",
    image: "/images/articles/split-vs-window-ac-guide.webp",
    imageAlt: "臥室裡同時有壁掛分離式冷氣與窗型冷氣的插畫，兩種形式並排對照",
    title: "分離式 vs 窗型冷氣怎麼選？先看你家有沒有窗型孔",
    description:
      "先講結論：家裡有現成的窗型孔、房間小、預算想壓低，窗型還是合理的選擇；沒有窗型孔、怕吵、打算住很多年，分離式通常比較適合。兩種 1 級都能領補助和退稅，差別主要在安裝、噪音和入手價，電費差距比想像中小。",
    category: "air-conditioner",
    keywords: [
      "分離式 vs 窗型",
      "窗型冷氣推薦",
      "窗型冷氣缺點",
      "分離式冷氣窗型差別",
      "窗型冷氣補助",
      "租屋冷氣怎麼選",
    ],
    publishedAt: "2026-12-16",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "先看你家有沒有現成的窗型孔（牆上或窗邊預留給窗型冷氣的洞）：有孔、房間在 5 坪以內、預算優先，窗型裝得快也便宜；沒孔又不想開孔，就選分離式。",
      "省電分數（CSPF，數字越大越省電）分離式通常高一截，但換算成電費差距不大：以同品牌為例，窗型 2.2kW 一年約用 559 度，分離式 2.8kW 約 532 度，每月電費差約 10 元上下。",
      "噪音是窗型比較吃虧的地方：壓縮機（冷氣裡最吵的零件）就在窗邊、離床近，淺眠的人先想清楚；分離式壓縮機在室外，室內只剩風聲。",
      `補助兩種都能領：買 1 級、舊機回收，汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元加貨物稅退稅，購買與回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成。`,
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署能源效率分級標示管理系統（國際牌 CW-R22HA2 登錄：2.2kW、CSPF 4.68、年耗電 559 度、1 級）；分離式 CS-K28FA2 為通路規格標示（2.8kW、CSPF 6.26、年耗電 532 度）；安裝行情讀站內 AC_INSTALL_FEES；售價為 2026-12-16 通路查價例",
      lastVerified: "2026-12-16",
      note: "價格為單一通路查價例、品牌不同，各通路報價不同，實際以購買通路報價為準；噪音感受因人與安裝位置而異，本文不列未查證的分貝數字。",
    },
    sections: [
      {
        heading: "先講結論：有沒有窗型孔，決定一半",
        body: [
          "有現成的窗型孔、房間在 5 坪以內、預算想壓低，窗型裝得快也便宜；沒孔又不想開孔、怕吵、打算住很多年，分離式通常比較適合。兩種 1 級都能領補助，差別主要在安裝、噪音和入手價，電費差距比想像中小。",
          "分離式和窗型差在哪，一句話：分離式是室內一台、室外一台，中間用銅管連起來；窗型是整台塞進牆上或窗邊的洞裡，冷氣和壓縮機（冷氣裡最吵的零件）都在同一台。2026 年還有人該買窗型嗎？有，而且條件很明確：你家已經有現成的窗型孔（牆上或窗邊預留給窗型冷氣的洞）、房間不大、想把預算壓低，窗型裝起來最省事，舊機抽出來、新機塞進去，一次施工就結束。",
          "反過來，沒有窗型孔、又不想為了冷氣在牆上開一個大洞，那就選分離式：室內機掛牆上，室外機放陽台或外牆，銅管走明管或穿一個小孔就好。打算在這間房住很多年、睡眠怕吵的人，也通常會選分離式。先用站上的冷氣計算器算出房間需要多大的冷氣（kW 是冷氣大小的單位，數字越大吹的坪數越多），再回來看形式，順序不要顛倒。",
        ],
      },
      {
        heading: "省電差多少？分數差一截，電費差一點點",
        body: [
          "看省電先看 CSPF（冷氣省電程度的分數，數字越大越省電）。以同一個品牌為例：國際牌窗型 CW-R22HA2 是 2.2kW（約吹 3 坪），能源署登錄 CSPF 4.68、一年用電 559 度、能源效率 1 級；同品牌分離式 CS-K28FA2 是 2.8kW（約吹 4 坪），通路規格標示 CSPF 6.26、一年用電 532 度。分離式大一級，一年用電還少 27 度，換算每月電費大約少 10 元上下（以每度 4.5 元估算）。",
          "所以電費不是兩種形式的主要差距，買價才是。查價例（2026-12-16，單一通路、品牌不同，只能粗看）：2.2kW 變頻窗型含基本安裝約 19,450–20,800 元，同大小分離式含標準安裝約 28,100 元。各通路報價不同，實際以購買通路報價為準；比價時記得把安裝包含什麼一起問，不要只比機器價。",
        ],
        table: {
          headers: ["比較項目", "窗型", "分離式"],
          rows: [
            ["安裝方式", "整台塞進窗型孔或窗邊", "室內機掛牆＋室外機放陽台或外牆，銅管連接"],
            ["需要什麼條件", "要有現成窗型孔，或願意開孔", "室外機要有地方放，銅管路線要能走"],
            ["省電分數例", "CSPF 4.68（2.2kW，能源署登錄）", "CSPF 6.26（2.8kW，通路規格標示）"],
            ["一年用電例", "559 度", "532 度"],
            ["噪音", "壓縮機在窗邊，離人近，通常較吵", "壓縮機在室外，室內主要是風聲"],
            ["入手價例", "約 19,450–20,800 元（含基本安裝）", "約 28,100 元（含標準安裝）"],
            ["安裝加價", "施工單純，加價項目少", "銅管超長、鐵架、洗洞都可能加價"],
          ],
        },
      },
      {
        heading: "噪音和安裝：窗型省事，分離式安靜",
        body: [
          "噪音是窗型比較吃虧的一點。窗型的壓縮機就在窗邊那一台裡面，離床通常只有幾步路；分離式的壓縮機在室外，室內機只剩送風的聲音。實際吵不吵還看機型、風速和安裝穩不穩，本文不列沒查證的分貝數字；淺眠的人，建議到賣場聽同形式機種的運轉聲，或直接把預算留給分離式。",
          `安裝加價剛好相反：窗型施工單純，多半是定位、固定、封邊，加價項目少；分離式要拉銅管、放室外機，超出標準安裝的部分就開始算錢——站內行情例如銅管超出 5 米約每米 300–500 元、室外機鐵架約 1,000–3,500 元、牆壁洗洞（在鋼筋水泥牆鑽孔讓管線過）約 800–1,500 元（${AC_INSTALL_FEES.pendingRetailNote}）。買分離式前先用站上的安裝加價預判器估一遍，心裡有底再下單。`,
        ],
      },
      {
        heading: "誰適合哪一種？對照你的情況",
        body: [
          "適合窗型的情況：老公寓或租屋已有窗型孔、房東不希望牆面多打孔；房間在 5 坪以內的小房間或套房；預算想壓低、住的時間不長；冬天想用同一台吹暖氣（選冷暖型號，兩種形式都有）。站上品牌庫裡有 6 家品牌還在賣窗型系列（國際牌、日立、禾聯、東元、聲寶、三洋），規格和保固可以在品牌庫頁對照，不用只看一家。",
          "適合分離式的情況：沒有窗型孔、也不想開大洞；客廳或大房間需要大冷房能力；睡眠怕吵；打算住很多年，想把電費和舒適度一起顧。還有一種情況兩邊都不用糾結：房間西曬或頂樓，先把大小算對（西曬、頂樓要加大），形式是第二順位——大小買錯，兩種形式都不涼。分離式先[分離式安裝加價先估](/tools/ac-install-cost-estimator)，再到[型號庫分離式清單與淨價](/models#ac)挑機。",
        ],
        callout: {
          type: "tip",
          title: "下單前量兩個尺寸",
          text: "選窗型：量窗型孔的寬和高，跟想買型號的安裝尺寸對照，差太多要先問賣家能不能封板調整。選分離式：量室外機要放的位置夠不夠大、銅管大概要拉幾米，超過 5 米的部分先估進預算。",
        },
      },
      {
        heading: `補助退稅：兩種都能領，記得 ${SCRAP_SUBSIDY.purchaseDeadline} 期限`,
        body: [
          `形式不影響補助資格，看的是能源效率級數：買 1 級冷氣、舊機回收並拿到廢四機回收聯單第三聯，汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元；貨物稅退稅另外算，未滿 ${TAX_REFUND.ac.thresholdKw}kW 退 ${formatTwd(TAX_REFUND.ac.lowAmount)} 元、${TAX_REFUND.ac.thresholdKw}kW 以上退 ${formatTwd(TAX_REFUND.ac.highAmount)} 元，不用舊機也能領。窗型小台多半落在未滿 ${TAX_REFUND.ac.thresholdKw}kW 這一級，兩筆合計最高 ${formatTwd(SCRAP_SUBSIDY.amount + TAX_REFUND.ac.lowAmount)} 元。`,
          `時間要注意：補助的購買與舊機回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，申請到 ${SCRAP_SUBSIDY.applyDeadline}，經費用完可能提前截止，不保證一定領得到。申請步驟和文件清單，站上有「補助怎麼領、剩幾天」專頁（/subsidy-2026）整理好了，買之前先看一遍，發票和聯單留對，錢才領得回來。`,
          "有孔用窗型、沒孔用分離式——先看你家牆上那個洞，答案就出來一半。[補助只給 1 級，期限到 12/31](/subsidy-2026)，買機與回收日期先排好。",
        ],
      },
    ],  },
  {
    slug: "heater-buying-guide",
    image: "/images/articles/heater-buying-guide.webp",
    imageAlt: "冬日客廳裡葉片式電暖器與陶瓷暖風機旁，貓在地毯上睡覺的插畫",
    title: "電暖器怎麼選：幾坪要幾瓦、陶瓷葉片碳素差在哪、一晚電費多少",
    description:
      "電暖器先分清楚你要暖整間房、還是暖人就好。暖整間看葉片式和對流式，瓦數抓坪數 × 100–150W（本站假設，台灣沒有官方公式）；暖人就好，陶瓷和碳素靠近照就夠。文末附 8 台對照與 5 年總花費，電暖器沒有補助也沒有退稅。",
    category: "heater",
    keywords: [
      "電暖器推薦",
      "電暖器坪數",
      "電暖器瓦數",
      "葉片式電暖器",
      "陶瓷電暖器",
      "碳素電暖器",
      "浴室電暖器",
      "電暖器電費",
    ],
    publishedAt: "2026-12-16",
    readingMinutes: 6,
    takeaways: [
      "台灣官方沒有公布「電暖器每坪要幾瓦」的公式。本站假設建議瓦數＝坪數 × 100–150W：5 坪約 500–750W、8 坪約 800–1,200W、10 坪約 1,000–1,500W。隔熱差、挑高、開放空間取上限。",
      "先分暖整間還是暖人：葉片式（油汀）和對流式靠空氣循環暖整間；陶瓷出熱風、碳素和鹵素用紅外線照人，都是暖人不是暖整間，坪數公式主要適用前兩者。",
      "電費看瓦數和開多久，跟種類沒有直接關係：1500W 開滿一晚 8 小時約 12 度電、54 元（每度 4.5 元估算），恆溫降載後實際較低。電暖器沒有補助也沒有退稅，預算不要把補助算進去。",
      "安全先看：買有商品檢驗標識的、確認傾倒斷電和過熱保護；與可燃物保持 1 公尺以上、不用延長線插獨立插座；放浴室要挑有防水等級標示的，沒標的不要放。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部標準檢驗局電暖器應施檢驗與選購指南（類型特性、檢驗標識）；內政部消防署電暖器使用提醒（與可燃物保持 1 公尺以上）；台電用電安全「2 不 1 要」與循環扇建議；補助與退稅範圍（經濟部住宅家電汰舊換新補助只涵蓋冷氣與冰箱、貨物稅條例第 11-1 條只列冰箱、冷暖氣機與除濕機）；8 台規格與售價為 2026-12-16 各通路商品頁查價",
      lastVerified: "2026-12-16",
      note: "每坪 100–150W 為本站假設（民間常見抓法＋品牌標示坪數反推約 115–167W/坪），台灣官方無此公式；冬季電費以最高瓦數開滿、每日 8 小時、冬季 90 天、4.5 元/度估算，為本站假設與開滿上限。廠商未標示適用坪數的機種，型號頁皆已註明，不推算成廠商標示。",
    },
    relatedToolSlug: "heater-calculator",
    sections: [
      {
        heading: "幾坪要幾瓦：先講清楚，這是本站假設",
        body: [
          "先把話講在前面：台灣官方沒有公布「電暖器每坪需要幾瓦」的標準公式，標準檢驗局、台電、能源署都查不到這條。站上的[幾坪要幾瓦試算](/tools/heater-calculator)用的是本站假設——建議瓦數＝坪數 × 100–150W，一般房間抓這個範圍，隔熱差、挑高、開放式空間取上限或再加大。這個範圍不是隨便抓的：民間選購整理常見 100–150W/坪，品牌官網標示的適用坪數反推也落在附近，例如 1500W 葉片式廠商標約 3–11 坪，換算約 136W/坪。兩邊互相印證，所以用區間呈現，不假裝有一個精確答案。",
          "實際抓法：5 坪約 500–750W、8 坪約 800–1,200W、10 坪約 1,000–1,500W。坪數指房間實際能用的面積，不是權狀坪數，開放式客餐廳要合併算。還有一個上限要知道：110V 市售機種最高多為 1500W，超過約 10–11 坪，單台暖不滿整間，這時候考慮兩台分區放、220V 機種，或冷暖空調。原廠標的適用坪數上限是最大值、不是舒適值，買之前回到瓦數對照你的坪數，不要只看坪數標示。",
        ],
      },
      {
        heading: "陶瓷、葉片、碳素差在哪：先分暖整間還是暖人",
        body: [
          "類型選錯，瓦數買再大也沒用。葉片式（油汀）加熱葉片裡密封的油，靠空氣自然對流讓整間慢慢均溫：安靜、不吹風，適合大坪數整晚開；缺點是升溫慢，約 10–20 分鐘才感覺暖，機身也重，房門沒關效果打折。對流式是電熱管加金屬鰭片，冷空氣下方進、熱空氣上方出，一樣靠自然對流暖整間、不用風扇，機身比葉片式薄，防潑水的浴室機種多屬這類。這兩種才是坪數公式適用的對象。",
          "陶瓷式（PTC）是陶瓷發熱體加風扇吹出熱風，開機馬上有感、輕巧好搬，但出風口小、要靠近才有感，適合 3–4 坪小空間或暖腳邊。鹵素、碳素是紅外線燈管，直接照在人身上，暖的範圍介於前兩者之間，適合中小坪數短時間用；注意不能近距離照射，鹵素會發亮可能影響睡眠。遠紅外線多半是碳素或電膜式的行銷說法，不用另外找一類。簡單分：整間都要暖、睡覺也開著，看葉片和對流；坐在書桌或沙發旁照到人就好，看陶瓷和碳素，瓦數看距離不看坪數。",
        ],
        table: {
          headers: ["類型", "怎麼暖", "適合", "要注意"],
          rows: [
            ["葉片式（油汀）", "加熱密封油、自然對流均溫", "大坪數、整晚開", "升溫慢 10–20 分鐘、機身重"],
            ["對流式", "電熱管加鰭片、自然對流", "暖整間、浴室（防潑水機種）", "上下方不要遮擋對流空間"],
            ["陶瓷式（PTC）", "風扇吹出熱風", "小空間、暖腳邊、短時間", "要靠近才有感，不暖整間"],
            ["鹵素／碳素", "紅外線照人", "久坐照人取暖", "不能近照；鹵素發亮影響睡眠"],
          ],
        },
      },
      {
        heading: "一晚電費多少：看瓦數和時間，不看種類",
        body: [
          "電費算法很直接：度數＝瓦數 × 使用小時 ÷ 1000，再乘每度電價。站上用每度 4.5 元估算：1500W 開滿 1 小時是 1.5 度、約 6.8 元，一晚 8 小時約 12 度、54 元；1000W 一晚約 36 元；800W 一晚約 29 元。這些都是開滿的上限——有恆溫控制的機種到溫會自己降載或斷電，實際耗電通常低於上限，開低段也一樣。電費跟種類沒有直接關係，差別只在恆溫降載做得好不好。台電的建議是搭配循環扇讓熱空氣循環加速暖房、不用就關掉；官方沒有公布電暖器溫度設定幾度最省的數字，民間說法不要當官方建議。",
          "最後提醒錢的部分：電暖器不在住宅家電汰舊換新補助範圍（該補助只涵蓋 1 級冷氣與冰箱），也不在貨物稅退稅範圍（貨物稅條例第 11-1 條只列冰箱、冷暖氣機與除濕機）。冷暖空調有退稅、電暖器沒有，預算不要把補助算進去。家裡已有冷暖機的，先看[電暖器 vs 冷暖冷氣開多久划算](/blog/heater-vs-heat-pump-ac-winter-cost)，再決定要不要多買一台。下表是站上 8 台型號庫的對照，5 年總持有成本＝售價＋5 年冬季電費（最高瓦數開滿、每日 8 小時、冬季 90 天、4.5 元/度，本站假設），售價為 2026-12-16 查價，含券後價與促銷價，各通路報價不同，實際以購買通路報價為準；逐台查價通路與條件見型號頁。",
        ],
        table: {
          headers: ["型號", "類型", "最高瓦數", "售價", "5 年總持有成本"],
          rows: [
            ["聲寶 HX-FR12P", "陶瓷式", "1200W", "$1,475（券後價）", "約 $20,915"],
            ["奇美 HT-CRZ188", "陶瓷式（冷暖兩用）", "1300W", "$1,473（券後價）", "約 $22,533"],
            ["禾聯 HCH-10AH011", "對流式 IP24", "1000W", "$2,490（券後價）", "約 $18,690"],
            ["北方 CF1-11", "葉片式 11 片", "1500W", "$4,280", "約 $28,580"],
            ["禾聯 HOH-15CRB6Y", "葉片式 11 片", "1500W", "$3,990（促銷價）", "約 $28,290"],
            ["東元 XYFYN1405", "鹵素式", "800W", "$2,050", "約 $15,010"],
            ["聲寶 HX-FH14C", "碳素式", "800W", "$2,488（促銷價）", "約 $15,448"],
            ["Dyson HF1 AM15", "涼暖風扇", "1200W", "$15,900", "約 $35,340"],
          ],
        },
        callout: {
          type: "note",
          title: "5 年總持有成本口徑",
          text: "售價＋5 年冬季電費（最高瓦數開滿 × 每日 8 小時 × 冬季 90 天 × 4.5 元/度，本站假設）。恆溫降載、開低段或冬天開的天數較少，實際電費都會比這個上限低；售價為 2026-12-16 各通路查價，實際以購買通路報價為準。",
        },
      },
      {
        heading: "安全先看這幾件，再比價格",
        body: [
          "電暖器已列入標準檢驗局應施檢驗範圍，合法販售要貼商品檢驗標識，買之前先確認有這個標識；再逐台確認有沒有傾倒斷電和過熱保護，低價機種有時會省略，站上 8 台型號頁都標了商品頁寫的安全功能與檢驗字號。擺放原則：運轉時與可燃物保持 1 公尺以上，不要拿來烘衣物或棉被，這是消防署的提醒；對流式上下方不要遮擋，讓空氣能循環。家裡那台放了一年的，[冷氣團來之前先查 5 件事](/blog/heater-safety-check-before-cold-wave-guide)再開機。",
          "用電照台電「2 不 1 要」：不用延長線、不與其他高功率電器共用插座、要用獨立插座。電流算法是瓦數除以電壓，1500W 用 110V 約 13.6A，已經接近一般插座 15A 的容許值，同一個迴路不要再插其他大功率電器。放浴室要挑有防水等級標示的機種（市售多為 IP24，第二位數 4 是防各方向水花噴濺，不等於可沖水），壁掛 1.8 公尺以上，不要裝在淋浴或浴缸碰得到的地方；沒標防水等級的，不要放浴室。先用計算器算出建議瓦數和情境，再回[8 台電暖器型號清單](/models#heater)對規格、安全功能與 5 年總花費。",
        ],
      },
    ],
  },
  {
    slug: "refrigerator-year-end-clearance-display-stock-guide",
    image: "/images/articles/refrigerator-year-end-clearance-display-stock-guide.webp",
    imageAlt: "賣場裡一位客人拿放大鏡查看冰箱門內側標籤，旁邊放著未拆箱冰箱與紙箱的插畫",
    title: "年終清倉冰箱怎麼看：製造年份、展示機與庫存機分辨",
    description:
      "年終清倉的冰箱便宜有便宜的理由，先分清楚是展示機、庫存機還是正常新機。製造年份依法要標在機身上，冰箱多半貼在內側；保固從哪天起算看保證書寫的起算方法，不要只聽口頭說。最後再確認能效級數，1 級才有汰舊換新補助，發票日期與舊機回收都要趕在期限前。",
    category: "refrigerator",
    keywords: [
      "冰箱清倉",
      "展示機冰箱",
      "庫存機冰箱",
      "冰箱製造年份",
      "冰箱保固起算",
      "年終買冰箱",
      "冰箱補助",
    ],
    publishedAt: "2026-12-18",
    readingMinutes: 5,
    takeaways: [
      "先問清楚是哪一種：展示機是擺在賣場給人看、可能插電運轉過的機器；庫存機是沒賣掉放在倉庫的舊型號或舊年份機器；兩者都不是「有問題」，但檢查的重點完全不同。",
      "製造年份不用猜：依「電器及電子商品標示基準」，製造年份與製造號碼要標在商品本體、正常使用時看得到的地方，冰箱的機體標示貼紙有些貼在內側。打開門找貼紙，年份、型號、製造號碼一次對完。",
      "保固起算不要只聽口頭：消費者保護法第 25 條規定，保證書應載明保證期間及其起算方法、製造號碼與交易日期。展示機、庫存機更要請店家把起算日寫在保證書或訂單上。",
      `便宜之外別漏了補助：1 級能效冰箱汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，發票日期與舊機回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成、申請到 ${SCRAP_SUBSIDY.applyDeadline}，經費用罄可能提前結束，不保證領得到；清倉舊型號若不是 1 級，這筆就沒有。`,
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部「電器及電子商品標示基準」（製造年份及製造號碼應於商品本體標示、位置為正常安裝後使用時可隨時檢視處）；行政院消費者保護會（消費者保護法第 25 條保證書應載明事項）；經濟部能源署住宅家電汰舊換新節能補助專屬網站與申請問與答（製造號碼查詢位置、補助金額與期限）；財政部節能電器退還減徵貨物稅（冰箱退稅級距與申請期限）",
      lastVerified: "2026-12-18",
      note: "展示機與庫存機的檢查清單為本站整理的查證方法，各通路對展示機、庫存機的定義與保固條件不同，實際以購買通路與品牌保證書載明內容為準；本文不編造清倉折扣與價格。",
    },
    relatedToolSlug: "refrigerator-calculator",
    sections: [
      {
        heading: "先分清楚：展示機、庫存機、正常新機差在哪",
        body: [
          "年終賣場掛「清倉」兩個字，底下其實混著三種完全不同的機器。正常新機是當季型號、倉庫出貨、未拆封；庫存機是前一兩代型號或較早年份生產、一直沒賣掉放在倉庫的機器，通常未拆封、沒插過電；展示機是擺在賣場地板上給客人開門看的那一台，可能插電運轉了好幾個月，也被無數人開關過門。這三種都能買，差別在你要檢查什麼、價格該反映什麼。",
          "問的時候直接問，不要用猜的：「這台是展示機還是倉庫出貨？製造年份是哪一年？保固從哪一天起算？」店員答得清楚、願意寫在訂單上，就是好訊號；只說「都是全新啦」卻不肯講年份和起算日的，先停下來查證再決定。各通路對「展示機」「福利品」「庫存機」的定義本來就不一致，所以名稱不重要，寫下來的條件才重要。",
        ],
        table: {
          headers: ["種類", "狀態", "最該檢查", "價格該反映"],
          rows: [
            ["正常新機", "當季型號、未拆封", "型號、能效級數、尺寸", "一般行情"],
            ["庫存機", "舊型號或舊年份、通常未拆封", "製造年份、能效級數、零件供應", "年份與型號落差"],
            ["展示機", "賣場陳列、可能插電運轉過", "外觀、門封條、運轉狀況、配件齊全", "使用痕跡與保固條件"],
          ],
        },
      },
      {
        heading: "製造年份怎麼查：打開門看機體標示貼紙",
        body: [
          "製造年份不是商業機密，依法本來就要標。經濟部「電器及電子商品標示基準」規定，電器商品應標示製造年份及製造號碼，而且要標在商品本體、正常安裝後使用時隨時看得到的位置。冰箱的機體標示貼紙有些貼在機體內側，能源署的補助申請問與答也是這樣寫的：製造號碼可以看保證書或保固卡、家電機體標示貼紙（有些冰箱貼在內側），部分品牌說明書內側還會另貼機號條碼。",
          "實際做法：打開冷藏室門，找內側壁或門框附近的標示貼紙，把型號、製造年份、製造號碼拍下來，再對三件事——跟賣場標價牌上的型號一不一致、跟保證書上的製造號碼一不一致、年份跟店員說的一不一致。三處對得起來，這台機器的身分就清楚了。製造號碼裡的編碼規則各品牌不同，不要自己上網套公式猜月份；想確認到月，拿製造號碼問品牌客服最準。年份本身不是原罪，重點是價格有沒有反映年份、保固有沒有從你買的那天算起。",
        ],
        callout: {
          type: "tip",
          title: "拍照留底的 3 張",
          text: "機體標示貼紙（型號、年份、製造號碼）、能源效率分級標示貼紙（級數與型號）、保證書或訂單上的保固起算日。下單前拍好，之後申請補助、退稅或維修都用得到，也避免送來的機器跟看的不一樣。",
        },
      },
      {
        heading: "展示機多查這幾處，庫存機多問這幾句",
        body: [
          "展示機的檢查重點在「被用過的痕跡」。外觀先看門面、側板與把手有沒有刮痕凹痕，燈光下斜著看比較明顯；門封條（門邊那圈橡膠）整圈摸一遍，看有沒有變形、裂開或沾黏，關門時是否整圈貼合；內部層架、抽屜、製冰盒、說明書與配件是否齊全。插電中的展示機可以聽壓縮機運轉聲是否平穩、摸機身側面是否異常發熱——這些是本站整理的現場查證方法，不是保證沒問題的檢測，聽到異音或看到結霜異常就直接換一台，不要用便宜說服自己。",
          "庫存機沒被用過，風險在「放了多久、型號多舊」。除了製造年份，再問三句：這個型號還在不在品牌現行型錄裡、之後維修零件供不供應得到、能效是第幾級。舊型號能效級數可能不如新款，這不只是電費問題，還直接影響補助資格——下一節講。還有一個實務點：庫存機在倉庫放久了，送到家開機後先讓它靜置、照說明書指示再插電，門封條如果被壓變形，先關門壓合一段時間觀察，貼不合就趁鑑賞或安裝當下反映，不要拖。",
        ],
      },
      {
        heading: "保固起算與補助：便宜之外，兩筆錢別漏算",
        body: [
          "保固是展示機和庫存機最容易吵架的地方，先講法源：消費者保護法第 25 條規定，企業經營者保證商品品質時應主動出具書面保證書，保證書應載明商品名稱、製造號碼、保證內容、保證期間及其起算方法、製造商與經銷商名稱地址、交易日期。換句話說，「保固從哪天起算」本來就該白紙黑字寫在保證書上。買展示機或庫存機時，請店家在保證書或訂單註明起算日與保固範圍（全機、壓縮機是否分開算），口頭說「一樣保固」不算數，寫下來才算。",
          `最後把補助算進總價再比。買 1 級能效冰箱、舊機回收拿到廢四機回收聯單第三聯，住宅家電汰舊換新補助每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元；發票日期與舊機回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，申請到 ${SCRAP_SUBSIDY.applyDeadline}，經費用罄可能提前結束，不保證一定領得到。貨物稅退稅另外算：1 級或 2 級冰箱依容量級距退 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 至 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元，發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請。清倉機如果不是 1 級，${formatTwd(SCRAP_SUBSIDY.amount)} 元補助就沒有，便宜的幅度要大過這筆才划算；是 1 級的話，確認發票品名寫完整型號、舊機回收排得進期限內。先用冰箱容量計算器定好容量，再拿這篇的清單去現場逐項對，年終清倉才撿得到便宜、不撿到麻煩。[清倉便宜要超過補助 3,000 才划算](/subsidy-2026)，時機判斷看[尾牙獎金趕補助還是等清倉](/blog/year-end-bonus-appliance-subsidy-vs-clearance-guide)，比價基準用[冰箱型號淨價對照](/models#fridge)。`,
        ],
      },
    ],
  },
  {
    slug: "front-load-washer-door-gasket-mold-winter-guide",
    image: "/images/articles/front-load-washer-door-gasket-mold-winter-guide.webp",
    imageAlt: "冬天陽台上滾筒洗衣機機門敞開通風，旁邊放著擦拭用的毛巾與一籃厚毛衣的插畫",
    title: "滾筒洗衣機冬天門圈發霉：洗完這 3 個動作差很多",
    description:
      "滾筒洗衣機門圈（門邊那圈橡膠）有褶皺，洗完容易卡水、卡線屑，門一關就悶在裡面。品牌說明書的做法其實很簡單：洗完翻開褶皺擦乾、機門留縫通風、順手清掉線屑異物；已經有霉味，再照說明書跑筒槽清潔，不要拿酒精或強力清潔劑亂擦橡膠。",
    category: "washing-machine",
    keywords: [
      "滾筒洗衣機門圈發霉",
      "洗衣機門封條清潔",
      "洗衣機膠圈霉斑",
      "滾筒洗衣機保養",
      "洗衣機霉味",
      "筒槽清潔",
    ],
    publishedAt: "2026-12-19",
    readingMinutes: 4,
    takeaways: [
      "門圈發霉的源頭通常不是機器壞掉，而是褶皺裡卡了水和線屑：Panasonic 台灣滾筒洗衣乾衣機說明書就提醒，門襯周圍內側若有線屑、水滴或異物附著，要用擰乾的毛巾擦淨，以免阻塞漏水、發臭。",
      "洗完 3 個動作：衣物馬上拿出來、翻開門圈褶皺把積水擦乾、機門留縫通風到內部乾燥。LG 台灣官方保養說明也是同樣順序——筒槽清潔後用軟布擦機門與密封處，並保持門打開讓內部乾燥。",
      "擦門圈用擰乾的軟布就好，髒得比較嚴重時可沾一點廚房用中性洗劑；不要用酒精、稀釋劑、汽油這類溶劑擦機體與門襯，這是 Panasonic 說明書明寫的注意事項。",
      "已經有霉味，先照自家說明書跑一次筒槽清潔行程（空機、清潔劑放的位置依機型不同）；LG 建議每月至少清潔內槽一次。擦不掉、反覆長，或門圈已經破損漏水，就不要硬清，找品牌服務站檢查，必要時換門圈。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Panasonic 台灣滾筒式洗衣乾衣機使用說明書（門襯周圍內側線屑、水滴、異物以擰乾毛巾擦拭，污垢嚴重時可沾廚房用中性洗劑，不使用清潔劑、稀釋劑、汽油、酒精、煤油等；槽洗淨後進行排水過濾網保養）；LG 台灣官方洗衣機內槽清洗保養說明（建議每月至少清潔內槽一次、筒槽保養後以軟布擦拭機門與機門密封處、保持門打開乾燥內部）",
      lastVerified: "2026-12-19",
      note: "冬天厚衣物線屑較多、機門較常關著等季節因素為本站整理的生活情境推論；各品牌筒槽清潔行程名稱、清潔劑投入位置與保養頻率依自家機型說明書為準，本文不提供未經原廠說明的漂白水浸泡配方。",
    },
    relatedToolSlug: "washing-machine-calculator",
    sections: [
      {
        heading: "為什麼門圈是滾筒洗衣機最容易發霉的地方",
        body: [
          "先講清楚門圈是什麼：就是機門口那一圈灰色橡膠，學名常寫門封條、門襯或膠圈，作用是洗滌時把水封在筒內不漏出來。為了封得住水，它做成好幾層褶皺的形狀，問題也出在這裡——褶皺的凹槽會積水，洗完的水排不乾淨，又容易卡住毛巾、毛衣掉下來的線屑和頭髮。水加線屑悶在橡膠褶皺裡，就是霉斑和霉味的溫床。",
          "冬天會更明顯，這部分是本站的生活情境推論：冬天洗厚毛衣、毯子、毛巾的比例高，線屑量本來就多；陽台冷、風大，很多人洗完順手把機門關緊，濕氣就整晚悶在筒裡；如果洗衣間或陽台本身通風不好，內部乾燥更慢。換句話說，冬天不是橡膠突然變差，而是「卡得多、悶得久」兩個條件同時成立。好消息是，這兩件事都可以用洗完的習慣處理，不用先花錢。",
        ],
      },
      {
        heading: "洗完這 3 個動作：拿出來、擦乾、留縫通風",
        body: [
          "第一個動作，衣物洗完馬上拿出來，不要讓濕衣服在筒裡放半天。濕衣物留在密閉筒內，本身就是持續散發水氣的來源，也容易讓衣服沾上悶味；拿出來晾或烘，筒內才有機會開始乾燥。第二個動作，翻開門圈褶皺擦乾：用一條乾的或擰乾的軟布，沿著門圈整圈擦，特別是下緣凹槽，那裡積水最多；順手把卡住的線屑、頭髮、硬幣之類的異物清掉。Panasonic 說明書的說法是，門襯周圍內側有線屑、水滴或異物附著時，要以擰乾的毛巾擦拭乾淨，以免線屑阻塞而漏水、發臭——這一步就是在做這件事。",
          "第三個動作，機門留縫通風。擦完不要馬上把門關緊，讓機門半開或留一道縫，洗劑盒也可以拉開一點，讓筒內水氣散掉；等內部摸起來乾燥了，再把門關上也不遲。LG 台灣官方保養說明在筒槽清潔步驟的最後兩步，寫的正是用軟布擦拭機門與密封處、保持門打開以乾燥洗衣機內部，日常洗完比照辦理即可。家裡有小孩或寵物、擔心鑽進去的，留縫就好、不用全開，或在有人看顧的時段通風，乾燥後關門；重點是不要在還濕的時候就密封。過年前大掃除時，[過年前洗衣機槽洗淨順序](/blog/year-end-appliance-check-before-lunar-new-year)可以跟門圈一起做。",
        ],
        callout: {
          type: "tip",
          title: "擦門圈的布，固定一條就好",
          text: "在洗衣機旁固定放一條專用小毛巾，洗完順手擦門圈下緣和門玻璃，擦完把毛巾晾在機門把手或旁邊通風處。動作固定下來，比想起來才大掃除有效；毛巾本身也要常洗常換，不要用一條已經發霉的布去擦。",
        },
      },
      {
        heading: "已經有黑點和霉味：先這樣清，不要亂用清潔劑",
        body: [
          "門圈上已經出現黑點，先分輕重。輕微的髒污和剛冒出來的霉斑，用擰乾的軟布擦，污垢比較嚴重時，Panasonic 說明書允許沾一點廚房用的中性洗劑擦拭，再用擰乾的布把洗劑殘留擦掉、最後擦乾。要注意的是同一本說明書也明寫，不使用清潔劑、稀釋劑、汽油、酒精、煤油等擦拭機體與門襯——網路上流傳的酒精噴門圈、強力去霉劑敷整晚這類做法，沒有原廠依據，橡膠被溶劑傷到變形、龜裂，反而會開始漏水，不要拿門圈去試。",
          "霉味不只在門圈、連衣服都沾味時，問題可能已經進到筒槽。做法是照自家機型說明書跑筒槽清潔行程：空機不放衣物，清潔劑依說明書指示放（有的放洗劑盒、有的直接放筒內，各品牌不同，不要照別人的機型抄），行程跑完再擦門圈、開門通風。LG 台灣官方建議每月至少清潔內槽一次，出現異味、棉絮增多、洗後衣物有斑點就立即清潔；Panasonic 說明書則提醒槽洗淨結束後要進行排水過濾網保養，濾網卡著線屑和污水，同樣是異味來源，清的時候底下先墊毛巾接水。洗劑用量也順便檢查：放太多洗劑容易殘留，殘留本身就是髒污與異味的養分，照衣量和洗劑包裝標示給就好。",
        ],
        table: {
          headers: ["狀況", "先做什麼", "不要做什麼"],
          rows: [
            ["門圈有水、線屑，還沒霉斑", "翻開褶皺擦乾、清線屑、機門留縫通風", "洗完直接把門關緊"],
            ["門圈出現輕微黑點", "擰乾軟布擦，嚴重處沾中性洗劑再擦淨擦乾", "酒精、溶劑、強力去霉劑敷橡膠"],
            ["衣服洗完有霉味", "空機跑筒槽清潔行程，清排水濾網，之後擦門圈通風", "加更多洗劑想把味道蓋掉"],
            ["反覆長霉、門圈破損或漏水", "聯絡品牌服務站檢查，必要時更換門圈", "自己拆門圈或用膠黏補"],
          ],
        },
      },
      {
        heading: "什麼情況別自己硬清，換門圈或找原廠",
        body: [
          "有幾種情況，擦和筒槽清潔都解決不了：門圈橡膠已經龜裂、破洞或變形，洗滌時門邊滲水；霉斑深入橡膠、擦完沒多久又整圈長回來；跑完筒槽清潔、清完濾網，霉味還是很重。這些就不要再自己加碼清潔劑了，聯絡品牌服務站檢查；機器年紀大的，先[修還是換先算分數](/tools/repair-or-replace)，該換門圈就換門圈，橡膠件本來就是耗材，硬撐的代價是漏水淹陽台。叫修之前先拍下門圈狀況和機身型號標籤，客服問起來比較快。",
          "最後把順序記成一句話：洗完拿出來、門圈擦乾、留縫通風，每月照說明書清一次筒槽。冬天厚衣物多、門又常關著，這三個動作的差別會特別明顯。正在挑新機的人，可以先用洗衣機容量計算器把公斤數定好，再回頭看陽台通風與開門空間——門能不能留縫通風，其實也是買之前就該想好的事。冬天厚衣一起洗之前，[羽絨衣機洗先看洗標](/blog/washing-machine-down-jacket-washing-guide)，不要整件直接丟。",
        ],
      },
    ],
  },
  {
    slug: "year-end-party-prize-appliance-warranty-invoice-guide",
    image: "/images/articles/year-end-party-prize-appliance-warranty-invoice-guide.webp",
    imageAlt: "尾牙宴會桌旁放著綁了蝴蝶結的大電視紙箱，桌上有保固卡與空白發票紙的插畫",
    title: "尾牙抽中家電怎麼辦：保固起算、發票名義與轉賣注意",
    description:
      "尾牙抽中電視、冰箱或冷氣，先別急著拆箱：保固從哪天起算要看保證書怎麼寫，發票開的是公司統編還是個人，會決定補助和退稅誰能申請。抽中用不到想轉賣，也要把保固卡、發票影本和起算日講清楚，買家才敢接手。",
    category: "tv",
    keywords: [
      "尾牙抽中家電",
      "尾牙獎品保固",
      "家電保固起算",
      "發票統編補助",
      "抽獎家電轉賣",
      "貨物稅退稅申請人",
    ],
    publishedAt: "2026-12-20",
    readingMinutes: 5,
    takeaways: [
      "保固起算日不是抽中那天自動算起，要看保證書寫的起算方法：消費者保護法第 25 條規定，保證書應載明保證期間及其起算方法、交易日期。拿到獎品先翻保固卡，確認是從購買日、交貨日還是安裝日開始算。",
      `發票名義決定錢誰能領：住宅家電汰舊換新補助每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，能源署作業要點明定補助對象是自然人，發票上不得有買受人營利事業統一編號；公司統編的發票，這筆補助就申請不了。`,
      `貨物稅退稅不一樣：1 級或 2 級新冷氣、冰箱、除濕機，每台退 ${formatTwd(TAX_REFUND.minAmount)} 至 ${formatTwd(TAX_REFUND.maxAmount)} 元，財政部規定申請人要與發票買受人一致，發票開公司統編，就由公司申請，退稅帳戶也要是申請人本人的。`,
      "想轉賣先把三樣東西備齊：保固卡（或保證書）、發票影本、型號與機身序號照片，並在刊登時寫明保固起算日與剩餘期間；電視、洗衣機本來就不在補助與退稅範圍內，不要拿補助當賣點。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "消費者保護法第 25 條（全國法規資料庫：保證書應載明保證內容、保證期間及其起算方法、製造商與經銷商名稱地址、交易日期）；經濟部住宅家電汰舊換新節能補助作業要點（補助對象為自然人、安裝於表燈非營業用住宅、發票不得載有買受人營利事業統一編號且應載明產品型號、每台補助 3,000 元）；財政部稅務入口網購買節能電器退還減徵貨物稅專區（貨物稅條例第 11 條之 1：1 級或 2 級新電冰箱、新冷暖氣機、新除濕機，未銷售且未退貨或換貨者，每台退還 500 至 2,000 元，發票或收據交易日次日起 6 個月內申請）",
      lastVerified: "2026-12-20",
      note: "尾牙採購多由公司或福委會統一購買、發票常開公司統編，為本站整理的生活情境推論；各品牌保固年限與起算方式依該機保證書為準，本文不列未經原廠核對的保固年數。補助購買期間至 2026/12/31、申請至 2027/01/31，經費用罄可能提前截止，不保證領得到。",
    },
    relatedToolSlug: "tv-distance",
    sections: [
      {
        heading: "抽中當下先確認三件事：型號、保固卡、發票在誰手上",
        body: [
          "尾牙抽中大電視、冰箱或冷氣，開心歸開心，先花五分鐘確認三件事，之後才不會吵架。第一，型號：拍下外箱標籤上的完整型號，回家對照規格，確認尺寸進得了家門、放得進預定位置；電視先量觀看距離和電視櫃寬度，冰箱量門寬和擺放淨空，冷氣則要確認安裝位置與銅管走法，抽中的機型不一定剛好合用。第二，保固卡或保證書在不在箱子裡，上面有沒有蓋店章、寫交易日期。第三，發票在誰手上、開的是什麼名義：是公司統編、福委會，還是已經開給你個人。這三件事決定了保固怎麼算、補助退稅誰能領、轉賣時買家信不信。",
          "這裡先講一個常見情境，屬於本站的生活情境推論：尾牙獎品多半由公司或福委會統一採購，發票通常開公司統編，保固卡可能還壓在採購同事手上，或是整批獎品只附一張總發票。抽中之後主動去問採購或福委會三句話——保固卡能不能給我、發票能不能給影本、這台的購買日期是哪天。問的時候客氣一點，但一定要問，因為這三樣東西過幾個月再找，通常就找不到了。",
        ],
        callout: {
          type: "tip",
          title: "外箱先別丟，標籤先拍照",
          text: "型號標籤、機身序號貼紙、保固卡、發票影本，拿到獎品當天全部拍照存手機。外箱至少留到確認機器正常運作、決定自用或轉賣之後再回收，轉賣時有原箱也比較好搬運。",
        },
      },
      {
        heading: "保固從哪天起算：看保證書，不要用猜的",
        body: [
          "很多人以為保固從抽中那天、或從拆箱那天開始算，其實不一定。法源先講清楚：消費者保護法第 25 條規定，企業經營者保證商品品質時應主動出具書面保證書，保證書應載明商品名稱與製造號碼、保證內容、保證期間及其起算方法、製造商與經銷商名稱地址、交易日期。換句話說，「從哪天起算」本來就該白紙黑字寫在保證書上，常見的寫法有從購買日起算、從交貨日起算，冷氣這類要安裝的，則可能從安裝完成日起算，各品牌寫法不同，本文不替任何品牌背書年數，以你手上那張保證書為準。",
          "尾牙獎品的麻煩在於時間差：公司可能提前一兩個月就買好獎品放著，尾牙當天才抽出。如果保證書寫的是購買日起算，你拿到手時保固已經少了一段；如果是安裝日或交貨日起算，影響就小。拿到獎品先翻保證書確認起算方法與交易日期，兩個日期對不起來、或保固卡根本沒寫，就請公司向購買店家確認，最好請店家在保證書或出貨單上註明起算日。口頭說「保固一樣從今天算」不算數，寫下來才算；真的要維修時，服務站看的是保證書和購買證明，不是尾牙抽獎券。",
        ],
      },
      {
        heading: "發票名義決定補助與退稅：兩筆錢，兩套規則",
        body: [
          `抽中的如果是 1 級能效冷氣或冰箱，很多人會想到兩筆錢：經濟部的住宅家電汰舊換新補助，和財政部的貨物稅退稅。先講補助這筆：每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，條件是買 1 級新機、回收舊機拿到廢四機回收聯單第三聯，購買與回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，申請到 ${SCRAP_SUBSIDY.applyDeadline}，經費用罄可能提前結束，不保證領得到。關鍵在發票名義：能源署作業要點明定，補助對象是自然人，新機要安裝在表燈非營業用的住宅，發票上不得有買受人營利事業統一編號，還要載明產品型號。所以尾牙獎品的發票如果是公司統編，這台就算 1 級、就算你家有舊機回收，這筆 ${formatTwd(SCRAP_SUBSIDY.amount)} 元也申請不了，不要先把錢算進預算。[發票名義與補助兩個日期](/subsidy-2026)先對清，聯單細節看[回收聯單第三聯怎麼拿](/blog/refrigerator-old-unit-recycling-slip-guide)。`,
          `退稅這筆規則不同：貨物稅條例第 11 條之 1 規定，買 1 級或 2 級的新電冰箱、新冷暖氣機、新除濕機，未銷售且未退貨或換貨者，每台依級距退還 ${formatTwd(TAX_REFUND.minAmount)} 至 ${formatTwd(TAX_REFUND.maxAmount)} 元，購買期間至 ${TAX_REFUND.policyDeadline}，要在發票或收據交易日次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請。申請人必須與發票買受人一致，退稅帳戶也要是申請人本人的：發票開公司統編，就由公司申請、退到公司帳戶，不能改用員工個人名義送件；發票開個人，才由個人申請。尾牙獎品能不能退到這筆，要看公司願不願意辦、退稅款歸誰，這是公司內部的事，先問清楚再期待。還有一點要提醒：電視和洗衣機不在補助與退稅的品項範圍內，抽中電視不用查補助，沒有就是沒有。`,
        ],
        table: {
          headers: ["項目", "誰能申請", "發票名義的影響"],
          rows: [
            [
              `汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元（1 級冷氣、冰箱＋回收舊機）`,
              "自然人，安裝於住宅非營業用電",
              "發票不得有買受人統編，公司統編發票不能申請",
            ],
            [
              `貨物稅退稅 ${formatTwd(TAX_REFUND.minAmount)}–${formatTwd(TAX_REFUND.maxAmount)} 元（1、2 級冷氣、冰箱、除濕機）`,
              "發票買受人本人，退稅帳戶須為申請人本人",
              "發票開公司統編就由公司申請，不能改個人名義",
            ],
            ["電視、洗衣機", "—", "不在補助與退稅品項範圍內"],
          ],
        },
      },
      {
        heading: "用不到想轉賣：把保固與文件講清楚，價格才站得住",
        body: [
          "抽中用不到的家電，轉賣是常見選擇，但有幾件事先想清楚。第一，補助與退稅的資格不要亂承諾買家：補助那筆要求申請人是自然人、發票無統編、還要有舊機回收聯單，尾牙獎品的發票多半不符合；退稅那筆要求未銷售，轉手賣掉之後，原本的退稅資格也就不存在了。刊登時不要寫「可申請補助退稅」當賣點，寫了又領不到，就是糾紛的開始。第二，保固要講實話：把保證書上的起算方法、交易日期、保固內容拍照附上，寫明保固還剩多久、保固卡是否齊全；買家最怕的是機器出問題時，服務站不認帳，文件齊全、日期清楚，價格才站得住。",
          "第三，機器狀態照實寫：全新未拆封就寫未拆封，拆封檢查過就寫已拆封未使用，不要把拆過的寫成全新。型號、序號、配件清單（遙控器、說明書、保固卡）逐項列出來，面交時讓買家當場核對序號與保固卡是否同一台。最後一個現實提醒，屬於本站推論：尾牙季前後同類獎品大量流入二手市場，買家選擇多、比價兇，定價時先查同型號新機的通路售價再往下抓，不要用公司採購的原價當基準，賣不掉放著，保固只會一天天變少。決定自用的人，則先用電視距離計算器或冰箱、冷氣的容量工具確認尺寸合不合家裡，再拆箱安裝，不要裝好才發現不合用。獎金想自己買的，[尾牙獎金買家電時機判斷](/blog/year-end-bonus-appliance-subsidy-vs-clearance-guide)先算門檻。",
        ],
      },
    ],
  },
  {
    slug: "subsidy-last-two-weeks-schedule-guide",
    image: "/images/articles/subsidy-last-two-weeks-schedule-guide.webp",
    imageAlt: "年底客廳換冷氣的插畫：師傅安裝新機、舊機搬出、牆邊放著日曆",
    title: "補助最後兩週怎麼排：買機、安裝、舊機回收趕上 12/31 的順序",
    description: `汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元的購買與舊機回收期限到 ${SCRAP_SUBSIDY.purchaseDeadline}，申請到 ${SCRAP_SUBSIDY.applyDeadline}。最後兩週先確認安裝排不排得進去，再下單；發票、回收聯單、保證書三樣留好，補助和退稅才領得到。`,
    category: "air-conditioner",
    keywords: ["冷氣補助倒數", "汰舊換新補助期限", "補助最後兩週", "舊機回收聯單", "冷氣安裝排程", "節能家電補助2026"],
    publishedAt: "2026-12-20",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      `購買和舊機回收都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，安裝拖到 1 月，補助那筆就領不到。`,
      "順序先排安裝、再下單：下單前先問通路安裝最早排哪天、舊機回收同日能不能一起做。",
      "發票不要開公司統編，回收聯單和保證書拍照留存，申請期限到隔年 1/31。",
      "經費用罄會提前結束，不保證領得到；排不進去就不要為了補助硬買錯規格。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource: "經濟部能源署住宅家電汰舊換新節能補助作業要點、財政部稅務入口網節能電器退還減徵貨物稅規定",
      lastVerified: "2026-12-20",
    },
    sections: [
      {
        heading: "先排安裝再下單：卡住的通常不是買不到",
        body: [
          `補助只剩最後兩週，先排安裝再下單——買機和舊機回收都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，安裝排不進去，${formatTwd(SCRAP_SUBSIDY.amount)} 元就領不到。`,
          `住宅家電汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，適用 1 級冷氣和 1 級冰箱，條件是買新機、回收舊機，申請送件到 ${SCRAP_SUBSIDY.applyDeadline}。換句話說，12 月底前發票開了還不夠，舊機沒在期限內回收，補助一樣領不到。`,
          "年底是安裝旺季，師傅檔期滿的時候，下單到安裝隔一兩週並不罕見。最後兩週要做的第一件事不是比價，是先確認安裝日期：問通路最早能排哪天、舊機回收是不是同日處理、回收聯單（舊機回收時開的證明，申請補助要附）由誰開。日期排得進 12/31 之前，再下單；排不進去，補助這筆就先放掉，改看貨物稅退稅還能不能領。兩個日期與文件清單，[補助頁兩個日期與文件清單](/subsidy-2026)先對一遍。",
        ],
      },
      {
        heading: "兩週排程表：照這個順序走",
        body: [
          "下面是本站整理的排程建議，日期以發文日 2026-12-20 起算，實際檔期以購買通路回覆為準。重點只有一個：所有要在 12/31 前完成的事，往前排，不要壓線。",
        ],
        table: {
          headers: ["時間", "做什麼", "留什麼文件"],
          rows: [
            ["下單前", "確認安裝日期排在 12/31 前、舊機回收同日處理、回收聯單開立方式", "通路回覆截圖或訂單備註"],
            ["下單當天", "確認 1 級能效、發票開個人名義（不要公司統編）", "發票、訂單明細"],
            ["安裝當天", "新機安裝完成、舊機回收，核對機型與序號", "回收聯單、保證書、安裝單"],
            ["安裝後一週內", "線上申請補助，資料逐項核對後送出", "申請編號截圖"],
            [`${SCRAP_SUBSIDY.applyDeadline} 前`, "補助申請截止；退稅另計，購買次日起 6 個月內申請", "兩筆申請紀錄分開留"],
          ],
        },
      },
      {
        heading: "三個最容易被退件的地方",
        body: [
          "第一，發票開了公司統編。補助申請人要是自然人、安裝在住宅，發票有買受人統編就不能申請；要報帳和要領補助，先想清楚選哪邊。",
          "第二，回收聯單資料對不上。舊機型號、回收日期、申請人姓名，送件前逐字核對，聯單拿到當天就拍照。[回收聯單沒拿到怎麼辦](/blog/refrigerator-old-unit-recycling-slip-guide)，先分清楚是哪一種沒拿到。",
          "第三，買到 2 級機種。補助只給 1 級，2 級只有貨物稅退稅，下單前看能源效率分級標示，不要只聽口頭說省電。",
          `貨物稅退稅是另一筆：1、2 級冷氣、冰箱、除濕機依級距退 ${formatTwd(TAX_REFUND.minAmount)} 至 ${formatTwd(TAX_REFUND.maxAmount)} 元，不用回收舊機，購買次日起 ${TAX_REFUND.applyWindowMonths} 個月內向財政部申請，期限到 ${TAX_REFUND.policyDeadline}。補助排不進去的人，退稅通常還領得到，不要兩筆一起放棄。`,
        ],
        callout: {
          type: "warning",
          title: "額度不保證",
          text: "補助經費用罄會提前結束，本站無法保證申請一定領得到。排程排得進去、文件齊全，是自己能控制的部分；為了補助買錯噸數或錯容量，省下的錢會用電費和不合用還回去。",
        },
      },
      {
        heading: "排不進去怎麼辦：先算清楚再決定",
        body: [
          "如果安裝檔期排到 1 月，選項有兩個：一是換一家排得進去的通路，但先確認標準安裝包含項目與自費計算方式，各通路報價不同，沒有哪一家是標準；二是放掉補助、照原計畫買，退稅照領，機器規格照家裡需求選，不要為了趕期限將就錯的噸數。",
          "下單前先算需求 kW，再[安裝排不進去先估加價與工期](/tools/ac-install-cost-estimator)，補助、退稅、安裝費三筆分開算，總價攤開再決定。還沒挑機的看[型號庫現貨淨價挑機](/models#ac)，送件前對一遍文件清單。",
          "補助是加分，不是選機的理由——規格選對，比趕上期限重要。",
        ],
      },
    ],
  },
  {
    slug: "year-end-bonus-appliance-subsidy-vs-clearance-guide",
    image: "/images/articles/year-end-bonus-appliance-subsidy-vs-clearance-guide.webp",
    imageAlt: "廚房裡新冰箱已定位、舊冰箱正被推車搬出，餐桌上放著紅包袋與空白月曆的插畫",
    title: "尾牙獎金買家電：趕補助倒數，還是等過年後清倉？",
    description: `尾牙獎金想換冰箱，先分清楚兩筆錢：汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元的發票與舊機回收要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，貨物稅退稅則到 ${TAX_REFUND.policyDeadline} 都還有。等清倉要便宜超過 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，才補得回放掉的補助。`,
    category: "refrigerator",
    keywords: ["尾牙獎金買家電", "冰箱補助倒數", "過年後清倉冰箱", "汰舊換新補助期限", "冰箱貨物稅退稅", "年終換冰箱"],
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      `以發文日 2026-12-21 算，補助只剩 10 天：買 1 級冰箱、舊機回收，發票日期與回收都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前，申請到 ${SCRAP_SUBSIDY.applyDeadline}，經費用罄可能提前結束。`,
      `等過年後清倉，放掉的只有補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元；貨物稅退稅到 ${TAX_REFUND.policyDeadline} 都還有，1、2 級冰箱依容量退 ${formatTwd(TAX_REFUND.fridge.smallAmount)}、${formatTwd(TAX_REFUND.fridge.midAmount)} 或 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元。`,
      `所以清倉價要比現在同規格便宜超過 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，等待才划算；沒有舊機可回收的人本來就領不到補助，不用趕。`,
      "獎金還沒入帳就不要為了補助先刷卡硬撐，舊機還能正常用、尺寸還沒量好，等清倉慢慢挑反而穩。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署住宅家電汰舊換新節能補助官方網站（save3000.moeaea.gov.tw：發票日期 112/01/01 至 115/12/31、申請期間至 116/01/31、經費用罄提前結束，1 級冷氣或冰箱每台補助 3,000 元）；財政部稅務入口網購買節能電器退還減徵貨物稅專區（貨物稅條例第 11 條之 1：1、2 級新電冰箱依有效內容積未滿 200 公升退 500 元、200 至未滿 400 公升退 1,200 元、400 公升以上退 2,000 元，購買期間至 2029/12/31，發票次日起 6 個月內申請）",
      lastVerified: "2026-12-21",
      note: "清倉折扣幅度因通路與型號而異，本文不編造折扣數字，只給「便宜要超過補助金額」的比價門檻；尾牙獎金入帳時間各公司不同，文中關於現金流的提醒為本站推論。",
    },
    sections: [
      {
        heading: "先分清楚：等過年後，放掉的只有一筆錢",
        body: [
          `尾牙獎金想換冰箱，先講結論：家裡有舊冰箱要回收、又已經看好 1 級機型的人，趕在 ${SCRAP_SUBSIDY.purchaseDeadline} 前買，${formatTwd(SCRAP_SUBSIDY.amount)} 元補助值得拿；舊機還好好的、尺寸還沒量的人，等清倉不吃虧，因為退稅那筆不會跟著消失。`,
          `兩筆錢的期限差很多。經濟部汰舊換新補助每台 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，只給 1 級冷氣和 1 級冰箱，條件是買新機、回收舊機拿到廢四機回收聯單第三聯（舊機回收時開的證明，申請補助要附），發票日期與舊機回收都要在 ${SCRAP_SUBSIDY.purchaseDeadline} 前完成，申請送件到 ${SCRAP_SUBSIDY.applyDeadline}，經費用罄會提前結束，不保證領得到。財政部貨物稅退稅不一樣：1、2 級新冰箱依容量退 ${formatTwd(TAX_REFUND.fridge.smallAmount)} 至 ${formatTwd(TAX_REFUND.fridge.largeAmount)} 元，不用回收舊機，購買期間到 ${TAX_REFUND.policyDeadline}，發票次日起 ${TAX_REFUND.applyWindowMonths} 個月內申請就好。`,
          "換句話說，過年後才買，少的是補助那 3,000 元，退稅照領。把這件事想清楚，就不會被「補助倒數」四個字推著亂買。[補助申請期限與文件一次看](/subsidy-2026)，先確認自己趕不趕得上。",
        ],
        table: {
          headers: ["", "年底前買（趕補助）", "過年後買（等清倉）"],
          rows: [
            [
              `汰舊換新補助 ${formatTwd(SCRAP_SUBSIDY.amount)} 元`,
              `1 級冰箱＋舊機回收，發票與回收在 ${SCRAP_SUBSIDY.purchaseDeadline} 前`,
              "領不到，這筆結束了",
            ],
            [
              `貨物稅退稅 ${formatTwd(TAX_REFUND.fridge.smallAmount)}–${formatTwd(TAX_REFUND.fridge.largeAmount)} 元`,
              "1、2 級冰箱依容量級距，發票次日起 6 個月內申請",
              `一樣領得到，購買期間到 ${TAX_REFUND.policyDeadline}`,
            ],
            ["機型選擇", "以現在有貨、排得進配送回收的為準", "慢慢挑，清倉機逐台查製造年份與狀態"],
          ],
        },
      },
      {
        heading: "什麼情況值得趕：舊機本來就要換了",
        body: [
          "值得趕的是這種人：舊冰箱已經有明顯毛病，或本來就計畫這幾個月換掉，容量和擺放位置也量好了。補助是順手拿的加分，機器本來就要買，3,000 元不拿白不拿。",
          `趕之前先確認三件事，缺一就不要硬趕。第一，配送和舊機回收排不排得進 ${SCRAP_SUBSIDY.purchaseDeadline} 前：年底配送檔期緊，發票開了、舊機卻拖到 1 月才收走，補助一樣領不到，下單前先問通路最早哪天送、回收是不是同日、聯單由誰開。第二，發票開個人名義、不要公司統編，品名要寫完整型號，補助申請人才符合規定。第三，看好的是 1 級能效，2 級只有退稅、沒有補助，標示貼紙看清楚再付錢。`,
          "還有現金流這一關，屬於本站推論：尾牙獎金入帳時間各公司不同，如果獎金要過年後才進戶頭，為了 3,000 元補助先刷卡分期，利息和壓力可能把補助吃掉大半。錢還沒到手、舊機還能用，就不要為了倒數先買。",
        ],
        callout: {
          type: "warning",
          title: "額度不保證，先送件先贏",
          text: "補助經費用罄會提前結束，本站無法保證申請一定領得到。買好、回收完就盡快線上送件，不要拖到 1 月底才申請；文件齊全、日期壓在期限內，是自己能控制的部分。",
        },
      },
      {
        heading: "什麼情況等清倉：先算門檻，不要憑感覺",
        body: [
          `等清倉的人，先記一個門檻：清倉價要比現在同規格機型便宜超過 ${formatTwd(SCRAP_SUBSIDY.amount)} 元，等待才真的划算。道理很簡單，退稅兩邊都領得到，差別只有補助那一筆；清倉只便宜一兩千，帳算下來反而是年底買比較省。這是本站用補助金額反推的比價門檻，實際清倉折扣因通路和型號而異，本文不編造折扣數字，看到價格自己套這個門檻算。`,
          "有兩種人等清倉完全不吃虧。一是家裡沒有舊機可回收的人：補助本來就領不到，倒數跟你無關，慢慢挑就好。二是尺寸還沒量、容量還沒想清楚的人：冰箱買錯容量要用很多年，為了 3,000 元買錯，之後每天開門都在後悔。",
          "等清倉也要會看：清倉機先查製造年份、是展示機還是庫存機、保固從哪天起算，[清倉冰箱展示機庫存機分辨](/blog/refrigerator-year-end-clearance-display-stock-guide)有逐項清單。還有能效級數，清倉機如果是 2 級，退稅依容量照領，但跟 1 級機比，年耗電量差多少要看標示上的數字再決定，不要只看售價。",
        ],
      },
      {
        heading: "決定之前，先量好再算總價",
        body: [
          "不管趕補助還是等清倉，順序都一樣：先[冰箱容量先算再比價](/tools/refrigerator-calculator)，再量擺放位置的寬、深、高和門能不能全開，最後到[型號庫冰箱淨價](/models#fridge)比價格。總價也要算完整：售價減補助、減退稅，再加上可能的搬運或回收相關費用，各通路包含項目不同，市場常見區間僅供參考，實際以購買通路報價為準，購買前先確認包含項目與計算方式。",
          "一句話收尾：舊機要換、機型看好、配送排得進去，就趕補助；其他情況，等清倉把門檻算清楚再買。獎金是辛苦一年換來的，花得明白比花得快重要。",
        ],
      },
    ],
  },
  {
    slug: "washing-machine-down-jacket-washing-guide",
    image: "/images/articles/washing-machine-down-jacket-washing-guide.webp",
    imageAlt: "羽絨衣掛在滾筒洗衣機旁，旁邊有洗衣盆、毛巾與三顆網球的插畫",
    title: "羽絨衣能不能丟洗衣機？先看衣物洗標，再看洗衣機手冊",
    description:
      "羽絨衣不是一律能機洗，也不是一律要送乾洗。先看衣服洗標准不准水洗、最高水溫幾度、能不能翻滾烘乾，再看自家洗衣機手冊有沒有把羽毛衣列為不可洗；兩邊都允許，才用冷水、中性洗劑與低溫烘乾慢慢來。",
    category: "washing-machine",
    keywords: ["羽絨衣洗衣機", "羽絨衣怎麼洗", "羽絨衣水溫", "羽絨衣洗劑", "羽絨衣烘乾蓬鬆", "羽絨衣洗標"],
    publishedAt: "2026-12-22",
    readingMinutes: 5,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "先對兩張標示：衣服洗標決定能不能水洗、最高水溫與能不能翻滾烘乾；洗衣機手冊決定這台機器能不能洗羽毛衣，任一邊說不行，就不要硬丟進去。",
      "有些洗衣機手冊把羽毛衣列在防水性衣物裡，明寫不可洗衣、洗清或脫水，原因是脫水時可能劇烈晃動；這是該型號的規定，不是所有洗衣機都一樣，要查自家型號。",
      "兩邊都允許機洗時，水溫不要超過洗標數字，洗劑選中性液體或羽絨專用、用量照洗劑說明，洗完多洗清一次把殘留沖掉。",
      "烘乾蓬鬆只適用洗標允許翻滾烘乾的衣服：低溫、放幾顆乾淨網球、中途停下來抖散結塊；洗標寫不可翻滾烘乾，就陰涼通風處晾乾，不要為了蓬鬆違反標示。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部「織品標示基準」（行政院公報第 021 卷第 241 期：水洗圖案中數字代表最高水溫、下方一槓為溫和處理、二槓為極輕柔處理、手洗圖案最高水溫不超過攝氏 40 度、圖案加叉號為不可水洗，翻滾烘乾圖案加叉號為不可機器翻滾烘乾）；Panasonic 台灣滾筒式洗衣乾衣機 NA-V105NDH 使用說明書（防水性床單或衣物不可使用於洗衣、洗清或脫水，列舉含羽毛衣，理由為脫水運轉可能劇烈晃動並損壞洗衣機、牆壁、地面或衣物）；UNIQLO 官方 Outerwear Care Guides 的 Down and Warm Padded Care Guide（先看產品洗標、部分羽絨款建議避免洗衣機與烘乾機、手洗用中性洗劑並以清水洗清 2 至 3 次、部分款冷水手洗不用漂白或螢光增白劑、不可翻滾烘乾者陰涼處滴乾、允許翻滾烘乾者低溫並加 3 顆以上乾淨網球且中途抖散）；Patagonia 官方 How to Wash and Care for Your Down Jacket（羽絨專用洗劑、前置式洗衣機、低溫烘乾、乾淨網球幫助打散結塊並中途以手撥開，不建議乾洗）",
      lastVerified: "2026-12-22",
      note: "各品牌保養指引只適用該品牌自己的產品，洗衣機手冊的禁止清單也只適用該型號；本文整理的是判斷順序，不保證所有羽絨衣都能機洗或烘乾。衣服洗標與自家洗衣機手冊任一項禁止時，以禁止的那一項為準。",
    },
    sections: [
      {
        heading: "先講結論：兩邊都點頭，才進洗衣機",
        body: [
          "羽絨衣能不能丟洗衣機，沒有一句話適用所有衣服。正確順序是先看衣服、再看機器，兩邊都允許才機洗；只要有一邊說不行，就改手洗、局部擦拭，或照洗標找專業維護，不要用「別人洗過沒事」賭自己的那件。",
          "衣服洗標先看三個圖案。水洗圖案裡的數字是最高水溫，不是建議你一定要洗到那麼熱；圖案下方一槓代表溫和處理、二槓代表極輕柔處理；圖案裡有一隻手代表手洗，而且最高水溫不超過攝氏 40 度；圖案打叉就是不可水洗。再看乾燥圖案，翻滾烘乾圖案打叉，代表不可用機器翻滾烘乾，後面講的網球蓬鬆法就不適用。",
          "機器這邊也不能跳過。以 Panasonic 台灣一款滾筒式洗衣乾衣機 NA-V105NDH 的說明書為例，它把羽毛衣列在防水性衣物裡，明寫不可使用於洗衣、洗清或脫水，理由是脫水運轉中可能劇烈晃動，損壞洗衣機、牆壁、地面或衣物。這不代表每一台洗衣機都禁止，但代表你家那台的手冊如果這樣寫，衣服洗標再怎麼寫可機洗，也不要放進去。",
        ],
        table: {
          headers: ["你查到的情況", "怎麼做"],
          rows: [
            ["洗標可機洗，洗衣機手冊也沒禁止羽毛衣", "可以機洗，照下一節的水溫與洗劑順序"],
            ["洗標寫手洗，或洗衣機手冊禁止羽毛衣", "改手洗或局部擦拭，不要機洗、不要硬脫水"],
            ["洗標寫不可水洗", "不要自己水洗，照洗標的專業維護圖案處理"],
            ["洗標寫不可翻滾烘乾", "陰涼通風處晾乾，不用烘乾機求蓬鬆"],
          ],
        },
      },
      {
        heading: "可以機洗時：水溫守上限，洗劑寧少勿多",
        body: [
          "水溫先守洗標上限，實際設定選冷水或不超過上限的低溫就好，不要為了洗乾淨自己加熱。UNIQLO 部分羽絨款的官方指引是冷水手洗，Patagonia 對自家羽絨衣的指引也是冷水、前置式洗衣機；這兩家的做法只能當參考，真正上限還是你衣服洗標上的數字。",
          "洗劑選中性液體洗劑，或標明羽絨衣可用的專用洗劑，用量照洗劑瓶身說明，不要自己加倍。UNIQLO 部分款式明寫不要用漂白劑，也不要用含漂白或螢光增白成分的洗劑；Patagonia 的指引則是不要加柔軟劑。領口、袖口這種局部髒污，先用沾了洗劑的海綿或布輕輕拍洗，再整件下水，比整件加重洗劑更合理。",
          "下水前把口袋掏乾淨、拉鍊拉好，單獨洗這一件，不要跟一堆厚衣服擠滿整槽——塞太滿洗不動、也洗不清，這是本站的實務推論。行程選溫和或極輕柔，對應洗標下方的一槓或二槓；洗完多跑一次洗清，把洗劑殘留沖乾淨。UNIQLO 的手洗指引特別提醒要用清水洗清 2 至 3 次，因為洗劑殘留在布料上可能造成污漬或質感改變，機洗多洗清一次是同一個道理。大件棉被的洗法不一樣，[棉被機洗看行程公斤數](/blog/washing-machine-lunar-new-year-blanket-washing-guide)另有順序。",
        ],
        callout: {
          type: "warning",
          title: "乾洗不是預設答案",
          text: "不要以為羽絨衣髒了就一定要送乾洗。UNIQLO 部分羽絨款明寫不可乾洗，Patagonia 也不建議自家產品乾洗；但每件衣服的洗標不同，先看專業維護圖案怎麼寫，再決定要不要送洗，送之前也先跟店家確認他們照洗標處理。",
        },
      },
      {
        heading: "要手洗時：輕壓、輕拍，不搓不擰",
        body: [
          "洗標寫手洗、或洗衣機手冊禁止羽毛衣，就用盆子慢慢來。盆裡放冷水或不超過洗標上限的水，加中性液體洗劑攪勻，衣服放進去輕輕壓洗；領口袖口先用海綿沾洗劑輕拍。UNIQLO 部分款式的指引是避免揉搓、避免長時間浸泡，也不要擰乾，因為擰扭可能損傷衣服、降低品質。",
          "洗完換清水洗清 2 至 3 次，直到水裡沒有洗劑感。拿出來不要擰，整件用大毛巾包起來輕壓吸水，再掛到陰涼通風處滴乾。羽絨濕的時候結成一坨看起來很扁，先不要慌，乾的過程中輕輕拍打、抖散，讓羽絨回到原本的位置；完全乾透之前不要收進衣櫃，UNIQLO 提醒殘留水分可能造成異味。",
          "平常其實不用常洗。UNIQLO 的指引說羽絨外套一般不需要太常洗，洗太頻繁會讓羽絨失去蓬鬆；平常穿完通風晾一晾、髒的地方用濕布擦，真的髒了再整件洗，衣服反而穿得久。",
        ],
      },
      {
        heading: "烘乾蓬鬆：低溫加網球，但先看洗標准不准",
        body: [
          "蓬鬆的關鍵在乾燥方式，但前提永遠是洗標允許翻滾烘乾。允許的話，用低溫烘乾；UNIQLO 對其超輕羽絨款的指引是翻面、低溫，放 3 顆以上乾淨網球，烘到完全乾，中途暫停把衣服抖一抖，讓羽絨分布均勻。Patagonia 的指引也是低溫加幾顆乾淨網球，並提醒中途把衣服拿出來，用手把結塊撥開，乾燥會快很多。",
          "不允許翻滾烘乾的，就陰涼通風處晾乾，不要曬大太陽，也不要拿吹風機高溫硬吹。晾的過程中隔一段時間輕拍、抖散結塊，乾透後再拍一拍整形。判斷乾透不要只摸表面，羽絨裡面還潮就收起來，之後容易有味道；這一點兩家品牌的指引都強調要完全乾燥再收納。",
          "最後一句實話：如果你家洗衣機手冊禁止羽毛衣、衣服又寫手洗，那就老實手洗，不要為了省事賭一次脫水。真的在考慮換一台能處理大件衣物的洗衣機，先用[公斤數試算工具](/tools/washing-machine-calculator)算家裡需要的公斤數，再逐台查該型號手冊對羽毛衣的規定，買之前查清楚，比買回家才發現不能洗好。洗完也記得[門圈發霉洗完 3 動作](/blog/front-load-washer-door-gasket-mold-winter-guide)，不要把門關緊悶著。",
        ],
      },
    ],
  },
  {
    slug: "tv-spring-festival-family-viewing-guide",
    image: "/images/articles/tv-spring-festival-family-viewing-guide.webp",
    imageAlt: "一家人坐在沙發上看牆上電視播著燈籠舞台畫面，茶几上有茶壺與橘子的插畫",
    title: "春節全家看電視：座位先排成弧形，畫質再分節目調",
    description:
      "春節客廳擠滿人，電視畫質再好，坐最邊邊的人還是看得吃力。先把座位排成弧形、讓主要觀眾落在螢幕正前方約 30 度內，再依綜藝、電影、新聞切換畫質模式與動態補償，全家才看得同一台電視。",
    category: "tv",
    keywords: ["春節看電視", "電視觀看距離", "電視側看色偏", "電視畫質模式", "電影模式", "動態補償", "全家看電視座位"],
    publishedAt: "2026-12-23",
    readingMinutes: 5,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "全家一起看，先排座位再調畫質：主要觀眾盡量落在螢幕中心左右約 30 度內，側邊椅子往內斜、排成弧形，比把亮度開到最大有用。",
      "側邊座位看不看得清，先看面板：LG 官方說明 IPS 與 OLED 可視角度較寬、側看色彩與對比損失較少；VA 面板正看對比好，但側看通常較快出現色偏與泛白，這是面板特性，設定救不回來。",
      "畫質模式分節目切：白天亮客廳看綜藝新聞用標準模式，晚上關燈看電影用電影或 Filmmaker 模式；Samsung 官方把動態模式定位在明亮環境、電影模式定位在暗房，不要整天掛同一個模式。",
      "電影覺得像在看連續劇，通常是動態補償開太強：Sony 說明 Motionflow 會提高畫面幀數讓動作更平滑，看電影可調低或關閉，看球賽與綜藝再開回來。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Samsung 官方支援「Adjust picture settings on your Samsung TV」（標準模式適合多數觀看環境、動態模式讓明亮環境畫面更亮更清楚、電影模式適合暗房看電視或電影、Filmmaker Mode 保留導演原意且可能看起來較暗，支援功能依型號與地區而異）；Sony 說明指南「調整畫質」（畫質模式依觀看內容變更、Motionflow 提高影像畫面播放幅數使視訊更平滑、底片模式平滑再現每秒 24 幅拍攝影像的動作、環境光感測器依周圍光線自動調整亮度與色彩，實際顯示依型號與內容而異）；LG 官方「LG Screen Technology」（IPS 面板可視角度寬、側看色彩對比損失少，VA 面板在可視角度上較受限，OLED 面板可視角度寬、平均約中心外 70 度、適合多人共看）；觀看距離表為本站以 16:9 螢幕寬度與水平視角 30 度、36 度、40 度用三角函數試算，30 度與 36–40 度是業界常引用的 SMPTE 與 THX 參考視角，屬參考範圍不是硬性標準",
      lastVerified: "2026-12-23",
      note: "各品牌畫質模式名稱與選單位置依型號、年份與地區不同，本文講的是判斷方法，實際以自家電視說明書為準。座位角度與距離是幾何試算加實務推論，客廳格局不同就以現場試坐為準。",
    },
    sections: [
      {
        heading: "先排座位：全家看電視，輸贏在弧形不在亮度",
        body: [
          "春節客廳的典型畫面是：三人沙發坐滿，旁邊再加兩張椅子，最邊邊的人等於貼著側牆斜看電視。這時候把亮度調到最高也沒用，因為問題不在亮度，在角度——坐得越偏，看到的顏色與對比就越不是電視原本的樣子。",
          "先看正中間那個位子的距離。業界常引用的參考是水平視角約 30 度（SMPTE 的引用值）到 36–40 度（THX 的引用值）：視角越大、畫面越有包覆感，但字幕與畫面邊緣要花更多眼神去追。以 16:9 螢幕試算，55 吋坐約 1.7–2.3 公尺、65 吋約 2.0–2.7 公尺、75 吋約 2.3–3.1 公尺，都落在這個範圍；全家一起看，本站的實務推論是取範圍的遠端，也就是靠近 30 度那一端，畫面小一點，但邊邊的人不用扭著脖子，字幕也比較好讀。想算自家尺寸，用[距離吋數試算](/tools/tv-distance)量一次。",
          "座位排法有三個小動作。第一，側邊椅子不要跟沙發排成一直線，往電視方向斜進來排成弧形，讓每個人臉大致朝向螢幕中心。第二，把最在意畫質、或眼睛最吃力的人（通常是長輩）放在正中間，不要讓長輩坐最邊邊。第三，主要觀眾盡量落在螢幕中心左右約 30 度內：以沙發離電視 2.7 公尺試算，座位偏離中心線 1.2 公尺約是 24 度、偏離 1.8 公尺就超過 33 度，後者已經是「看得到、但顏色不對」的位子，留給滑手機陪坐的人就好。",
        ],
        table: {
          headers: ["電視尺寸", "視角約 40 度（近、包覆感強）", "視角約 30 度（遠、全家好坐）"],
          rows: [
            ["55 吋", "約 1.7 公尺", "約 2.3 公尺"],
            ["65 吋", "約 2.0 公尺", "約 2.7 公尺"],
            ["75 吋", "約 2.3 公尺", "約 3.1 公尺"],
          ],
        },
      },
      {
        heading: "側邊座位看不看得清，先看你家是什麼面板",
        body: [
          "同樣坐邊邊，有人家電視顏色幾乎沒變，有人家卻整片泛白，差別在面板。LG 官方的螢幕技術說明寫得很直白：IPS 面板可視角度寬，從側邊看色彩對比損失少；VA 面板在可視角度上較受限；OLED 面板可視角度寬，官方給的平均值約中心外 70 度，適合多人共看。換句話說，正看對比漂亮的 VA 電視，春節人一多，邊邊座位的體驗就會打折，這不是故障，是面板特性。",
          "不用查規格表，現場就能驗：播一張有人臉的畫面，走到最邊邊的座位坐下，看臉色有沒有變淡、黑色衣服有沒有變灰。變化明顯，就把那個位子當陪坐席，或把電視稍微轉向人多的那一側（壁掛的就轉不了，只能調整座位）。之後真要換電視、家裡又常多人共看，選購時就把可視角度列進條件，IPS 與 OLED 在這一點上占便宜；多半一個人正看的，VA 的正看對比反而是優點，沒有誰絕對比較好。面板差別完整對照看[面板側看清不清楚先分型](/blog/tv-oled-vs-qled)。",
        ],
        callout: {
          type: "warning",
          title: "不要用動態模式救側邊座位",
          text: "側看泛白是角度問題，把畫質切到動態、亮度開滿，只會讓正中間的人覺得刺眼、顏色過飽，邊邊的人還是泛白。先排座位、再談模式，順序不要反過來。",
        },
      },
      {
        heading: "畫質模式分節目調：綜藝、電影、新聞不是同一組設定",
        body: [
          "春節節目雜：白天綜藝與新聞、晚上電影與特別節目，客廳燈光也跟著變。Samsung 官方對自家模式的定位可以當通用參考：標準模式適合多數觀看環境，動態模式是給明亮環境用的、畫面更亮更清楚，電影模式適合暗房，Filmmaker 模式保留導演原意、不加額外處理，但官方也提醒它可能看起來比其他模式暗。Sony 的說明指南同樣寫畫質模式要依觀看內容變更。各品牌名稱不同（電影、Cinema、專業、校正等），邏輯都一樣：亮環境用標準或動態，暗房看電影用電影類模式。",
          "最容易被家人抱怨的是「電影看起來像連續劇、動作假假的」。這通常是動態補償（各品牌叫 Motionflow、TruMotion、Auto Motion Plus 等）開太強：它會自己補出原本沒有的畫面讓動作變平滑，Sony 說明 Motionflow 就是提高畫面播放幅數。看球賽、綜藝、新聞跑馬燈，平滑一點沒問題；看電影就調低或關閉，讓它回到原本的節奏，Sony 的底片模式也是為了平滑再現每秒 24 幅拍攝的電影動作而設計。如果電視有 Filmmaker 模式，看電影直接切過去最省事。",
          "另外兩個小地方。舊節目或 4:3 畫面不要硬拉滿 16:9，人臉會變寬，兩邊留黑邊才是正確比例。有線電視畫質不佳時，銳利度開太高只會讓字幕邊緣出現白邊、雜訊更明顯，適度就好；降噪開太強則會把人臉抹得像蠟像，兩邊都取中間值，這是本站的實務推論，邊看邊調到家人不抱怨為止。",
        ],
        table: {
          headers: ["看什麼", "畫質模式", "動態補償"],
          rows: [
            ["白天綜藝、新聞（客廳明亮）", "標準；太暗再用動態", "中或自動，跑馬燈比較順"],
            ["晚上電影、特別節目（關燈或昏暗）", "電影或 Filmmaker", "低或關閉，避免連續劇感"],
            ["球賽、演唱會等快動作", "標準或運動類模式", "中到高，動作比較不拖影"],
          ],
        },
      },
      {
        heading: "燈光與字幕：最後兩件小事，決定長輩看不看得下去",
        body: [
          "燈不要正對螢幕。落地燈、餐廳燈如果在電視正前方，畫面暗處就會映出一團光，電影夜戲等於白看。把光源移到電視側邊或座位後方，或只留一盞不直射螢幕的小燈；有些電視有環境光感測器，Sony 說明它會依周圍光線自動調整亮度與色彩，有的話可以打開，讓白天與晚上不用手動切來切去，但感測器被電視櫃上的裝飾擋住就會亂跳，先確認它沒被遮住。",
          "字幕是長輩的命門。串流 App 多半能在設定裡放大字幕、加底色，春節前先幫長輩調好，比音量開大更有用；有線電視字幕大小通常改不了，就把長輩的座位往中間、往前排一點。聲音方面，客廳人多吵雜時，與其整體音量開大，不如找找電視有沒有對白增強或語音模式（名稱依品牌不同），把人聲拉出來，鄰居也比較不會抗議——這一點是實務推論，各型號效果不同，現場試了算。",
          "收尾一句：春節看電視的順序是座位排弧形、長輩坐中間、模式分節目切、燈光不打螢幕。電視不用換新的，先把這四件事做完，全家看的就會是同一台電視。還在考慮換大一點的，先看[冬天客廳尺寸速算](/blog/tv-winter-living-room-size-quick-calc)。",
        ],
      },
    ],
  },
  {
    slug: "year-end-appliance-check-before-lunar-new-year",
    image: "/images/articles/year-end-appliance-check-before-lunar-new-year.webp",
    imageAlt: "一個人站在小凳子上擦拭牆上冷氣濾網，旁邊有冰箱與洗衣機的插畫",
    title: "過年前大掃除家電檢查：冷氣濾網、冰箱門封條、洗衣機槽一次查完",
    description:
      "大掃除先別急著拖地，家電這三處自己查得完：冷氣濾網拆下來洗、冰箱門封條夾紙測密合、洗衣機跑一次槽洗淨。查到異味、漏水、門關不緊，再決定要不要找師傅，過年期間才不用臨時找人。",
    category: "air-conditioner",
    keywords: ["過年前大掃除", "家電檢查", "冷氣濾網清洗", "冰箱門封條", "洗衣機槽清潔", "年終大掃除家電"],
    publishedAt: "2026-12-23",
    readingMinutes: 5,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "順序先家電、後地板：冷氣濾網、冰箱門封條、洗衣機槽三處自己查得完，半天內能做完，灰塵掉下來最後再拖地。",
      "冷氣濾網 LG 官方建議每 2～4 週清潔一次；過年前拆下來水洗陰乾，出風口有霉味就不是濾網的事，要找專業清洗內部。",
      "冰箱門封條用一張紙夾在門縫抽抽看：輕鬆抽出代表密合變差，冷氣一直漏、壓縮機多跑，年菜塞進去之前先查。",
      "洗衣機槽 LG 建議每 1～3 個月清潔一次；洗完衣服有霉味、門圈膠條有黑斑，就是該跑槽洗淨的訊號。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "LG 台灣官方「家電清潔保養多久一次才夠？」清潔頻率表（冷氣濾網每 2～4 週清潔、冷凝器與排水盤每年深度清洗；洗／乾衣機洗槽每 1～3 個月清潔、膠圈每週擦拭；冰箱內部每月擦拭、冷凝管與門封條每半年清潔並檢查密合度）；夾紙測門封條與自己做／找師傅的界線為本站實務推論",
      lastVerified: "2026-12-23",
      note: "各品牌型號拆卸方式不同，濾網、門封條、槽洗淨的實際步驟以自家說明書為準；涉及拆機殼、冷媒、排水管路的處理不要自己來。",
    },
    sections: [
      {
        heading: "先查家電，再拖地：順序對了少做一次工",
        body: [
          "過年前大掃除最常見的白工，是地板先拖好，再拆冷氣濾網、擦冰箱，灰塵又掉回地上。家電檢查排在前面還有一個理由：查出問題還有時間找師傅，拖到除夕前兩天才發現冷氣漏水、冰箱門關不緊，過年期間找人又貴又難排。",
          "這篇只講三處自己查得完的：冷氣濾網、冰箱門封條、洗衣機槽。共同原則是只拆說明書寫可以拆的、只洗能水洗的；要拆機殼、碰冷媒管、通排水管的，一律停手找專業。半天做完，剩下的時間再慢慢擦櫃子拖地。",
        ],
      },
      {
        heading: "冷氣：濾網水洗陰乾，有霉味就不是濾網的事",
        body: [
          "LG 台灣官方的清潔頻率表建議，冷氣濾網每 2～4 週清潔一次，冷凝器與排水盤每年深度清洗。台灣冬天冷氣多半休息，過年前把濾網拆下來，先吸塵再清水沖洗、陰乾再裝回，春天第一次開機就不會吹出積了一季的灰。濾網破損、變形、洗完還是透不了光，就直接換新，不要硬裝回去。",
          "查的時候順便聞：開送風十分鐘，出風口有霉味、或面板下方有水痕，通常是內部鰭片與排水盤積了髒污，洗濾網解決不了。這種情況自己噴清潔劑的風險是把髒水沖進排水管造成堵塞，本站的實務推論是找專業深度清洗，年後淡季排也行，不必趕在過年前跟所有人搶檔期。室外機周圍堆了雜物、被紙箱擋住的，順手清開，散熱順暢比什麼都重要。[室外機冬天 3 個檢查](/blog/ac-outdoor-unit-winter-maintenance-checks)一起做完。",
        ],
        callout: {
          type: "warning",
          title: "濾網沒乾不要裝回去",
          text: "濾網水洗後一定要完全陰乾再裝回，濕著裝回去開機，潮氣留在機內反而容易發霉。趕時間就用吸塵器加乾布擦，不要用吹風機熱風吹，濾網會變形。",
        },
      },
      {
        heading: "冰箱：門封條夾紙測，年菜進去前先查密合",
        body: [
          "LG 官方建議冰箱內部每月擦拭、門封條每半年清潔並檢查密合度。過年前正是冰箱要塞年菜的時候，門封條先查：拿一張紙夾在門縫、關上門往外抽，四個邊都試。抽起來有阻力是正常，輕鬆滑出來代表那一段密合變差，冷氣一直往外漏，壓縮機就得一直多跑。先把封條縫隙的油垢菜渣刷乾淨再測一次，很多時候是髒污卡住、不是封條老化；刷完還是鬆，才考慮換封條。",
          "順手做三件小事：過期調味料與放太久的剩菜清掉，層架抽屜拆下來洗，冰箱背面與兩側的散熱空間確認沒被年貨紙箱堵死。冰箱塞多滿才不傷、熱食怎麼放，[冰箱年菜七分滿先查密合](/blog/refrigerator-lunar-new-year-dishes-airflow-guide)專門講，這裡先把門關得緊這件事搞定。",
        ],
      },
      {
        heading: "洗衣機：槽洗淨跑一次，門圈膠條擦乾",
        body: [
          "LG 官方建議洗槽每 1～3 個月清潔一次、膠圈每週擦拭。過年前跑一次槽洗淨（多數機型有這個行程，沒有就用最長行程加槽清潔劑，照說明書指示），洗完把門圈膠條的積水與棉絮擦乾，濾網盒清掉。判斷要不要洗不用看日曆：洗完的衣服有霉味、膠條出現黑斑、槽壁摸起來滑滑的，就是該洗的訊號。",
          "自己做的界線在這裡：槽洗淨、膠條擦拭、濾網盒清理都沒問題；拆內桶、換軸承、處理漏水就找師傅。過年期間洗衣量大，先確認排水管沒折到、進水管接頭沒滲水，比什麼都實際——除夕夜洗衣機漏水，是大掃除最不想遇到的收尾。門圈已經有黑斑的，[門圈發霉清法與預防](/blog/front-load-washer-door-gasket-mold-winter-guide)照著做。查完想換機，[查完想換機，補助到 12/31](/subsidy-2026)，安裝回收排程先確認。",
        ],
        table: {
          headers: ["查哪裡", "自己做", "找師傅的訊號"],
          rows: [
            ["冷氣濾網", "拆下水洗、陰乾裝回（每 2～4 週）", "出風霉味、面板水痕、排水不順"],
            ["冰箱門封條", "刷淨縫隙、夾紙測密合（每半年）", "刷完仍鬆、門關不緊、結霜異常"],
            ["洗衣機槽", "槽洗淨行程、膠條擦乾（每 1～3 個月）", "漏水、異音、排水不良"],
          ],
        },
      },
    ],
  },
  {
    slug: "refrigerator-lunar-new-year-dishes-airflow-guide",
    image: "/images/articles/refrigerator-lunar-new-year-dishes-airflow-guide.webp",
    imageAlt: "打開的冰箱整齊放著年菜碗盤、蔬菜與橘子，層架間留有空隙，流理台上有一鍋放涼中的湯的插畫",
    title: "冰箱年菜塞爆會不會傷？冷藏七分滿、熱食先放涼再進冰箱",
    description:
      "年菜一鍋一鍋往冰箱塞，塞太滿冷空氣流不動，降溫變慢又耗電。冷藏室抓七分滿、出風口不要擋，熱湯先放涼到不燙手再冰，冷凍室則相反可以塞緊密——過年冰箱這樣排。",
    category: "refrigerator",
    keywords: ["冰箱年菜", "冰箱塞太滿", "冰箱七分滿", "熱食進冰箱", "冰箱耗電", "過年冰箱整理"],
    publishedAt: "2026-12-23",
    readingMinutes: 5,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "冷藏室抓七分滿：日本 Panasonic 官方說明，冷藏塞太滿會阻礙冷空氣循環、降溫效率變差、耗電增加；年菜進冰箱前先清掉過期品，留出空隙。",
      "冷凍室相反：已冷凍的食物緊密擺放能減少空隙、像保冷劑一樣穩住溫度；但一次塞進大量未凍的新鮮食材，冰箱還是要多花電力降溫。",
      "熱湯不要直接進冰箱：先在室溫散熱到不燙手再冰，減少冰箱額外降溫負擔，也不影響旁邊食材的溫度；但不要在室溫放太久。",
      "出風口不要被大鍋擋住、門不要開著想菜單：想好拿什麼、一次拿齊，開門時間越短，冷氣流失越少。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "日本 Panasonic 官方冰箱收納說明（今周刊 2026-10-19 轉述：冷藏室約七分滿、塞太滿阻礙冷空氣循環使降溫效率變差並增加耗電；冷凍室已冷凍食物緊密擺放減少空隙、有助維持低溫；避免擋住出風口；熱料理先室溫散熱再冷藏）；年菜擺放順序為本站實務推論",
      lastVerified: "2026-12-23",
      note: "七分滿是原廠收納建議的概略抓法，不是硬性標準；食材保存期限與溫度以食品標示與自家冰箱說明書為準。",
    },
    sections: [
      {
        heading: "塞爆傷不傷？傷的是降溫速度和電費",
        body: [
          "先講結論：年菜塞滿冰箱不會把冰箱塞壞，但冷藏室塞太滿，冷空氣流不動，降溫變慢、耗電增加，靠裡面的菜還可能不夠冷。日本 Panasonic 官方的收納說明把冷藏室的理想狀態抓在約七分滿，理由就是留空隙讓冷空氣循環。過年最常見的畫面是一鍋佛跳牆、一鍋雞湯、整隻雞、年糕蘿蔔糕全往裡面堆，門關得上就當沒事——門關得上，不代表冷氣流得動。",
          "做法不難：年菜進冰箱之前，先把過期調味料、放太久的剩菜清掉，騰出那三分空間。門先關得緊才談塞多少，[門封條夾紙測密合](/blog/year-end-appliance-check-before-lunar-new-year)先做。大鍋先分裝成淺盤或保鮮盒再冰，降溫快、疊放也整齊，騰出來的鍋子還能繼續煮下一道。",
        ],
      },
      {
        heading: "冷凍室相反：凍好的可以塞緊，沒凍的不要一次全塞",
        body: [
          "冷凍室的邏輯跟冷藏相反。Panasonic 說明，已冷凍的食物緊密擺放、減少空隙，食物本身就像保冷劑，開門時溫度波動比較小。所以冷凍年菜、湯圓、水餃這些凍好的，排緊密沒問題。",
          "但要注意前半句：一次塞進大量還沒凍的新鮮食材，冰箱要花額外電力把溫度拉下來，旁邊原本凍好的東西也會被拖著回溫。年貨採買回來的生鮮分批進冷凍、平鋪放涼再疊，是本站的實務推論；抽屜關不起來、食物擋住出風口，就是塞過頭的訊號，先拿出來重新排，不要用力推門。",
        ],
        table: {
          headers: ["放哪裡", "抓法", "為什麼"],
          rows: [
            ["冷藏室", "約七分滿，層架間留空隙", "冷空氣要循環，塞滿降溫慢又耗電"],
            ["冷凍室（已冷凍）", "緊密擺放、減少空隙", "凍好的食物像保冷劑，溫度較穩"],
            ["冷凍室（未凍生鮮）", "分批進、平鋪再疊", "一次全塞，冰箱要多花電力降溫"],
            ["熱湯熱菜", "放涼到不燙手再冰", "減少額外降溫負擔，不拖累旁邊食材"],
          ],
        },
      },
      {
        heading: "熱食怎麼放：放涼到不燙手，不要放一下午",
        body: [
          "剛起鍋的熱湯直接進冰箱，等於叫冰箱幫它降溫，耗電不說，熱氣還會影響旁邊食材的保存溫度。Panasonic 的建議是先在室溫散熱再冷藏。本站的抓法是放到鍋身不燙手就進冰箱，不要在流理台放一下午——省電和食安之間，食安優先。趕時間可以用隔水降溫：鍋子坐進裝冷水的水槽，降得快又不用等。",
          "分裝也有幫助：整鍋熱湯的中心降溫最慢，分成幾盒淺的，每盒都降得快。分裝時順手標日期，年假後半段翻冰箱找菜，才不會每盒都打開聞。",
        ],
        callout: {
          type: "warning",
          title: "門不要開著想菜單",
          text: "過年冰箱最耗電的動作，是開著門站在前面想下一餐煮什麼。先想好要拿什麼、一次拿齊再關門；拿菜前先把要用的盤子擺好，開門時間自然短。",
        },
      },
      {
        heading: "真的塞不下：先算容量，再決定要不要換冰箱",
        body: [
          "如果年年過年都塞不下、平常也常滿到門關不緊，那是容量問題，不是整理問題。[容量不夠先算公升數](/tools/refrigerator-calculator)，再到[型號庫冰箱清單](/models#fridge)看每台扣掉補助退稅後的實際價格——提醒一句，[換冰箱補助回收都在 12/31 前](/subsidy-2026)，申請到 2027/01/31，經費用罄可能提前截止；趕不上補助，貨物稅退稅買後 6 個月內還能申請。",
          "但只為了過年那幾天換大冰箱，多半不划算：大冰箱全年都耗電、還占廚房空間。本站的實務推論是，先把七分滿和分裝做滿一輪，年後還是覺得不夠用，再認真算容量。冰箱是全屋唯一整年不休息的電器，買剛好，比買最大更省。",
        ],
      },
    ],
  },
  {
    slug: "heater-safety-check-before-cold-wave-guide",
    image: "/images/articles/heater-safety-check-before-cold-wave-guide.webp",
    imageAlt: "一個人跪在客廳檢查電暖器插頭與電線，電暖器離沙發和窗簾一段距離，旁邊有一隻貓的插畫",
    title: "冷氣團來之前，電暖器先查這 5 件事：插頭、距離、睡前關機",
    description:
      "電暖器放了一整年，冷氣團來才第一次開，最怕插頭鬆、電線被壓、旁邊堆著棉被衣物。開機前花幾分鐘查插頭電線、專用插座、1 公尺距離、睡前關機與商品檢驗標識，查到異常發熱或異音就先停用，不要硬開。",
    category: "air-conditioner",
    keywords: ["電暖器安全", "電暖器檢查", "電暖器延長線", "電暖器距離", "冷氣團保暖", "商品檢驗標識"],
    publishedAt: "2026-12-24",
    readingMinutes: 5,
    relatedToolSlug: "heater-calculator",
    takeaways: [
      "先查插頭和電線：插頭保持乾燥清潔、插緊不鬆動，電線不要綑綁、不要被家具或地毯壓住；有破損、異常發熱或異音，先停用送修。",
      "電暖器耗電功率較大，標準檢驗局提醒應使用專用插座；消防署也提醒不要與其他高功率電器共用延長線。",
      "與棉被、衣物、窗簾等可燃物保持 1 公尺以上，不要在電暖器上覆蓋衣物或拿來烘乾物品。",
      "睡前先關機，或設定自動關閉；不使用時拔掉插頭。老舊機型考慮汰換，新機選貼有商品檢驗標識的產品。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "內政部消防署 2026-12-20 新聞稿（中央社同日報導轉述：民國 113 年至 2026 年 10 月全國發生 49 起電暖器火災、1 人死亡、5 人受傷；使用電暖器應保持插頭乾燥清潔、勿與其他高功率電器共用延長線、與可燃物保持 1 公尺以上、勿覆蓋衣物或烘乾物品、建議設定自動關閉或入睡前關機、不使用時拔掉插頭、老舊機型汰舊換新並選購貼有商品檢驗標識產品）；經濟部標準檢驗局電暖器選購與使用提醒（電暖器屬應施檢驗商品、應購買貼附商品檢驗標識者、詳閱說明書、保持通風、使用專用插座、使用完畢或離開時關閉電源、周遭騰出對流空間、身體潮濕時勿使用、勿覆蓋或烘烤衣物並與易燃物保持距離）；內政部消防署月刊轉載標準檢驗局電器使用注意事項（插頭與插座緊密貼合不可鬆動、拔插頭握住插頭不要拉扯電線、電源線不可綑綁或以重物壓迫、清潔保養前拔離插頭並防止水滲入、濾網定期清洗或更換、異常發熱故障或異音應立即停止使用並聯絡廠商維修站）",
      lastVerified: "2026-12-24",
      note: "各機型清潔、擺放與定時功能依自家說明書為準；本文是開機前檢查清單，不取代原廠維修判斷。查到電線破損、插頭變形或異常發熱，不要自行拆修。",
    },
    sections: [
      {
        heading: "為什麼要先查：放了一整年的機器，第一晚最容易出狀況",
        body: [
          "電暖器一年只用幾週，平常收在櫃子或牆角，冷氣團一來就搬出來整晚開。問題多半不在機器本身多老，而在搬出來那一刻的狀態：插頭積灰、電線被櫃子壓了一年、擺的位置旁邊就是棉被和窗簾。消防署統計，民國 113 年至 2026 年 10 月，全國發生 49 起電暖器火災，造成 1 人死亡、5 人受傷；2026 年 12 月 20 日消防署也再次提醒，冷氣團期間電暖器使用時間與頻率增加，要特別注意用電安全。",
          "下面 5 件事，開機前依序查完再開。順序是先查電、再查位置、最後查使用習慣；任何一項查到異常，先停下來處理，不要想說先開一晚再說。",
        ],
        table: {
          headers: ["查什麼", "合格長相", "查到這樣就停"],
          rows: [
            ["1. 插頭與電線", "乾燥清潔、插緊不鬆、電線完整沒被壓", "破損、變形、鬆動、異常發熱"],
            ["2. 插座", "專用插座，不與高功率電器共用延長線", "只能接在共用延長線上硬撐"],
            ["3. 距離", "與可燃物保持 1 公尺以上", "貼著棉被、窗簾、衣物堆"],
            ["4. 睡前習慣", "定時自動關閉，或入睡前關機拔插頭", "整晚無人看管一直開"],
            ["5. 標識與機況", "有商品檢驗標識，運轉無異音異味", "無標識、異音、焦味、異常發熱"],
          ],
        },
      },
      {
        heading: "第 1、2 件：插頭電線先看，插座要專用",
        body: [
          "先不要插電，把插頭和整條電線看一遍。消防署提醒插頭要保持乾燥清潔；標準檢驗局的電器使用注意事項也寫，插頭與插座要緊密貼合、不可鬆動或插入不完全，拔插頭時握住插頭拔，不要拉扯電線，以免內部銅線斷裂。電線不可綑綁或以重物壓迫，受壓處局部發熱會讓絕緣劣化。搬出來時如果發現電線被家具壓出摺痕、外皮破損，或插頭金屬片變形，這台先不要用，聯絡廠商維修站或考慮汰換，不要自己纏膠帶硬撐——這是本站的實務推論，電線問題不是外觀問題。",
          "插座的部分，標準檢驗局寫得很直接：電暖器消耗電功率較大，應使用專用插座，以避免火災發生；消防署也提醒勿與其他高功率電器共用延長線。白話講，電暖器不要跟吹風機、電鍋、除濕機擠同一條延長線。家裡插座位置不夠，就換一個離專用插座近一點的擺放位置，不要用延長線把機器拖到床邊——床邊正是棉被最容易碰到機器的地方。",
          "順手清一下灰塵：有濾網的機種依說明書定期清洗或更換濾網，灰塵附著會讓進風不足、內部溫度升高；清潔保養前先拔離插頭，並防止水滲入機內。身體潮濕時不要使用電暖器，標準檢驗局提醒水分可能滲入帶電部件造成觸電，剛洗完澡手還濕著，先擦乾再碰開關。",
        ],
        callout: {
          type: "warning",
          title: "插頭摸起來熱，不是正常現象",
          text: "開機一段時間後，插頭或電線摸起來明顯發熱、甚至有焦味，先關機拔插頭，不要繼續開。異常發熱、故障或異音，標準檢驗局的注意事項是立即停止使用並聯絡廠商指定維修站，不要自行更換零件或拆解修理。",
        },
      },
      {
        heading: "第 3 件：距離抓 1 公尺，衣物不要蓋上去烘",
        body: [
          "消防署的數字是與可燃物保持 1 公尺以上。實際擺的時候，把棉被、衣物、窗簾、紙箱、沙發都算進可燃物：臥室最常見的危險擺法，是電暖器放在床邊，半夜棉被滑下來蓋住出風口；客廳則是機器貼著窗簾或沙發扶手。先量出 1 公尺再決定位置，房間太小放不下，就換小一點的機型或改用冷暖空調，不要把距離打折——這是本站的實務推論，距離是這張清單裡最不能妥協的一項。",
          "不要在電暖器上覆蓋衣物，也不要拿來烘乾物品，消防署與標準檢驗局都明文提醒。冬天衣服晾不乾很煩，但把濕衣物蓋在出風口上，等於把熱堵在機器裡。家裡有小孩或寵物會靠近的，本站實務推論是再多留一點緩衝，並確認機器本身有沒有傾倒斷電等安全功能（依商品頁與說明書標示為準），不要只靠大人盯著。",
          "周遭也要騰出對流空間：標準檢驗局提醒使用時要在周遭騰出空間讓暖氣順利對流，出風口溫度較高、保持適當距離並避免觸碰，同時維持室內適當通風。機器塞在牆角被雜物包圍，暖房效果差，熱也散不掉。",
        ],
      },
      {
        heading: "第 4、5 件：睡前關機，老機器看標識",
        body: [
          "消防署建議設定自動關閉電源，或於入睡前先關機，避免熟睡後電暖器持續加溫造成危險；不使用時隨手拔掉插頭。標準檢驗局同樣提醒使用完畢或離開時應關閉電源。白話講，人離開房間、準備睡覺，就不要讓它自己一直開。怕冷的人可以先把房間暖好、睡前關機，棉被蓋好通常就夠；真的需要整晚暖房，先想想冷暖空調是不是更適合那個房間，這是本站的實務推論。",
          "最後看機身標識：電暖器屬標準檢驗局公告應施檢驗商品，貼有商品檢驗標識代表符合檢驗規定。消防署提醒老舊機型應汰舊換新，並選購貼有商品檢驗標識的產品。家裡那台如果標識脫落、型號看不清、運轉有異音或焦味，不要因為還會熱就繼續用。真要換新，先看[電暖器分型與瓦數怎麼選](/blog/heater-buying-guide)，再用[瓦數電費試算](/tools/heater-calculator)算房間坪數需要的瓦數，最後到[8 台電暖器型號清單](/models#heater)逐台看安全功能標示，不要只比價格。",
          "收尾一句：冷氣團來之前，插頭電線、專用插座、1 公尺距離、睡前關機、商品檢驗標識，5 件查完再開機。暖房是為了睡得安穩，不是多一個要半夜起來擔心的東西。",
        ],
      },
    ],
  },
  {
    slug: "dehumidifier-winter-low-temperature-capacity-guide",
    image: "/images/articles/dehumidifier-winter-low-temperature-capacity-guide.webp",
    imageAlt: "冬天客廳窗玻璃凝結水珠，一個人跪著檢查除濕機水箱，旁邊晾衣架晾著衣服的插畫",
    title: "除濕機冬天水變少，多半不是壞了：低溫除霜與擺放 4 個判斷",
    description:
      "夏天一天倒一箱水，冬天開整晚水箱卻只有一點點，先別急著送修。額定除濕量是在室溫 27°C 測的，冬天室溫低、空氣含水少，壓縮機式除濕機還會結霜停下來除霜。先看室溫、濕度設定與擺放位置，再判斷是不是故障。",
    category: "air-conditioner",
    keywords: ["除濕機冬天沒水", "除濕機除濕量變少", "除濕機除霜", "除濕機低溫", "除濕機擺放位置", "除濕機故障判斷"],
    publishedAt: "2026-12-25",
    readingMinutes: 5,
    relatedToolSlug: "dehumidifier-calculator",
    takeaways: [
      "標示的公升數是在室溫 27°C、相對濕度 60% 測的額定值；冬天室溫低很多，水箱水變少是正常現象，不等於機器壞了。",
      "壓縮機式除濕機低溫時蒸發器會結霜，機器會停下壓縮機進入除霜、只送風；標準檢驗局測試顯示，5°C、相對濕度 60% 時除濕能力明顯低於標示值。",
      "先查三件事再懷疑故障：室溫是不是太低、濕度設定是不是已經達標停機、機器是不是貼牆或被衣物擋住進出風。",
      "擺放原則：放房間中央或離牆至少 30 公分、關門窗除濕、不要放進衣櫃或更衣室、不要把衣物蓋在機器上，濾網定期清。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部標準檢驗局《標準與檢驗月刊》171 期〈市售各類除濕機安全與性能之比較〉（壓縮機式除濕機在 5°C、相對濕度 60% 條件下除濕能力明顯降低、遠低於標示值，主因蒸發器結霜進入除霜狀態反覆運作；沸石式除濕能力較不受溫濕度影響，低溫環境建議選沸石式；除濕機適用 CNS 12492）；經濟部標準檢驗局除濕機使用安全提醒（勿在密閉衣櫃或更衣室使用、勿覆蓋衣物、與牆面家具窗簾保持適當距離避免散熱不良、定期清潔或更換濾網、清潔前拔插頭、不使用或長時間外出關閉電源並拔插頭、勿於夜間睡眠或無人看管時使用、故障送廠商指定維修站）；原廠規格標示慣例（額定除濕能力以室溫 27°C、相對濕度 60% 標示，約 15°C 以下自動除霜，見本站除濕機選購文查證紀錄）",
      lastVerified: "2026-12-25",
      note: "各機型除霜啟動溫度、運轉節奏與濕度設定邏輯依自家說明書為準；本文談的是冬天除濕量變少的判斷順序，不取代原廠維修判斷。擺放與時段建議中標明推論者為本站實務推論。",
    },
    sections: [
      {
        heading: "先對條件：標示值是 27°C 測的，冬天房間不是那個溫度",
        body: [
          "除濕機盒子上的公升數，是依 CNS 12492 在室溫 27°C、相對濕度 60% 測出的額定除濕能力。這個條件接近台灣春夏的室內，冬天寒流夜臥室可能只有十幾度，離測試條件差很遠。冷空氣本來能含的水就比暖空氣少，同樣相對濕度 60%，低溫時空氣裡實際的水量少得多，機器能凝結出來的水自然跟著少——這是物理條件變了，不是機器變弱。",
          "標準檢驗局做過不同溫濕度條件的比較測試，結論寫得很白：壓縮機式除濕機在 5°C、相對濕度 60% 的環境下，除濕能力明顯降低、遠低於標示值；反過來在 30°C、相對濕度 80% 時，除濕能力又會明顯高於標示值。所以冬天拿水箱水量去對盒子上的公升數，本來就對不起來。先看房間現在幾度、濕度多少，再決定要不要懷疑機器。",
        ],
        table: {
          headers: ["先看什麼", "正常變少的長相", "比較像故障的長相"],
          rows: [
            ["室溫", "十幾度，機器走走停停、常只送風", "室溫 25°C 以上、濕度高，整天幾乎沒水"],
            ["濕度設定", "已達設定濕度，壓縮機停機只送風", "濕度明顯高於設定，壓縮機卻不啟動"],
            ["擺放位置", "貼牆、塞牆角、進出風被擋", "位置正確、濾網乾淨，仍完全不出水"],
            ["機況", "無異音異味，面板無故障代碼", "異音、焦味、異常發熱、故障代碼"],
          ],
        },
      },
      {
        heading: "低溫結霜：機器不是偷懶，是停下來除霜",
        body: [
          "壓縮機式除濕機的原理，是把空氣吸進來、經過冰冷的蒸發器讓水氣凝結成水。室溫越低，蒸發器表面越容易結霜，霜層堵住空氣通道，除濕就做不下去。標準檢驗局的測試說明，低溫時蒸發器結霜後，機器會進入除霜狀態，運轉一段時間才恢復除濕，如此反覆，所以低溫除濕能力才會大幅下降。原廠規格慣例上，約 15°C 以下多數機型會自動除霜：壓縮機停下、風扇繼續送風把霜化掉，這段時間水箱幾乎不會進水，聽起來像機器在空轉，其實是它在自救。",
          "這也解釋了冬天最常見的誤會：開整晚、水只有一點點。一個晚上裡，機器可能有相當比例的時間在除霜或待機，真正除濕的時間被切掉一大段。本站的實務推論是，寒流夜與其整晚硬開，不如先把房間門窗關好、讓室溫回升一點再除濕，或把除濕時段排在白天室溫較高的時候，同一台機器除到的水會多很多。真的需要在低溫環境長期除濕（例如山區或地下室），標準檢驗局的建議是考慮沸石式（除濕輪）機種，它的除濕能力較不受溫濕度影響；代價是能源效率通常不如壓縮機式，選購前先用本站除濕機計算器對照坪數與耗電再決定。",
        ],
        callout: {
          type: "note",
          title: "只送風不等於故障",
          text: "冬天聽到風扇聲、卻感覺不到壓縮機運轉，常見原因有兩個：正在除霜，或濕度已達設定值停機。先看面板濕度與室溫，再對照說明書的除霜說明，不要一聽到只送風就送修。",
        },
      },
      {
        heading: "擺放位置：冬天更不能貼牆塞牆角",
        body: [
          "位置擺錯，冬天衰減會再放大。標準檢驗局提醒，除濕機不要在密閉的衣櫃或更衣室裡使用，也不要把衣物覆蓋在機器上，並與牆面、家具、窗簾保持適當距離，避免通風不良、散熱受阻。原廠說明書常見的具體數字是與牆壁保持 30 公分以上間距；本站實務推論是放房間中央效果最好，至少不要貼牆、不要塞在沙發與牆的縫裡，進風口與出風口都留出暢通的路。",
          "除濕時關閉門窗，減少室外濕空氣一直補進來；冬天晾衣服想靠除濕機乾衣，衣物掛在機器附近就好，不要掛在正上方、更不要蓋住出風口。濾網也要定期清潔或更換，標準檢驗局提醒清潔前先拔插頭、濾網洗後確實晾乾再裝回；濾網積灰會讓進風量變小，冬天本來就除得慢，再堵一層只會更慢。安全面一併記住：不要在夜間睡眠或無人看管時使用除濕機，不使用或長時間外出就關閉電源並拔掉插頭，這是標準檢驗局的明文提醒。",
        ],
      },
      {
        heading: "什麼時候才真的該送修",
        body: [
          "把條件排除完，剩下的才像故障。本站的判斷推論是：室溫回到 25°C 上下、濕度明顯高於設定值、位置正確、濾網乾淨，連續運轉幾小時水箱仍幾乎沒水，或濕度完全降不下來，就不要再自己猜。出現異音、焦味、異常發熱或面板故障代碼，更是直接停用，依標準檢驗局提醒送廠商指定維修站，不要自行拆修。",
          "反過來，冬天水變少、偶爾只送風、濕度慢慢降但降得比夏天慢，多半是低溫與除霜的正常表現。先量室溫、看濕度設定、把機器移到房間中央離牆 30 公分、關門窗、清濾網，這五步做完再觀察一個晚上，通常就分得出是天氣問題還是機器問題。真要換機或加購，先用本站除濕機計算器算坪數需要的公升數，冬天常開的家庭把低溫衰減算進去、往上選一級，這是本站的實務推論。",
        ],
      },
    ],
  },
  {
    slug: "refrigerator-old-unit-recycling-slip-guide",
    image: "/images/articles/refrigerator-old-unit-recycling-slip-guide.webp",
    imageAlt: "送貨人員用推車把舊冰箱搬出家門，屋主在旁拿著回收聯單仔細核對的插畫",
    title: "冰箱舊換新回收聯單怎麼拿：送貨當天沒拿到第三聯，補助就卡住",
    description:
      "買 1 級能效新冰箱想領汰舊換新補助，舊冰箱被載走還不夠，手上要留環境部廢四機回收聯單第三聯（消費者收執聯）。這張單只能在回收當下由銷售業者或其委託的送貨單位開立，一機一張、回收日期要在補助購買期間內。先講怎麼拿、當場核對什麼，再講沒拿到時還能怎麼補救。",
    category: "refrigerator",
    keywords: ["廢四機回收聯單", "冰箱回收聯單", "回收聯單第三聯", "冰箱舊換新補助", "舊冰箱回收", "沒拿到回收聯單"],
    publishedAt: "2026-12-26",
    readingMinutes: 5,
    relatedToolSlug: "refrigerator-calculator",
    takeaways: [
      "要留的是環境部廢四機回收聯單第三聯（消費者收執聯）：一機一張，回收項目要寫電冰箱，回收日期要在補助購買期間內（能源署問答載明為 2023 年 1 月 1 日至 2026 年 12 月 31 日）。",
      "聯單在回收舊機的當下才開：銷售業者或其委託的送貨單位在現場確認回收品項、填寫聯單、核對欄位後，把第三聯交給你；只買新機、還沒回收舊機，不會有這張單。",
      "同品項、同數量、同時間、同送達地址的回收不用收費；購買時就先跟銷售業者講明要回收舊冰箱、要領聯單，不要等送貨當天才說。",
      "環境部資源循環署公告，2027 年 1 月 1 日起廢四機回收聯單停止發放、填寫及使用（買新汰舊無償回收的規範維持）；趕補助的人，舊機回收與聯單都要在 2026 年底前完成。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署「住宅家電汰舊換新節能補助」補助懶人包（申請文件含環境部廢四機回收聯單第三聯影本、每台檢附一份、回收日期需於補助購買期間內；申請人應於業者至家中回收舊機時索取第三聯，一機一張、回收項目應為冷氣機或電冰箱；補助專線 02-29559666，週一至週日 08:00–21:00）；同站申請問與答 G-5（聯單應在購買新機後且銷售業者有回收廢四機事實才開立，於裝機現場確認回收品項後填寫並交付第三聯）、G-6（銷售業者或委託送貨單位可回收並提供聯單，現場確認欄位無誤後交付第三聯，同品項、同數量、同時間、同送達地址不用收費，購買時先告知回收與領聯單，疑問洽居住地環保局或環境部資源循環署）、G-12（聯單一式三聯，由銷售業者向營業所在地環保局申請，回收日期應在補助購買期間內，即 112 年 1 月 1 日至 115 年 12 月 31 日）、G-14（購買或送貨前先與銷售業者確認回收品項及數量）；環境部資源循環署資源回收網公告（2026-12-14 更新：116 年 1 月 1 日起廢四機回收聯單停止發放、填寫及使用，維持買新汰舊販賣業者應無償回收規範；聯單問題洽資源循環署 02-2370-5888#30253）",
      lastVerified: "2026-12-26",
      note: "本文只談冰箱回收與聯單這一端，不重寫補助申請送件流程。沒拿到聯單的補救段落中，標明推論者為本站實務推論；官方未公告統一補發程序，能否補開或以其他文件替代，須向銷售業者、居住地環保局與補助專線確認後再決定，不要自行假設。",
    },
    sections: [
      {
        heading: "這張單是什麼：第三聯才是你要留的那一聯",
        body: [
          "廢四機指的是電視機、洗衣機、電冰箱與冷暖氣機這四類。換新冰箱時舊的那台被載走，載走的動作本身不產生證明，證明是那張「環境部廢四機回收聯單」。聯單一式三聯，由銷售業者向營業所在地環保局申請；能源署寫得很清楚，申請補助要檢附的是第三聯（消費者收執聯）的影本，每一台申請補助的產品檢附一份，聯單編號不得重複。",
          "三個條件缺一不可：第一，一機一張，買兩台新冰箱、回收兩台舊冰箱，就要有兩張聯單，不能一張抵兩台；第二，回收項目要載明電冰箱（或冷氣機），寫錯品項就對不上申請的產品；第三，聯單上的回收日期要在補助購買期間內，能源署問答載明的期間是 2023 年 1 月 1 日至 2026 年 12 月 31 日。日期落在期間外，作業要點明定不予補助，這不是補件能救的欄位。[補助兩個日期與申請期限](/subsidy-2026)先確認，回收排程不要壓線。",
        ],
        table: {
          headers: ["當場核對", "正確的長相", "有問題的長相"],
          rows: [
            ["哪一聯", "第三聯（消費者收執聯）交到你手上", "只口頭說會寄來，或只給送貨單、簽收單"],
            ["張數", "回收幾台舊冰箱，就有幾張聯單", "兩台舊機只開一張"],
            ["回收項目", "載明電冰箱", "空白，或寫成其他品項"],
            ["回收日期", "就是回收當天，且在 2026 年 12 月 31 日前", "日期空白、寫錯，或排到 2027 年才回收"],
          ],
        },
      },
      {
        heading: "怎麼拿：買的時候先講，回收當下現場開",
        body: [
          "聯單不是買新機就自動附上。能源署問答 G-5 說明，聯單應在購買新機後、且銷售業者確實回收了廢四機（買新汰舊）才開立：送貨到安裝地點時，業者與你在現場確認回收品項符合標準，填寫聯單，核對各欄位無誤，再把第三聯交給你存查。能開單的是銷售業者或其委託的送貨單位（例如物流或經銷商），不是你自己去環保局領一張空白單回來填。",
          "所以順序要排對。第一步，購買時就跟銷售業者講明：要回收舊冰箱、要領廢四機回收聯單，並確認回收的品項與數量——能源署在 G-14 特別提醒，送貨前先確認數量，避免裝機時發現聯單不夠用。第二步，約送貨時間時把新機送達與舊機回收排在同一趟：同品項、同數量、同時間、同送達地址的回收不用收費，四個條件同時成立才在無償範圍內。第三步，舊冰箱搬上車之前，先拿到第三聯、照上表核對四個欄位，再讓車開走。本站的實務推論是，拿到當下順手拍照存檔，紙本收進放發票與保證書的同一個袋子，之後申請時不用翻箱倒櫃找。",
        ],
        callout: {
          type: "note",
          title: "2027 年起聯單停發，回收日期壓線要小心",
          text: "環境部資源循環署公告，2027 年 1 月 1 日起廢四機回收聯單停止發放、填寫及使用，買新汰舊無償回收的規範維持不變。換句話說，2027 年業者照樣要免費載走舊冰箱，但開不出這張聯單；加上補助購買期間到 2026 年 12 月 31 日為止，想領補助的人，舊機回收務必排在年底前完成、聯單當場拿到，不要把回收拖過年。",
        },
      },
      {
        heading: "沒拿到聯單怎麼辦：先分清楚是哪一種沒拿到",
        body: [
          "第一種：舊冰箱是銷售業者載走的，只是當天忘了給第三聯，或你事後弄丟了。這種情況本站的實務推論是，先回頭找銷售業者或當時的送貨單位，報上購買日期、地址與回收日期，請對方查留存聯的紀錄，確認能否補交第三聯或提供聯單資訊；聯單一式三聯、編號不可重複，業者那邊通常留有對應紀錄。官方沒有公告統一的補發程序，所以不要預設一定補得回來——業者處理不了，就打補助專線 02-29559666，或洽居住地環保局、環境部資源循環署（聯單問題 02-2370-5888#30253），問清楚你的情況還能不能申請，再決定下一步。",
          "第二種：舊冰箱根本不是經銷售業者回收的，例如新機還沒到就先請清潔隊載走、送人、賣給二手回收商，或搬家時直接丟掉。這種情況要先有心理準備：聯單的前提是銷售業者有回收事實才開立，舊機已經不在、也沒有業者回收紀錄，本站推論業者很難事後補開一張符合規定的聯單，補助申請缺了這份文件就會卡住。還沒處理舊冰箱的人，這正是要避免的順序——舊機留到新機送達當天，由銷售業者同一趟載走並開單。",
          "第三種：回收排在 2027 年，或聯單日期寫在補助購買期間之外。這不是文件遺失，是資格條件不符：作業要點明定，回收日期非於補助購買期間內者不予補助；再加上 2027 年起聯單停發，事後也無單可補。遇到送貨排程被往後延，先確認舊機回收能不能提前在 2026 年 12 月 31 日前完成，並把結論留文字紀錄，不要只聽口頭保證。排程順序照[補助最後兩週排程順序](/blog/subsidy-last-two-weeks-schedule-guide)走，比較不會卡。",
        ],
      },
      {
        heading: "送貨當天的一分鐘檢查",
        body: [
          "把流程收成一分鐘：舊冰箱上車前，手上有第三聯；張數等於回收台數；回收項目寫電冰箱；回收日期是今天、且在 2026 年 12 月 31 日前；拍照存檔、紙本跟發票保證書放一起。四項都對，這一端就結束了，之後申請補助時把第三聯影本（或線上申請上傳照片）備好即可。",
          "反過來，任何一項不對，當場講、當場改，車還沒開走都好處理；車開走了才發現沒單，就進入上一節的補救流程，時間與結果都不在自己手上。換冰箱前想先估容量與耗電，用本站冰箱計算器把公升數與年耗電對照好，再到[冰箱型號淨價清單](/models#fridge)決定要買哪一台、舊機哪一天回收。",
        ],
      },
    ],
  },
  {
    slug: "ac-install-dangerous-work-notification-2027",
    image: "/images/articles/ac-install-dangerous-work-notification-2027.webp",
    imageAlt: "安裝師傅穿安全帶在陽台檢查冷氣室外機，屋主在門邊指著上方鐵皮屋簷討論安裝位置的插畫",
    title: "2027 年裝冷氣新規上路！3 種高風險施工須事前通報，並非所有安裝都受影響",
    description:
      "2027 年 1 月 1 日起，冷氣安裝只要碰到三種施工方式——上鐵皮、石綿、瓦這類一踩可能破的屋頂，坐吊籠在外牆裝室外機，或是沒地方站、用繩索垂降施工——業者開工前要先做風險評估、做好防護，再向勞動檢查機構通報。不是不能裝，是排程要多留幾天。陽台站著裝、站梯子、水泥屋頂這些常見案子不在通報清單裡，照常施工。買冷氣前先確認室外機放哪裡，就能判斷自己要不要等。",
    category: "air-conditioner",
    keywords: ["冷氣安裝通報", "危險作業通報", "2027 冷氣安裝新制", "吊籠裝冷氣", "鐵皮屋頂裝冷氣", "繩索垂降裝室外機"],
    publishedAt: "2026-12-26",
    readingMinutes: 5,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "2027 年 1 月 1 日起新制上路：上易踏穿屋頂（鐵皮、石綿、瓦等）、坐吊籠、繩索垂降這三種冷氣安裝方式，業者開工前要先風險評估、做好防護並通報，報完照常施工，不是禁止安裝。",
      "通報是業者那一端的事，客人不用自己上網報；客人要做的是買之前先講清室外機預定位置，讓業者判斷施工方式，排程多留幾天彈性。",
      "陽台或外牆有安全站立點、站梯子或合梯、鋼筋水泥平屋頂、室內機安裝維修清洗、吊車只吊機器人員不登高，都不在這次通報清單裡。",
      "法規只寫「作業前」通報，沒有寫死要提前幾天；本站建議這類案子至少預留 3 天給業者評估與通報，這是建議、不是法規規定。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "勞動部職業安全衛生署新聞稿「危險作業風險評估及通報新制明年元旦上路」（2026-12-22 發布：依《職業安全衛生設施規則》第 21 條之 3 公告，自 2027 年 1 月 1 日起施行；雇主使勞工從事法定危險作業前應先風險評估、採取安全防護並向勞動檢查機構通報，紀錄保存 3 年，作業條件變更應重新評估並通報，交付承攬共同作業亦應落實；施行初期規劃 3 個月宣導及輔導期；資訊見職安署官網首頁「勞動檢查」項下「危險作業風險評估及通報平台」）；全國法規資料庫《職業安全衛生設施規則》第 21-3 條（墜落危險作業含易踏穿材料屋頂、繩索作業、吊籠作業，作業前通報勞動檢查機構，變更時亦同；2026-06-30 修正、2027-01-01 施行）與第 225 條（高度 2 公尺以上設置工作台有困難、無其他安全替代措施者得採繩索作業）；《職業安全衛生法》第 43 條（違反第 6 條第 1 項安全衛生設備及措施規定，處新臺幣 5 萬元以上 300 萬元以下罰鍰）",
      lastVerified: "2026-12-26",
      note: "「至少預留 3 天」是本站排程建議，官方公告與條文只寫作業前通報、未明定提前天數，不要當成法規期限。通報平台的實際填寫欄位本站未實填，本文不寫填寫步驟。「不用通報」清單是依第 21-3 條列舉範圍判斷未列入者不屬本次通報範圍，其他既有安全規定仍照常適用；個案施工方式是否屬清單內，以業者現場評估與勞動檢查機構認定為準。",
    },
    sections: [
      {
        heading: "先講結論：不是不能裝，是三種施工方式要先報",
        body: [
          "2027 年 1 月 1 日起，裝冷氣多了一道前置手續，但只碰到少數案子。勞動部在 2026 年 12 月 22 日公告，依《職業安全衛生設施規則》第 21 條之 3，雇主讓勞工做法律列明的「危險作業」之前，要先做風險評估（白話講，就是開工前先想清楚哪裡會出事、防護要怎麼做）、採取安全防護措施，再向勞動檢查機構通報，紀錄留存 3 年；作業條件變了，要重新評估、重新通報。施行初期有 3 個月宣導輔導期，意思是政府先輔導業者熟悉新制，不代表這 3 個月可以不做。",
          "對客人來說，重點只有一句：通報是業者那一端要辦的事，你不用自己上網填任何東西。你會感受到的差別只有排程——如果你的案子屬於要通報的那三種，業者需要時間評估、準備防護與通報，安裝日可能比以前多等幾天，沒辦法今天買、明天硬裝。反過來，不在清單裡的案子完全不受影響。",
        ],
      },
      {
        heading: "哪些要通報、哪些不用：看室外機怎麼裝",
        body: [
          "判斷關鍵不在冷氣品牌或噸數，在師傅要站在哪裡施工。下面三種要通報：第一，上「易踏穿屋頂」，就是鐵皮、石綿板、瓦、木板、塑膠這類人踩上去可能破掉、掉下去的屋頂，條文對這一項沒有設高度門檻，一樓鐵皮屋頂也算。第二，坐吊籠在外牆裝室外機，吊籠就是用鋼索吊在半空中、師傅站在裡面施工的那個平台。第三，繩索垂降：高度 2 公尺以上、沒地方設置工作台、也沒有其他安全替代方式時，師傅用繩索吊著施工。",
          "其餘常見的裝法不在這次清單裡：室外機放陽台、或外牆有安全站立點站著裝，站梯子或合梯施工，在鋼筋水泥平屋頂上裝機，室內機的安裝、維修、清洗，都照常進行。吊車只負責把機器吊上去、人員不登高，也不在清單裡；但吊車如果加掛載人的設備讓師傅上去施工，就要依《起重升降機具安全規則》辦理，那是另一套規定。要注意，「不用通報」不等於「不用防護」，原本的安全規定一條都沒少。",
        ],
        table: {
          headers: ["你家的施工方式", "要先通報嗎", "白話說明"],
          rows: [
            ["上鐵皮、石綿、瓦屋頂裝機或維修", "要", "易踏穿屋頂不限高度，開工前先評估、通報"],
            ["坐吊籠在外牆裝室外機", "要", "鋼索懸吊的施工平台，屬吊籠作業"],
            ["2 公尺以上沒地方站，繩索垂降施工", "要", "屬繩索作業，須由受過訓練的人員施作"],
            ["陽台、外牆有安全站立點安裝", "不用", "不在第 21-3 條列舉清單內"],
            ["站梯子、合梯裝機", "不用", "不在清單內，日常安全防護照常"],
            ["鋼筋水泥平屋頂裝機", "不用", "水泥屋頂不是易踏穿材料"],
            ["室內機安裝、維修、清洗", "不用", "不在清單內"],
            ["吊車只吊運機器、人員不登高", "不用", "加掛載人設備則依起重升降機具安全規則"],
          ],
        },
      },
      {
        heading: "為什麼要多等幾天：法規沒寫死天數，預留是建議",
        body: [
          "先把口徑講清楚：條文寫的是「作業前」通報，勞動部公告也沒有明定要提前幾天。所以如果有人跟你說「法規規定一定要等滿幾天」，那句話沒有官方依據。本站的建議是，這類案子至少預留 3 天給業者——評估現場、準備安全帶與踏板等防護、完成通報、再排師傅檔期，這是排程上的合理緩衝，是建議、不是法規期限。實際要等多久，以業者評估後的排程為準。",
          "業者為什麼不敢跳過這一步？因為責任在雇主那一端：違反安全衛生設備及措施的規定，依《職業安全衛生法》第 43 條可處新臺幣 5 萬元到 300 萬元罰鍰，通報紀錄還要留存 3 年備查。換句話說，師傅到現場才發現要上鐵皮屋頂、又沒通報，正確做法是先停下來補辦，而不是硬著頭皮裝完。客人能幫的忙，就是不要在現場要求師傅「先裝再說」——那等於把風險跟罰則一起推給施工的人。",
        ],
        callout: {
          type: "note",
          title: "趕補助的人，更要提早確認施工方式",
          text: "汰舊換新補助的購買與舊機回收期限到 2026 年 12 月 31 日，申請到 2027 年 1 月 31 日。如果你的案子要上鐵皮屋頂或坐吊籠，又拖到年底最後幾天才買，通報與排程一卡，發票與回收聯單的日期就可能壓線。先確認施工方式、把安裝日排進期限內，再下單，不要買完才發現裝不了。",
        },
      },
      {
        heading: "買冷氣前先確認這 4 件事",
        body: [
          "第一，室外機預定放哪裡：陽台、水泥屋頂、外牆，還是鐵皮屋頂上？位置決定施工方式，施工方式決定要不要通報。第二，屋頂是什麼材質：鐵皮、石綿、瓦都屬易踏穿，鋼筋水泥不是；不確定就拍張照片，買之前先傳給業者看，讓對方先判斷。第三，安裝日期留彈性：屬於要通報的案子，不要把入住、開幕、補助期限壓在安裝日當天，至少多留幾天緩衝，並把約定寫在訂單或對話紀錄裡。第四，現場條件先講清：室外機位置有沒有站立點、要不要吊車、管線怎麼走，資訊越完整，業者評估越快，臨時變更施工方式的機會越低——條件一變，通報也要跟著重辦，反而更慢。",
          "把這 4 件事確認完，多數人會發現自己的案子根本不用等；真的屬於要通報的那三種，提早講、留好時間，安裝照樣順利進行。[標準安裝含什麼先確認](/blog/ac-install-pitfalls)，加價項目用[安裝加價預判器](/tools/ac-install-cost-estimator)估一遍，再跟業者確認報價與排程。趕補助的，[趕補助安裝排程先看日期](/subsidy-2026)。",
        ],
      },
    ],
  },
  {
    slug: "washing-machine-lunar-new-year-blanket-washing-guide",
    image: "/images/articles/washing-machine-lunar-new-year-blanket-washing-guide.webp",
    imageAlt: "過年前在陽台把厚棉被摺好準備放進滾筒洗衣機，旁邊晾著洗好的被單的插畫",
    title: "洗衣機過年大洗棉被：先看洗標和行程公斤數，一次只洗一條",
    description:
      "過年前想把棉被整條丟進洗衣機，先停一下：能不能洗看棉被的洗標，洗不洗得動看洗衣機的大件或寢具行程上限，不是看機身標的最大公斤數。一次只洗一條、摺好再放、洗完能不能烘又是另一回事。這篇照官方手冊的順序，把過年大洗棉被的判斷一次講完。",
    category: "washing-machine",
    keywords: ["洗衣機洗棉被", "棉被機洗公斤數", "大件行程洗棉被", "棉被洗標", "棉被烘乾", "過年洗棉被"],
    publishedAt: "2026-12-27",
    readingMinutes: 5,
    relatedToolSlug: "washing-machine-calculator",
    takeaways: [
      "能不能機洗先看棉被洗標：水洗符號（盆子）畫叉就不要整件丟進洗衣機；盆子裡的數字是最高水溫，下面有槓代表要溫和或極輕柔處理。",
      "機身標的公斤數不是棉被上限，要看大件／寢具行程的容量：例如 Panasonic NA-V170MDH／NA-V150MDH 手冊寫大件行程洗衣一般 5 公斤以下、洗衣到乾衣 4 公斤以下，各品牌各機型不同，查自己那台的手冊。",
      "一次只洗一條：三星台灣官方提醒，毛毯或被子無論大小最好一次僅清洗一件，蓬鬆織物要先浸泡到水裡，超載會傷洗衣機也傷被子。",
      "能洗不代表能烘：同一本 Panasonic 手冊寫明棉被不能烘乾。洗標的翻滾烘乾符號（方框裡有圓）畫叉、或手冊寫不能烘，就乖乖晾乾，完全乾了再收。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "Panasonic 台灣滾筒式洗衣乾衣機 NA-V170MDH／NA-V150MDH 使用說明書（大件行程清洗毛毯或棉被，洗衣一般 5 公斤以下、溫水 5 公斤以下，洗衣～乾衣容量 4 公斤以下，建議使用液體洗劑約 35～40ml；可洗有處理標示圖的毛毯與化纖 100% 棉被，棉被不能烘乾、外層棉被不能烘乾；不可以洗：毛頭 10mm 以上長毛絨毛毯、100% 羊毛等毛毯、2 條以上毛毯、羽絨被、2 條以上被單、電熱毯、沒有處理標示圖的衣物與防水性床單被套，不要使用毛毯洗衣用網袋；放入方法：大件 4 摺、棉被 3 摺、兩端向內側摺疊，在洗衣槽內以屏風折法 6 摺放入）；台灣三星電子官方支援頁「洗滌大型衣物或物件時的注意事項」（洗滌超大型厚重物件可能超載、導致洗衣機或衣物損壞；蓬鬆織物如毛毯、棉被、超細纖維被在洗程前要浸泡到水中；毛毯或被子無論大小最好一次僅清洗一件，一次兩件不同大小毛毯會因不平衡降低脫水性能；洗床單或床罩建議洗衣量 3.5 公斤或以下）；經濟部織品標示基準第 5 點及附表二洗標圖案（洗燙處理方法應依附表二洗標圖案標示）",
      lastVerified: "2026-12-27",
      note: "本文只談過年大洗棉被的實作順序：公斤數怎麼看、洗標怎麼判、烘乾怎麼決定。文中公斤數是單一機型手冊的例子，不可套用到其他品牌與機型；自己那台的大件／寢具行程上限與能不能洗棉被，以該機型說明書為準。羽絨被、羊毛被等特殊被子的洗法不在本文範圍，手冊列為不可洗的就不要硬洗。標明推論者為本站實務推論。",
    },
    sections: [
      {
        heading: "第一關看洗標：盆子畫叉，這條被就不要機洗",
        body: [
          "過年大洗最常見的錯誤，是先看洗衣機夠不夠大，卻沒看棉被自己能不能下水。台灣的織品標示基準規定，洗燙處理方法要依附表二的洗標圖案標示，也就是被子角落那排小符號。洗棉被先認三個：水洗是盆子形狀，盆子裡的數字是最高水溫，盆子下面一槓是溫和處理、兩槓是極輕柔處理，盆子畫叉就是不可以水洗；翻滾烘乾是方框裡有一個圓，圓裡一個點是較低溫度烘乾、兩個點是一般溫度，畫叉是不可用機器烘；自然乾燥是方框，裡面直線是懸掛晾乾、橫線是平攤晾乾。",
          "判讀順序很簡單：盆子沒畫叉，才有資格進洗衣機，水溫不要超過盆子裡的數字，下面有槓就選溫和的洗程；盆子畫叉、但專業維護的圓圈裡有 P 或 F，意思是送專業乾洗，不要自己洗；兩個都畫叉，就不要整件洗，勤洗被套、髒污先問買的店家或專業洗衣店能不能處理。沒有洗標、或洗標已經洗到看不清的被子，本站的推論是當作不可機洗處理——Panasonic 手冊也明寫，不要洗沒有處理標示圖的衣物。材質名稱不能代替洗標：同樣叫化纖被，有的標可水洗、有的標不可水洗，每一條都要翻自己的標。",
        ],
        table: {
          headers: ["洗標符號", "長相", "過年大洗怎麼判"],
          rows: [
            ["水洗", "盆子，裡面有數字", "可機洗，水溫不超過數字；下面有槓選溫和洗程"],
            ["不可水洗", "盆子畫叉", "不要整件丟洗衣機，看圓圈符號決定送洗"],
            ["翻滾烘乾", "方框裡有圓，圓裡有點", "可機器烘，一個點用低溫；畫叉不可烘"],
            ["自然乾燥", "方框裡有直線或橫線", "直線懸掛晾乾、橫線平攤晾乾，照標示晾"],
            ["專業維護", "圓圈裡有 P、F 或 W", "送專業乾洗或濕洗；畫叉不可專業維護"],
          ],
        },
      },
      {
        heading: "第二關看行程公斤數：機身標 17 公斤，不等於能洗 17 公斤的被",
        body: [
          "洗衣機門上或型錄上的公斤數，是一般衣物的最大洗滌容量；棉被、毛毯這種大件蓬鬆物，各品牌都在手冊裡另外給一個小得多的上限。舉一個查得到的例子：Panasonic NA-V170MDH／NA-V150MDH 的說明書寫，大件行程可以清洗毛毯或棉被，洗衣一般 5 公斤以下、溫水 5 公斤以下，如果要洗衣接著乾衣，容量降到 4 公斤以下；可洗的棉被限化纖 100%，而且寫明棉被不能烘乾。這台機身的一般洗衣容量遠大於 5 公斤，但洗被子的上限就是手冊寫的那個數字，超過就是超載。",
          "三星台灣的官方支援頁講得更白：洗滌超大型厚重物件可能已經超載，會導致洗衣機或衣物損壞；毛毯或被子無論大小，為了安全和洗淨，最好一次僅清洗一件；洗床單或床罩，建議的洗衣量是 3.5 公斤或以下。所以實作順序是：先秤被子的乾重（抱著被子站上體重計，減掉自己的體重就好，這是本站的實務推論），再翻自己洗衣機說明書的大件、寢具或毛毯行程那一頁，對照上限；手冊沒寫棉被、只寫床單被套的行程，不要自己推論棉被也能洗。被子乾重就接近上限、或摺好放進去塞滿整個槽沒有翻動空間，就改送洗衣店，過年前送洗的人多，提早幾天送比除夕前硬塞一台洗衣機划算。",
        ],
        callout: {
          type: "note",
          title: "這些被子手冊直接寫不可以洗",
          text: "以 Panasonic NA-V170MDH／NA-V150MDH 手冊為例，不可以洗的包括：羽絨被、100% 羊毛等毛毯、毛頭 10mm 以上的長毛絨毛毯、電熱毯（含套子）、一次 2 條以上毛毯或被單、防水性床單或被套。你的被子在這張清單裡，就不要因為過年想大洗而破例，送專業處理或只洗被套。",
        },
      },
      {
        heading: "真的要洗：摺法、洗劑和一次一條的順序",
        body: [
          "兩關都過了，才進到洗的順序。第一，先拆被套分開洗，被芯單獨一條進槽，不要被套、床單、枕頭套全塞在一起——三星官方提醒，一次放兩件不同大小的毛毯會因為不平衡降低脫水性能，蓬鬆織物還要在洗程開始前先浸泡到水裡，沒泡透的被子浮在水面上，洗不淨又容易偏心。第二，摺好再放：Panasonic 手冊的放入方法是棉被 3 摺、大件 4 摺，兩端向內側摺疊，在洗衣槽內以屏風折法（像摺扇一樣來回摺）放入，不要捲成一團塞進去，也不要用毛毯洗衣用網袋，手冊明寫絕對不要使用。直立式洗衣機的放法各品牌不同，照自己那台的手冊圖示摺，重點一樣：平整、平均、不要一邊厚一邊薄。",
          "第三，洗程選大件、寢具或毛毯行程，水溫守洗標上限，洗劑照手冊與洗劑瓶身的用量，不要因為被子大就加倍倒——Panasonic 手冊對大件行程建議使用液體洗劑，量約 35～40ml，這是該機型的數字，你的機型照自己的手冊。洗劑太多泡沫沖不乾淨，殘留在被芯裡，過年蓋起來反而悶癢。第四，洗完立刻取出攤開，不要讓濕被子在槽裡悶著；脫水後如果明顯偏心、機器跳動或發出撞擊聲，先停機把被子重新攤平再單獨脫水，不要硬讓它轉完，這是本站的實務推論。",
        ],
      },
      {
        heading: "洗完能不能烘：能洗和能烘是兩張不同的許可",
        body: [
          "最後一關最容易被跳過：洗標的翻滾烘乾符號沒畫叉、洗衣機手冊也沒寫不能烘，兩個條件都成立，才可以進烘乾。前面舉的 Panasonic 手冊就寫明棉被不能烘乾、外層棉被不能烘乾，棉毯也不能烘乾以免縮水——也就是說，那台機器洗完棉被，還是要拿出來晾。洗脫烘一體機的乾衣容量通常又比洗衣容量小，行程表上洗衣到乾衣的上限（上例是 4 公斤）就是為此而寫，不要用洗衣的上限去推烘乾。",
          "不能烘的被子，照洗標的自然乾燥符號晾：懸掛的用兩根竿子或曬被架把被子攤到最大面積，平攤的放在通風處，晾的過程中翻面、拍鬆，讓中間的填充層也乾透。本站的推論是，判斷乾沒乾不要只摸表面，用手壓進被子最厚處，摸起來還有涼意或潮氣就再晾半天；沒全乾就摺起來收進櫃子，過年後拿出來就是一股霉味，整條重洗。過年前排大洗的順序，建議把棉被排在有太陽、通風好的那幾天先洗，床單被套這種小件留到最後，免得被子晾不乾、床上沒被子蓋。還在挑新洗衣機、想先算家裡人口和衣量要買幾公斤，用本站洗衣機計算器先對照容量，再去看各機型手冊的大件行程上限，兩個數字一起看，才不會買大台卻洗不了被。",
        ],
      },
    ],
  },
  {
    slug: "heater-vs-heat-pump-ac-winter-cost",
    image: "/images/articles/heater-vs-heat-pump-ac-winter-cost.webp",
    imageAlt: "冬天想暖怎麼選比較划算對照圖：左邊葉片式電暖器 1 度電約 1 度熱，右邊冷暖型冷氣 1 度電約 3 度熱",
    imagePortrait: true,
    title: "冬天想暖怎麼選比較划算？電暖器 vs 冷暖型冷氣，先看你開多久",
    description:
      "先講結論：每天開好幾小時、要暖整間房，冷暖型冷氣比較划算；偶爾用一下、只暖身邊一小塊，電暖器比較方便。差別在原理——電暖器 1 度電約換 1 度熱，冷暖冷氣是把室外的熱搬進來，1 度電約搬 3 度熱上下。這篇把電費算例、適合情境和電暖器分型一次講清。",
    category: "air-conditioner",
    keywords: ["電暖器 vs 冷氣暖氣", "冷暖型冷氣電費", "冬天取暖怎麼選", "電暖器電費", "暖房 COP", "葉片式電暖器"],
    publishedAt: "2026-12-27",
    readingMinutes: 5,
    relatedToolSlug: "heater-calculator",
    takeaways: [
      "長期開、暖整間選冷暖型冷氣；偶爾用、小空間、租屋不能裝，選電暖器。先看使用習慣，再看機器。",
      "電暖器是電直接發熱，1 度電約換 1 度熱；冷暖冷氣是搬熱，暖房效率（COP）約 3 倍上下是保守概估，額定規格算出來常見約 4 倍，寒流太冷時會下降。",
      "算例：1500W 電暖器開滿 8 小時約 12 度電、54 元（每度 4.5 元估算）；同樣熱量用冷暖冷氣，約只要 1/3 到 1/4 的電。都是開滿上限，恆溫跳停後實際較低。",
      "電暖器也要分型：葉片式慢熱但熱得穩、不乾燥；陶瓷和碳素才是開了就熱。擺放離可燃物 1 公尺以上、不要用延長線。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "台灣三洋官方網站 SAC-V28HJ3／SAE-V28HJ3 規格（暖房能力 2.8kW、暖房消耗電力 0.650kW，額定暖房 COP 約 4.3）；內政部消防署電暖器使用提醒（與可燃物保持 1 公尺以上、不烘衣物）；經濟部標準檢驗局電暖器選購指南（葉片、陶瓷、碳素等類型特性）；電費以本站假設每度 4.5 元估算",
      lastVerified: "2026-12-27",
      note: "「約 3 倍」是常見水準的保守概估，不是每台每晚的保證值：實際暖房效率依機型規格、室外溫度與除霜而定，寒流低溫時會下降。文中電費是假設明示的算例（開滿上限、每度 4.5 元），不保證實際帳單省多少；自家冷氣的暖房 COP 用規格表的暖房能力除以暖房消耗電力自己算。冷氣暖氣一小時與一整個冬天的細算，見站上《冷氣開暖氣耗電嗎？》一文，本文只做選購判斷分工。",
    },
    sections: [
      {
        heading: "先給判斷：你開多久、要暖多大，答案就出來了",
        body: [
          "冬天想暖，很多人先比機器，其實先比自己的使用習慣就好。每天晚上開好幾個小時、希望整個客廳或臥室都暖，冷暖型冷氣比較划算，因為它用同樣的電能送進好幾倍的熱量，開越久差距越大。反過來，一週用沒幾次、只想洗澡前暖一下浴室門口、坐在書桌前暖手腳，或是租屋不能裝冷氣、房東不給打孔，電暖器插電就能用、還能搬來搬去，方便就是它的價值，這種用法電費差距其實沒多少錢。",
          "還有一個常被跳過的情況：家裡本來就有冷暖型冷氣，只是從來沒開過暖氣功能。先開來試一晚再說，不用急著買電暖器——暖房能力夠不夠、電費多少，試一晚就知道，真的不夠暖再補一台電暖器局部加強，兩種一起用也是常見的搭配（這是使用情境的推論）。",
        ],
        table: {
          headers: ["你的情況", "比較適合", "理由一句話"],
          rows: [
            ["每天開 4 小時以上、暖整間房", "冷暖型冷氣", "搬熱效率高，開越久電費差距越大"],
            ["偶爾用、一次 1–2 小時", "電暖器", "插電就用，不用為少用幾次裝一台冷氣"],
            ["只暖書桌、床邊一小塊", "電暖器（陶瓷／碳素）", "對著人暖就好，不用暖整個空間"],
            ["租屋、不能打孔裝冷氣", "電暖器", "可移動，搬家帶著走"],
            ["浴室洗澡前後短暫取暖", "電暖器（防潑水型）", "選 IPX4 以上、壁掛或放乾燥處，安全優先"],
            ["家裡已有冷暖冷氣", "先開暖氣試一晚", "不用多買，不夠暖再局部補電暖器"],
          ],
        },
      },
      {
        heading: "為什麼差這麼多：一個是發熱，一個是搬熱",
        body: [
          "電暖器的原理很直白：電通過電熱絲、陶瓷片或葉片裡的加熱油，把電能直接變成熱，1 度電進去，約 1 度熱出來，不多也不少，這是物理上限，各品牌都一樣。所以電暖器之間比的不是誰比較省電，而是熱得快不快、穩不穩、安不安全。",
          "冷暖型冷氣走的是另一條路：它不自己發熱，而是用壓縮機把室外空氣裡的熱搬進室內。這個「搬熱倍率」有個名字叫暖房 COP，白話講就是用 1 度電搬進幾度熱。查一台公開規格就懂：台灣三洋官網一台 2.8kW 冷暖機型，暖房能力 2.8kW、暖房消耗電力 0.650kW，相除約 4.3，也就是額定條件下 1 度電約搬進 4.3 度熱。圖上寫「約 3 度熱」是保守的概估說法，實際依機型和室外溫度而定；寒流來、戶外太冷的時候，搬熱變吃力，效率會下降，室外機還要停下來除霜幾分鐘，那段時間暖氣會暫停，這都是正常現象，不是機器壞掉。",
        ],
        callout: {
          type: "note",
          title: "不要把「3 倍」當保證值",
          text: "COP 是規格表在額定條件下算出來的數字，房間隔熱差、門窗漏風、設定溫度拉太高，實際效率都會打折。買冷暖機型前，翻規格表用「暖房能力 ÷ 暖房消耗電力」算自己那台的 COP，比聽一句「省電 3 倍」實在。",
        },
      },
      {
        heading: "電費算給你看：同樣一晚，差多少錢",
        body: [
          "用本站一貫的估算口徑算一次：每度電 4.5 元（實際以你家電費級距為準，冬天是非夏月電價，級距越高每度越貴）。一台 1500W 電暖器開滿 8 小時，用電 1.5kW × 8 小時 ＝ 12 度，約 54 元。同樣的 12 度熱量如果用冷暖冷氣搬，COP 約 3 時用電約 4 度、約 18 元；COP 約 4 時用電約 3 度、約 13.5 元。一個冬天開 60 晚，差距就是兩千多元上下——這是假設明示的算例，不是保證你家帳單會省這個數字，因為兩邊實際都不會整晚開滿：電暖器恆溫到溫會跳停，冷氣變頻也會降載，實際耗電都比開滿上限低。細算看[冷氣開暖氣一小時多少錢細算](/blog/ac-winter-heating-cost-calculation)。",
          "反過來看偶爾用的情況：800W 小電暖器睡前開 2 小時，用電 1.6 度、約 7 元，一個月用 10 次也才約 70 元。這種用法為了省電去裝冷暖冷氣，安裝費要攤很多年才回本，電暖器的方便完全值得。所以划不划算，關鍵永遠是開多久、暖多大，不是機器本身誰贏。",
        ],
        table: {
          headers: ["算例（每度 4.5 元估算）", "用電", "約多少錢"],
          rows: [
            ["1500W 電暖器開滿 8 小時", "12 度", "約 54 元"],
            ["同樣熱量，冷暖冷氣 COP 約 3", "約 4 度", "約 18 元"],
            ["同樣熱量，冷暖冷氣 COP 約 4", "約 3 度", "約 13.5 元"],
            ["800W 電暖器開 2 小時（偶爾用）", "1.6 度", "約 7 元"],
          ],
        },
      },
      {
        heading: "選電暖器先分型：葉片慢熱、陶瓷碳素快熱",
        body: [
          "圖左畫的是葉片式電暖器，它的性格是慢熱：開機後要等葉片和裡面的油熱起來，房間才慢慢暖，但暖起來之後熱得均勻、不乾燥，也沒有風扇噪音，適合整晚開著睡覺。陶瓷式和碳素式剛好相反，開了幾秒就熱，對著人照立刻有感，適合書桌、床邊、洗澡前這種短時間局部取暖，但關掉就涼、離遠了就沒感覺。對流式靠空氣自然循環暖整間，速度在中間。先想清楚你要的是「整間慢慢暖」還是「人立刻暖」，型就選對了；瓦數怎麼抓，[電暖器瓦數試算](/tools/heater-calculator)照坪數對照（本站假設每坪 100–150W，台灣沒有官方公式）。",
          "安全口徑照消防署的提醒：電暖器運轉時與窗簾、棉被、衣物等可燃物保持 1 公尺以上，不要拿來烘衣物；台電也提醒大功率電器不要用延長線，插牆上獨立插座。浴室要用，選有防潑水等級（IPX4 以上）並固定在乾燥位置，手濕不要碰開關。買之前確認有商品檢驗標識、傾倒斷電和過熱保護，這幾樣比造型重要。",
        ],
      },
      {
        heading: "選冷暖冷氣先確認兩件事",
        body: [
          "第一，看暖房能力，不要只看冷房噸數。規格表上冷房和暖房是兩個數字，冬天夠不夠暖看暖房 kW，順手把 COP 算出來跟同級機型比。第二，確認你家真的裝得了：室外機位置、管線怎麼走、租屋要不要房東同意，這些在買之前先講清，免得買了裝不了。已經有冷暖機型的，先把濾網清乾淨、風向朝下、溫度設在舒適就好不要拉太高，暖房效果和電費都會好很多。想換冷暖機的到[冷暖機型號與補助淨價](/models#ac)挑，[補助到 12/31 先排安裝](/subsidy-2026)。",
        ],
      },
    ],
  },
  {
    slug: "tv-clearance-display-stock-warranty-guide",
    title: "電視清倉怎麼看：製造年份、展示機與保固起算，買前先查這幾處",
    description:
      "春節後賣場清倉電視，先分清楚是展示機、未拆箱的庫存機，還是正常新機。製造年份依法要標在機身上，翻到背面標籤就查得到；展示機要現場看螢幕、配件與展示模式；保固從哪天起算、面板保幾年，看保證書與該型號的官方條款，不要只聽口頭說。這篇把查證順序一次講完，不編折扣、不猜價格。",
    category: "tv",
    keywords: ["電視清倉", "展示機電視", "庫存機電視", "電視製造年份", "電視保固起算", "電視面板保固", "年後買電視"],
    publishedAt: "2026-12-28",
    readingMinutes: 5,
    relatedToolSlug: "tv-distance",
    takeaways: [
      "先問三句話分清楚是哪一種：拆過箱嗎？插電展示過嗎？原箱與配件齊嗎？展示機、庫存機都不是不能買，但檢查重點完全不同，通路用詞不一，不要只聽名稱。",
      "製造年份不用猜：依經濟部「電器及電子商品標示基準」，製造年份與製造號碼要標在商品本體、正常安裝後可隨時檢視處。電視多半在背面標籤（本站實務觀察），型號、年份、製造號碼一次對完，再跟紙箱和保證書核對。",
      "展示機現場看三處：螢幕切純色畫面看有沒有烙印、亮暗點與刮傷；遙控器、腳架、螺絲、電源線齊不齊；回家後記得把展示模式切回家用模式，設定一直被重置多半是還停在展示模式。",
      "保固起算看保證書，不看口頭：消費者保護法第 25 條規定，保證書應載明保證期間及其起算方法、製造號碼與交易日期。面板延長保固多半是指定型號限定，清倉機要確認自己這台適不適用、要不要註冊，並請店家寫在訂單上。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部「電器及電子商品標示基準」（硬體商品應標示商品名稱及型號、原產地、製造年份及製造號碼等，製造年份及製造號碼應於商品本體標示、位置為正常安裝後使用時可隨時檢視處，112 年 5 月 18 日生效版）；消費者保護法第 25 條（全國法規資料庫：保證書應載明商品名稱種類數量與製造號碼、保證內容、保證期間及其起算方法、製造商與經銷商名稱地址、交易日期）；Sony Store 台灣官方商品頁範例（多款電視標示保固 24 個月，依型號而定）；LG 台灣官方商品頁範例（指定 OLED evo G6 等系列標示 5 年面板保固，第一年涵蓋面板、零件與人工，第二至第五年涵蓋面板與零件，其他零件維護與人工另計）；Samsung 官方支援說明（零售展示模式會播放廣告影片或讓設定回復預設，家用應切換為 Home 模式）；財政部節能電器退還減徵貨物稅專區（退稅對象為 1 級或 2 級新冷氣、冰箱、除濕機，電視不在範圍內）",
      lastVerified: "2026-12-28",
      note: "展示機與庫存機的現場檢查清單為本站整理的查證方法，各通路對展示機、庫存機的定義、配件與保固條件不同，實際以購買通路與品牌保證書載明內容為準；文中保固年數是官方商品頁的型號範例，不可套用到其他品牌與型號。本文不編造清倉折扣與價格，標明推論者為本站實務推論。",
    },
    sections: [
      {
        heading: "先分清楚是哪一種：展示機、庫存機，查的東西不一樣",
        body: [
          "清倉電視便宜有便宜的理由，第一步不是比價，是先問清楚你買的到底是哪一種。展示機是擺在賣場牆上或架上、插著電播畫面給人看的那一台，螢幕已經工作過一段時間，配件可能被拆下來分開放；庫存機是沒賣掉、還躺在倉庫裡的舊型號或舊年份機器，多半未拆箱，問題不在使用時數，而在型號新舊與保固條件；正常新機則是當季型號、未拆箱，清倉只是檔期促銷。三種都不是「有問題」，但你該查的東西完全不同。",
          "通路對這幾個詞的用法不完全一致，所以不要只聽名稱，直接問三句話：這台拆過箱嗎？插電展示過嗎？原箱、遙控器、腳架和螺絲都齊嗎？答案寫進訂單或報價單，之後有爭議才有依據（這是本站的實務推論）。如果店家說是庫存機卻拿不出原箱、或說是新機但機身標籤年份明顯是前幾年，先停下來把下一節的標籤查完再決定。",
        ],
        table: {
          headers: ["種類", "怎麼認", "買前重點查"],
          rows: [
            ["展示機", "擺在賣場、插電播畫面，配件分開放", "螢幕烙印與亮暗點、配件齊不齊、展示模式、保固起算"],
            ["庫存機", "未拆箱的舊型號或舊年份，放在倉庫", "製造年份、型號規格是否符合需求、保固條件、軟體更新"],
            ["正常新機清倉", "當季型號未拆箱，檔期促銷", "型號與尺寸是否合用、總價含不含壁掛與搬運"],
          ],
        },
      },
      {
        heading: "製造年份怎麼查：翻到背面標籤，不用解讀型號密碼",
        body: [
          "製造年份在台灣不用猜，也不用上網查序號解碼。經濟部的「電器及電子商品標示基準」規定，硬體商品要標示商品名稱及型號、原產地、製造年份及製造號碼，而且製造年份與製造號碼要標在商品本體上、正常安裝後使用時可隨時檢視的地方。電視的這張標籤多半貼在背面（本站實務觀察），請店員把電視轉過來或拍照給你看，型號、製造年份、製造號碼一次對完；未拆箱的庫存機，先看紙箱外標籤，開箱後再跟機身標籤核對一次。",
          "年份舊不等於機器壞，但有兩件事要先想清楚。第一，型號年份代表的是那一年的規格：面板種類、更新率、HDMI 規格、智慧系統版本都停在那一年，買前對照自己的需求，不要用今年的規格印象去買前年的型號。第二，軟體更新與零件供應能支援多久，各品牌各型號不同，本站的推論是年份越舊、支援期越可能接近尾聲，介意的人直接問品牌客服這台型號的更新與維修支援到什麼時候，問不到明確答案，就把這點算進價格判斷裡，不要事後才發現。",
        ],
        callout: {
          type: "note",
          title: "型號裡的年份代碼，不要自己解讀",
          text: "各品牌型號編碼規則不同，同一串字母在不同品牌意思不一樣，網路上的解碼表也可能過期。判斷年份以機身標籤標示的製造年份為準，型號只用來核對規格與保固，不要拿型號猜年份。",
        },
      },
      {
        heading: "展示機現場查三處：螢幕、配件、展示模式",
        body: [
          "展示機最怕的是螢幕已經被靜態畫面「烙」出痕跡，尤其是 OLED 類面板，長時間播同一個台標、價格牌或示範畫面，本站的推論是殘影風險比一般家用高。現場請店員切到純白、純灰、純黑畫面各看一次（多數電視的設定或診斷選單裡有，或用手機投放純色圖片），看有沒有固定位置的淡淡圖案、亮點、暗點和刮傷；邊框與背板也繞一圈看有沒有撞痕。有些機型的設定裡看得到使用時數，看不到的就請店家說明展示了多久並寫在訂單上，不要自己猜一個時數出來。",
          "配件是第二個容易漏的：遙控器是不是原廠那一支、腳架與固定螺絲在不在、電源線齊不齊、壁掛用的螺絲孔有沒有被鎖壞。展示機的配件常被拆去別台用，缺了腳架螺絲這種小東西，回家才發現電視站不穩，再回店裡找就很麻煩。第三是展示模式：Samsung 官方支援說明寫得很清楚，零售展示模式會一直播廣告影片、或讓設定自動回復預設，家用要切換成 Home 模式。其他品牌也有類似的商店模式，買展示機回家第一件事，就是進設定確認使用模式是家用，順便恢復原廠設定、重新跑一次開機設定，畫質和音量才會回到正常範圍。",
        ],
      },
      {
        heading: "保固起算：保證書寫什麼，才算什麼",
        body: [
          "清倉機最後一關是保固，而且要分兩層看：整機保幾年、面板保幾年，起算日又是哪一天。消費者保護法第 25 條規定，企業經營者保證商品品質時應主動出具書面保證書，保證書要載明保證期間及其起算方法、製造號碼、交易日期等事項。換句話說，起算方法本來就應該寫在保證書上：是從購買日、交貨日還是安裝日起算，翻保證書看，不要只聽「保固照常」四個字。展示機、庫存機更要請店家把起算日與保固年數寫在訂單上，口頭承諾事後很難舉證（本站實務推論）。",
          "面板延長保固尤其要看型號限定。舉兩個查得到的官方範例：Sony Store 台灣多款電視商品頁標示保固 24 個月；LG 台灣指定 OLED evo 系列標示 5 年面板保固，但細則寫明第一年涵蓋面板、零件與人工，第二至第五年只涵蓋面板與零件，其他零件維護與人工費用另計。這些都是特定型號的條件，清倉的舊型號、展示機適不適用、有沒有註冊期限，要對照該型號的官方頁面或直接問品牌客服，確認後再買。最後提醒一句總價算法：電視不在住宅家電汰舊換新補助與節能電器貨物稅退稅的範圍內（退稅對象是冷氣、冰箱、除濕機），清倉電視的總價就是售價加壁掛、搬運等費用，不要把別的家電的補助算進來。尺寸還沒定的，先用[電視距離與尺寸速算](/tools/tv-distance)對照客廳距離，[壁掛還是電視櫃](/blog/tv-wall-mount-vs-tv-stand-cabinet-guide)與搬運路線也先量好，清倉機通常不等人，量好再下手才不會買錯尺寸。",
        ],
      },
    ],
  },
  {
    slug: "company-year-end-party-prize-appliance-buying-guide",
    title: "公司尾牙獎品採購怎麼挑？預算分級先想安裝，免安裝的最好送",
    description:
      "給福委和老闆的一篇：尾牙家電獎品先分預算級距，再看要不要安裝。除濕機、空氣清淨機、電暖器這類插電就能用的最好送；冷氣、冰箱、洗衣機抽中還要貼安裝搬運費，補助又多半領不到。還有一個 2 萬元的扣繳門檻，採購前先算進去。",
    category: "air-conditioner",
    keywords: ["尾牙獎品採購", "公司尾牙獎品", "尾牙抽獎家電", "福委採購", "機會中獎扣繳", "免安裝家電"],
    publishedAt: "2026-12-29",
    readingMinutes: 5,
    relatedToolSlug: "dehumidifier-calculator",
    takeaways: [
      "最好送的是免安裝家電：除濕機、空氣清淨機、電暖器、微波爐這類插電就能用，抽中當晚就能帶回家，不用約師傅、不用量門寬。",
      "冷氣、冰箱、洗衣機當獎品，中獎人多半要自己貼安裝、搬運或舊機處理的錢；冷氣冰箱的汰舊換新補助還要求發票不打統編、住宅非營業用，公司採購通常領不到那 3,000 元。",
      "預算分級先看 2 萬元這條線：摸彩獎品屬機會中獎所得，境內居住者按 10% 扣繳，應扣稅額不超過 2,000 元免扣繳，也就是獎額 2 萬元以內不用現場預扣，超過就要中獎人先繳現金給公司代繳。",
      "真的想送大台家電，改送同額禮券或提貨券，讓中獎人自己選型號、自己約安裝；堅持送實機，就把安裝費算進預算一起包，不要讓獎品變負擔。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "全國法規資料庫《各類所得扣繳率標準》第 2 條第 1 項第 7 款（競技競賽機會中獎按給付全額扣取 10%）與第 13 條（每次應扣繳稅額不超過 2,000 元免予扣繳）；財政部稅務入口網節能電器退還減徵貨物稅規定（1、2 級除濕機依額定除濕能力退 500／900／1,200 元，購買次日起 6 個月內申請，至 2029 年 12 月 31 日）；經濟部能源署住宅家電汰舊換新節能補助（1 級冷氣冰箱每台 3,000 元，發票不得有買受人統編、限住宅非營業用，購買與舊機回收至 2026 年 12 月 31 日）",
      lastVerified: "2026-12-29",
      note: "預算級距是本站給福委的採購規劃建議，不是市場價格調查，實際售價以採購通路報價為準。扣繳口徑以摸彩抽獎為前提；人人有獎的紅包性質可能不同，申報方式先問公司會計或記帳士。除濕機貨物稅退稅由誰申請、退給誰，公司採購前先跟會計確認，不要先把退稅金額扣進採購預算。",
    },
    sections: [
      {
        heading: "先分預算級距，再挑品項",
        body: [
          "福委採購最常見的卡點，是先看型錄挑了幾台看起來厲害的機器，結帳才發現總額爆了，或是獎項之間價差太大、抽獎氣氛冷掉。本站的建議是先把預算切成幾級，每級先決定「送什麼類型」，型號最後再挑。下面這張分級表是採購規劃的推論，不是行情調查，金額帶可以照公司規模上下調整，但有一個數字不要隨便跨：2 萬元。",
          "原因是稅。尾牙摸彩抽中的獎金、獎品，依《各類所得扣繳率標準》屬機會中獎所得，境內居住者按給付全額扣取 10%；但每次應扣繳稅額不超過 2,000 元免予扣繳，換算就是獎額 2 萬元以內不用現場預扣，超過 2 萬元，公司要先向中獎人收 10% 的現金再代繳。實物獎品沒辦法從機器裡扣稅，中獎人當場掏錢的畫面，氣氛直接打折。所以大獎如果想避開這件事，把單項獎額控制在 2 萬元以內是最省事的做法；頭獎真的要超過，先在活動辦法裡寫清楚扣繳方式，不要抽中才講。",
        ],
        table: {
          headers: ["預算級距（本站建議）", "適合品項", "挑選重點"],
          rows: [
            ["3,000 元以內（普獎）", "電暖器、快煮壺、烤麵包機、桌上型小家電", "數量多、體積小，抽中直接提走；電暖器確認有商品檢驗標識與傾倒斷電"],
            ["3,000–10,000 元（中獎）", "除濕機、空氣清淨機、微波爐、氣炸鍋", "免安裝首選區；空氣清淨機先問濾網耗材價格，不要送一台養不起的"],
            ["10,000–20,000 元（大獎）", "高階除濕機、掃地機器人、大容量空氣清淨機", "還在免預扣範圍內；確認保固卡與序號，抽中簽收登記"],
            ["20,000 元以上（頭獎）", "禮券、提貨券，或包安裝的大型家電", "先講清 10% 扣繳；實機要把安裝搬運費算進預算"],
          ],
        },
      },
      {
        heading: "免安裝首選：除濕機、空氣清淨機、電暖器",
        body: [
          "免安裝家電好送的理由很實際：不用約師傅、不用量電梯門寬、租屋的同事也能用、抽中當晚就能帶回家。除濕機在台灣幾乎家家用得上，挑 1 級或 2 級能效的型號，還符合財政部節能電器貨物稅退稅：依額定除濕能力，未滿 9 公升／日退 500 元、9 到未滿 12 公升退 900 元、12 公升以上退 1,200 元，購買次日起 6 個月內申請，優惠到 2029 年 12 月 31 日。只是公司買給員工抽獎，退稅由誰申請、退給誰，要先跟會計確認，不要採購時就先把這筆扣掉。公升數怎麼對坪數，先用[除濕機坪數試算](/tools/dehumidifier-calculator)抓個範圍再挑型號。",
          "空氣清淨機的坑在耗材：機器送出去，濾網是中獎人自己買，採購前先查該型號濾網的價格與更換週期，太貴的不要選，免得獎品變成每年的固定支出。電暖器冬天應景、價格帶好控制，但安全規格要先看：商品檢驗標識、傾倒斷電、過熱保護三樣齊全再買，瓦數與坪數對照看[電暖器瓦數試算](/tools/heater-calculator)。微波爐、氣炸鍋這類廚房小家電接受度高，體積也還搬得動，是中獎級距的穩妥選擇（這是採購情境的推論）。",
        ],
        callout: {
          type: "tip",
          title: "採購前先問三句話",
          text: "抽中要不要另外花錢才能用？租屋的同事能不能用？保固從哪天起算、發票和保固卡誰保管？三句都答得出來，這台才適合當獎品。",
        },
      },
      {
        heading: "避開抽中還要貼錢的獎品",
        body: [
          "冷氣是尾牙獎品裡最容易變成負擔的一台：抽中之後要約場勘、拉銅管、裝鐵架、洗洞，安裝費依現場條件另外算，租屋不能打孔的同事直接用不上。更麻煩的是補助：經濟部住宅家電汰舊換新補助每台 3,000 元，條件包括發票不得有買受人統編、裝機地址限住宅非營業用、還要完成舊機回收並拿到回收聯單，購買與回收期限到 2026 年 12 月 31 日。公司採購發票打了統編，這筆補助就領不到，不要在預算表裡先扣掉它。冰箱、洗衣機的問題在搬運：電梯尺寸、門寬、舊機怎麼處理，都是中獎人要自己煩惱的事；電視如果還要壁掛，又是一筆安裝費。",
          "這不是說大台家電不能送，而是送法要換。頭獎想送冷氣或冰箱，改送同額的禮券或提貨券，讓中獎人自己選型號、自己約安裝，發票開他自己的名字，補助資格也回到他手上；堅持送實機，就把基本安裝費算進公司預算一起包，並在獎項說明寫清楚包含什麼、不包含什麼。抽中人的角度怎麼處理保固與發票，站上另一篇[尾牙抽中家電怎麼辦](/blog/year-end-party-prize-appliance-warranty-invoice-guide)有完整說明，採購前可以一起看。",
        ],
      },
      {
        heading: "採購當天就把文件備齊",
        body: [
          "最後是文件，這一步做不好，抽完獎還要追著中獎人補資料。採購時發票請店家載明品牌與型號，不要只寫「家電一批」；每台的保固卡、序號先登記成清單，抽獎當晚中獎人簽收時一併交付。獎額超過 2 萬元的獎項，事先準備好扣繳說明與收款方式；人人有獎的紅包和摸彩獎品性質不同，申報口徑先問會計，不要自己認定。獎品清單、發票、簽收紀錄留一份在公司，之後保固或稅務有問題，查得到源頭，這場尾牙才算辦得乾淨。",
        ],
      },
    ],
  },
  {
    slug: "ac-heating-all-night-vs-timer-electricity-cost-guide",
    image: "/images/articles/ac-heating-all-night-vs-timer-electricity-cost-guide.webp",
    imageAlt: "冬天夜裡臥室開著冷暖氣，貓睡在棉被上，窗外下著雪的插畫",
    title: "冷氣暖氣整晚開還是定時關？寒流夜電費差多少，先看你家級距",
    description:
      "寒流夜暖氣開整晚，帳單不會一夜爆掉，真正拉開差距的是連開很多晚、又剛好把全家用電推過台電級距門檻。這篇用明講假設的情境試算整晚開與定時關差幾度電，並把「半夜電比較便宜」「關掉再開更耗電」兩個常見說法一次講清。",
    category: "air-conditioner",
    keywords: ["冷氣暖氣整晚開", "暖氣定時關機電費", "寒流暖氣電費", "台電級距跳升", "冷氣暖氣定時", "冬天電費級距"],
    publishedAt: "2026-12-30",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "先講結論：棉被夠暖、房間不太漏風的人，睡前暖房加定時關機通常比較省；需要整晚維持溫度的人，整晚低溫維持也沒有想像中貴，差距是一晚幾元到十幾元的等級（情境試算，見內文假設）。",
      "試算情境：維持溫度時平均耗電 0.5kW，整晚 8 小時用 4.0 度；改成睡前開 2 小時、起床前再開 1 小時高負載暖房，約 1.9 度，一晚差 2.1 度，連開 10 晚差 21 度。",
      "帳單真正變貴的關鍵是級距：暖氣多用的度數落在你家最高的那一級，剛好跨過 330、500 度這類門檻時，超出的度數改用更貴的單價計。跨級不是整張帳單變貴，只有超出的部分用新單價。",
      "一般住宅非時間電價沒有「半夜比較便宜」：台電說明累進電價不分尖峰離峰，電費跟用多少度有關、跟幾點用無關。定時省的是少開的時數，不是半夜的單價。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "台灣電力公司電價表（2025 年 10 月 1 日起實施，住宅表燈非時間電價、非夏月：每月 120 度以下每度 1.78 元、121–330 度 2.26 元、331–500 度 3.13 元、501–700 度 4.24 元、701–1,000 度 5.27 元、1,001 度以上 7.03 元；非夏月為 10 月 1 日至隔年 5 月 31 日）；台灣電力公司「認識電價」問答（住宅非時間電價採 6 段累進、不分尖峰離峰，電費與用電度數有關、與用電時間無關，範例說明各段度數分別以該段單價計）",
      lastVerified: "2026-12-30",
      note: "文中度數與金額全部是假設明示的情境試算，不是任何機型的量測值：維持溫度平均耗電 0.5kW 與 0.8kW、起床前暖房 1 小時以 0.9kW 計，都是為了比較時段策略而設的情境。自家實際耗電隨機型、設定溫度、室外溫度、房間隔熱與除霜而異，請以自家規格表與帳單級距代入重算。已申請時間電價的用戶單價算法不同，不適用本文的級距試算。",
    },
    sections: [
      {
        heading: "先算一晚差幾度：整晚開 vs 定時關",
        body: [
          "暖氣要不要整晚開，先把「一晚差多少」算出來，再決定值不值得。下面用兩個情境試算，假設先講清楚：第一種是房間暖起來之後、維持溫度時平均耗電 0.5kW；第二種是寒流夜負載比較重、平均耗電 0.8kW。這兩個數字是本站設定的比較情境，不是你家那台的量測值，你家平均耗電多少，要看機型規格與房間條件，算法在站上另一篇[冷氣開暖氣一小時多少錢](/blog/ac-winter-heating-cost-calculation)有完整說明，本文只談時段怎麼排。",
          "整晚開的算法很直白：8 小時乘上平均耗電。定時關的算法要多算一筆很多人漏掉的：睡前開 2 小時把房間暖好、定時關機，起床前再開 1 小時把冷掉的房間帶回來，這 1 小時是高負載暖房，情境裡以 0.9kW 計。把起床前這筆算進去，定時關還是比較省，因為少開的 6 小時維持耗電，比多付的 1 小時暖房多。差距換成錢：一晚差 2.1 到 3.9 度，以非夏月常見的邊際單價 2.26 到 4.24 元計，一晚約差 5 到 17 元。單看一晚不多，連開 10 晚寒流夜，差距就變成 21 到 39 度、約 47 到 165 元，這才是要認真選策略的原因。",
        ],
        table: {
          headers: ["情境（本站假設）", "整晚開 8 小時", "睡前 2 小時＋起床前 1 小時", "一晚差", "10 晚差"],
          rows: [
            ["維持溫度平均耗電 0.5kW", "4.0 度", "1.9 度（0.5×2＋0.9×1）", "2.1 度", "21 度"],
            ["維持溫度平均耗電 0.8kW（寒流夜負載較重）", "6.4 度", "2.5 度（0.8×2＋0.9×1）", "3.9 度", "39 度"],
          ],
        },
        callout: {
          type: "note",
          title: "「關掉再開更耗電」只對短時間成立",
          text: "短暫離開一兩個小時又關又開，等於把暖房成本付兩次，維持運轉比較合理（這是依負載原理的推論）。但睡覺關 6 小時是另一回事：用上面的情境算，就算起床前暖房拉長到 2 小時高負載，總用電 2.8 度，還是比整晚開的 4.0 度少。分界不在「有沒有重開」，在「關了多久」。",
        },
      },
      {
        heading: "帳單變貴的關鍵：暖氣把你推過級距門檻",
        body: [
          "冬天帳單漲幅常常比「暖氣用了幾度」還大，原因在台電的累進級距。住宅非時間電價分 6 段，冬天是非夏月單價：每月 120 度以下每度 1.78 元、121–330 度 2.26 元、331–500 度 3.13 元、501–700 度 4.24 元，再上去是 5.27 元與 7.03 元。暖氣多用的度數不會平均分攤到每一段，它是疊在你家原本用電的最上面，也就是落在最高的那一級；如果剛好跨過門檻，超出的度數就改用下一級更貴的單價。",
          "用前一節 0.5kW 的情境、連開 10 晚來看跨級的影響。假設你家原本每月用 300 度，離 330 度門檻只剩 30 度空間：整晚開 10 晚多用 40 度，前 30 度以 2.26 元計、超出門檻的 10 度以 3.13 元計，暖氣這筆約 99 元；改定時關只多用 19 度，全部留在 2.26 元那一級，約 43 元，一個月差約 56 元。再看用電量大一點的家庭：原本每月 480 度，離 500 度門檻剩 20 度，整晚開多用的 40 度有一半要以 4.24 元計，約 147 元；定時關的 19 度剛好全留在 3.13 元那一級，約 59 元，差約 88 元。同樣是少開幾小時，越接近門檻、級距越高，定時關省下的越多。",
          "有一個常見誤會要先拆掉：跨級不是「整張帳單全部改用貴的單價」。台電的算法是分段計，前面的度數照舊用便宜那段的單價，只有超出門檻的度數用新單價。所以不用怕「多用 1 度整張帳單暴漲」，要怕的是暖氣連開很多晚、超出門檻的度數累積起來。還有一個看帳單的小提醒：很多家庭是兩個月抄表一次，級距門檻會跟著加倍，把帳單度數除以 2 看月平均，再對照上面的門檻，就知道自己離下一級還有多遠。",
        ],
        table: {
          headers: ["家庭原本月用電（假設）", "整晚開 10 晚多用的電費", "定時關 10 晚多用的電費", "差"],
          rows: [
            ["每月 300 度（離 330 度門檻剩 30 度）", "約 99 元（30 度×2.26＋10 度×3.13）", "約 43 元（19 度×2.26）", "約 56 元"],
            ["每月 480 度（離 500 度門檻剩 20 度）", "約 147 元（20 度×3.13＋20 度×4.24）", "約 59 元（19 度×3.13）", "約 88 元"],
          ],
        },
      },
      {
        heading: "半夜開暖氣沒有比較便宜",
        body: [
          "有人以為半夜電價便宜、暖氣半夜開最划算，這對大多數家庭不成立。台電在「認識電價」問答裡講得很清楚：住宅用戶分非時間電價與時間電價兩種，一般家庭多半是非時間電價，也就是累進級距，不分尖峰離峰，電費跟你用多少度有關、跟你幾點用無關。所以定時關機省下的錢，全部來自「少開的時數」，不是半夜單價打折；反過來說，整晚開也不會因為半夜而被加價，貴不貴只看總度數與級距。",
          "例外是已經申請時間電價的用戶，那種方案才有尖峰、離峰不同單價，算法跟本文完全不同，本文的級距試算不適用。自己是哪一種，看電費單上的計費種類就知道；不確定就先當非時間電價算，這是多數家庭的情況（本站推論）。",
        ],
      },
      {
        heading: "怎麼排最適合你家：三種排法對照",
        body: [
          "算完數字，排法其實就三種，選哪種看你家房間留不留得住溫度、睡覺怕不怕冷。第一種是定時關：睡前暖房、入睡後定時關、起床前定時開，適合棉被夠暖、房間門窗密合的人，省下的就是前兩節算的那筆。第二種是整晚低溫維持：溫度設在舒適範圍的下緣整晚開，適合房間漏風嚴重、一關就冷到醒，或家裡有人需要整晚穩定溫度的人；這種排法一晚多花的就是幾元到十幾元，買的是整晚穩定，不必有罪惡感。第三種是折衷：睡前暖房，定時在半夜最冷的時段之前關機，或用舒眠模式讓溫度慢慢降，實際能省多少隨機種控制邏輯而異，本站不給假精確的數字。",
          "不管選哪種，有兩個設定先做對：溫度不要一開機就拉到最高求快熱，先設在覺得剛好的下緣，不夠再微調；風向朝下，讓熱風先到人活動的高度。遙控器或 App 有沒有「定時開＋定時關」兩段設定，各機種不同，翻一下說明書確認，不要假設一定有。噸數還沒定的，先用[冷氣坪數與噸數試算](/tools/ac-calculator)對照房間大小；只想暖床邊一小塊、偶爾用一下的，[電暖器幾坪要幾瓦](/tools/heater-calculator)可能比整晚開冷氣更適合你的用法。",
          "最後給一個自己驗證的方法，不用相信任何人的試算：挑兩個天氣差不多的寒流夜，一晚整晚開、一晚定時關，睡前與起床各看一次電表或智慧電表 App 的度數，兩晚相減就是你家真實的差距。天氣不同、設定溫度不同都會影響結果，這是實務推論不是實驗，但比套用別人的情境數字更接近你家的帳單。算出來差距小，就安心整晚開；差距大又剛好在級距門檻邊緣，定時關就是冬天最省事的一招。",
        ],
        table: {
          headers: ["排法", "適合誰", "代價"],
          rows: [
            ["睡前暖房＋定時關＋起床前定時開", "棉被夠暖、房間不太漏風", "半夜房間會慢慢降溫，起床前要預留暖房時間"],
            ["整晚低溫維持", "房間漏風、一關就冷醒，或需要整晚穩定溫度", "一晚多用約 2.1–3.9 度（情境試算），連開多晚可能跨級距"],
            ["舒眠模式／半夜定時關", "怕冷但想少開一點", "省多少隨機種而異，先自己看電表驗證"],
          ],
        },
      },
    ],
  },
  {
    slug: "ac-installation-delayed-to-january-subsidy-guide",
    image: "/images/articles/ac-installation-delayed-to-january-subsidy-guide.webp",
    imageAlt: "新冷氣還在紙箱裡，師傅拿著清單和屋主確認排程，另一位師傅用推車把舊冷氣搬出門的插畫",
    title: "冷氣安裝排到 1 月，補助還領得到嗎？先看發票與回收聯單兩個日期",
    description:
      "安裝排到年後，不等於補助自動出局，真正卡住多數人的是舊機回收也跟著拖到 1 月。能源署作業要點卡的是發票開立日與回收聯單回收日兩個日期，安裝則要在申請前完成、申請最晚到 2027 年 1 月 31 日。這篇把三個日期拆開，講清只剩哪一條窄路、風險在哪。",
    category: "air-conditioner",
    keywords: ["冷氣安裝排到1月補助", "補助認定日期", "發票日期回收聯單日期", "安裝延後補助", "汰舊換新補助申請期限", "舊機先回收後安裝"],
    publishedAt: "2026-12-31",
    readingMinutes: 5,
    relatedToolSlug: "ac-install-checklist",
    takeaways: [
      "先講結論：安裝排到 1 月本身不是作業要點明定的出局條件，但多數人會出局，因為舊機回收通常跟安裝同一天，回收一拖到 1 月就卡關。",
      "兩個日期不能晚：發票開立日、廢四機回收聯單上的回收日，都要在補助購買期間內，也就是 2026 年 12 月 31 日（含）以前；任一個落在期間外，作業要點明定不予補助。",
      "安裝的界線在申請端：作業要點第 7 點寫申請人要在安裝完成後、於申請期間內送件，申請期間到 2027 年 1 月 31 日止，未實際安裝使用也不予補助。換句話說，1 月安裝要趕在 1 月 31 日前裝好並送件，不能先送件卡位。",
      "只剩一條窄路：舊機在 12 月 31 日前先完成回收並拿到聯單第三聯、新機 1 月裝好後立刻申請。這條路要先跟店家確認能分開處理、結論留文字紀錄，經費用罄還會提前結束申請，不保證領得到。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署「住宅家電汰舊換新節能補助」專屬網站首頁（發票與廢四機回收日期 112/01/01 至 115/12/31、申請期間 112/02/01 至 116/01/31、如經費用罄將提前結束）與《住宅家電汰舊換新節能補助作業要點》第 4 點（補助產品應安裝使用於表燈非營業用住宅）、第 6 點（每台補助 3,000 元、分離式冷氣按室外機台數）、第 7 點（安裝完成後於申請期間內檢具文件，發票開立日與聯單回收日應於補助購買期間內、發票無買受人統編並載明型號）、第 9 點（依收件先後順序審核）、第 11 點（未實際安裝使用、申請晚於申請期間、發票或聯單日期非於購買期間內者不予補助）；經濟部轉知公告（環境部自 116 年 1 月 1 日起取消使用廢四機回收聯單，欲申請本補助應於 115 年 12 月 31 日前完成舊機回收並取得聯單）",
      lastVerified: "2026-12-31",
      note: "「安裝可延到 1 月」是本站依作業要點原文的判讀：要點把日期條件寫在發票與聯單上，安裝只寫完成後才能申請，未明定安裝日須在購買期間內；但官方申請流程的步驟文字把購置、完成安裝、回收寫在同一步，實務審查口徑以能源署與審件中心認定為準。走這條路前先撥補助諮詢專線 02-2955-9666 確認自家情形，並把店家分開回收的承諾留文字紀錄，不要只聽口頭保證。補助經費用罄會提前結束，本站無法保證申請一定領得到。",
    },
    sections: [
      {
        heading: "三個日期拆開看：兩個卡死、一個卡申請",
        body: [
          "年底買冷氣最容易混在一起的，是把「買機、回收、安裝、申請」當成同一件事。能源署的規定其實是三個日期分開算。第一個是發票開立日，要在補助購買期間內；第二個是廢四機回收聯單（舊機回收時開的證明，申請補助要附第三聯）上的回收日，也要在購買期間內。這一輪購買期間到 2026 年 12 月 31 日，兩個日期任一個超過，作業要點第 11 點明定不予補助，沒有補件空間。",
          "第三個日期是申請日，申請期間到 2027 年 1 月 31 日止，經費用罄會提前結束。安裝卡在這一段：作業要點第 7 點寫的是「安裝完成後」才能檢具文件申請，第 11 點也寫未實際安裝使用不予補助。把這兩點合起來讀，安裝日沒有被寫死在 12 月 31 日前，但它必須趕在申請送件之前完成，而送件最晚 1 月 31 日。也就是說，1 月安裝不是自動出局，拖過 1 月還沒裝好、或裝好卻來不及送件，才是真的出局。兩個日期與文件清單先對一遍[補助頁兩個日期與文件清單](/subsidy-2026)，再往下看自己落在哪一種。",
        ],
        table: {
          headers: ["日期", "期限", "超過會怎樣"],
          rows: [
            ["發票開立日", "2026 年 12 月 31 日（含）以前", "不予補助，無法補件"],
            ["回收聯單上的回收日", "2026 年 12 月 31 日（含）以前", "不予補助，2027 年起聯單停發也無單可補"],
            ["安裝完成＋送出申請", "2027 年 1 月 31 日止（經費用罄提前結束）", "未裝好不能送件；晚送或經費用罄就領不到"],
          ],
        },
      },
      {
        heading: "為什麼多數人安裝排到 1 月，補助就沒了",
        body: [
          "道理很實際：舊冷氣的回收，絕大多數是安裝當天師傅拆下舊機、順手載走，聯單也在那天開。安裝排到 1 月，回收日自然變成 1 月，第二個日期直接卡關。更麻煩的是，環境部自 2027 年 1 月 1 日起取消使用廢四機回收聯單，經濟部的轉知公告明講，欲申請本補助應在 2026 年 12 月 31 日前完成舊機回收並取得聯單。換句話說，1 月才回收不只是日期不符，是連那張證明都開不出來了。",
          "所以站上先前那篇[補助最後兩週排程順序](/blog/subsidy-last-two-weeks-schedule-guide)說安裝排不進 12 月就先放掉補助，講的是一般情況：安裝與回收綁在同一天。這篇要補的是例外情況的界線——如果回收能跟安裝拆開、提前完成，結論就不一樣。但拆開不是理所當然，店家願不願意先跑一趟只回收、聯單開不開得出來，都要先確認，不要自己假設可以。",
        ],
      },
      {
        heading: "只剩一條窄路：舊機先回收、新機 1 月裝好立刻申請",
        body: [
          "窄路的走法是這樣：第一步，12 月 31 日前先完成舊機回收，當場拿到聯單第三聯，逐項核對回收項目寫的是冷氣機、回收日期在期間內、一台一張、編號不重複，拿到就拍照留存。第二步，發票同樣要在 12 月 31 日前開立，載明產品型號、不要有買受人統編，新機要是 1 級能效。第三步，新機在 1 月完成安裝並實際使用，保證書或保固卡上的製造號碼（冷氣看室外機號碼）留好，裝好當天或隔天就線上送件，不要拖到月底。",
          "這條路有三個風險要先講清。一是不能先送件卡位：沒裝好就送，不符「安裝完成後申請」的規定，未實際安裝使用也是明定的不予補助事由。二是經費用罄會提前結束申請，案件又依收件先後順序審核，1 月才送件本來就排在後面，越晚裝好風險越高。三是官方流程文字把購置、安裝、回收寫在同一步，本站的判讀是依作業要點原文，實務口徑仍以能源署認定為準；走之前先撥補助諮詢專線 02-2955-9666 把自家情形問清楚，店家「先回收、後安裝」的承諾留文字紀錄（訂單備註或訊息截圖），不要只聽口頭說沒問題。回收那一端的細節，[冰箱舊換新回收聯單怎麼拿](/blog/refrigerator-old-unit-recycling-slip-guide)講的檢查方法冷氣也適用。",
        ],
        callout: {
          type: "warning",
          title: "先確認再走，不要先斬後奏",
          text: "舊機先回收等於家裡有一段時間沒冷氣可用，冬天影響小，但店家若臨時改口不分開處理，你就同時失去舊機與補助。順序是先拿到店家文字承諾、確認聯單開得出來，再約回收；確認不了，就照一般情況處理，不要為了 3,000 元賭一台舊機。",
        },
      },
      {
        heading: "對照自己落在哪一種",
        body: [
          "把自家的三個日期填進下表，就知道下一步是什麼。落到補助領不到的那幾種，也不要整筆放棄：貨物稅退稅是財政部的另一筆，不用回收舊機，購買次日起 6 個月內申請，條件與期限跟這筆補助分開算，先確認自己退稅資格還在不在。安裝當天要逐項看什麼，照[冷氣安裝當天檢核表](/tools/ac-install-checklist)走，型號與序號當場核對，之後申請才不會被退件補正、又拖過期限。",
        ],
        table: {
          headers: ["你的情況", "補助結論", "下一步"],
          rows: [
            ["發票 12 月、回收 12 月、安裝排 1 月", "有機會，依窄路走", "先向專線與店家確認分開回收，裝好立刻送件"],
            ["發票 12 月、回收跟安裝一起排 1 月", "領不到，回收日卡關", "問店家回收能否提前到 12 月；不行就改看退稅"],
            ["發票 12 月、回收 12 月、安裝排 2 月以後", "領不到，來不及裝好送件", "把安裝提前到 1 月並預留送件時間，否則放掉補助"],
            ["發票 1 月才開", "領不到，購買日卡關", "補助放掉，確認貨物稅退稅資格"],
          ],
        },
      },
    ],
  },
  {
    slug: "subsidy-application-documents-checklist-guide",
    image: "/images/articles/subsidy-application-documents-checklist-guide.webp",
    imageAlt: "屋主在書桌前逐項核對補助申請文件，背景有新冷氣與冰箱的插畫",
    title: "補助申請文件怎麼交：發票、回收聯單、身分證影本一次備齊",
    description:
      "買機和舊機回收要在 2026 年 12 月 31 日前完成，申請可以到 2027 年 1 月 31 日。能源署要的是 1 份申請表加 6 項影本文件，線上申請免填申請表。這篇逐項講每份文件要看什麼、線上與郵寄怎麼選、送出前最後檢查哪幾處，少跑一趟補件。",
    category: "air-conditioner",
    keywords: ["補助申請文件", "汰舊換新補助申請", "發票回收聯單身分證影本", "補助線上申請", "補助郵寄申請", "補助申請期限2027年1月31日"],
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    relatedToolSlug: "ac-calculator",
    takeaways: [
      "先分清兩個期限：發票開立日與回收聯單上的回收日要在 2026 年 12 月 31 日（含）以前，申請送件到 2027 年 1 月 31 日止，經費用罄會提前結束，案件依收件先後順序審核。",
      "文件共 6 項影本：身分證（或護照、居留證）、申請人本人戶名的存摺封面、裝機地址電費單、統一發票、保證書或保固卡、廢四機回收聯單第三聯。保證書與聯單每台各一份、聯單編號不得重複。",
      "線上申請免填申請表，先完成手機認證再上傳文件照片；郵寄要附申請表正本加 6 項影本，掛號寄板橋郵政第 8-17 號信箱，收件日以郵戳為準。",
      "最常卡關的是存摺戶名與申請人不一致、發票有買受人統編或沒寫型號、電費單不是表燈非營業用。送出前逐項對一遍，比等補件通知快。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "經濟部能源署「住宅家電汰舊換新節能補助」專屬網站申請問與答 D-2（1 份申請表與 6 項影本證明文件、存摺帳戶限制、發票載明型號且無買受人統編、聯單每台一份且編號不得重複、附能效分級標示貼紙影本可加速審核）、申請流程頁（線上手機認證與上傳、郵寄掛號至板橋郵政第 8-17 號信箱、諮詢專線 02-2955-9666 週一至週日 08:00–21:00）、問與答 H-2（審核核對項目）、H-9（依收件先後審核、無需補正者進入批次撥款、可上網查進度）、E-13（存摺戶名須與申請人一致）；《住宅家電汰舊換新節能補助作業要點》第 7 點（安裝完成後於申請期間內檢具文件）、第 8 點（郵寄收件日以郵戳為準、網路上傳文件電子檔）、第 9 點（依收件先後審核、需補正者依通知辦理）",
      lastVerified: "2027-01-01",
      note: "購買期間與申請期間依能源署專屬網站公告：發票與回收日期至 2026 年 12 月 31 日、申請至 2027 年 1 月 31 日，經費用罄提前結束。撥款時間受申請人數與銀行作業影響，官方未承諾固定天數，本站不寫死入帳日；送件後留意簡訊與電子郵件，或上專屬網站查申辦進度。",
    },
    sections: [
      {
        heading: "先分清：買機回收卡 12 月底，送件到 1 月底",
        body: [
          "進入 1 月，最多人搞混的是「申請還沒截止，是不是現在買也來得及」。答案是不行。能源署的規定是三段分開算：發票開立日、廢四機回收聯單（舊機回收時開的證明，自己留的是第三聯）上的回收日，都要在補助購買期間內，也就是 2026 年 12 月 31 日（含）以前；申請送件則到 2027 年 1 月 31 日止。換句話說，1 月是「把已經買好、回收好的文件送出去」的月份，不是補買的月份。安裝排到 1 月的情況，[冷氣安裝排到 1 月，補助還領得到嗎](/blog/ac-installation-delayed-to-january-subsidy-guide)有完整拆解。",
          "還有一句要先講：申請期間寫到 1 月 31 日，但經費用罄會提前結束，案件又依收件先後順序審核。文件齊了就早點送，不要壓到月底才開始找聯單。兩個日期與文件清單也可以先對[補助頁兩個日期與文件清單](/subsidy-2026)。",
        ],
        table: {
          headers: ["事項", "期限", "備註"],
          rows: [
            ["發票開立日", "2026 年 12 月 31 日（含）以前", "發票要載明產品型號、無買受人統編"],
            ["回收聯單上的回收日", "2026 年 12 月 31 日（含）以前", "每台一份、聯單編號不得重複"],
            ["安裝完成後送出申請", "2027 年 1 月 31 日止", "經費用罄提前結束；郵寄以郵戳為準"],
          ],
        },
      },
      {
        heading: "六項文件逐項對：每份要看什麼",
        body: [
          "能源署的清單是 1 份申請表加 6 項影本證明文件，線上申請者免填申請表。六項裡，前三項是「你是誰、錢匯去哪、裝在哪」，後三項是「買了什麼、機器是哪一台、舊機真的回收了」。審核時這六項會分別跟台電、財政部、環境部的系統核對，所以影本不清楚、名字對不上，都會被要求補正，拖慢撥款。",
          "逐項看下表，拿文件時就照「要看什麼」那欄核對，不要只確認「有這張紙」。其中保證書或保固卡要載明製造號碼或機器號碼，每台一份；冷氣分離式看室外機號碼，這點最容易拿錯。回收聯單那一端怎麼檢查，[冰箱舊換新回收聯單怎麼拿](/blog/refrigerator-old-unit-recycling-slip-guide)講的方法冷氣也適用。",
        ],
        table: {
          headers: ["文件", "要看什麼", "最常卡在哪"],
          rows: [
            ["身分證、護照或居留證影本", "申請人本人證件，姓名與申請資料一致", "用家人證件申請、存摺卻是自己戶名，兩邊對不上"],
            ["存摺封面影本", "以申請人為戶名，看得到金融機構、分行與帳號", "戶名與申請人不一致；外幣戶、年金戶等專戶不能用"],
            ["裝機地址電費單影本", "用電種類為表燈非營業用、載明電號", "拿成營業用電費單，或地址與裝機地址不同"],
            ["統一發票（或電子發票證明聯）影本", "開立日在購買期間內、載明產品型號、無買受人統編", "只寫「家電一批」沒型號；打了公司統編"],
            ["保證書或保固卡影本", "載明製造號碼或機器號碼，每台一份", "號碼沒填或填成室內機號碼；多台只附一份"],
            ["廢四機回收聯單第三聯影本", "回收品項是冷氣或冰箱、回收日在購買期間內，每台一份", "聯單編號重複；回收日期落在期間外"],
          ],
        },
        callout: {
          type: "tip",
          title: "多附一張，能效貼紙影本",
          text: "能源署問與答 D-2 的備註寫：再檢附申請產品的「能源效率分級標示貼紙影本」可加速審核。新機上的能效貼紙還沒撕的話，先拍照或影印一份一起附上，成本幾乎是零。",
        },
      },
      {
        heading: "線上還是郵寄：差在申請表與留痕方式",
        body: [
          "線上申請的流程是：到「住宅家電汰舊換新節能補助」專屬網站點「線上申請」，完成手機號碼認證，先上傳身分證、存摺、電費單照片並填資料，再上傳發票、保證書或保固卡、回收聯單第三聯照片。好處是不用印申請表、不用跑郵局，送出當下就有紀錄；要注意的是照片要拍清楚、四角完整，模糊或缺角一樣會被要求補正。",
          "郵寄申請則是先到專屬網站下載專區下載申請表、自行列印填寫，依申請表規定黏貼 6 項影本文件，申請表正本加影本一起掛號寄到板橋郵政第 8-17 號信箱。郵寄的收件日以郵戳日期為準，所以月底才寄的人，掛號收據要留好，那是證明你在期限內送件的憑據。兩種方式受理後，審件中心會以簡訊及電子郵件通知已受理；沒收到通知，先查進度再打專線，不要重複送件。",
        ],
      },
      {
        heading: "送出前最後檢查，與補正、防詐兩件事",
        body: [
          "送出前花三分鐘對四個地方：一、存摺戶名與申請人姓名完全一致，帳號不是外幣戶、公教戶、年金戶、救助戶、勞退戶等專戶，也沒有結清、凍結或警示狀態，否則補助款匯不進去；二、發票型號與保證書上的機器號碼，跟實際裝好的那台對得起來；三、電費單是裝機地址的表燈非營業用；四、買幾台就有幾份保證書、幾張不同編號的聯單。對完再送，審核無需補正的案件會直接進入批次撥款程序。",
          "如果收到補正通知，照通知補齊就好，不要整份重送。撥款時間官方沒有承諾固定天數，會受申請人數、申請方式與銀行作業影響，進度上專屬網站查，或留意手機簡訊與電子郵件。最後提醒防詐：經濟部、能源署與審件中心不會無故提供帳戶要求轉帳，收到可疑訊息先撥諮詢專線 02-2955-9666（週一至週日 08:00–21:00）查證，或打 165 反詐騙專線。補助那筆之外，貨物稅退稅是財政部的另一筆、不用回收舊機，兩筆分開申請，別因為補助送完就以為退稅也辦好了。",
        ],
        callout: {
          type: "warning",
          title: "文件不齊不要先送卡位",
          text: "案件依收件先後審核，但文件不齊會進補正流程，反而比一次備齊晚撥款。尤其聯單與保證書缺了沒辦法事後生出來：聯單要在回收當下拿到第三聯，保證書要在安裝當天確認號碼。手邊缺哪一份，先找店家補齊再送。",
        },
      },
    ],
  },
  {
    slug: "dehumidifier-returning-humidity-preparation-guide",
    image: "/images/articles/dehumidifier-returning-humidity-preparation-guide.webp",
    imageAlt: "回南天窗玻璃凝結水珠，屋主跪在除濕機旁檢查水箱，旁邊晾著衣服的插畫",
    title: "回南天來之前先準備：除濕機坪數對照、濾網水箱檢查",
    description:
      "冷了好幾天、突然回暖吹南風，地板和牆面就開始冒水珠，這就是回南天（返潮）。暖濕空氣遇上還沒回暖的地板牆面，水氣直接凝結在表面。這篇講回南天來之前先做三件事：用標檢局公式對一次坪數夠不夠、把濾網和水箱檢查好、當天門窗和濕度設定怎麼開。",
    category: "air-conditioner",
    keywords: ["回南天除濕機", "返潮地板冒水", "除濕機坪數對照", "除濕機濾網清洗", "除濕機水箱檢查", "回南天關窗"],
    publishedAt: "2027-01-02",
    readingMinutes: 5,
    relatedToolSlug: "dehumidifier-calculator",
    takeaways: [
      "回南天不是下雨漏水：冬末春初冷空氣減弱、轉吹南風帶來暖濕空氣，遇上溫度還偏低的地板與牆面，水氣凝結成水珠，地面就濕答答。",
      "先對坪數：標檢局估算公式是坪數 × 3.3 × 0.24 ＝ 每日除濕能力（公升），5 坪約 4 公升、10 坪約 8 公升、15 坪約 12 公升；習慣開窗通風的，標檢局建議選額定能力更高的機型。",
      "濾網積灰會讓進風量不足、除濕能力下降，內部零件還在較高溫度下運轉。回南天前先拔插頭清濾網、晾乾再裝回，水箱倒空並確認浮子與水箱都裝到位。",
      "當天先關門窗再開除濕機，不要讓暖濕空氣一直灌進來；濕度目標可先抓標檢局說的人體舒適約 50%～60%，不在睡覺或無人看管時運轉。",
    ],
    verification: {
      levels: ["spec-verified"],
      specSource:
        "香港天文台《天氣隨筆》〈「回南天」來臨〉（冬末春初東北季候風緩和、轉吹偏南風把溫暖潮濕空氣帶到陸地，暖濕空氣遇上溫度偏低的牆身或地板表面，水汽凝結成小水珠，牆身或地板「出水」，地面濕滑須注意）；經濟部標準檢驗局除濕機選購指南（人體最舒適濕度約 50%～60%，濕度太高容易引發過敏及呼吸道問題；1 坪是 3.3 平方公尺、每平方公尺每天可除 0.24 公升計算，建議用「坪數 × 3.3 × 0.24」估算，例如 5 坪約 3.96 公升，習慣開窗通風者建議購買額定除濕能力更高的機型；能源因數值越高越省電）；經濟部標準檢驗局除濕機使用安全提醒（濾網定期清洗或更換，避免灰塵附著使進風量不足、內部零件處於較高溫度運轉、影響除濕能力並增加危險性；清潔保養前先拔插頭，擦拭外殼防止水滲入，濾網洗後晾乾再裝回；不可用於密閉衣櫥或更衣間，不可把衣物覆蓋在機器上，與牆壁、家具、窗簾保持適當距離；不使用或長時間離開時關閉電源並拔插頭，不可於無人看管或晚上睡覺時使用；故障送廠商指定維修站、不自行拆修；使用超過 10 年以上的電器建議定期請廠商檢查）",
      lastVerified: "2027-01-02",
      note: "回南天在台灣多以「返潮」稱呼，發生時機受當年冷暖空氣交替影響，沒有固定日期，本文不寫死月份天數，以氣象預報出現回暖吹南風、濕度明顯上升為準。坪數公式是估算起點，不是保證值；各機型水箱浮子、連續排水與濾網拆裝方式依自家說明書為準。文中標明推論者為本站實務推論。",
    },
    sections: [
      {
        heading: "回南天為什麼地板冒水：暖濕空氣遇上還沒回暖的牆和地",
        body: [
          "回南天（台灣常叫返潮）出現在冬末春初：冷空氣勢力減弱、風向轉吹南風，海面上溫暖潮濕的空氣被帶進陸地。問題是，連續冷了幾天之後，家裡的地板、牆面、磁磚表面溫度還偏低，暖濕空氣一碰到這些偏涼的表面，空氣裡的水氣就凝結成小水珠——看起來像地板自己在出水，其實是水氣在表面結露。香港天文台對回南天的說明就是這個機制，並提醒地面濕滑要小心。",
          "所以回南天的對策順序跟下雨天不一樣：第一步不是開窗通風，而是先把暖濕空氣擋在外面。本站的實務推論是，預報說隔天明顯回暖、吹南風、濕度上升，前一晚就先關好門窗，別讓整晚的暖濕空氣灌進還冰冷的屋子；等室內表面溫度跟上來、濕度降下來，再開窗換氣。已經冒水珠的地板先擦乾再走動，磁磚地面濕滑，老人小孩尤其要小心。冬天除濕量為什麼變少是另一回事，[除濕機冬天水變少多半不是壞了](/blog/dehumidifier-winter-low-temperature-capacity-guide)那篇有拆解，本文只談回南天前的準備。",
        ],
      },
      {
        heading: "先對坪數：家裡那台公升數，顧不顧得了這個房間",
        body: [
          "回南天前先確認一件事：你家除濕機的額定除濕能力（公升／日，寫在機身規格上，不是水箱大小），對不對得上要顧的房間坪數。標準檢驗局的估算公式是坪數 × 3.3 × 0.24：1 坪約 3.3 平方公尺，每平方公尺每天約除 0.24 公升。5 坪約 4 公升、10 坪約 8 公升、15 坪約 12 公升，照下表對一次就知道。習慣開窗通風的家庭，標檢局明說建議買額定能力更高的機型，因為開窗等於一直補進濕空氣。",
          "公式算出來的是起點，不是保證。回南天那幾天室外濕度高、室內表面又在結露，負荷比平常大；本站的實務推論是，公式剛好壓線的機型，回南天就只顧一間關好門的房間，不要想一台顧全家開放空間；一樓、靠山邊、常在室內晾衣服的家庭，下次換機往上選一級。還沒買或想換的，先用[除濕機坪數試算](/tools/dehumidifier-calculator)輸入坪數抓起點，再看[除濕機買幾公升怎麼選](/blog/dehumidifier-capacity-winter-buying-guide)的完整選購順序，不要只看賣場寫的適用坪數。",
        ],
        table: {
          headers: ["房間坪數", "公式估算（公升／日）", "怎麼用"],
          rows: [
            ["5 坪", "約 4 公升", "小臥室、書房，關門除濕"],
            ["8 坪", "約 6.3 公升", "主臥或小客廳"],
            ["10 坪", "約 7.9 公升", "常見客廳起點"],
            ["15 坪", "約 11.9 公升", "客餐廳連通先量總坪數"],
            ["20 坪", "約 15.8 公升", "開放大空間考慮分區或兩台（推論）"],
          ],
        },
      },
      {
        heading: "濾網與水箱檢查：回南天前花十分鐘做完",
        body: [
          "除濕機放了一個冬天沒認真用，濾網多半積了一層灰。標準檢驗局提醒，濾網灰塵附著會使進風量不足，內部零件處於較高溫度下運轉，不只除濕能力下降，危險性也增加。檢查順序是：先關機、拔掉插頭，依說明書取出濾網清洗或更換，洗完確實晾乾再裝回去；擦拭外殼時防止水滲入機身內部。濾網還沒乾就裝回去開機，是常見的錯誤順序，不要趕。",
          "水箱也要一起查：倒空舊水、沖洗水箱內壁的滑膩感，確認水箱推到底、滿水浮子（偵測水位的小浮球，各家名稱不同）在原位能自由活動；浮子卡住或水箱沒裝到位，機器可能誤判滿水停機，回南天當天才發現就來不及。有接連續排水管的，檢查管路有沒有折到、出口有沒有堵住；沒接的，先想好水箱滿了要倒去哪。最後提前試運轉一次，聽聲音、看面板有沒有故障代碼；使用超過 10 年的機器，標檢局建議定期請廠商檢查，回南天前正好排一次，不要等整天運轉才出問題。故障一律送廠商指定維修站，不自行拆修。",
        ],
        callout: {
          type: "warning",
          title: "清濾網先拔插頭，洗完晾乾再裝",
          text: "標準檢驗局的順序寫得很清楚：清潔保養前先將電源插頭拔離插座，擦拭外殼防止水滲入電器內部，濾網清洗後先晾乾再置入除濕機。濕濾網直接裝回開機，進風更差，也不是保養。",
        },
      },
      {
        heading: "回南天當天怎麼開：關門窗、定濕度、有人看著",
        body: [
          "當天操作記三件事。第一，先關門窗再開機，讓機器處理室內這包空氣，不要一邊除濕一邊讓南風把濕氣送進來；衣櫃、櫥櫃門可以打開讓空氣流通，但機器本身不要放進密閉衣櫥或更衣間，也不要把衣物蓋在機器上除濕，這是標檢局的明文禁止，怕的是散熱不良引發火災。機器與牆壁、家具、窗簾保持適當距離，進出風不要被擋住。",
          "第二，濕度目標先抓 50%～60%。標檢局選購指南寫人體最舒適濕度約在這個區間，太高容易引發過敏與呼吸道問題。回南天把目標設在這區間，讓機器到標停機、濕度回升再啟動，比整天連續運轉更合理；面板濕度跟房間實際濕度可能有落差，另放一支濕度計在常待的位置互核，是本站的實務推論。第三，安全底線不打折：不可於無人看管或晚上睡覺時使用，不使用或長時間離開就關閉電源並拔插頭。出門上班想整天開著除濕的人，先想清楚這條——排在有人在家的時段除濕，關好門窗，效果通常就夠了（推論）。",
        ],
      },
    ],
  },
];


export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getLatestArticles(limit = 6): Article[] {
  return [...articles]
    .sort((a, b) => {
      const dateDiff =
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      if (dateDiff !== 0) return dateDiff;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    })
    .slice(0, limit);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured);
}
