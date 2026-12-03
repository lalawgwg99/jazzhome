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

export function AcHeatDiagram() {
  return (
    <figure className="mt-6">
      <svg
        viewBox="0 0 720 400"
        role="img"
        aria-label="冷氣熱源加成示意圖：頂樓、西曬、挑高與開放空間如何增加冷房負荷"
        className="h-auto w-full"
      >
        {/* roof sun */}
        <circle cx="360" cy="34" r="17" fill="none" stroke={GOLD} strokeWidth="2.5" />
        <path d="M360 6 v-4 M332 16 l-4 -4 M388 16 l4 -4 M326 34 h-6 M394 34 h6" stroke={GOLD} strokeWidth="2.5" />
        <path d="M330 56 l-8 14 M360 58 v16 M390 56 l8 14" stroke={GOLD} strokeWidth="2.2" />
        <text x="430" y="40" fontSize="22" fontWeight="700" fill={GOLD}>
          頂樓日曬 +20%
        </text>
        {/* room */}
        <rect x="120" y="86" width="480" height="250" fill="none" stroke={INK} strokeWidth="2.5" />
        <line x1="120" y1="336" x2="600" y2="336" stroke={INK} strokeWidth="2.5" />
        {/* west window */}
        <rect x="120" y="140" width="10" height="110" fill="#F3D9A4" />
        <path d="M70 160 l34 12 M66 196 l38 6 M70 232 l34 -10" stroke={GOLD} strokeWidth="2.5" />
        <text x="30" y="132" fontSize="22" fontWeight="700" fill={GOLD}>
          西曬
        </text>
        <text x="30" y="160" fontSize="21" fill={GREY}>
          +20%
        </text>
        {/* AC unit */}
        <rect x="440" y="104" width="130" height="40" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
        <path d="M470 152 q5 20 -3 34 M505 152 q5 20 -3 34 M540 152 q5 20 -3 34" fill="none" stroke={GOLD} strokeWidth="2.2" />
        <text x="505" y="98" textAnchor="middle" fontSize="21" fill={GREY}>
          冷氣
        </text>
        {/* high ceiling dimension */}
        <line x1="632" y1="86" x2="632" y2="336" stroke={INK} strokeWidth="2" />
        <path d="M632 86 l-5 12 h10 z M632 336 l-5 -12 h10 z" fill={INK} />
        <text x="644" y="200" fontSize="22" fontWeight="700" fill={GOLD}>
          挑高
        </text>
        <text x="644" y="228" fontSize="21" fill={GREY}>
          +15%
        </text>
        {/* open plan arrow */}
        <path d="M600 290 h56 M644 282 l12 8 -12 8" stroke={GOLD} strokeWidth="2.5" fill="none" />
        <text x="600" y="322" fontSize="21" fill={GREY}>
          連通餐廚
        </text>
        {/* sofa */}
        <path d="M190 336 v-44 q0 -10 10 -10 h14 v34 h64 v20" fill="none" stroke={INK} strokeWidth="2.5" />
        <text x="360" y="382" textAnchor="middle" fontSize="22" fill={GREY}>
          熱源越多，要買的噸數越大（加成上限 +40%）
        </text>
      </svg>
      <figcaption className="mt-2 text-sm leading-[1.7] text-[#777777]">
        頂樓與西曬各 +20%、挑高與開放連通各 +15%，多項同時成立時加成合計上限 +40%。
      </figcaption>
    </figure>
  );
}

