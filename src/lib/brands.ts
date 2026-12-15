export type BrandTier = "flagship_japan" | "smart_korean" | "value_taiwan";
export type AcType = "split" | "window" | "both";

export interface BrandInfo {
  id: string;
  name: string;
  chineseName: string;
  currentGenTag: string; // 2025/2026 現行最新世代標籤
  tier: BrandTier;
  tierLabel: string;
  tierColor: { bg: string; text: string; border: string };
  logoText: string;
  origin: string;
  warranty: { compressor: string; allParts: string; note: string };
  typesSupported: AcType;
  splitSeries: { name: string; level: string; feature: string }[];
  windowSeries?: { name: string; feature: string }[];
  pros: string[];
  cons: string[];
  bestFor: string;
  marketPriceRange: string;
  cspfRating: string;
  verifiedDate: string;
}

export const AC_BRANDS: BrandInfo[] = [
  {
    id: "daikin",
    name: "Daikin",
    chineseName: "大金空調",
    currentGenTag: "橫綱 Z/Y 系列",
    tier: "flagship_japan",
    tierLabel: "日系品牌",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "DAIKIN",
    origin: "泰國 / 馬來西亞 (日本大金原廠技術)",
    warranty: { compressor: "10年", allParts: "7年", note: "2026 年購買：一般保固全機 5 年、主機板 7 年、壓縮機 10 年；2026 延長保固專案（購買日起 3 個月內完成線上登錄）全機延長至 7 年。來源：和泰興業保固內容頁。" },
    typesSupported: "split",
    splitSeries: [
      { name: "橫綱 Z 系列 (RXM-Z) / 橫綱 Y 系列", level: "高階系列", feature: "溫度濕度一起控制、閃流放電除菌、低速運轉約 19dB，很安靜" },
      { name: "大關 Z 系列 (FTXM-Z) / 大關 U / SA 系列", level: "中高階主力", feature: "閃流放電除菌、3D 氣流、1 級能效" },
      { name: "豪菁 Z 系列", level: "小宅主力", feature: "小宅定位（和泰 2026/11 型錄），直流變頻＋R32 冷媒、全系列新一級能效、銀色鏡面面板" },
      { name: "經典 V 系列", level: "入門系列", feature: "基本恆溫與靜音功能，大金變頻的入門選擇" },
    ],
    pros: ["溫度濕度一起控制，夏天比較不濕黏", "低速運轉穩定，溫度比較不會忽冷忽熱", "夜間低速約 19dB，很安靜"],
    cons: ["室外機體積與寬度偏大，陽台需預留安裝空間", "定價偏高", "無窗型機種 (僅分離式與多聯式)"],
    bestFor: "淺眠怕吵、在意溫度濕度穩定的家庭",
    marketPriceRange: "$28,000 ～ $72,000+",
    cspfRating: "1級能效 (CSPF 最高達 7.00+)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "panasonic",
    name: "Panasonic",
    chineseName: "國際牌",
    currentGenTag: "VX / UJ 系列",
    tier: "flagship_japan",
    tierLabel: "日系品牌",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "Panasonic",
    origin: "台灣組裝製造 (原廠核心零件)",
    warranty: { compressor: "10年", allParts: "7年", note: "2019/01/01 以後購買適用：全機 7 年、壓縮機 10 年（官方保固商品一覽表，以商品保證書為準）。" },
    typesSupported: "both",
    splitSeries: [
      { name: "VX 系列", level: "高階系列", feature: "不用 WiFi 也能語音操作、濕度控制、nanoe™ X 抑菌" },
      { name: "UX 高效旗艦系列", level: "高階系列", feature: "CSPF 省電分數高、nanoe™ X 抑菌，有 14kW/16kW 大坪數機種" },
      { name: "UJ 精緻系列 (取代舊LJ/QX系列)", level: "主力系列", feature: "nanoe™ X 抑菌、24 小時防霉監控、銀離子水盤" },
      { name: "UK/U 標準系列", level: "標準系列", feature: "防霉監控、自體淨、乾燥防霉、銀離子水盤、3D 氣流、R32 環保冷媒（官方系列頁）" },
      { name: "K 標準系列", level: "入門系列", feature: "1 級能效、基本自體淨防霉，價格相對低" },
      { name: "Y 舒適系列", level: "現行系列", feature: "台灣官網現行在售系列（CS-Y22BA2／CS-Y50BA2／CS-Y71BA2 等），規格以官網產品頁為準" },
    ],
    windowSeries: [
      { name: "CW-R / CW-P 變頻一級窗型系列", feature: "1 級能效變頻窗型、nanoe™ X 抑菌，有左吹、右吹、雙吹" },
      { name: "CW-N 定頻窗型系列", feature: "適合老屋原有窗型洞，金屬機身" },
    ],
    pros: ["CSPF 省電分數高（最高 7.42）", "維修服務站多，叫修比較方便", "分離式和窗型都有，規格選擇多"],
    cons: ["部分入門款需注意出風風切聲調校", "外觀較為大眾化"],
    bestFor: "在意電費、家中有過敏兒、希望維修方便的家庭",
    marketPriceRange: "$23,000 ～ $68,000",
    cspfRating: "1 級能效（CSPF 最高 7.42）",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "hitachi",
    name: "Hitachi",
    chineseName: "日立冷氣",
    currentGenTag: "尊榮 NTB 系列",
    tier: "flagship_japan",
    tierLabel: "日系品牌",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "HITACHI",
    origin: "台灣組裝 (日本製核心壓縮機) / 日本原裝 (特定機型)",
    warranty: { compressor: "10年", allParts: "7年", note: "完成線上保證書登錄（或寄回保證書回函）後：全機 7 年、主機板 7 年、壓縮機 10 年。來源：日立官方保固服務頁。" },
    typesSupported: "both",
    splitSeries: [
      { name: "尊榮系列 (NTB / NJF 世代)", level: "高階系列", feature: "凍結洗淨（自動清室內外機油污）、暖房與除濕控制、PM2.5 顯示" },
      { name: "頂級系列 (N/JP1 / N/JK 世代)", level: "高階款", feature: "面板自動開啟、凍結洗淨 3.0（冷暖機型油污去除；冷專為 1.0 送風乾燥）、日本製壓縮機、體感舒適科技" },
      { name: "旗艦系列 (H/QP1 / H/QK) / 精品系列 (Y/SP1 / Y/SK)", level: "主力系列", feature: "固定面板，經銷通路常見" },
      { name: "超值系列 (N/JL) / 豪華系列 (VP) / 優質系列 (YH) / 定速系列", level: "其他現行系列", feature: "日立官網下載專區列示之現行系列，規格與能效以官網型錄為準" },
    ],
    windowSeries: [
      { name: "NR1/HR・N/HV 變頻窗型系列 (冷暖)", feature: "1 級能效變頻窗型、自體防霉" },
      { name: "JR1/QR・QV 變頻窗型系列 (冷專)", feature: "變頻冷專窗型、傳統孔洞升級（官方現行窗型系列）" },
    ],
    pros: ["凍結洗淨自動清油污", "在台灣賣很多年，師傅比較熟悉、維修方便", "有變頻窗型機種"],
    cons: ["尊榮旗艦系列定價與進口大金相當", "頂級與入門款產地與用料需注意區分"],
    bestFor: "在意自動清潔、想把舊窗型換成變頻 1 級的家庭",
    marketPriceRange: "$24,500 ～ $68,000",
    cspfRating: "1級能效 (CSPF 最高 7.15)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "mitsubishi_heavy",
    name: "Mitsubishi Heavy",
    chineseName: "三菱重工",
    currentGenTag: "未來 ZSXT2 / 晴空 ZST2 系列",
    tier: "flagship_japan",
    tierLabel: "日系品牌",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "MHI",
    origin: "泰國 (日本原廠三菱重工航太技術)",
    warranty: { compressor: "15年", allParts: "7年", note: "2026 特級保固：2026 年購買指定系列並上網完成保固登錄，全機 7 年、主機板 7 年、壓縮機 15 年；非家庭用戶全機 1 年。來源：上洋產業三菱重工空調官網。" },
    typesSupported: "split",
    splitSeries: [
      { name: "未來系列 (ZSXT2)", level: "高階系列", feature: "送風距離最遠約 17 米，適合長型客廳" },
      { name: "晴空系列 (ZST2 / ZRT2)", level: "中高階主力", feature: "長距離送風，ZRT2 風量大，適合開放式客餐廳，1 級能效" },
      { name: "朝日系列 (ZTLT2 經典變頻) / 旭山系列 (ZTNT)", level: "家用變頻", feature: "變頻冷暖、1 級能效" },
    ],
    pros: ["送風距離長（約 12～17 米），適合狹長客餐廳", "壓縮機保固 15 年（指定系列登錄後）", "降溫快"],
    cons: ["大賣場展示較少，以專業冷調經銷商為主", "無窗型機種", "售價偏中高階"],
    bestFor: "長型客餐廳、挑高大客廳，在意壓縮機保固年限的家庭",
    marketPriceRange: "$28,500 ～ $75,000+",
    cspfRating: "1級能效 (CSPF 最高 7.20)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "fujitsu",
    name: "Fujitsu / GENERAL",
    chineseName: "富士通 (日本將軍空調)",
    currentGenTag: "nocria Z 系列（台灣銷售 2026 年底結束、售後持續）",
    tier: "flagship_japan",
    tierLabel: "日系品牌",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "GENERAL",
    origin: "泰國 / 中國 (日本富士通將軍技術)",
    warranty: { compressor: "7年", allParts: "7年", note: "官方 2026–2027 保固通知：2026/01/01–2027/12/31 家庭用戶購買，完成保證書線上登錄或寄回保證書享全機 7 年保固，壓縮機含於全機內（無單獨 10 年）；非家庭用戶全機 1 年。登錄期限官方未載明，舊機以購買時保固為準。來源：台灣富士通將軍 2026-2027 保固通知與歷年保固表（2026.11.9 版）。另官方 2026-11-13 聲明：日本 GENERAL Inc. 與台灣將軍空調決定於 2026 年 12 月底結束台灣銷售業務，原廠保固及售後服務（零件供應、維修）將持續提供。" },
    typesSupported: "split",
    splitSeries: [
      { name: "nocria Z 旗艦系列", level: "高階系列", feature: "濾網自動清潔、溫度可微調 0.5℃" },
      { name: "高級系列 / 優級系列 (含美型機)", level: "變頻系列", feature: "高級、優級系列，機身較小巧" },
    ],
    pros: ["全機 7 年保固（2026 年起；舊機以購買時保固為準）", "nocria Z 濾網自動清潔", "溫度可微調 0.5℃"],
    cons: ["旗艦款機身較厚實", "在台名稱自 2026 正式整合為『日本將軍空調』，部分舊經銷稱富士通", "台灣銷售業務 2026 年底結束（官方聲明保固與售後持續），2027 年新購須留意庫存與經銷狀態"],
    bestFor: "不想自己爬梯拆洗濾網、在意全機保固年限的家庭",
    marketPriceRange: "$23,000 ～ $62,000",
    cspfRating: "1級能效 (CSPF 最高 6.85)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "lg",
    name: "LG",
    chineseName: "台灣樂金",
    currentGenTag: "DUALCOOL AI 2.0 系列",
    tier: "smart_korean",
    tierLabel: "韓系智慧",
    tierColor: { bg: "bg-[#5856D6]/10", text: "text-[#5856D6]", border: "border-[#5856D6]/20" },
    logoText: "LG",
    origin: "泰國 / 韓國 (LG 雙迴轉壓縮機)",
    warranty: { compressor: "10年", allParts: "7年", note: "LG 台灣官方保固政策：雙迴轉變頻壓縮機 10 年；全機 7 年（一般 3 年＋延長 4 年，適用產品購買日期 2019–2026 年）；主機板 7 年（2018 年（含）後上市機型，2017 年（含）前 3 年）；商用空調全機／壓縮機／主機板各 3 年。來源：LG 台灣保固政策頁與一對一空調頁。" },
    typesSupported: "split",
    splitSeries: [
      { name: "DUALCOOL AI 2.0 (極智 / 極淨系列)", level: "高階系列", feature: "AI 氣流與溫濕控制、UVnano 紫外線殺菌、離子除菌" },
      { name: "DUALCOOL 極適系列 / 極效系列", level: "中高階款", feature: "『舒適風+』柔和間接氣流避免直吹、四段能耗管理、LG ThinQ App 雲端操控" },
      { name: "DUALCOOL 經典 WiFi 系列", level: "入門系列", feature: "白色面板、標配 WiFi，可用手機遠端開關" },
    ],
    pros: ["可用 LG ThinQ App 遠端開關、看耗電", "雙迴轉變頻壓縮機，震動較小", "外觀簡潔", "全機 7 年、主機板 7 年、壓縮機 10 年保固（2019–2026 年購買）"],
    cons: ["部分老一輩冷氣師傅對韓系電路較不熟悉", "無窗型機種"],
    bestFor: "習慣用手機遠端開關、在意機身外觀的家庭",
    marketPriceRange: "$24,000 ～ $56,000",
    cspfRating: "1級能效 (CSPF 最高 6.70)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "heran",
    name: "Heran",
    chineseName: "禾聯家電",
    currentGenTag: "SL 尊榮系列",
    tier: "value_taiwan",
    tierLabel: "台灣品牌",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "HERAN",
    origin: "台灣組裝製造",
    warranty: { compressor: "10年", allParts: "7年", note: "家用變頻：一般保固全機零件 3 年；購買日起 1 個月內完成保證書登錄升級後，全機 7 年、主機板 7 年、壓縮機 10 年（適用至 2026/12/31 購買）。來源：禾聯官方保固資訊頁。" },
    typesSupported: "both",
    splitSeries: [
      { name: "SL 尊榮系列", level: "1 級能效", feature: "沼氣防護塗層，減少排水管沼氣腐蝕銅管" },
      { name: "AT 奢華系列 / JT 旗艦系列", level: "變頻系列", feature: "沼氣防護、R32 變頻 1 級能效、自體防霉" },
      { name: "GF / SK / GA 國民系列", level: "入門系列", feature: "防鏽塗層，價格相對低" },
      { name: "TG 系列 / KC 系列", level: "新登錄世代", feature: "2026/09 能源署登錄新線（TG36H：CSPF 6.24、年耗電 685 度），通路上架進度以禾聯官網為準" },
    ],
    windowSeries: [
      { name: "HW 變頻窗型系列", feature: "1 級能效變頻冷暖，有右吹、左吹、雙吹" },
      { name: "HW 定頻超值窗型系列", feature: "價格較低，適合出租套房" },
    ],
    pros: ["同樣大小通常比日系品牌便宜（實際售價各通路不同）", "窗型規格選擇多，有左吹、右吹、雙吹", "沼氣防護塗層，減少銅管被沼氣腐蝕"],
    cons: ["高轉速時壓縮機運轉音與精緻度不及日系高階款", "內裝塑料質感較為一般"],
    bestFor: "租屋套房、預算有限、老屋換窗型的家庭",
    marketPriceRange: "$14,000 ～ $39,000",
    cspfRating: "1級能效 (CSPF 最高 6.25)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "teco",
    name: "TECO",
    chineseName: "東元家電",
    currentGenTag: "HS8 系列",
    tier: "value_taiwan",
    tierLabel: "台灣品牌",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "TECO",
    origin: "台灣組裝 (東元重電馬達技術)",
    warranty: { compressor: "10年", allParts: "7年", note: "2019/01/01 起家庭用戶購買 R410A／R32 變頻家用空調新品（福利品、變頻多聯不適用），完成線上保證書登錄或寄回回函後：全機 7 年、主機板 7 年、壓縮機 10 年；未完成登錄全機 3 年。非家庭用戶全機 1 年。來源：東元家電官方保固公告（2026-07-24）。" },
    typesSupported: "both",
    splitSeries: [
      { name: "HS8 系列", level: "1 級能效", feature: "R32 變頻、防鏽鋁鰭片、自體淨除霉" },
      { name: "HS / GA 系列", level: "主力系列", feature: "防鏽塗層，價格相對低" },
      { name: "GAT6 精品系列 / ZRT3 系列", level: "現行精品", feature: "GA 家族現行精品線（GAT6 銅管強化防護、能源署登錄 1 級），規格以東元官網型錄為準" },
    ],
    windowSeries: [
      { name: "MW 變頻一級窗型系列", feature: "變頻 1 級能效窗型冷暖" },
      { name: "MW 定頻耐操窗型", feature: "結構單純，適合老公寓原有窗型洞" },
    ],
    pros: ["東元有馬達製造背景", "維修體系成熟", "定價相對平實（實際售價各通路不同）"],
    cons: ["外觀設計較為傳統保守", "極低頻運轉微調細膩度略遜日系一線"],
    bestFor: "在意耐用度、老家換機的家庭",
    marketPriceRange: "$15,000 ～ $42,000",
    cspfRating: "1級能效 (CSPF 最高 6.35)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "sampo",
    name: "SAMPO",
    chineseName: "聲寶家電",
    currentGenTag: "VF 新經典系列",
    tier: "value_taiwan",
    tierLabel: "台灣品牌",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "SAMPO",
    origin: "台灣組裝製造",
    warranty: { compressor: "待核實", allParts: "待核實", note: "聲寶官網產品頁、服務頁與官方說明書均未公開自有冷氣（AM／AU 系列）保固年限，說明書僅載明依隨機保證書規定；官網瑞智 RECHI 頁的「全機 7 年、壓縮機 10 年」為瑞智品牌、非聲寶自有冷氣。現行通路規格普遍標示全機 3 年、壓縮機 10 年、主機板 7 年，購買後一個月內登錄全機升級 7 年（待聲寶官方確認）。購買前請向經銷商確認全機與壓縮機年限。" },
    typesSupported: "both",
    splitSeries: [
      { name: "VF 新經典系列 / JF 旗艦系列 (最新款)", level: "1 級能效", feature: "防鏽處理、水離子抑菌、變頻冷暖" },
      { name: "PF / NF / PC 系列", level: "主力系列", feature: "防鏽處理，價格相對低" },
    ],
    windowSeries: [
      { name: "AW 變頻/定頻窗型系列", feature: "左右雙吹、防鏽處理，適合原有窗型洞" },
    ],
    pros: ["防鏽處理，適合潮濕環境", "服務站多，叫修方便", "價格相對低"],
    cons: ["高風速運轉時風切聲略明顯", "高階科技功能不如日系新潮"],
    bestFor: "中小家庭換機、長輩房、預算有限想買 1 級能效的家庭",
    marketPriceRange: "$14,500 ～ $39,500",
    cspfRating: "1級能效 (CSPF 最高 6.20)",
    verifiedDate: "2026 年型錄",
  },
  {
    id: "chimei",
    name: "CHIMEI",
    chineseName: "奇美家電",
    currentGenTag: "星揚 HK1 / 曜風 HN1 系列",
    tier: "value_taiwan",
    tierLabel: "台灣品牌",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "CHIMEI",
    origin: "台灣組裝製造",
    warranty: { compressor: "10年", allParts: "7年", note: "家庭用戶一般保固全機 3 年（變頻壓縮機 10 年）；2026/01/01–2026/12/31 購買活動列名系列（HK1、HQ1、HN1、HG1、HA1、HR5、HT5 等壁掛式與窗型 RW），購買日起 30 日內完成官網註冊並加入會員，全機 7 年、主機板 7 年、壓縮機 10 年（遙控器 1 年）。非家庭用戶全機 1 年（活動註冊後 3 年）。來源：奇美官方保固資訊頁。" },
    typesSupported: "both",
    splitSeries: [
      { name: "星揚系列 (HK1)", level: "最新系列", feature: "官網標 NEW。3D 進風系統、雙導風板 180 度智慧風感、CozyWind 輕柔風、雙極離子與 UV 光殺菌、自凍清洗、i 智能隨身感、全直流變頻 5D 動力" },
      { name: "曜風系列 (HN1) / 舒活系列 (HQ1)", level: "2026 新世代", feature: "2026/11 新能效核准世代（舒活為通路限定），含 SA 新登錄型號（RC-SA0HQ1／RC-SA1HN1 等，2026/11/12 登錄）。CSPF 一級能效、i 智能隨身感、無段風速 1% 微調、負離子淨化、自凍清洗再淨化、R32 冷媒" },
      { name: "星雅系列 (HA1) / 星緻系列 (HG1)", level: "現行主力", feature: "自凍清洗、符合 2025 年新能效 1 級標準、雙核心晶片速冷速熱、高效防鏽金鰭片（星緻雙金鰭片＋銀灰護盾銅管）、i 智能隨身感" },
      { name: "星爵系列 (HT5) / 星曜系列 (HR5)", level: "經典主力", feature: "自凍清洗、防蟲防火電器盒、i 智能隨身感、全直流變頻 5D；星曜快易潔上掀式出風口免拆外殼清潔。另有吊隱／落地／嵌入四方吹 HT5 形式與一對多 HA1/HT3" },
    ],
    windowSeries: [
      { name: "星光變頻系列 (HW)", feature: "變頻窗型（官網窗型式變頻分類現行系列）" },
      { name: "星光定頻系列 (HV) / 落地窗型", feature: "定頻窗型，傳統孔洞與落地式安裝" },
    ],
    pros: ["面板外觀簡潔", "價格相對低", "自凍清洗、防鏽鰭片，適合潮濕環境"],
    cons: ["壁掛系列多（HK1/HA1/HG1/HT5 等後綴），下單前須對型號確認是否在 2026 保固活動列名清單內", "冷氣線路經銷相較電視較為集中"],
    bestFor: "首購族、在意機身外觀、預算有限想買 1 級能效的家庭",
    marketPriceRange: "$15,000 ～ $38,000",
    cspfRating: "1級能效 (CSPF 最高 6.28)",
    verifiedDate: "2026 年型錄",
  },
];

export function getBrandById(id: string): BrandInfo | undefined {
  return AC_BRANDS.find((b) => b.id === id);
}

export function getBrandsByType(type: "split" | "window"): BrandInfo[] {
  if (type === "split") {
    return AC_BRANDS.filter((b) => b.typesSupported === "split" || b.typesSupported === "both");
  }
  return AC_BRANDS.filter((b) => b.typesSupported === "window" || b.typesSupported === "both");
}
