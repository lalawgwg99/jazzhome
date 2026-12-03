// 工具頁輔助示意圖（SVG 線稿，與站體色票一致：墨線＋咖啡金）
// 字級以 390px 手機顯示為準（viewBox 720 寬縮放約 0.5 倍，標註字 ≥22 單位）
const INK = "#111111";
const GOLD = "#A67C52";
const GREY = "#555555";
const FAINT = "#E9E2D6";

export function TvDistanceDiagram() {
  return (
    <figure className="mt-6">
      <svg
        viewBox="0 0 720 400"
        role="img"
        aria-label="電視觀看距離示意圖：沙發到電視的距離與 30 到 40 度視角"
        className="h-auto w-full"
      >
        {/* floor */}
        <line x1="24" y1="330" x2="696" y2="330" stroke={INK} strokeWidth="2.5" />
        {/* wall */}
        <line x1="652" y1="36" x2="652" y2="330" stroke={INK} strokeWidth="2.5" />
        {/* TV */}
        <rect x="598" y="104" width="50" height="152" fill="#111111" />
        <rect x="605" y="111" width="36" height="138" fill="#2E2A24" />
        <text x="623" y="84" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK}>
          電視
        </text>
        {/* sofa (side profile) */}
        <path
          d="M64 330 V232 Q64 216 80 216 H104 V272 H204 V330"
          fill="none"
          stroke={INK}
          strokeWidth="3"
        />
        <line x1="64" y1="298" x2="204" y2="298" stroke={INK} strokeWidth="2.5" />
        {/* seated person */}
        <circle cx="134" cy="200" r="15" fill="none" stroke={INK} strokeWidth="3" />
        <path d="M134 215 V260 L178 260 L188 298" fill="none" stroke={INK} strokeWidth="3" />
        {/* eye point */}
        <circle cx="149" cy="200" r="4.5" fill={GOLD} />
        <text x="84" y="176" fontSize="22" fill={GREY}>
          眼睛
        </text>
        {/* viewing fan */}
        <line x1="149" y1="200" x2="598" y2="118" stroke={GOLD} strokeWidth="2.2" strokeDasharray="7 6" />
        <line x1="149" y1="200" x2="598" y2="242" stroke={GOLD} strokeWidth="2.2" strokeDasharray="7 6" />
        <path d="M212 188 A64 64 0 0 1 212 212" fill="none" stroke={GOLD} strokeWidth="2.2" />
        <text x="228" y="208" fontSize="23" fontWeight="700" fill={GOLD}>
          視角 30°–40°
        </text>
        {/* distance arrow */}
        <line x1="149" y1="354" x2="623" y2="354" stroke={INK} strokeWidth="2.2" />
        <path d="M149 354 l14 -6 v12 z" fill={INK} />
        <path d="M623 354 l-14 -6 v12 z" fill={INK} />
        <text x="386" y="390" textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>
          觀看距離（眼睛到電視）
        </text>
        <text x="118" y="322" fontSize="22" fill={GREY}>
          沙發
        </text>
      </svg>
      <figcaption className="mt-2 text-sm leading-[1.7] text-[#777777]">
        距離量的是眼睛到電視螢幕的直線距離；視角 30° 是日常舒適、40° 是沉浸感上限。
      </figcaption>
    </figure>
  );
}

export function AcInstallDiagram() {
  return (
    <figure className="mt-6">
      <svg
        viewBox="0 0 720 420"
        role="img"
        aria-label="冷氣標準安裝示意圖：室內機、銅管、洗洞、室外機與排水管走向"
        className="h-auto w-full"
      >
        {/* wall */}
        <rect x="352" y="20" width="28" height="330" fill={FAINT} />
        <text x="366" y="382" textAnchor="middle" fontSize="22" fill={GREY}>
          牆面
        </text>
        <text x="176" y="42" textAnchor="middle" fontSize="22" fill={GREY}>
          室內
        </text>
        <text x="548" y="42" textAnchor="middle" fontSize="22" fill={GREY}>
          室外（陽台／外牆）
        </text>
        {/* indoor unit */}
        <rect x="164" y="66" width="180" height="54" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <line x1="180" y1="108" x2="328" y2="108" stroke={INK} strokeWidth="2" />
        <text x="254" y="58" textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>
          室內機
        </text>
        {/* air flow */}
        <path d="M196 130 q7 28 -4 48" fill="none" stroke={GOLD} strokeWidth="2.5" />
        <path d="M254 130 q7 28 -4 48" fill="none" stroke={GOLD} strokeWidth="2.5" />
        <path d="M312 130 q7 28 -4 48" fill="none" stroke={GOLD} strokeWidth="2.5" />
        {/* hole */}
        <rect x="350" y="84" width="32" height="18" fill="#FFFFFF" stroke={GOLD} strokeWidth="2.5" />
        <text x="366" y="72" textAnchor="middle" fontSize="21" fontWeight="700" fill={GOLD}>
          洗洞
        </text>
        {/* copper pipe route */}
        <path d="M344 93 H404 V200 H472" fill="none" stroke={GOLD} strokeWidth="3.5" />
        <text x="412" y="140" fontSize="23" fontWeight="700" fill={GOLD}>
          銅管
        </text>
        <text x="412" y="168" fontSize="21" fill={GREY}>
          標準含 5 米
        </text>
        <text x="412" y="194" fontSize="21" fill={GREY}>
          超出另計
        </text>
        {/* drain pipe */}
        <path d="M326 120 H396 V268" fill="none" stroke="#7A9BB5" strokeWidth="3" />
        <path d="M396 268 q0 12 -7 16" fill="none" stroke="#7A9BB5" strokeWidth="3" />
        <circle cx="386" cy="292" r="4" fill="#7A9BB5" />
        <text x="286" y="158" fontSize="21" fill="#5B7A94">
          排水管
        </text>
        <text x="286" y="184" fontSize="21" fill={GREY}>
          保持斜度
        </text>
        {/* outdoor unit */}
        <rect x="472" y="200" width="156" height="110" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <circle cx="550" cy="255" r="34" fill="none" stroke={INK} strokeWidth="2.5" />
        <path d="M550 255 l0 -32 M550 255 l28 16 M550 255 l-28 16" stroke={INK} strokeWidth="2.5" />
        <text x="550" y="190" textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>
          室外機
        </text>
        {/* bracket */}
        <path d="M472 310 H628 M490 310 V334 M610 310 V334" stroke={INK} strokeWidth="3" fill="none" />
        <text x="550" y="368" textAnchor="middle" fontSize="22" fill={GREY}>
          鐵架（鍍鋅／不鏽鋼）
        </text>
      </svg>
      <figcaption className="mt-2 text-sm leading-[1.7] text-[#777777]">
        標準安裝示意：銅管含 5 米、排水管要保持斜度自然排水；超出標準的長度、架子與洗洞才另外計價。
      </figcaption>
    </figure>
  );
}