export function FridgeDoorDiagram() {
  return (
    <figure className="mt-6">
      <svg
        viewBox="0 0 720 380"
        role="img"
        aria-label="冰箱門寬動線示意圖：冰箱寬度、門洞寬度與轉彎空間"
        className="h-auto w-full"
      >
        {/* walls (top-down plan) */}
        <path d="M60 90 H330 M420 90 H660" stroke={INK} strokeWidth="3" />
        <text x="375" y="76" textAnchor="middle" fontSize="22" fontWeight="700" fill={GOLD}>
          門洞
        </text>
        {/* doorway width arrow */}
        <line x1="330" y1="116" x2="420" y2="116" stroke={GOLD} strokeWidth="2.2" />
        <path d="M330 116 l12 -5 v10 z M420 116 l-12 -5 v10 z" fill={GOLD} />
        <text x="375" y="146" textAnchor="middle" fontSize="21" fill={GREY}>
          要比冰箱寬
        </text>
        {/* fridge */}
        <rect x="318" y="180" width="114" height="76" fill="#F3EFE9" stroke={INK} strokeWidth="2.5" />
        <line x1="375" y1="180" x2="375" y2="256" stroke={INK} strokeWidth="1.6" />
        <text x="375" y="224" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>
          冰箱
        </text>
        {/* fridge width arrow */}
        <line x1="318" y1="278" x2="432" y2="278" stroke={INK} strokeWidth="2.2" />
        <path d="M318 278 l12 -5 v10 z M432 278 l-12 -5 v10 z" fill={INK} />
        <text x="375" y="308" textAnchor="middle" fontSize="21" fill={GREY}>
          冰箱寬度
        </text>
        {/* moving path */}
        <path d="M375 330 V256" stroke={GOLD} strokeWidth="2.5" strokeDasharray="8 6" />
        <path d="M375 180 V150" stroke={GOLD} strokeWidth="2.5" strokeDasharray="8 6" />
        <path d="M375 150 l-6 12 h12 z" fill={GOLD} />
        {/* turn radius note */}
        <path d="M520 330 a90 90 0 0 1 90 -90" fill="none" stroke={GREY} strokeWidth="2" strokeDasharray="6 6" />
        <text x="560" y="330" fontSize="21" fill={GREY}>
          走道轉彎
        </text>
        <text x="560" y="356" fontSize="21" fill={GREY}>
          要留迴轉空間
        </text>
        <text x="120" y="76" fontSize="22" fill={GREY}>
          廚房
        </text>
        <text x="120" y="356" fontSize="22" fill={GREY}>
          客廳／玄關
        </text>
      </svg>
      <figcaption className="mt-2 text-sm leading-[1.7] text-[#777777]">
        量寬度時把門洞、電梯與走道轉彎一起量；冰箱寬度加上兩側各 1–2 公分散熱間隙，才是真正需要的空間。
      </figcaption>
    </figure>
  );
}

export function WasherCapacityDiagram() {
  const tiers = [
    { kg: "8 kg", who: "1–2 人", r: 34 },
    { kg: "11 kg", who: "3–4 人", r: 44 },
    { kg: "14 kg", who: "5 人以上", r: 54 },
    { kg: "17 kg", who: "雙人厚冬被", r: 64 },
  ];
  return (
    <figure className="mt-6">
      <svg
        viewBox="0 0 720 330"
        role="img"
        aria-label="洗衣機公斤數對照示意圖：8、11、14、17 公斤分別適合的人數與被單"
        className="h-auto w-full"
      >
        <line x1="24" y1="268" x2="696" y2="268" stroke={INK} strokeWidth="2.5" />
        {tiers.map((t, i) => {
          const cx = 105 + i * 170;
          return (
            <g key={t.kg}>
              <circle cx={cx} cy={268 - t.r} r={t.r} fill="#F3EFE9" stroke={INK} strokeWidth="2.5" />
              <circle cx={cx} cy={268 - t.r} r={t.r * 0.55} fill="none" stroke={GOLD} strokeWidth="2.2" />
              <text x={cx} y={268 - t.r * 2 - 14} textAnchor="middle" fontSize="25" fontWeight="700" fill={INK}>
                {t.kg}
              </text>
              <text x={cx} y={300} textAnchor="middle" fontSize="22" fill={GREY}>
                {t.who}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-sm leading-[1.7] text-[#777777]">
        公斤數看的是最重的那一洗：冬天厚被塞不進去，日常衣服再少也沒用；烘乾量約只有洗衣量的 6 成。
      </figcaption>
    </figure>
  );
}
