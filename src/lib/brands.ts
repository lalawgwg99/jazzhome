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
    currentGenTag: "2025/2026 最新世代 (橫綱Z/Y世代)",
    tier: "flagship_japan",
    tierLabel: "日系頂級旗艦",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "DAIKIN",
    origin: "泰國 / 馬來西亞 (日本大金原廠技術)",
    warranty: { compressor: "10年", allParts: "7年", note: "2026 年購買：一般保固全機 5 年、主機板 7 年、壓縮機 10 年；2026 延長保固專案（購買日起 3 個月內完成線上登錄）全機延長至 7 年。來源：和泰興業保固內容頁。" },
    typesSupported: "split",
    splitSeries: [
      { name: "橫綱 Z 系列 (RXM-Z) / 橫綱 Y 系列", level: "頂級旗艦", feature: "現行最新旗艦（取代舊橫綱X/V）。溫濕雙控 (Hybrid Cooling)、閃流放電主動除菌、康達效應氣流、19dB 極低頻靜音運轉" },
      { name: "大關 Z 系列 (FTXM-Z) / 大關 U / SA 系列", level: "中高階主力", feature: "搭載閃流放電、3D 立體氣流、一級能效高 CSPF、性價比極高" },
      { name: "豪菁 Z 系列", level: "小宅主力", feature: "小宅定位（和泰 2026/11 型錄），直流變頻＋R32 冷媒、全系列新一級能效、銀色鏡面面板" },
      { name: "經典 V 系列", level: "超值入門", feature: "航太搖擺式壓縮機、基本恆溫靜音、大金進口變頻門檻款（和泰現行型錄經典僅 V 系列）" },
    ],
    pros: ["溫濕雙控 (冷房除濕同時維持舒適溫度，夏天不濕黏)", "低頻運轉極度穩定，無起停溫差", "夜間極致靜音僅 19dB (臥室首選)"],
    cons: ["室外機體積與寬度偏大，陽台需預留安裝空間", "定價偏高", "無窗型機種 (僅分離式與多聯式)"],
    bestFor: "淺眠怕吵臥室、極度重視體感溫濕度與恆溫舒適度的家庭",
    marketPriceRange: "$28,000 ～ $72,000+",
    cspfRating: "1級能效 (CSPF 最高達 7.00+)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "panasonic",
    name: "Panasonic",
    chineseName: "國際牌",
    currentGenTag: "2025/2026 最新世代 (VX極致旗艦 / UJ新精緻)",
    tier: "flagship_japan",
    tierLabel: "日系頂級旗艦",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "Panasonic",
    origin: "台灣組裝製造 (原廠核心零件)",
    warranty: { compressor: "10年", allParts: "7年", note: "2019/01/01 以後購買適用：全機 7 年、壓縮機 10 年（官方保固商品一覽表，以商品保證書為準）。" },
    typesSupported: "both",
    splitSeries: [
      { name: "VX 極致旗艦系列 (2025/2026 最新頂級)", level: "頂級旗艦", feature: "最新世代旗艦（UX進階版）。離線智能聲控 (免WiFi直接講話操作)、舒適冷房濕度 60% 控制、動態彩色 LCM 液晶濕度面板、nanoe™ X 48兆微粒子" },
      { name: "UX 高效旗艦系列", level: "高階旗艦", feature: "CSPF 能效市場頂尖、nanoe™ X 抑菌、新增 14kW/16kW 大坪數機種" },
      { name: "UJ 精緻系列 (取代舊LJ/QX系列)", level: "國民熱銷", feature: "2025/2026 全新升級款！全面導入 nanoe™ X、24小時防霉監控、銀離子水盤、全新質感外觀" },
      { name: "UK/U 標準系列", level: "標準系列", feature: "防霉監控、自體淨、乾燥防霉、銀離子水盤、3D 氣流、R32 環保冷媒（官方系列頁）" },
      { name: "K 標準系列", level: "入門實用", feature: "一級能效、基本自體淨防霉、預算首選" },
      { name: "Y 舒適系列", level: "現行系列", feature: "台灣官網現行在售系列（CS-Y22BA2／CS-Y50BA2／CS-Y71BA2 等），規格以官網產品頁為準" },
    ],
    windowSeries: [
      { name: "CW-R / CW-P 變頻一級窗型系列", feature: "一級能效變頻窗型、nanoe™ X 抑菌、左吹/右吹/雙吹規格齊全" },
      { name: "CW-N 定頻窗型系列", feature: "傳統老屋孔洞專用、超耐操金屬機身" },
    ],
    pros: ["CSPF 省電能效全台頂尖 (年省電費極高)", "全台灣維修服務站最多、零件齊全叫修最快", "分離式與窗型冷氣規格最完整"],
    cons: ["部分入門款需注意出風風切聲調校", "外觀較為大眾化"],
    bestFor: "重視省電電費、過敏兒家庭、重視全台售後維修極速便利者",
    marketPriceRange: "$23,000 ～ $68,000",
    cspfRating: "1級能效 (CSPF 最高 7.42 全台前段班)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "hitachi",
    name: "Hitachi",
    chineseName: "日立冷氣",
    currentGenTag: "2025/2026 最新世代 (尊榮NTB / 凍結洗淨3.0+)",
    tier: "flagship_japan",
    tierLabel: "日系頂級旗艦",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "HITACHI",
    origin: "台灣組裝 (日本製核心壓縮機) / 日本原裝 (特定機型)",
    warranty: { compressor: "10年", allParts: "7年", note: "完成線上保證書登錄（或寄回保證書回函）後：全機 7 年、主機板 7 年、壓縮機 10 年。來源：日立官方保固服務頁。" },
    typesSupported: "both",
    splitSeries: [
      { name: "尊榮系列 (NTB / NJF 世代)", level: "頂級旗艦", feature: "凍結洗淨 3.0⁺ (室內外機油污加熱軟化+電離淨化)、iWarm 智控暖房、iDry 智控除濕、PM2.5 偵測 LCM 顯示、雲端智慧控" },
      { name: "頂級系列 (N/JP1 / N/JK 世代)", level: "高階款", feature: "面板自動開啟、凍結洗淨 3.0（冷暖機型油污去除；冷專為 1.0 送風乾燥）、日本製壓縮機、體感舒適科技" },
      { name: "旗艦系列 (H/QP1 / H/QK) / 精品系列 (Y/SP1 / Y/SK)", level: "國民熱賣", feature: "固定面板、成熟耐用、在地經銷指名度極高" },
      { name: "超值系列 (N/JL) / 豪華系列 (VP) / 優質系列 (YH) / 定速系列", level: "其他現行系列", feature: "日立官網下載專區列示之現行系列，規格與能效以官網型錄為準" },
    ],
    windowSeries: [
      { name: "NR1/HR・N/HV 變頻窗型系列 (冷暖)", feature: "一級能效變頻窗型、自體防霉（官方現行窗型系列）" },
      { name: "JR1/QR・QV 變頻窗型系列 (冷專)", feature: "變頻冷專窗型、傳統孔洞升級（官方現行窗型系列）" },
    ],
    pros: ["凍結洗淨 3.0+ 軟化油污自體清潔技術成熟", "台灣深耕多年，水電冷氣師傅最熟悉、好修耐用", "窗型變頻機種性能優異"],
    cons: ["尊榮旗艦系列定價與進口大金相當", "頂級與入門款產地與用料需注意區分"],
    bestFor: "長輩最信賴品牌、重視鋁鰭片自動清潔、老舊窗型孔升級變頻一級者",
    marketPriceRange: "$24,500 ～ $68,000",
    cspfRating: "1級能效 (CSPF 最高 7.15)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "mitsubishi_heavy",
    name: "Mitsubishi Heavy",
    chineseName: "三菱重工",
    currentGenTag: "2025/2026 最新世代 (未來ZSXT2 / 晴空ZST2)",
    tier: "flagship_japan",
    tierLabel: "日系頂級旗艦",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "MHI",
    origin: "泰國 (日本原廠三菱重工航太技術)",
    warranty: { compressor: "15年（業界最長）", allParts: "7年", note: "2026 特級保固：2026 年購買指定系列並上網完成保固登錄，全機 7 年、主機板 7 年、壓縮機 15 年；非家庭用戶全機 1 年。來源：上洋產業三菱重工空調官網。" },
    typesSupported: "split",
    splitSeries: [
      { name: "未來系列 (ZSXT2 頂級旗艦)", level: "頂級旗艦", feature: "JETFLOW 航太噴射氣流、3D Auto 廣角超長送風達 17 米、降溫速度市場第一、溫控極度精確" },
      { name: "晴空系列 (ZST2 / ZRT2)", level: "中高階主力", feature: "噴射氣流長距送風，ZRT2 大風量專攻客餐廳開放格局、一級能效" },
      { name: "朝日系列 (ZTLT2 經典變頻) / 旭山系列 (ZTNT)", level: "家用變頻", feature: "變頻冷暖高能效、安靜耐操（上洋官網現行壁掛系列）" },
    ],
    pros: ["超長距離噴射送風 (12~17m，狹長客餐廳首選)", "重工業級壓縮機極度耐操 (原廠保固達 15 年)", "冷房速度快，無死角對流"],
    cons: ["大賣場展示較少，以專業冷調經銷商為主", "無窗型機種", "售價偏中高階"],
    bestFor: "長型客餐廳、挑高大坪數客廳、追求快速均溫與超長壓縮機壽命者",
    marketPriceRange: "$28,500 ～ $75,000+",
    cspfRating: "1級能效 (CSPF 最高 7.20)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "fujitsu",
    name: "Fujitsu / GENERAL",
    chineseName: "富士通 (日本將軍空調)",
    currentGenTag: "2025/2026 最新世代 (全機7年保固 / nocria Z；台灣銷售2026年底結束、售後持續)",
    tier: "flagship_japan",
    tierLabel: "日系頂級旗艦",
    tierColor: { bg: "bg-[#F7F3EE]", text: "text-[#8C6438]", border: "border-[#A67C52]/30" },
    logoText: "GENERAL",
    origin: "泰國 / 中國 (日本富士通將軍技術)",
    warranty: { compressor: "7年", allParts: "7年", note: "官方 2026–2027 保固通知：2026/01/01–2027/12/31 家庭用戶購買，完成保證書線上登錄或寄回保證書享全機 7 年保固，壓縮機含於全機內（無單獨 10 年）；非家庭用戶全機 1 年。登錄期限官方未載明，舊機以購買時保固為準。來源：台灣富士通將軍 2026-2027 保固通知與歷年保固表（2026.11.9 版）。另官方 2026-11-13 聲明：日本 GENERAL Inc. 與台灣將軍空調決定於 2026 年 12 月底結束台灣銷售業務，原廠保固及售後服務（零件供應、維修）將持續提供。" },
    typesSupported: "split",
    splitSeries: [
      { name: "nocria Z 旗艦系列", level: "頂級旗艦", feature: "自動濾網打掃機器人、世界初潔淨風科技、0.5℃ 精細微調溫、雙重加熱除菌" },
      { name: "高級系列 / 優級系列 (含美型機)", level: "超值變頻", feature: "官方產品總表現行壁掛：高級 KGTB（美型機 KGTA）、優級 KMTC/CMTD（美型機 KMTB/CMTB/CMTC），小巧美型機身" },
    ],
    pros: ["全機 7 年保固（2026年起；舊機以購買時保固為準）", "nocria Z 獨家自動清潔濾網機器人", "0.5℃ 精密溫控體感細膩"],
    cons: ["旗艦款機身較厚實", "在台名稱自 2026 正式整合為『日本將軍空調』，部分舊經銷稱富士通", "台灣銷售業務 2026 年底結束（官方聲明保固與售後持續），2027 年新購須留意庫存與經銷狀態"],
    bestFor: "懶得手動爬梯拆洗濾網、極度重視全機保固年限的消費者",
    marketPriceRange: "$23,000 ～ $62,000",
    cspfRating: "1級能效 (CSPF 最高 6.85)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "lg",
    name: "LG",
    chineseName: "台灣樂金",
    currentGenTag: "2025/2026 最新世代 (DUALCOOL AI 2.0 / UVnano)",
    tier: "smart_korean",
    tierLabel: "韓系智慧",
    tierColor: { bg: "bg-[#5856D6]/10", text: "text-[#5856D6]", border: "border-[#5856D6]/20" },
    logoText: "LG",
    origin: "泰國 / 韓國 (LG 雙迴轉壓縮機)",
    warranty: { compressor: "10年", allParts: "7年", note: "LG 台灣官方保固政策：雙迴轉變頻壓縮機 10 年；全機 7 年（一般 3 年＋延長 4 年，適用產品購買日期 2019–2026 年）；主機板 7 年（2018 年（含）後上市機型，2017 年（含）前 3 年）；商用空調全機／壓縮機／主機板各 3 年。來源：LG 台灣保固政策頁與一對一空調頁（2026-12-08 核實）。" },
    typesSupported: "split",
    splitSeries: [
      { name: "DUALCOOL AI 2.0 (極智 / 極淨系列)", level: "頂級智慧", feature: "AI 氣流溫濕智控、AI 凍潔淨化、雙迴轉變頻壓縮機省電 70%、UVnano 紫外線殺菌、Plasmaster 800萬離子" },
      { name: "DUALCOOL 極適系列 / 極效系列", level: "中高階款", feature: "『舒適風+』柔和間接氣流避免直吹、四段能耗管理、LG ThinQ App 雲端操控" },
      { name: "DUALCOOL 經典 WiFi 系列", level: "美型入門", feature: "極簡現代純白面板、全系列標配 WiFi 遠端操控" },
    ],
    pros: ["LG ThinQ 智慧家電生態整合業界第一 (手機隨時看耗電開機)", "雙迴轉變頻壓縮機低震動且省電 70%", "極簡現代美型外觀，與現代裝潢百搭", "全機 7 年、主機板 7 年、壓縮機 10 年原廠保固（2019–2026 年購買）"],
    cons: ["部分老一輩冷氣師傅對韓系電路較不熟悉", "無窗型機種"],
    bestFor: "智慧家庭愛好者、重視裝潢外觀、習慣出門在外遠端開關冷氣者",
    marketPriceRange: "$24,000 ～ $56,000",
    cspfRating: "1級能效 (CSPF 最高 6.70)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "heran",
    name: "Heran",
    chineseName: "禾聯家電",
    currentGenTag: "2025/2026 最新世代 (沼氣防護 2.0 / SL尊榮系列)",
    tier: "value_taiwan",
    tierLabel: "台灣國民首選",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "HERAN",
    origin: "台灣組裝製造",
    warranty: { compressor: "10年", allParts: "7年", note: "家用變頻：一般保固全機零件 3 年；購買日起 1 個月內完成保證書登錄升級後，全機 7 年、主機板 7 年、壓縮機 10 年（適用至 2026/12/31 購買）。來源：禾聯官方保固資訊頁。" },
    typesSupported: "both",
    splitSeries: [
      { name: "SL 尊榮系列 (2025/2026 最新旗艦)", level: "頂級一級", feature: "高效沼氣防護 2.0 (抵抗排水管硫化氫腐蝕)、超越 2025/2026 新能效一級、芬多精清淨" },
      { name: "AT 奢華系列 / JT 旗艦系列", level: "熱銷變頻", feature: "耀金沼氣防護、R32 變頻一級能效、自體防霉" },
      { name: "GF / SK / GA 國民系列", level: "超值入門", feature: "全台銷量龐大、抗腐蝕防鏽、性價比極高" },
      { name: "TG 系列 / KC 系列", level: "新登錄世代", feature: "2026/09 能源署登錄新線（TG36H：CSPF 6.24、年耗電 685 度），通路上架進度以禾聯官網為準" },
    ],
    windowSeries: [
      { name: "HW 變頻一級窗型系列 (全台窗型霸主)", feature: "台灣窗型市佔第一！右吹/左吹/雙吹規格最齊、一級能效變頻冷暖超省電" },
      { name: "HW 定頻超值窗型系列", feature: "出租套房專用、價格極親民、耐操易裝" },
    ],
    pros: ["性價比無敵 (同 kW 冷房能力比日系便宜 1~2 萬)", "窗型冷氣規格全台灣最齊全 (左吹右吹無死角)", "沼氣防護 2.0 特殊塗層，抗排水管沼氣鏽蝕最專業"],
    cons: ["高轉速時壓縮機運轉音與精緻度不及日系高階款", "內裝塑料質感較為一般"],
    bestFor: "房東租屋套房、小資成家、老屋窗型更換、預算有限想拿滿 5,000 元補助者",
    marketPriceRange: "$14,000 ～ $39,000",
    cspfRating: "1級能效 (CSPF 最高 6.25)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "teco",
    name: "TECO",
    chineseName: "東元家電",
    currentGenTag: "2025/2026 最新世代 (HS8頂級變頻 / 燦金防鏽)",
    tier: "value_taiwan",
    tierLabel: "台灣老字號",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "TECO",
    origin: "台灣組裝 (東元重電馬達技術)",
    warranty: { compressor: "10年", allParts: "7年", note: "2019/01/01 起家庭用戶購買 R410A／R32 變頻家用空調新品（福利品、變頻多聯不適用），完成線上保證書登錄或寄回回函後：全機 7 年、主機板 7 年、壓縮機 10 年；未完成登錄全機 3 年。非家庭用戶全機 1 年。來源：東元家電官方保固公告（2026-07-24）。" },
    typesSupported: "both",
    splitSeries: [
      { name: "HS8 頂級旗艦系列 (2025/2026 最新)", level: "頂級一級", feature: "R32 頂級變頻、CSPF 超一級能效、燦金防鏽鋁鰭片、自體淨除霉、馬達極致耐操" },
      { name: "HS / GA 系列", level: "國民熱賣", feature: "重電級馬達技術、藍波防鏽、性價比極高" },
      { name: "GAT6 精品系列 / ZRT3 系列", level: "現行精品", feature: "GA 家族現行精品線（GAT6 銅管強化防護、能源署登錄 1 級），規格以東元官網型錄為準" },
    ],
    windowSeries: [
      { name: "MW 變頻一級窗型系列", feature: "東元耐用馬達、變頻一級省電、窗型冷暖" },
      { name: "MW 定頻耐操窗型", feature: "結構單純超耐用、老舊公寓首選" },
    ],
    pros: ["東元重電工業馬達背景，核心組件極度耐操", "全台灣維修體系成熟老牌", "定價平實，補助後取得成本極低"],
    cons: ["外觀設計較為傳統保守", "極低頻運轉微調細膩度略遜日系一線"],
    bestFor: "重視耐用度、老家更換、支持台灣本土重電製造品牌者",
    marketPriceRange: "$15,000 ～ $42,000",
    cspfRating: "1級能效 (CSPF 最高 6.35)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "sampo",
    name: "SAMPO",
    chineseName: "聲寶家電",
    currentGenTag: "2025/2026 最新世代 (VF新經典 / 七大金級防鏽)",
    tier: "value_taiwan",
    tierLabel: "台灣國民老牌",
    tierColor: { bg: "bg-[#10B981]/10", text: "text-[#059669]", border: "border-[#10B981]/20" },
    logoText: "SAMPO",
    origin: "台灣組裝製造",
    warranty: { compressor: "待核實", allParts: "待核實", note: "聲寶官網產品頁、服務頁與官方說明書均未公開自有冷氣（AM／AU 系列）保固年限，說明書僅載明依隨機保證書規定；官網瑞智 RECHI 頁的「全機 7 年、壓縮機 10 年」為瑞智品牌、非聲寶自有冷氣。現行通路規格普遍標示全機 3 年、壓縮機 10 年、主機板 7 年，購買後一個月內登錄全機升級 7 年（待聲寶官方確認）。購買前請向經銷商確認全機與壓縮機年限。" },
    typesSupported: "both",
    splitSeries: [
      { name: "VF 新經典系列 / JF 旗艦系列 (最新款)", level: "頂級一級", feature: "七大金級防鏽科技 (炫金散熱片 + U型銅管防鏽處理 + 控制盒保護)、Pico Pure 水離子抑菌、一級變頻冷暖" },
      { name: "PF / NF / PC 系列", level: "國民熱賣", feature: "全機強化防鏽、快速冷房、價格親民好入手" },
    ],
    windowSeries: [
      { name: "AW 變頻/定頻窗型系列", feature: "左右雙吹送風、七大防鏽保護、傳統孔洞無痛升級" },
    ],
    pros: ["七大金級防鏽技術，特別針對台灣海島高濕氣候保護", "全省服務站密集、叫修容易", "價格實惠親民"],
    cons: ["高風速運轉時風切聲略明顯", "高階科技功能不如日系新潮"],
    bestFor: "中小家庭換機、長輩房、預算 2 萬元左右追求耐用一級能效者",
    marketPriceRange: "$14,500 ～ $39,500",
    cspfRating: "1級能效 (CSPF 最高 6.20)",
    verifiedDate: "2026年最新型錄核實",
  },
  {
    id: "chimei",
    name: "CHIMEI",
    chineseName: "奇美家電",
    currentGenTag: "2025/2026 最新世代 (星揚 HK1 / 曜風 HN1・舒活 HQ1)",
    tier: "value_taiwan",
    tierLabel: "台灣美型超值",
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
    pros: ["面板外觀設計年輕時尚質感好", "價格透明親民", "自凍清洗＋i 智能隨身感，防鏽金鰭片與多重防鏽機殼適應海島高濕氣候"],
    cons: ["壁掛系列多（HK1/HA1/HG1/HT5 等後綴），下單前須對型號確認是否在 2026 保固活動列名清單內", "冷氣線路經銷相較電視較為集中"],
    bestFor: "年輕首購族、重視冷氣機身外觀顏值、預算導向的一級能效分離式與窗型冷氣",
    marketPriceRange: "$15,000 ～ $38,000",
    cspfRating: "1級能效 (CSPF 最高 6.28)",
    verifiedDate: "2026年最新型錄核實",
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
