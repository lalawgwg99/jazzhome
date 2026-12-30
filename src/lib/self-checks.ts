// 家電故障自我檢測：11 條流程設定（2026-12-30 量產，樣品為冷氣有風不冷）
// 定位：叫師傅之前先自己查，只教說明書允許使用者操作的事；
// 拆機殼、動配管、補冷媒、測電壓、拆背板一律停手。每步附品牌官方來源。
// 不登入、不存伺服器，摘要在本機產生。

export type CheckIcon =
  | "mode" | "room" | "filter" | "outdoor" | "fan" | "frost"
  | "drop" | "power" | "remote" | "door" | "vent" | "heat"
  | "sound" | "hose" | "balance" | "tap" | "tv" | "hdmi"
  | "flashlight" | "plug" | "menu" | "thermo";

export interface CheckStep {
  id: string;
  icon: CheckIcon;
  title: string;
  say: string;
  how: string;
  okLabel: string;
  fixedLabel?: string;
  badLabel?: string;
  unknownLabel: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface SelfCheck {
  slug: string;
  applianceLabel: string; // 冷氣／冰箱／洗衣機／電視
  repairApplianceId: "ac" | "fridge" | "washer" | "tv";
  category: "air-conditioner" | "refrigerator" | "washing-machine" | "tv";
  title: string; // 頁面 H1，客人真搜的字
  metaTitle: string;
  description: string;
  keywords: string[];
  lead: string; // 首屏先給答案
  brands: string[];
  modelHint: string;
  errorHint: string;
  symptomLabel: string;
  symptomOptions: string[];
  steps: CheckStep[];
  greenTitle: string;
  greenBody: string; // {fixed} 會換成已處理步驟清單
  yellowBody: string; // {unknown} 換成沒查到步驟
  redBadBody: string; // {bad} 換成異常步驟
  photoHint: string;
  repairNote: string;
  faqs: { q: string; a: string }[];
  relatedLinks: { href: string; label: string }[];
}

const AC_BRANDS = ["大金", "國際牌", "日立", "三菱重工", "富士通", "LG", "禾聯", "東元", "聲寶", "奇美", "其他／不知道"];
const FRIDGE_BRANDS = ["國際牌", "日立", "LG", "三星", "三菱電機", "夏普", "東芝", "聲寶", "東元", "其他／不知道"];
const WASHER_BRANDS = ["國際牌", "日立", "LG", "三星", "東芝", "夏普", "聲寶", "東元", "奇美", "其他／不知道"];
const TV_BRANDS = ["Sony", "三星", "LG", "國際牌", "夏普", "TCL", "BenQ", "奇美", "聲寶", "其他／不知道"];

const SRC = {
  mhiFaq: { sourceLabel: "三菱重工空調台灣 FAQ", sourceUrl: "https://www.heavyduty.com.tw/faq.html" },
  daikinManual: {
    sourceLabel: "大金使用說明書",
    sourceUrl: "https://www.hotaidev.com.tw/download/es/FTXM22,28,36,41,50,60,71YVLT.pdf",
  },
  panasonicAcManual: {
    sourceLabel: "國際牌冷氣使用說明書",
    sourceUrl: "https://pmst.panasonic.com.tw/PSMIOUT/DL/DLFiles/1731/0_C_23958.pdf",
  },
  panasonicFridgeManual: {
    sourceLabel: "國際牌冰箱使用說明書",
    sourceUrl: "https://pmst.panasonic.com.tw/PSMIOUT/DL/DLFiles/1471/0_H_20396.pdf",
  },
  lgWasherTw: {
    sourceLabel: "LG 台灣洗衣機脫水／排水官方說明",
    sourceUrl: "https://www.lg.com/tw/support/product-support/troubleshoot/help-library/cs-C_HS_APPLIANCE-20152930786070/",
  },
  lgWasherFilterTw: {
    sourceLabel: "LG 台灣洗衣機濾網清潔官方說明",
    sourceUrl: "https://www.lg.com/tw/knowledge-center/serivce/how-often-should-the-washing-machine-filter-be-replaced/",
  },
  hitachiWasherFaq: {
    sourceLabel: "日立家電台灣官方 FAQ（給水異常）",
    sourceUrl: "https://www.hitachi-homeappliances.com.tw/service/faq/faq_01_detail.php?gid=149",
  },
  lgFridgeRunning: {
    sourceLabel: "LG 冰箱持續運轉官方說明",
    sourceUrl: "https://www.lg.com/nz/support/product-help/CT20186027-20153147648085",
  },
  samsungTvBlack: {
    sourceLabel: "三星電視黑屏官方支援",
    sourceUrl: "https://www.samsung.com/us/support/troubleshoot/TSG10002233",
  },
  sonyHdmi: {
    sourceLabel: "Sony 電視 HDMI 無畫面官方支援",
    sourceUrl: "https://www.sony.com.au/electronics/support/articles/00407938",
  },
} as const;

const REPAIR_FEE_NOTE =
  "維修費各品牌、各店不同，實際以到府報價為準；例如 LG 台灣官網有公開保固外檢修收費表，基本上門費 NT$400 起、零件另計，其他品牌多未公開金額，先問清楚再決定。";

export const SELF_CHECKS: SelfCheck[] = [
  {
    slug: "ac-not-cooling-check",
    applianceLabel: "冷氣",
    repairApplianceId: "ac",
    category: "air-conditioner",
    title: "冷氣有風不冷怎麼辦",
    metaTitle: "冷氣有風不冷怎麼辦：3 分鐘自己先查",
    description:
      "冷氣有風卻不冷，先別急著叫修。安全停手先問，再查模式溫度、濾網、室外機遮擋與運轉，分出自己處理、先觀察、停手叫師傅，並產生一頁摘要複製傳給師傅。不登入、不存資料。",
    keywords: ["冷氣有風不冷", "冷氣不冷怎麼辦", "冷氣吹常溫風", "冷氣不冷自己查", "冷氣故障排除"],
    lead: "先講答案：有風不冷，先查模式和溫度、濾網、室外機有沒有被擋，這三處自己就能處理；都正常還是不冷，多半是冷媒或零件問題，要叫師傅，不要自己補冷媒。下面 3 分鐘檢測會一步步帶你查，最後給一頁摘要，複製就能傳給師傅。",
    brands: AC_BRANDS,
    modelHint: "機身側邊或面板下方的銘牌上有寫",
    errorHint: "遙控器或面板顯示的代碼、燈閃幾下；各品牌不同，以該機型說明書為準",
    symptomLabel: "出風口的風有多涼？",
    symptomOptions: ["完全是常溫風", "有一點涼、但降不下來", "忽冷忽熱"],
    steps: [
      {
        id: "mode", icon: "mode", title: "先看模式和溫度",
        say: "送風只吹風、不會冷；除濕也不是冷氣。設定溫度比房間還高，機器就會偷懶不製冷。",
        how: "遙控器切到「冷氣」模式（雪花圖案），溫度先設 24–25 度，風量開自動或強風，等 15 分鐘再摸出風口。",
        okLabel: "設定本來就對", fixedLabel: "設定錯了，已改好", unknownLabel: "不會查",
        ...SRC.mhiFaq, sourceLabel: "三菱重工空調台灣 FAQ、大金說明書",
      },
      {
        id: "room", icon: "room", title: "門窗、窗簾和出風口",
        say: "門窗開著、西曬沒遮，冷氣再努力也冷不下來；出風口被擋住，冷風出不來。",
        how: "關好門窗，窗簾拉上遮西曬；看室內機進、出風口有沒有被窗簾或家具擋住。導風板用遙控器調，不要用手扳。",
        okLabel: "都沒問題", fixedLabel: "有擋住／沒關，已處理", unknownLabel: "不會查",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
      {
        id: "filter", icon: "filter", title: "濾網是不是塞住了",
        say: "濾網灰塵太厚，風量變小、降溫變差，還更耗電。官方建議約每 2 週清一次。",
        how: "先關機，站穩再打開室內機面板取出濾網看（不要踩不穩的椅子）：灰塵厚就吸塵或清水沖洗，陰乾再裝回。功能性濾網（除臭、抗敏）能不能水洗看說明書，不確定就只吸塵。",
        okLabel: "濾網乾淨", fixedLabel: "很髒，已清好", unknownLabel: "不會拆／不敢拆",
        ...SRC.panasonicAcManual, sourceLabel: "大金、國際牌、日立使用說明書",
      },
      {
        id: "outdoor", icon: "outdoor", title: "室外機周圍有沒有被擋",
        say: "室外機要把熱排出去，周圍堆滿雜物或被遮住，冷氣效果會變差，嚴重時甚至跑不動。",
        how: "在安全位置看室外機前後左右：有沒有紙箱、雜物、遮雨棚擋住進出風。移得開的移開；要爬高、要探出窗外的不要做，選「看不到」。窗型冷氣看機身靠窗外那一面有沒有被擋。",
        okLabel: "周圍通風", fixedLabel: "有遮擋，已移開", unknownLabel: "看不到／不安全",
        ...SRC.panasonicAcManual,
      },
      {
        id: "fan", icon: "fan", title: "室外機有沒有在運轉",
        say: "冷氣開 15 分鐘後，室外機風扇應該會轉、排熱風。但低頻運轉時風扇可能變慢甚至暫停，不一定是壞掉。",
        how: "站在安全距離聽聲音、看風扇葉片轉不轉，不用伸手摸。持續不轉、也沒有運轉聲，又完全不冷，就記錄下來報修，不要自己拆。",
        okLabel: "有在轉", badLabel: "持續不轉／沒聲音", unknownLabel: "不會查／聽不到",
        ...SRC.mhiFaq,
      },
      {
        id: "frost", icon: "frost", title: "有沒有結霜、結冰或滴水",
        say: "看到管路或室內機結霜結冰，先停手記錄，不要自己補冷媒，不要用硬物刮冰，也不要拿熱水沖。",
        how: "看室內機出風口、機身下方和看得到的管路：有沒有白霜、冰塊，或一直滴水。有就先關機，把樣子拍照，報修時給師傅看。",
        okLabel: "沒有", badLabel: "有結霜／結冰／滴水", unknownLabel: "不會查",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
    ],
    greenTitle: "找到問題了，先開機觀察",
    greenBody:
      "你處理了：{fixed}。現在開冷氣 15–30 分鐘，摸出風口有沒有變涼、室溫有沒有慢慢降。一小時後還是不冷，或幾天內又復發，就不要再自己猜，帶著下面摘要預約師傅；濾網記得約每 2 週清一次。",
    yellowBody:
      "設定、濾網、遮擋這些自己能查的都正常（{unknown}），還是不冷，問題多半在冷媒、壓縮機或感測零件，要師傅現場檢測，不要自己補冷媒。不用再等：完全不冷就直接預約；還有一點涼的，觀察今晚出風溫度和有沒有故障碼，1–2 天內約修。期間不要整天連續開，耗電又不涼。",
    redBadBody:
      "{bad}出現異常。先關機停手，不要反覆重啟、不要自己補冷媒或拆機，把下面摘要和照片傳給師傅預約檢測。",
    photoHint: "機身型號銘牌、遙控器畫面、面板燈號、室外機周圍各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "冷氣有風不冷，最常見的原因是什麼？", a: "先查自己能處理的：模式切到送風或除濕、設定溫度高於室溫、濾網塞住、室外機周圍被擋。這些都正常還是不冷，問題多半在冷媒、壓縮機或感測零件，要師傅現場檢測，不要自己補冷媒。" },
      { q: "什麼狀況要立刻停機，不要再開？", a: "焦味、冒煙、跳電、漏電感、大量漏水，任一出現就先關機斷電，聯絡購買商店或品牌服務站；聞到瓦斯味不要開關任何電器，先離開現場再聯絡瓦斯公司或 119。" },
      { q: "還在保固內，可以自己查嗎？", a: "可以查設定和濾網這類說明書允許使用者操作的事，但不要拆機。保固內直接走品牌報修通常不用錢，把檢測摘要一起傳過去，師傅比較快判斷。" },
      { q: "故障碼怎麼看？", a: "各品牌、各機型的故障碼不通用，以該機型說明書為準。檢測時把遙控器畫面、面板燈號和機身型號銘牌拍照，報修時提供給客服，不要用網路上別的品牌的代碼表猜。" },
    ],
    relatedLinks: [
      { href: "/tools/ac-calculator", label: "冷氣坪數計算器" },
      { href: "/models", label: "型號庫" },
    ],
  },
  {
    slug: "ac-dripping-check",
    applianceLabel: "冷氣",
    repairApplianceId: "ac",
    category: "air-conditioner",
    title: "冷氣滴水怎麼辦",
    metaTitle: "冷氣滴水怎麼辦：先分位置，再自己查",
    description:
      "冷氣室內機滴水，先看水從哪裡滴：出風口、機身下方還是牆面配管處。安全停手先問，再查濾網、設定與排水管末端，分出自己處理、先觀察、停手叫師傅，產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["冷氣滴水", "冷氣漏水怎麼辦", "室內機滴水", "冷氣出風口滴水"],
    lead: "先講答案：冷氣運轉本來就會產生冷凝水，正常要經排水管排到室外；水從室內滴下來才不正常。先分位置——出風口滴多半和濾網髒、結露有關，機身下方滴多半排水不順，牆面配管處滲水多半安裝問題。大量漏水先關機，下面檢測帶你分流。",
    brands: AC_BRANDS,
    modelHint: "機身側邊或面板下方的銘牌上有寫",
    errorHint: "遙控器或面板顯示的代碼、燈閃幾下；各品牌不同，以該機型說明書為準",
    symptomLabel: "水從哪裡滴下來？",
    symptomOptions: ["出風口滴水／噴水", "機身下方滴水", "牆面配管處滲水", "分不清楚"],
    steps: [
      {
        id: "where", icon: "drop", title: "先確認滴水位置和量",
        say: "位置不同，處理方向完全不同。先記錄，不要急著拆任何東西。",
        how: "關機後看：水是出風口、機身下方還是牆面配管處？開機多久開始滴？用什麼模式（冷氣／除濕／暖氣）？把滴水樣子拍照，報修時給師傅看。地板先鋪毛巾，水不要流到插座和延長線。",
        okLabel: "已記錄位置", unknownLabel: "分不清楚",
        ...SRC.mhiFaq,
      },
      {
        id: "filter", icon: "filter", title: "濾網是不是塞住了",
        say: "濾網髒會讓風量變小、結露異常，冷凝水可能從出風口滴出來。官方建議約每 2 週清一次。",
        how: "先關機，站穩再打開面板取出濾網（不要踩不穩的椅子）：灰塵厚就吸塵或清水沖洗，陰乾裝回。功能性濾網能不能水洗看說明書，不確定只吸塵。",
        okLabel: "濾網乾淨", fixedLabel: "很髒，已清好", unknownLabel: "不會拆／不敢拆",
        ...SRC.panasonicAcManual, sourceLabel: "大金、國際牌、日立使用說明書",
      },
      {
        id: "setting", icon: "mode", title: "溫度設太低、風量太小嗎",
        say: "溫度設很低又開小風量，出風口附近容易結露滴水，尤其室內潮濕的時候。",
        how: "溫度先設 25–26 度，風量開自動或中強風，導風板不要長時間朝下固定。開 30 分鐘看還滴不滴。",
        okLabel: "設定本來就正常", fixedLabel: "設太低／風太小，已改", unknownLabel: "不會查",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
      {
        id: "drain-end", icon: "hose", title: "排水管末端看得到嗎",
        say: "排水管末端被壓扁、堵住或泡在水裡，水就排不出去，會從室內溢出來。",
        how: "只看安全看得到的那一段排水管末端：有沒有被壓扁、脫落、堵住、末端泡在水桶水裡。移得開的移開；不要自己拆機通管、不要拿東西往管子裡捅。",
        okLabel: "末端正常有排水", fixedLabel: "被壓／泡水，已處理", badLabel: "末端完全沒排水", unknownLabel: "看不到",
        ...SRC.mhiFaq,
      },
      {
        id: "new-install", icon: "room", title: "最近剛裝機或移機嗎",
        say: "剛裝好就滴水，多半是排水坡度或接頭問題，屬於安裝範圍，先找安裝商，不要先約清洗。",
        how: "回想滴水是不是裝機／移機後才開始，或牆面配管處滲水。是的話直接聯絡安裝商；還在安裝保固內通常不用錢。",
        okLabel: "不是，裝很久了", badLabel: "剛裝／移機後開始滴", unknownLabel: "不確定",
        ...SRC.mhiFaq,
      },
      {
        id: "frost", icon: "frost", title: "有沒有結霜、結冰或不冷",
        say: "滴水又不冷、或看到結霜結冰，就不是清濾網能解決的，先停手記錄。",
        how: "看室內機出風口和看得到的管路有沒有白霜冰塊，摸出風口涼不涼。有結霜或完全不冷，先關機拍照，不要自己補冷媒、不要刮冰。",
        okLabel: "沒有，冷度正常", badLabel: "有結霜／不冷", unknownLabel: "不會查",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
    ],
    greenTitle: "找到可能原因，先開機觀察",
    greenBody:
      "你處理了：{fixed}。現在開冷氣 30 分鐘，盯著原本滴水的位置看還滴不滴。完全不滴了就先用，濾網約每 2 週清一次；又開始滴、或滴得比之前多，就帶著下面摘要預約師傅，不要一直重複洗濾網。",
    yellowBody:
      "自己能查的都查了（{unknown}），還在滴，問題多半在排水盤、排水管內部或安裝坡度，要師傅現場查，不要自己拆機通管。滴水量不大可以先鋪毛巾接水、1–2 天內約修；滴到地板濕一片就先關機不要硬開，水流到插座附近更要停。",
    redBadBody:
      "{bad}，先關機停手。不要反覆開機試、不要自己拆機或補冷媒，把下面摘要和滴水照片傳給師傅（剛裝機的先傳給安裝商）預約檢測。",
    photoHint: "滴水位置、機身型號銘牌、排水管末端、面板燈號各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "冷氣滴水是清洗就能好嗎？", a: "不一定。濾網髒造成的出風口滴水，清濾網可能改善；排水管堵塞、排水盤問題、安裝坡度不對，洗再多次也不會好。先分滴水位置，再決定約清洗還是約查修。" },
      { q: "室外機滴水正常嗎？", a: "冷氣運轉時排水管末端滴水是正常排水；暖氣除霜時室外機滴水也常見。室內機滴水、牆面滲水才需要處理。" },
      { q: "滴水時可以繼續開嗎？", a: "少量滴水先接水並盡快約修；大量漏水、水流向插座或延長線，先關機斷電不要再開。" },
    ],
    relatedLinks: [
      { href: "/tools/ac-not-cooling-check", label: "冷氣有風不冷檢測" },
      { href: "/tools/ac-install-checklist", label: "冷氣安裝檢核表" },
    ],
  },
  {
    slug: "ac-not-running-check",
    applianceLabel: "冷氣",
    repairApplianceId: "ac",
    category: "air-conditioner",
    title: "冷氣不運轉怎麼辦",
    metaTitle: "冷氣完全不運轉怎麼辦：電源、遙控器先查",
    description:
      "冷氣按了沒反應、完全不運轉，先查電源、無熔絲開關、遙控器電池與定時設定。安全停手先問，分出自己處理、先觀察、停手叫師傅，產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["冷氣不運轉", "冷氣沒反應", "冷氣開不起來", "冷氣遙控器沒反應"],
    lead: "先講答案：完全不運轉，先查電有沒有到——插頭、無熔絲開關、遙控器電池、定時設定，這四處自己就能查。電有到、燈有亮還是不運轉，或一開就跳電，就停手叫師傅，不要反覆重啟。",
    brands: AC_BRANDS,
    modelHint: "機身側邊或面板下方的銘牌上有寫",
    errorHint: "面板燈號閃幾下、定時燈有沒有亮；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["完全沒反應、燈不亮", "燈有亮、但不吹風", "開一下就停", "遙控器按了沒反應"],
    steps: [
      {
        id: "power", icon: "plug", title: "插頭和無熔絲開關",
        say: "先確認電有沒有到冷氣。插頭鬆脫、無熔絲開關跳開，是最常見也最容易漏掉的。",
        how: "看插頭有沒有插緊（手乾再碰）；到電箱看冷氣那一路無熔絲開關有沒有跳開。跳開先看有沒有焦味或電線破損；沒有異常可以扳回一次，一開機又跳就不要再扳，停手叫師傅。漏電斷路器跳脫更不要反覆扳。家裡其他電器也沒電，先確認是不是停電。",
        okLabel: "電有到、開關正常", fixedLabel: "插頭鬆／開關跳開，已處理", badLabel: "一開就跳電", unknownLabel: "找不到電箱／不會查",
        ...SRC.panasonicAcManual, sourceLabel: "國際牌、大金使用說明書",
      },
      {
        id: "remote", icon: "remote", title: "遙控器電池和訊號",
        say: "遙控器沒電、電池接觸不良，冷氣就會像壞掉一樣沒反應。",
        how: "看遙控器螢幕亮不亮、字淡不淡；換一組新電池（正負極對好），站在室內機正前方 2–3 公尺內再按開機，聽有沒有「嗶」聲。",
        okLabel: "遙控器正常", fixedLabel: "換電池後有反應", unknownLabel: "沒有備用電池",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
      {
        id: "timer", icon: "mode", title: "定時和模式設定",
        say: "定時關機、睡眠模式或自動模式下室溫已達設定，機器可能暫停不吹風，看起來像不運轉。",
        how: "看遙控器有沒有設定時；模式切到「冷氣」、溫度設 24 度、取消定時，再開一次等 3 分鐘。暖氣模式剛開要等幾分鐘才出風，除霜時也會暫停 5–15 分鐘。",
        okLabel: "設定都正常", fixedLabel: "定時／模式問題，已改", unknownLabel: "不會查",
        ...SRC.mhiFaq,
      },
      {
        id: "panel-light", icon: "power", title: "面板燈號在說什麼",
        say: "運轉燈、定時燈規律閃爍，通常是機器在報故障，閃幾下就是給師傅的線索。",
        how: "看室內機面板燈：哪顆燈亮、閃幾下停一下，記錄或錄影下來。不要用網路上別的品牌的代碼表猜，報修時把燈號告訴客服。",
        okLabel: "燈號正常", badLabel: "燈規律閃爍／亮紅燈", unknownLabel: "看不到燈號",
        ...SRC.mhiFaq,
      },
      {
        id: "restart-wait", icon: "fan", title: "關機等幾分鐘再開一次",
        say: "剛停電恢復、或短時間反覆開關，壓縮機保護會讓機器延遲啟動，不是壞掉。",
        how: "關機等 5 分鐘，再開機等 3–5 分鐘看室內機吹不吹風。只試一次；還是不運轉就記錄下來，不要一直按。",
        okLabel: "等完就正常運轉了", fixedLabel: "重開後正常", badLabel: "還是不運轉", unknownLabel: "不敢再開",
        ...SRC.daikinManual, sourceLabel: "大金、國際牌使用說明書",
      },
    ],
    greenTitle: "恢復運轉了，先觀察",
    greenBody:
      "你處理了：{fixed}。先正常開 30 分鐘，確認吹風、冷度和燈號都正常。幾天內又無故停機或跳電，就不要再自己扳開關，帶著下面摘要預約師傅。",
    yellowBody:
      "電源、遙控器、設定都查過了（{unknown}），還是不運轉，問題多半在機板、感測或壓縮機，要師傅現場檢測。不要反覆重啟、不要自己拆機，把下面摘要和燈號記錄傳給師傅預約。",
    redBadBody:
      "{bad}，先停手。不要反覆扳無熔絲開關、不要一直重啟試運氣，關機後把下面摘要傳給師傅預約檢測。",
    photoHint: "機身型號銘牌、面板燈號（錄影更好）、遙控器畫面、電箱開關位置各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "冷氣一開就跳電，可以一直扳回來嗎？", a: "不行。跳電是保護動作，反覆扳回可能讓故障擴大。扳回一次又跳，就停手叫師傅檢查。" },
      { q: "遙控器壞了，冷氣還能開嗎？", a: "多數機型面板上有應急開關，位置和按法以說明書為準。先換遙控器電池確認，真的壞了再問品牌客服買遙控器，不要買來路不明的萬用遙控器亂試。" },
      { q: "暖氣模式開了沒風，是壞了嗎？", a: "暖氣啟動要等幾分鐘才出暖風，除霜時也會暫停 5–15 分鐘、燈號緩慢閃爍，多半正常。等超過 15 分鐘完全沒反應再報修。" },
    ],
    relatedLinks: [
      { href: "/tools/ac-not-cooling-check", label: "冷氣有風不冷檢測" },
      { href: "/models", label: "型號庫" },
    ],
  },
  {
    slug: "refrigerator-not-cold-check",
    applianceLabel: "冰箱",
    repairApplianceId: "fridge",
    category: "refrigerator",
    title: "冰箱冷藏不冷、冷凍正常怎麼辦",
    metaTitle: "冰箱冷藏不冷冷凍正常怎麼辦：出風口先查",
    description:
      "冰箱冷藏不冷但冷凍正常，多半冷風送不過去：出風口被擋、塞太滿、溫度設定或門沒關緊。安全停手先問，自己查完分綠黃紅，產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["冰箱冷藏不冷", "冷藏不冷冷凍正常", "冰箱不冷怎麼辦"],
    lead: "先講答案：冷凍正常、只有冷藏不冷，代表製冷還在，多半是冷風送不到冷藏室——出風口被食材擋住、塞太滿、溫度設定被調弱、門沒關緊。先查這四處；都正常還不冷，可能是風道結霜或風扇問題，要叫師傅。",
    brands: FRIDGE_BRANDS,
    modelHint: "冰箱內側或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼或燈號；各品牌不同，以該機型說明書為準",
    symptomLabel: "冷藏室現在多不冷？",
    symptomOptions: ["完全常溫", "有一點涼、但不夠", "忽冷忽熱", "冷凍也開始變軟"],
    steps: [
      {
        id: "temp-setting", icon: "thermo", title: "溫度設定被調弱了嗎",
        say: "面板被誤觸、換季忘了調回來，是最容易忽略的原因。冷藏建議維持 0–7 度。",
        how: "對照說明書看冷藏、冷凍各設在哪一段，被調到「弱」就調回建議段位。想確認實際溫度，放一支溫度計在冷藏中層，等幾小時再看。不要一次調到最強，耗電又可能凍傷蔬果。",
        okLabel: "設定本來就對", fixedLabel: "被調弱，已調回", unknownLabel: "找不到設定",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "vent", icon: "vent", title: "出風口被食材擋住了嗎",
        say: "冷風從出風口吹出來循環，被保鮮盒、大瓶飲料擋住，冷藏室就冷不下來。",
        how: "找到冷藏室後壁或頂部的出風口，把擋在前面的東西移開，食材之間留空隙，不要塞到完全沒縫。熱食放涼再冰，剛煮好的不要直接放進去。",
        okLabel: "出風口沒被擋", fixedLabel: "被擋／塞太滿，已整理", unknownLabel: "找不到出風口",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "door-seal", icon: "door", title: "門有沒有關緊、門封密不密",
        say: "門半開、門封變硬或沾油污，冷氣一直漏，冷藏先不冷。",
        how: "先看門邊有沒有被食材或瓶罐頂住。夾紙測試：關門夾一張紙，輕拉有阻力代表密合，一拉就掉的位置就是漏冷氣處。門封髒了用濕布擦乾淨，不要用熱水燙或硬拉。",
        okLabel: "門封密合", fixedLabel: "門沒關緊／門封髒，已處理", badLabel: "夾紙一拉就掉", unknownLabel: "不會查",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "frost-fan", icon: "frost", title: "冷凍室有沒有厚霜、風扇有沒有聲",
        say: "冷凍室結厚霜或風扇不轉，冷風送不到冷藏，冷凍卻還硬。",
        how: "開冷凍門看：霜是不是厚到擋住出風口？聽不聽得到風扇聲？霜很厚先記錄拍照，不要用尖物刮霜、不要自己拆背板。聽不到風扇聲也記錄下來。",
        okLabel: "沒厚霜、風扇有聲", badLabel: "厚霜／聽不到風扇", unknownLabel: "不會查",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "wait-observe", icon: "sound", title: "調整完等幾小時再量",
        say: "冰箱降溫慢，調整完馬上量不準，隔幾小時甚至隔天早上看才準。",
        how: "門關好、減少開門次數，等 4–6 小時摸冷藏食材涼不涼，或看溫度計有沒有回到 7 度以下。還沒等就先選「還沒等」，結果會建議你觀察時間。",
        okLabel: "等完有變冷", badLabel: "等完還是不冷", unknownLabel: "還沒等",
        ...SRC.lgFridgeRunning, sourceLabel: "LG 冰箱運轉官方說明、國際牌說明書",
      },
    ],
    greenTitle: "找到可能原因，先觀察降溫",
    greenBody:
      "你處理了：{fixed}。門關好等 4–6 小時，冷藏回到 7 度以下、食材摸起來涼，就先正常用，食材不要再擋出風口。隔天還是不冷，或冷凍也開始變軟，就帶著下面摘要預約師傅，食材先想辦法移冰或盡快吃掉。",
    yellowBody:
      "自己能查的都查了（{unknown}），冷藏還是不冷，可能是風道結霜、風扇或風門異常，要師傅現場檢測，不要自己拆背板。冷凍還正常就先把易壞食材移到冷凍或盡快處理，1–2 天內約修；溫度持續上升就不要等。",
    redBadBody:
      "{bad}，先停手記錄。不要刮霜、不要拆背板，把下面摘要和冷凍室照片傳給師傅預約檢測；食材溫度已上升的先移冰或丟棄，不要硬吃。",
    photoHint: "冰箱型號銘牌、出風口周圍、冷凍室霜的樣子、溫度設定面板各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "冷藏不冷冷凍正常，可以先繼續用嗎？", a: "冷凍正常代表製冷還在，但冷藏溫度上升食材會壞。先查出風口、設定和門封，等幾小時沒改善就約修，易壞食材先移冷凍或盡快吃掉。" },
      { q: "冰箱要自己除霜嗎？", a: "多數現代冰箱自動除霜。看到厚霜不要用尖物刮、不要拆背板，記錄拍照報修；刮傷管路可能讓冷媒外漏，維修更貴。" },
    ],
    relatedLinks: [
      { href: "/tools/refrigerator-calculator", label: "冰箱容量計算器" },
      { href: "/models#fridge", label: "冰箱型號清單" },
    ],
  },
  {
    slug: "refrigerator-both-not-cold-check",
    applianceLabel: "冰箱",
    repairApplianceId: "fridge",
    category: "refrigerator",
    title: "冰箱兩室都不冷怎麼辦",
    metaTitle: "冰箱冷藏冷凍都不冷怎麼辦：電源散熱先查",
    description:
      "冰箱冷藏冷凍都不冷，先查電源、門封、溫度設定與散熱空間，再聽壓縮機有沒有運轉。安全停手先問，分綠黃紅並產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["冰箱不冷", "冰箱兩室都不冷", "冰箱完全不冷怎麼辦"],
    lead: "先講答案：兩室都不冷，先查電有沒有到（內燈亮不亮）、門有沒有關緊、溫度設定、散熱空間夠不夠。這些都正常、壓縮機又不轉或一直轉卻不冷，就是零件或冷媒問題，停手叫師傅，食材先想辦法保冷。",
    brands: FRIDGE_BRANDS,
    modelHint: "冰箱內側或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼或燈號；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["內燈也不亮", "燈亮、完全沒運轉聲", "有運轉聲、但不冷", "忽冷忽熱"],
    steps: [
      {
        id: "power", icon: "plug", title: "內燈亮嗎？電有沒有到",
        say: "開門內燈沒亮，先懷疑電源，不要先懷疑冰箱壞掉。",
        how: "看插頭插緊沒、電箱無熔絲開關跳了沒、家裡是不是停電。跳開扳回一次；一插電又跳就停手。手乾再碰插頭，不要用延長線或多頭插座。",
        okLabel: "燈亮、電有到", fixedLabel: "插頭／開關問題，已處理", badLabel: "一插電就跳電", unknownLabel: "不會查",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "temp-setting", icon: "thermo", title: "溫度設定和模式",
        say: "設定被調到最弱、或誤觸休假模式，兩室都會不冷。",
        how: "對照說明書把冷藏冷凍調回建議段位，確認沒有開休假／節能到關閉製冷的模式。等幾小時再量溫度，不要一次調最強。",
        okLabel: "設定本來就對", fixedLabel: "設定錯，已調回", unknownLabel: "找不到設定",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "door-seal", icon: "door", title: "門關緊了嗎、門封漏不漏",
        say: "門半開或門封漏冷氣，壓縮機再努力也冷不下來，還一直轉。",
        how: "看門邊有沒有被食材頂住；夾紙測試：關門夾紙輕拉，有阻力才密合，一拉就掉就是漏。門封髒用濕布擦，不要熱水燙、不要硬拉變形。",
        okLabel: "門封密合", fixedLabel: "門沒關緊／門封髒，已處理", badLabel: "夾紙一拉就掉", unknownLabel: "不會查",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "ventilation", icon: "heat", title: "散熱空間夠嗎",
        say: "冰箱把熱排到機外，兩側背面貼牆、堆滿雜物或靠爐灶日曬，散熱不良就不冷。",
        how: "看冰箱頂部、背面、兩側離牆和櫃子的距離（說明書多建議頂部約 10 公分、兩側留空間），拿掉兩側貼的海報磁鐵；要清背面和上方灰塵先拔插頭斷電，不要碰壓縮機和接線處。搬冰箱找人幫忙，不要硬拖。",
        okLabel: "散熱空間正常", fixedLabel: "被擋／積灰，已處理", unknownLabel: "搬不動／看不到",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "compressor", icon: "sound", title: "聽壓縮機有沒有運轉",
        say: "壓縮機在冰箱背面下方，運轉時有低沉嗡嗡聲。完全沒聲、或一直轉卻不冷，都要叫師傅。",
        how: "站在冰箱旁安靜聽 1 分鐘：有沒有運轉聲？機身兩側溫溫的是散熱正常；異常燙、或完全不熱又不冷，記錄下來。不要伸手摸壓縮機和銅管，會燙傷。",
        okLabel: "有運轉聲、兩側微溫", badLabel: "完全沒聲／一直轉不冷／異常燙", unknownLabel: "聽不出來",
        ...SRC.lgFridgeRunning, sourceLabel: "LG 冰箱運轉官方說明、國際牌說明書",
      },
    ],
    greenTitle: "找到可能原因，先觀察降溫",
    greenBody:
      "你處理了：{fixed}。門關好、減少開門，等 4–6 小時看冷凍有沒有重新結冰、冷藏回到 7 度以下。溫度沒降下來就不要再等，帶著下面摘要預約師傅，食材先移冰保冷。",
    yellowBody:
      "自己能查的都查了（{unknown}），兩室還是不冷，可能是壓縮機、冷媒或控制零件問題，要師傅現場檢測，不要自己拆機。食材先移冰或借放鄰居冰箱，盡快約修；已經回溫變質的不要硬吃。",
    redBadBody:
      "{bad}，先停手。不要反覆插拔電、不要拆機，把下面摘要傳給師傅預約檢測；食材先保冷，變質的丟棄。",
    photoHint: "冰箱型號銘牌、溫度設定面板、冰箱周圍散熱空間、內燈狀況各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "冰箱不冷，食材還能吃嗎？", a: "冷藏超過 7 度、冷凍食品變軟回溫，細菌就容易滋生。聞起來或看起來不對就丟，不要試吃判斷。先移冰保冷，盡快約修。" },
      { q: "冰箱兩側很燙正常嗎？", a: "散熱時兩側微溫正常；異常燙又不冷、或完全不熱又不冷，都記錄下來報修，不要伸手摸壓縮機和銅管。" },
    ],
    relatedLinks: [
      { href: "/tools/refrigerator-calculator", label: "冰箱容量計算器" },
      { href: "/models#fridge", label: "冰箱型號清單" },
    ],
  },
  {
    slug: "refrigerator-always-running-check",
    applianceLabel: "冰箱",
    repairApplianceId: "fridge",
    category: "refrigerator",
    title: "冰箱一直運轉不停怎麼辦",
    metaTitle: "冰箱一直轉不停怎麼辦：先分正常還是異常",
    description:
      "冰箱壓縮機一直運轉不停，先分是剛搬動塞滿的正常追溫，還是門封漏、散熱不良、溫度設太強。安全停手先問，自己查完分綠黃紅，產生摘要傳師傅。不登入、不存資料。",
    keywords: ["冰箱一直運轉", "冰箱壓縮機不停", "冰箱一直轉不停怎麼辦"],
    lead: "先講答案：剛搬家、剛塞滿食材、門開太久，冰箱追溫會連轉一整天，多半正常。沒有這些原因卻連轉不停又不夠冷，先查門封、溫度設定和散熱；都正常還一直轉，就預約師傅，不要自己拆。",
    brands: FRIDGE_BRANDS,
    modelHint: "冰箱內側或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼或燈號；各品牌不同，以該機型說明書為準",
    symptomLabel: "冰箱冷度正常嗎？",
    symptomOptions: ["冷度正常、只是不停", "不夠冷、又一直轉", "太冷、食材結凍", "聲音變大"],
    steps: [
      {
        id: "recent-load", icon: "room", title: "最近搬動、維修或塞滿嗎",
        say: "剛搬動、剛修好、一次塞大量食材或熱食，庫內溫度高，壓縮機會連轉約一天追溫。",
        how: "回想這兩天有沒有搬冰箱、塞滿年菜、放熱食、門開很久整理。有就先等一天，減少開門，看運轉有沒有恢復走走停停。",
        okLabel: "沒有這些狀況", fixedLabel: "有，先等一天觀察", unknownLabel: "不確定",
        ...SRC.lgFridgeRunning,
      },
      {
        id: "temp-setting", icon: "thermo", title: "溫度是不是設太強",
        say: "溫度設在強段位，運轉時間會拉長，甚至連轉不停，蔬果還可能凍傷。",
        how: "對照說明書把冷藏冷凍調回建議段位（冷藏 0–7 度、冷凍低於 -18 度就夠）。調弱一格，等半天看運轉有沒有間歇。",
        okLabel: "設定在建議段位", fixedLabel: "設太強，已調回", unknownLabel: "找不到設定",
        ...SRC.lgFridgeRunning, sourceLabel: "LG 冰箱運轉官方說明、國際牌說明書",
      },
      {
        id: "door-seal", icon: "door", title: "門封漏冷氣嗎",
        say: "門沒關緊、門封吸力變弱，冷氣一直漏，壓縮機就一直補。",
        how: "夾紙測試：關門夾紙輕拉，有阻力才密合；看門邊有沒有被瓶罐頂住、門封有沒有破損變硬。髒了濕布擦，不要熱水燙。",
        okLabel: "門封密合", fixedLabel: "門沒關緊／門封髒，已處理", badLabel: "夾紙一拉就掉／門封破損", unknownLabel: "不會查",
        ...SRC.lgFridgeRunning, sourceLabel: "LG 冰箱運轉官方說明、國際牌說明書",
      },
      {
        id: "ventilation", icon: "heat", title: "散熱和周圍溫度",
        say: "散熱空間不足、靠爐灶或日曬，冰箱排不掉熱，就一直轉還不夠冷。",
        how: "看頂部背面兩側距離夠不夠、兩側海報磁鐵拿掉、灰塵清掉。周圍很熱（廚房悶熱）先通風。搬冰箱先斷電找人幫忙。",
        okLabel: "散熱正常", fixedLabel: "被擋／積灰，已處理", unknownLabel: "搬不動／看不到",
        ...SRC.panasonicFridgeManual,
      },
      {
        id: "cold-check", icon: "sound", title: "冷度到底正不正常",
        say: "一直轉但冷度正常，多半先觀察；一直轉又不冷，才是異常訊號。",
        how: "放溫度計在冷藏中層等幾小時：7 度以下、冷凍食品硬梆梆，冷度算正常。超過 7 度、冷凍變軟，記錄下來報修。",
        okLabel: "冷度正常", badLabel: "不夠冷／冷凍變軟", unknownLabel: "沒溫度計",
        ...SRC.panasonicFridgeManual,
      },
    ],
    greenTitle: "先觀察一天，看運轉節奏",
    greenBody:
      "你處理了：{fixed}。接下來一天減少開門，聽壓縮機有沒有恢復走走停停、冷度維持正常。恢復間歇就先正常用；連轉超過一天又不夠冷，帶著下面摘要預約師傅。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是連轉不停，可能是門封、感測或冷媒問題，要師傅現場檢測，不要自己拆機。冷度正常可以先觀察 1–2 天並記錄運轉狀況；不夠冷就盡快約修，食材先保冷。",
    redBadBody:
      "{bad}，先停手記錄。不要拆機、不要自己調零件，把下面摘要傳給師傅預約檢測；食材溫度上升的先移冰。",
    photoHint: "冰箱型號銘牌、溫度設定面板、門封狀況、冰箱周圍空間各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "變頻冰箱本來就一直轉嗎？", a: "變頻壓縮機低速運轉時間本來就長，聲音小、冷度正常多半沒事。連轉不停又不夠冷、聲音明顯變大，才需要查門封、散熱和設定。" },
      { q: "一直轉會不會很耗電？", a: "門封漏、散熱不良、溫度設太強都會拉長運轉、增加耗電。先查這三處，改善後運轉時間應該縮短。" },
    ],
    relatedLinks: [
      { href: "/tools/refrigerator-calculator", label: "冰箱容量計算器" },
      { href: "/models#fridge", label: "冰箱型號清單" },
    ],
  },
  {
    slug: "washer-not-draining-check",
    applianceLabel: "洗衣機",
    repairApplianceId: "washer",
    category: "washing-machine",
    title: "洗衣機不排水怎麼辦",
    metaTitle: "洗衣機不排水怎麼辦：排水管和濾網先查",
    description:
      "洗衣機水排不掉、停在脫水前，先查排水管折彎壓扁、排水口堵塞、排水濾網異物。安全停手先問，自己查完分綠黃紅，產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["洗衣機不排水", "洗衣機排水異常", "洗衣機水排不掉怎麼辦"],
    lead: "先講答案：不排水先查三處——排水管有沒有折彎被壓住、排水口有沒有堵住、排水濾網有沒有卡硬幣髮夾。查濾網前先斷電、備淺盆接水，桶裡有熱水更要小心燙傷。都正常還不排水，就是排水泵問題，叫師傅。",
    brands: WASHER_BRANDS,
    modelHint: "機身正面或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼（例如 OE、C02）；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["水完全排不掉", "排水很慢", "邊進水邊排水", "顯示排水異常代碼"],
    steps: [
      {
        id: "hose", icon: "hose", title: "排水管折彎或被壓住了嗎",
        say: "排水管折彎、被機身壓住或末端插太深，水就排不出去。",
        how: "看排水管整段：有沒有折彎、被洗衣機壓住、末端是不是泡在水裡或插進排水口太深。拉直、移開壓住的東西；機身離牆太近也會壓管，留一點空隙。",
        okLabel: "管子正常", fixedLabel: "折彎／被壓，已處理", unknownLabel: "看不到管子",
        ...SRC.lgWasherTw,
      },
      {
        id: "drain-hole", icon: "drop", title: "排水口堵住了嗎",
        say: "排水口被棉絮頭髮堵住，洗衣機排得出、地板排水口排不走，水會倒灌或溢出。",
        how: "看排水口周圍有沒有棉絮頭髮堆積，清掉看得到的部分。不要拿硬物往排水管深處捅。排水口完全不通、或水從排水口冒出來，記錄下來，可能要找水電通管。",
        okLabel: "排水口暢通", fixedLabel: "有堆積，已清掉", badLabel: "排水口冒水／完全不通", unknownLabel: "不會查",
        ...SRC.hitachiWasherFaq, sourceLabel: "日立家電台灣官方 FAQ、LG 台灣官方說明",
      },
      {
        id: "drain-filter", icon: "filter", title: "排水濾網卡異物了嗎",
        say: "硬幣、髮夾、鈕扣卡在排水濾網，是不排水最常見的原因之一。",
        how: "先拔插頭斷電，備淺盆和毛巾。滾筒式多在機身下方小蓋裡：桶內水多時不要直接轉開濾網蓋，先用殘水管慢慢放水，再轉開濾網清異物，裝回要轉緊不漏水。直立式看說明書的線屑濾網位置。桶裡有熱水先等涼，小心燙傷。找不到或不敢拆就選「不會查」。",
        okLabel: "濾網乾淨", fixedLabel: "卡異物，已清好", unknownLabel: "找不到／不敢拆",
        ...SRC.lgWasherFilterTw,
      },
      {
        id: "retry", icon: "power", title: "重新跑一次脫水看排不排",
        say: "處理完要驗證，不要直接洗下一桶。",
        how: "插回電，單獨跑「脫水」或「排水」行程，盯著排水管看水流順不順、地板有沒有漏。順利排完就是好了；還是不排或顯示代碼，記錄代碼報修。",
        okLabel: "排水順暢了", fixedLabel: "重跑後正常", badLabel: "還是不排水／顯示代碼", unknownLabel: "不敢再開",
        ...SRC.lgWasherTw,
      },
    ],
    greenTitle: "排水恢復了，先觀察一桶",
    greenBody:
      "你處理了：{fixed}。下一桶洗的時候盯一次排水和地板，沒漏水、排得順就先正常用；排水濾網建議約每月清一次。又不排水或顯示代碼，就帶著下面摘要預約師傅。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是不排水，可能是排水泵或感測問題，要師傅現場檢測，不要自己拆機。桶裡有水先不要硬開門（滾筒式），把下面摘要傳給師傅預約。",
    redBadBody:
      "{bad}，先停手。關水龍頭、拔插頭，不要反覆重啟，把下面摘要傳給師傅（排水口問題可能要水電）處理。",
    photoHint: "洗衣機型號銘牌、面板代碼、排水管走向、排水濾網清出的異物各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "洗衣機不排水，衣服泡在水裡怎麼辦？", a: "先斷電，不要硬開滾筒門。查排水管和濾網，處理完單獨跑脫水排水；還是不行就報修，衣服先撈出擰乾避免發臭。" },
      { q: "排水濾網多久清一次？", a: "LG 台灣官方建議約每月檢查清理一次排水泵濾網，洗滌頻率高更要常清。清之前先斷電備淺盆，裝回要轉緊。" },
    ],
    relatedLinks: [
      { href: "/tools/washing-machine-calculator", label: "洗衣機容量計算器" },
      { href: "/models#washer", label: "洗衣機型號清單" },
    ],
  },
  {
    slug: "washer-not-spinning-check",
    applianceLabel: "洗衣機",
    repairApplianceId: "washer",
    category: "washing-machine",
    title: "洗衣機不脫水、震動很大怎麼辦",
    metaTitle: "洗衣機不脫水怎麼辦：衣物不平衡先查",
    description:
      "洗衣機脫水卡住、一直重複進水、震動很大，多半衣物不平衡或機身不平。安全停手先問，自己查完分綠黃紅，產生一頁摘要傳給師傅。不登入、不存資料。",
    keywords: ["洗衣機不脫水", "洗衣機震動很大", "洗衣機脫水卡住怎麼辦"],
    lead: "先講答案：不脫水、重複進水又洗、震動大，最常見是衣物擠在一邊不平衡，其次是機身沒放平。先暫停把衣物抖開重放，再看機腳平不平。空桶脫水也震、或有金屬撞擊聲，就停手叫師傅。",
    brands: WASHER_BRANDS,
    modelHint: "機身正面或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼（例如 UE、UB）；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["脫水卡住不轉", "重複進水又洗", "震動很大、會移位", "顯示不平衡代碼"],
    steps: [
      {
        id: "balance", icon: "balance", title: "衣物擠在一邊了嗎",
        say: "大件衣物、浴巾、洗衣袋塞太滿，脫水時重量偏一邊，機器會自己停下來保護。",
        how: "按暫停，等桶停穩再開門（滾筒式水位高不要硬開）：把衣物抖開、平均鋪好，大件和厚薄分開，洗衣袋不要只洗一袋、不要塞超過約 2/3。衣物太少也會偏一邊，適量加幾件。",
        okLabel: "衣物本來就平均", fixedLabel: "擠一邊，已重放", unknownLabel: "門打不開／不會查",
        ...SRC.lgWasherTw,
      },
      {
        id: "level", icon: "room", title: "機身放平了嗎",
        say: "地板不平、機腳沒調好，脫水震動會放大，甚至整台移位。",
        how: "輕壓洗衣機對角看會不會晃，四個機腳是不是都穩穩踩地。機腳下不要墊木塊雜物；要調整機腳照說明書轉法，調整前先斷電。裝在脆弱或傾斜地板上震動也會大。",
        okLabel: "機身平穩", fixedLabel: "有晃，已調整／移除墊物", badLabel: "晃得很厲害／機腳損壞", unknownLabel: "不會查",
        ...SRC.lgWasherTw,
      },
      {
        id: "drain-first", icon: "hose", title: "水有先排掉嗎",
        say: "水沒排掉，脫水就跑不起來，看起來像不脫水，其實是不排水。",
        how: "看桶裡是不是還有很多水、排水管有沒有折彎。先單獨跑排水／脫水確認水排得掉；排不掉先去做「洗衣機不排水」檢測。",
        okLabel: "水排得掉", badLabel: "水排不掉", unknownLabel: "不會查",
        ...SRC.lgWasherTw,
      },
      {
        id: "empty-test", icon: "fan", title: "空桶脫水測試",
        say: "空桶脫水正常，代表機器多半沒壞，是衣物擺放問題；空桶也震，就要叫師傅。",
        how: "衣物先拿出來，空桶單獨跑脫水，人站在旁邊看：震動和聲音正不正常、有沒有金屬撞擊聲。震到移位或異音很大立刻暫停，不要硬跑完。",
        okLabel: "空桶脫水正常", badLabel: "空桶也震／異音大", unknownLabel: "不敢試",
        ...SRC.lgWasherTw,
      },
    ],
    greenTitle: "脫水恢復了，先觀察一桶",
    greenBody:
      "你處理了：{fixed}。下一桶大件衣物先抖開平均放、洗衣袋不要塞滿，盯一次脫水震動。正常就先用；又卡住或震到移位，帶著下面摘要預約師傅。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是不脫水，可能是感測、避震或馬達問題，要師傅現場檢測，不要自己拆機。先把衣物拿出擰乾，把下面摘要傳給師傅預約。",
    redBadBody:
      "{bad}，先停手。不要硬跑脫水、不要自己拆機，把下面摘要傳給師傅預約檢測。",
    photoHint: "洗衣機型號銘牌、面板代碼、機身擺放位置和地板狀況各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "洗衣機一直重複進水又洗，是壞了嗎？", a: "多半是衣物不平衡，機器進水想把衣物鬆開重排。暫停抖開衣物平均放再脫水；空桶脫水正常通常機器沒壞。" },
      { q: "脫水震動大可以墊東西嗎？", a: "不要在機腳下墊木塊雜物，反而更晃。先確認四腳踩穩、機身放平，照說明書調整機腳。" },
    ],
    relatedLinks: [
      { href: "/tools/washer-not-draining-check", label: "洗衣機不排水檢測" },
      { href: "/tools/washing-machine-calculator", label: "洗衣機容量計算器" },
    ],
  },
  {
    slug: "washer-water-inlet-check",
    applianceLabel: "洗衣機",
    repairApplianceId: "washer",
    category: "washing-machine",
    title: "洗衣機不進水、進水很慢怎麼辦",
    metaTitle: "洗衣機進水異常怎麼辦：水龍頭和進水濾網先查",
    description:
      "洗衣機不進水、進水很慢或一直進水不停，先查水龍頭、停水、進水管折彎與進水口濾網堵塞。安全停手先問，分綠黃紅並產生摘要傳師傅。不登入、不存資料。",
    keywords: ["洗衣機不進水", "洗衣機進水很慢", "洗衣機進水異常怎麼辦"],
    lead: "先講答案：不進水或進水慢，先查水龍頭開了沒、家裡停水沒、進水管折彎沒，再查進水口濾網是不是堵住。一直進水不停或漏水，先關水龍頭斷電。都正常還不進水，就是進水閥或感測問題，叫師傅。",
    brands: WASHER_BRANDS,
    modelHint: "機身正面或門邊的銘牌上有寫",
    errorHint: "面板顯示的代碼（例如 C01、IE）；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["完全不進水", "進水很慢", "一直進水不停", "進水時漏水"],
    steps: [
      {
        id: "tap", icon: "tap", title: "水龍頭開了嗎、家裡有水嗎",
        say: "水龍頭沒開、停水、水壓太低，洗衣機就會不進水或進很慢。",
        how: "確認洗衣機水龍頭全開，開旁邊水龍頭看水壓正不正常。剛停水恢復或水管剛接回，先關水龍頭、按啟動再慢慢打開，避免空氣和水壓衝擊（照日立官方提醒）。",
        okLabel: "水龍頭開、水壓正常", fixedLabel: "沒開／停水，已處理", unknownLabel: "不會查",
        ...SRC.hitachiWasherFaq,
      },
      {
        id: "hose", icon: "hose", title: "進水管折彎或接頭漏水嗎",
        say: "進水管折彎壓扁進水就慢；接頭沒鎖緊會漏水，水壓也不穩。",
        how: "看進水管整段有沒有折彎被壓，接頭有沒有漏水滴水。漏水先關水龍頭；接頭自己鎖得緊的鎖緊，墊圈老化破損不要硬鎖，記錄下來換管或報修。",
        okLabel: "管子正常不漏", fixedLabel: "折彎／接頭鬆，已處理", badLabel: "接頭一直漏水", unknownLabel: "看不到管子",
        ...SRC.hitachiWasherFaq, sourceLabel: "日立家電台灣官方 FAQ、LG 台灣官方說明",
      },
      {
        id: "inlet-filter", icon: "filter", title: "進水口濾網堵住了嗎",
        say: "進水口小濾網卡沙粒水垢，進水會變慢甚至不進，日立官方把這列為給水異常確認點。",
        how: "先關水龍頭、拔插頭。照說明書拆下洗衣機端進水管，用鉗子輕輕取出進水口濾網，牙刷刷掉污垢，裝回原位（沒裝會傷進水閥），管子鎖緊再開水龍頭看漏不漏。不敢拆就選「不會查」，不要硬撬。",
        okLabel: "濾網乾淨", fixedLabel: "堵住了，已清好", unknownLabel: "不敢拆",
        ...SRC.hitachiWasherFaq,
      },
      {
        id: "door-setting", icon: "door", title: "門蓋好、行程設定對嗎",
        say: "門沒關好、兒童鎖或預約設定，機器可能不啟動進水。",
        how: "確認門／上蓋關緊、沒有衣物夾住，取消預約和兒童鎖，重新選一般行程啟動，等 2 分鐘看進不進水。",
        okLabel: "設定都正常", fixedLabel: "門／設定問題，已改", unknownLabel: "不會查",
        ...SRC.lgWasherTw,
      },
      {
        id: "overflow", icon: "drop", title: "有沒有一直進水不停",
        say: "水位到了還一直進、或邊進邊漏，是異常，先關水停手。",
        how: "盯著進水 2 分鐘：水位上升到正常就該停。一直進不停、水從機身或接頭漏出來，立刻關水龍頭、拔插頭，不要再開。",
        okLabel: "進水會正常停止", badLabel: "一直進不停／漏水", unknownLabel: "不敢再開",
        ...SRC.hitachiWasherFaq,
      },
    ],
    greenTitle: "進水恢復了，先觀察一桶",
    greenBody:
      "你處理了：{fixed}。下一桶盯一次進水速度和接頭漏不漏，正常就先用。進水口濾網久久清一次；又變慢或漏水，帶著下面摘要預約師傅。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是不進水或進太慢，可能是進水閥或水位感測問題，要師傅現場檢測，不要自己拆機。把下面摘要傳給師傅預約。",
    redBadBody:
      "{bad}，先關水龍頭、拔插頭停手。不要再開機試，把下面摘要傳給師傅預約檢測；地板積水先擦乾，水不要流到插座。",
    photoHint: "洗衣機型號銘牌、面板代碼、進水管接頭、進水口濾網狀況各拍一張一起傳。",
    repairNote: REPAIR_FEE_NOTE,
    faqs: [
      { q: "洗衣機進水慢，是水壓問題嗎？", a: "先開旁邊水龍頭比水壓，再查進水管折彎和進水口濾網。其他水龍頭正常、只有洗衣機慢，多半堵在管子或濾網。" },
      { q: "進水口濾網可以自己清嗎？", a: "日立官方 FAQ 有教：關水龍頭、拆管、鉗子取濾網刷洗、裝回鎖緊。不敢拆不要硬撬，報修時請師傅一起清。" },
    ],
    relatedLinks: [
      { href: "/tools/washer-not-draining-check", label: "洗衣機不排水檢測" },
      { href: "/tools/washing-machine-calculator", label: "洗衣機容量計算器" },
    ],
  },
  {
    slug: "tv-sound-no-picture-check",
    applianceLabel: "電視",
    repairApplianceId: "tv",
    category: "tv",
    title: "電視有聲音沒畫面怎麼辦",
    metaTitle: "電視有聲音沒畫面、黑屏怎麼辦：選單鍵先測",
    description:
      "電視有聲音沒畫面或黑屏，先按選單鍵分是電視問題還是訊號問題，再查輸入源、HDMI 直連換孔換線、手電筒測背光、完整斷電重啟。分綠黃紅並產生摘要。不登入、不存資料。",
    keywords: ["電視有聲音沒畫面", "電視黑屏", "電視沒畫面怎麼辦"],
    lead: "先講答案：先按遙控器「選單／主畫面」鍵——選單看得到，電視螢幕是好的，問題在訊號或外接盒子；選單也看不到，才是電視本身。再查輸入源、HDMI 換孔換線、完整斷電重啟。不要自己拆背板。",
    brands: TV_BRANDS,
    modelHint: "電視背面或側邊銘牌上有寫，看不到可跳過",
    errorHint: "指示燈顏色、閃幾下；各品牌不同，以該機型說明書為準",
    symptomLabel: "現在是什麼狀況？",
    symptomOptions: ["有聲音、畫面全黑", "畫面很暗、幾乎看不到", "開機閃一下就黑", "完全沒聲音也沒畫面"],
    steps: [
      {
        id: "menu-test", icon: "menu", title: "按選單鍵，看不看得到選單",
        say: "選單是電視自己產生的畫面。看得到選單，螢幕沒壞；看不到，問題在電視本身。",
        how: "按遙控器「主畫面／選單」鍵，等 5 秒。選單正常出現選「看得到」；完全黑選「看不到」。遙控器沒反應先換電池、靠近電視再按。",
        okLabel: "選單看得到", badLabel: "選單也看不到", unknownLabel: "遙控器沒反應",
        ...SRC.samsungTvBlack,
      },
      {
        id: "input", icon: "hdmi", title: "輸入源選對了嗎",
        say: "盒子接 HDMI 1、電視卻停在 HDMI 2，就會黑屏或沒訊號，聲音可能從喇叭先出來。",
        how: "確認機上盒／遊戲機／播放器有開機，按遙控器「訊號源／輸入」切到它接的那個 HDMI 孔，等 10 秒看畫面。",
        okLabel: "輸入源本來就對", fixedLabel: "選錯輸入，已切對", unknownLabel: "不會查",
        ...SRC.sonyHdmi,
      },
      {
        id: "hdmi-direct", icon: "hose", title: "HDMI 直連、換孔換線",
        say: "經過擴大機、分配器轉接，或線材接觸不良，畫面會先消失。",
        how: "先關電視和盒子：HDMI 線兩端拔下重插插緊；盒子直接接電視不要經過擴大機；換一個 HDMI 孔（記得切輸入源）；有備用線再換線試。一次改一個，才知道是哪裡的問題。",
        okLabel: "直連換孔都試過", fixedLabel: "重插／換孔／換線後有畫面", unknownLabel: "沒有備用線／不會查",
        ...SRC.sonyHdmi,
      },
      {
        id: "power-reset", icon: "power", title: "完整斷電重啟一次",
        say: "電視和盒子當機時，有聲音沒畫面很常見，完整斷電能清掉暫時異常。",
        how: "關電視和盒子，插頭拔掉等 1 分鐘（不要只按遙控器待機），先插電視開機，再開盒子。只試一次；反覆黑屏就記錄下來報修。",
        okLabel: "重啟過還是一樣", fixedLabel: "斷電重啟後恢復", unknownLabel: "插頭不好拔",
        ...SRC.sonyHdmi, sourceLabel: "Sony、三星電視官方支援",
      },
      {
        id: "flashlight", icon: "flashlight", title: "手電筒斜照測背光",
        say: "選單看不到時，用手電筒斜照螢幕：隱約看到影子，代表背光可能不亮，要師傅檢測。",
        how: "關燈，電視開機播放中，手電筒離螢幕幾公分斜照（不要貼著壓螢幕），仔細看有沒有淡淡的影子或字。看得到影子選異常；完全一片黑也記錄。不要敲螢幕、不要拆背板。",
        okLabel: "照了也完全沒影子", badLabel: "隱約看到影子", unknownLabel: "不會查",
        ...SRC.samsungTvBlack,
      },
    ],
    greenTitle: "畫面恢復了，先觀察",
    greenBody:
      "你處理了：{fixed}。先正常看半小時，確認畫面聲音都穩定。幾天內又黑屏，把發生時的輸入源和盒子狀態記下來，帶著下面摘要報修或問盒子業者。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是沒畫面，可能是背光、面板或主機板問題，要師傅現場檢測，不要自己拆背板。先把下面摘要傳給品牌客服或師傅；電視年紀大了，先用修還是換算划不划算。",
    redBadBody:
      "{bad}，先停手記錄。不要敲螢幕、不要拆背板、不要反覆插拔電，把下面摘要傳給品牌客服或師傅預約檢測。",
    photoHint: "電視型號銘牌、黑屏當下畫面、指示燈狀況、HDMI 接法各拍一張一起傳。",
    repairNote:
      "電視維修費各品牌、各店不同，實際以到府報價為準；本站型號庫目前沒有電視，換新推薦先看電視清倉專欄和觀看距離計算器，挑尺寸和清倉機注意事項。",
    faqs: [
      { q: "電視有聲音沒畫面，是面板壞了嗎？", a: "先按選單鍵：選單看得到，螢幕多半沒壞，查輸入源和 HDMI；選單看不到、手電筒斜照有影子，才偏向背光問題，要師傅檢測。" },
      { q: "黑屏可以自己拆背板看嗎？", a: "不要。電視內部有高壓電路，拆背板有觸電和弄壞面板的風險，也可能影響保固。自己只查電源、輸入源、線材和斷電重啟。" },
    ],
    relatedLinks: [
      { href: "/blog/tv-clearance-display-stock-warranty-guide", label: "電視清倉怎麼看" },
      { href: "/tools/tv-distance", label: "電視觀看距離計算器" },
    ],
  },
  {
    slug: "tv-hdmi-no-signal-check",
    applianceLabel: "電視",
    repairApplianceId: "tv",
    category: "tv",
    title: "電視 HDMI 沒訊號怎麼辦",
    metaTitle: "電視 HDMI 沒訊號怎麼辦：輸入源和線先查",
    description:
      "電視顯示 HDMI 沒訊號，先查輸入源選對沒、盒子開機沒、HDMI 直連換孔換線、兩邊斷電重啟。自己查成功率最高，分綠黃紅並產生摘要。不登入、不存資料。",
    keywords: ["電視HDMI沒訊號", "HDMI無訊號", "電視沒訊號怎麼辦"],
    lead: "先講答案：HDMI 沒訊號多半不是電視壞，是輸入源選錯、盒子睡著、線接觸不良。照順序查：輸入源→盒子開機→線兩端重插→直連換孔換線→兩邊斷電重啟。都試過還沒訊號，再分是盒子還是電視的問題。",
    brands: TV_BRANDS,
    modelHint: "電視背面或側邊銘牌上有寫，看不到可跳過",
    errorHint: "畫面顯示的訊息原文（例如「無訊號」「不支援的模式」）",
    symptomLabel: "畫面顯示什麼？",
    symptomOptions: ["顯示「無訊號」", "顯示「不支援的模式」", "黑屏沒字", "一下有一下沒有"],
    steps: [
      {
        id: "input", icon: "hdmi", title: "輸入源和盒子開機了嗎",
        say: "最常見：盒子接 HDMI 1，電視停在別的輸入；或盒子在待機睡著。",
        how: "確認機上盒／遊戲機／播放器電源燈亮、不是待機；按遙控器「訊號源／輸入」切到它接的那個 HDMI 孔，等 10 秒。",
        okLabel: "輸入對、盒子有開", fixedLabel: "選錯／盒子睡著，已處理", unknownLabel: "不會查",
        ...SRC.sonyHdmi,
      },
      {
        id: "reseat", icon: "hose", title: "HDMI 線兩端重插",
        say: "線鬆脫、接頭氧化，訊號會先斷。重插是最便宜的一步。",
        how: "先關電視和盒子，HDMI 線兩端拔下，看接頭有沒有彎折損壞，再插緊插到底。開機等 10 秒看訊號。",
        okLabel: "重插過還是一樣", fixedLabel: "重插後有訊號", badLabel: "接頭損壞／線破損", unknownLabel: "線不好拔",
        ...SRC.sonyHdmi,
      },
      {
        id: "direct-swap", icon: "tv", title: "直連電視、換孔換線",
        say: "經過擴大機或分配器，訊號可能被擋；換孔換線能分出是孔、線還是盒子的問題。",
        how: "盒子直接接電視（不經擴大機）；換另一個 HDMI 孔並切對輸入源；有備用線換線。一次改一個。換孔就好，代表原孔可能有問題，記錄下來。",
        okLabel: "直連換孔換線都試過", fixedLabel: "直連／換孔／換線後有訊號", unknownLabel: "沒有備用線",
        ...SRC.sonyHdmi, sourceLabel: "Sony、三星電視官方支援",
      },
      {
        id: "power-reset", icon: "power", title: "電視和盒子都斷電重啟",
        say: "HDMI 握手卡住時，兩邊完整斷電重啟常常就好。",
        how: "關電視和盒子，插頭都拔掉等 1 分鐘，先插電視開機切到正確輸入，再開盒子。只試一次。",
        okLabel: "重啟過還是一樣", fixedLabel: "斷電重啟後有訊號", unknownLabel: "插頭不好拔",
        ...SRC.sonyHdmi,
      },
      {
        id: "cross-test", icon: "menu", title: "交叉測試：換一台設備試",
        say: "分清楚是盒子沒送訊號，還是電視收不到，報修才不會找錯人。",
        how: "把另一台設備（筆電、遊戲機、另一台盒子）接同一個 HDMI 孔，或把盒子接到另一台電視／螢幕。其他設備有畫面，問題在盒子，找盒子業者；全部沒訊號，問題偏電視，找品牌客服。",
        okLabel: "其他設備也沒訊號", badLabel: "其他設備有畫面（盒子問題）", unknownLabel: "沒有其他設備可試",
        ...SRC.samsungTvBlack,
      },
    ],
    greenTitle: "訊號恢復了，先觀察",
    greenBody:
      "你處理了：{fixed}。先正常看半小時，確認不再斷訊。常常一下有一下沒有，多半線材或接頭老化，換一條合格 HDMI 線通常比報修便宜。",
    yellowBody:
      "自己能查的都查了（{unknown}），還是沒訊號。交叉測試結果寫進下面摘要：其他設備有畫面找盒子業者，全部沒訊號找電視品牌客服。不要自己拆電視背板。",
    redBadBody:
      "{bad}，先停手記錄。線材損壞先換線；盒子問題找盒子業者。不要拆電視，把下面摘要傳給對應客服。",
    photoHint: "電視型號銘牌、畫面訊息、HDMI 接法和孔位各拍一張一起傳。",
    repairNote:
      "電視維修費各品牌、各店不同，實際以到府報價為準；本站型號庫目前沒有電視，換新推薦先看電視清倉專欄和觀看距離計算器。盒子是業者提供的，先問業者換盒子，通常不用自己花錢修電視。",
    faqs: [
      { q: "HDMI 沒訊號，是電視壞還是盒子壞？", a: "交叉測試最準：換一台設備接同一個孔，有畫面就是盒子問題；全部沒訊號才偏向電視。先查輸入源、線材和斷電重啟，多數不用報修。" },
      { q: "顯示「不支援的模式」怎麼辦？", a: "多半盒子輸出解析度電視不支援。把盒子輸出先調到 1080p 或自動，照盒子說明書設定；調完還不行，記錄訊息問盒子業者。" },
    ],
    relatedLinks: [
      { href: "/blog/tv-clearance-display-stock-warranty-guide", label: "電視清倉怎麼看" },
      { href: "/tools/tv-distance", label: "電視觀看距離計算器" },
    ],
  },
];

export function getSelfCheck(slug: string): SelfCheck | undefined {
  return SELF_CHECKS.find((c) => c.slug === slug);
}
