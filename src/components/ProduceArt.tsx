import type { SVGProps } from 'react';
import { MEAL_ART } from './MealArt';

type ArtProps = SVGProps<SVGSVGElement>;

/** Emoji karşılığı olmayan veya karışabilecek meyve/sebze/yemekler için özgün SVG çizimler. */
const BASE_PRODUCE_ART: Record<string, (props: ArtProps) => React.ReactElement> = {
  biber: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Arkadaki çarliston biber */}
      <path d="M44 10c3-2 6-1 8 1" stroke="#3F7C20" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path
        d="M40 12c2.8-2.2 6.8-.5 7 3.2-2.2 1.8-5.5 1-7-3.2z"
        fill="#5CA432"
        stroke="#3A721C"
        strokeWidth="1"
      />
      <path
        d="M39 14c4-2 8.5.5 9.5 5 1 6.5-1.5 15.5-7 25-3.2 5.4-6.8 9.2-9.5 8.5-2.5-.6-2.5-4.5-1.2-9.5 2.4-9 4.2-24 8.2-29z"
        fill="#9AD348"
        stroke="#4D8A24"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M42.5 19c1.2 5.5-.5 13-4.8 21.5"
        stroke="#D4F58C"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
        fill="none"
      />

      {/* Öndeki ana çarliston biber */}
      <path d="M17 11c-2.5-3.2-6-4-8.5-2.5" stroke="#3F7C20" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path
        d="M14 14.5c2-3.8 7-4 9.5-.5-2 2.4-6.5 2.8-9.5.5z"
        fill="#5CA432"
        stroke="#3A721C"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M14 16c4.5-2.5 10.5-.2 12.2 5 2 6 3 16 10.5 24.5 4.2 4.8 7 8 4.8 10.6-2 2.4-6.8 1-11.8-3.8C20.2 43.2 13.8 31 11.5 22.5c-.8-3 .2-5.2 2.5-6.5z"
        fill="#ADE256"
        stroke="#4E8B24"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Çarliston biber parlaklığı ve hafif oluk çizgisi */}
      <path
        d="M16 21c1.8 6.5 6.8 16.5 13.5 24"
        stroke="#E4FCAA"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.75"
        fill="none"
      />
      <path
        d="M21.5 19.5c1.5 6.2 4.5 14 9 20.5"
        stroke="#7CB832"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />
    </svg>
  ),
  salatalik: (p) => {
    const renderSeedCore = (cx: number, cy: number, r = 1) => (
      <g transform={`translate(${cx} ${cy}) scale(${r})`}>
        <ellipse cx="0" cy="-2.2" rx="1.3" ry="2.2" fill="#BBD89B" />
        <ellipse cx="1.9" cy="1.2" rx="1.3" ry="2.2" fill="#BBD89B" transform="rotate(120 1.9 1.2)" />
        <ellipse cx="-1.9" cy="1.2" rx="1.3" ry="2.2" fill="#BBD89B" transform="rotate(-120 -1.9 1.2)" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-2.6"
            rx="0.7"
            ry="1.4"
            fill="#F4FCE2"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    );

    return (
      <svg viewBox="0 0 64 64" {...p}>
        {/* Bütün kesik salatalık gövdesi */}
        <path
          d="M5 17C5 10.5 14 9 23 11.5l14.5 4.2-6.5 22-14-4.5C9.2 30.5 5 24 5 17z"
          fill="#1E581B"
        />
        <path
          d="M8.5 13.5c5-1.2 12 0 18.5 2"
          stroke="#75B852"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
          fill="none"
        />
        <path
          d="M8 19.5c5.5 1.4 11 2.8 15.5 4.2M9.5 23.5c4.5 1.5 9.2 2.8 13.5 4"
          stroke="#133D12"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />
        {/* Salatalığın kesik yüzeyi */}
        <ellipse
          cx="33.5"
          cy="27"
          rx="8.5"
          ry="11"
          fill="#DCF1C1"
          stroke="#3E862B"
          strokeWidth="1.4"
          transform="rotate(-12 33.5 27)"
        />
        {renderSeedCore(33.5, 27, 1)}

        {/* Sağ üstteki dilim */}
        <ellipse cx="49" cy="30" rx="10" ry="9" fill="#1A4F17" />
        <ellipse
          cx="48.5"
          cy="27.5"
          rx="10"
          ry="8.8"
          fill="#DCF1C1"
          stroke="#3E862B"
          strokeWidth="1.4"
        />
        {renderSeedCore(48.5, 27.5, 0.95)}

        {/* Orta öndeki dilim */}
        <ellipse cx="36.5" cy="43.5" rx="9.8" ry="8.8" fill="#1A4F17" />
        <ellipse
          cx="36.5"
          cy="40.8"
          rx="9.8"
          ry="8.8"
          fill="#E1F4C8"
          stroke="#3E862B"
          strokeWidth="1.4"
        />
        {renderSeedCore(36.5, 40.8, 0.95)}

        {/* Sağ alttaki ön dilim */}
        <ellipse cx="48.8" cy="48.2" rx="9.6" ry="8.8" fill="#1A4F17" />
        <ellipse
          cx="48.2"
          cy="45.6"
          rx="9.6"
          ry="8.8"
          fill="#E3F5CA"
          stroke="#3E862B"
          strokeWidth="1.4"
        />
        {renderSeedCore(48.2, 45.6, 0.92)}
      </svg>
    );
  },
  mandalina: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Yatay basık bütün mandalina */}
      <ellipse cx="21" cy="38" rx="16.5" ry="13.5" fill="#FF7B14" />
      <ellipse cx="16" cy="32" rx="5.5" ry="3.2" fill="#FFAB4A" opacity="0.6" transform="rotate(-15 16 32)" />
      <circle cx="27" cy="35" r="0.85" fill="#D85600" opacity="0.35" />
      <circle cx="24" cy="43" r="0.85" fill="#D85600" opacity="0.35" />
      <circle cx="15" cy="41" r="0.85" fill="#D85600" opacity="0.35" />
      <path d="M21 25c0-4 2-7 4-9" stroke="#5D4037" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M22 22c5-5 11-3 12 1-4 3-9 2-12-1z" fill="#43A047" />
      {/* Yanında hilal şeklinde mandalina dilimi */}
      <path
        d="M44 26 C 58 30, 58 47, 42 51 C 46 43, 46 34, 44 26 Z"
        fill="#FF9626"
        stroke="#FFF4DF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M45 34l7-2M46 39h8M45 43l6 2"
        stroke="#FFE5C2"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  ),
  kavun: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Kırkağaç kavunu: hafif oval sarı kabuk üzerinde koyu yeşil alacalı benek ve çizgiler */}
      <path d="M9 28c-3-1-5-4-4-7" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="31" cy="31" rx="23" ry="16" fill="#E8C643" />
      <path
        d="M14 23c6-3 15-4 24-2 5 1 10 3 13 6M11 32c10 2 22 2 35-1M16 40c9 2 20 1 29-3"
        stroke="#2E5E24"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray="6 4 9 3"
        opacity="0.82"
        fill="none"
      />
      <ellipse cx="22" cy="24" rx="4" ry="2.2" fill="#2E5E24" opacity="0.72" />
      <ellipse cx="38" cy="25" rx="5" ry="2.4" fill="#3B7A2E" opacity="0.75" />
      <ellipse cx="28" cy="36" rx="4.5" ry="2.2" fill="#2E5E24" opacity="0.7" />
      <ellipse cx="44" cy="35" rx="3.5" ry="2" fill="#3B7A2E" opacity="0.75" />
      {/* Önde açık fildişi-yeşilimsi dilim */}
      <path d="M22 44c6 12 24 14 33 2l-4-4c-7 7-18 6-24-1z" fill="#3B7A2E" />
      <path d="M25 42c6 10 20 11 27 1l-12-3z" fill="#F4F6DC" />
      <circle cx="38" cy="45" r="1.2" fill="#E0A96D" />
      <circle cx="42" cy="44" r="1.2" fill="#E0A96D" />
    </svg>
  ),
  erik: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Yeşil erik (can erik) */}
      <circle cx="32" cy="37" r="18" fill="#6AC43E" />
      <path d="M32 20c-1 11-1 23 0 34" stroke="#4D9E27" strokeWidth="2" opacity="0.55" fill="none" />
      <ellipse cx="24" cy="30" rx="5" ry="8" fill="#B2F27A" opacity="0.55" transform="rotate(-18 24 30)" />
      <path d="M32 20c0-6 2-10 5-12" stroke="#6D4C41" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M33 15c6-5 13-3 14 2-5 3-11 2-14-2z" fill="#43A047" />
    </svg>
  ),
  kayisi: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <circle cx="27" cy="36" r="16" fill="#FF9E44" />
      <circle cx="38" cy="37" r="15" fill="#FF8736" />
      <circle cx="24" cy="31" r="6" fill="#FFC078" opacity="0.65" />
      <path d="M33 22c-1 9-1 19 0 29" stroke="#E06D1F" strokeWidth="2" opacity="0.6" fill="none" />
      <path d="M33 21c0-5 2-8 4-10" stroke="#5D4037" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M34 17c5-4 11-2 12 2-4 3-9 2-12-2z" fill="#66BB6A" />
    </svg>
  ),
  incir: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path
        d="M25 14c3 0 5 5 8 10 5 7 9 11 9 18 0 9-7 15-17 15S8 51 8 42c0-7 4-11 9-18 3-5 5-10 8-10z"
        fill="#5C2D6E"
      />
      <ellipse cx="19" cy="39" rx="4" ry="8" fill="#8B5A9E" opacity="0.4" />
      <path
        d="M42 25c2 0 4 4 6 8 4 5 7 8 7 14 0 7-5 11-13 11s-13-4-13-11c0-6 3-9 7-14 2-4 4-8 6-8z"
        fill="#6D3880"
      />
      <path
        d="M42 30c3 5 9 9 9 16 0 5-4 8-9 8s-9-3-9-8c0-7 6-11 9-16z"
        fill="#F8BBD0"
      />
      <path
        d="M42 34c2 4 6 7 6 12 0 4-3 6-6 6s-6-2-6-6c0-5 4-8 6-12z"
        fill="#E91E63"
        opacity="0.78"
      />
      <circle cx="40" cy="44" r="1" fill="#FFF8E1" />
      <circle cx="44" cy="46" r="1" fill="#FFF8E1" />
      <circle cx="42" cy="49" r="1" fill="#FFF8E1" />
    </svg>
  ),
  nar: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M25 15l3-6 4 4 4-4 3 6z" fill="#C62828" />
      <circle cx="32" cy="36" r="20" fill="#D32F2F" />
      <circle cx="24" cy="29" r="6" fill="#EF5350" opacity="0.55" />
      <path d="M35 34c7 0 13 5 13 12-6 5-14 4-17-3 0-5 2-8 4-9z" fill="#FFEBEE" />
      <circle cx="37" cy="40" r="2.3" fill="#B71C1C" />
      <circle cx="42" cy="41" r="2.3" fill="#C62828" />
      <circle cx="39" cy="45" r="2.3" fill="#B71C1C" />
      <circle cx="44" cy="45" r="2.1" fill="#D32F2F" />
    </svg>
  ),
  ayva: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path
        d="M32 16c9 0 15 6 15 15 0 4 3 7 3 12 0 9-8 14-18 14s-18-5-18-14c0-5 3-8 3-12 0-9 6-15 15-15z"
        fill="#F4C430"
      />
      <ellipse cx="25" cy="31" rx="5" ry="9" fill="#FFE885" opacity="0.6" />
      <path d="M32 16c0-4 2-7 4-9" stroke="#5D4037" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M33 14c6-5 12-3 14 2-5 3-10 2-14-2z" fill="#5CB85C" />
    </svg>
  ),
  visne: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M22 36c3-12 7-19 13-24M43 37c-2-11-5-18-8-25" stroke="#558B2F" strokeWidth="2.4" fill="none" />
      <path d="M35 12c6-4 12-2 13 3-5 3-10 1-13-3z" fill="#689F38" />
      <circle cx="21" cy="44" r="11" fill="#7B0D22" />
      <circle cx="43" cy="45" r="11" fill="#66071A" />
      <circle cx="17" cy="40" r="3" fill="#C2185B" opacity="0.55" />
      <circle cx="39" cy="41" r="3" fill="#AD1457" opacity="0.55" />
    </svg>
  ),
  dut: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Beyazlı pembeli dut */}
      <path d="M32 14c7-5 14-3 15 3-5 4-11 2-15-3z" fill="#66BB6A" />
      <path d="M31 10v9" stroke="#558B2F" strokeWidth="2.5" strokeLinecap="round" />
      {[
        [27, 22, '#FFFDF7'],
        [35, 22, '#F8BBD0'],
        [24, 29, '#F48FB1'],
        [31, 28, '#FFFDF7'],
        [38, 29, '#FFF3E4'],
        [25, 36, '#FFFDF7'],
        [32, 35, '#F8BBD0'],
        [38, 36, '#F48FB1'],
        [27, 43, '#F8BBD0'],
        [35, 43, '#FFFDF7'],
        [31, 49, '#F48FB1'],
      ].map(([cx, cy, fill], idx) => (
        <circle
          key={idx}
          cx={cx as number}
          cy={cy as number}
          r="5"
          fill={fill as string}
          stroke="#EC407A"
          strokeOpacity="0.22"
        />
      ))}
    </svg>
  ),
  bogurtlen: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M22 17l10-6 10 6-4 5H26z" fill="#43A047" />
      {[
        [26, 24],
        [33, 23],
        [39, 25],
        [23, 31],
        [30, 30],
        [37, 31],
        [42, 32],
        [24, 38],
        [31, 37],
        [38, 38],
        [27, 45],
        [34, 45],
        [31, 51],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="5.2" fill="#2A1B3D" />
          <circle cx={cx - 1.5} cy={cy - 1.5} r="1.5" fill="#7E57C2" opacity="0.65" />
        </g>
      ))}
    </svg>
  ),
  karnabahar: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M12 36c-3 11 5 18 16 17-3-7-8-13-16-17z" fill="#66BB6A" />
      <path d="M52 36c3 11-5 18-16 17 3-7 8-13 16-17z" fill="#4CAF50" />
      <path d="M20 44c4 9 20 9 24 0z" fill="#81C784" />
      {[
        [24, 24, 9],
        [34, 21, 10],
        [42, 26, 8],
        [19, 32, 8],
        [29, 31, 10],
        [39, 33, 9],
        [25, 39, 8],
        [35, 39, 8],
      ].map(([cx, cy, r], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={r}
          fill="#FFFDF5"
          stroke="#E0D8C3"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  ),
  ispanak: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M24 38c-12-8-12-24 0-28 10 4 10 20 0 28z" fill="#2E7D32" />
      <path d="M40 38c12-8 12-24 0-28-10 4-10 20 0 28z" fill="#388E3C" />
      <path d="M32 42c-11-9-10-28 0-33 10 5 11 24 0 33z" fill="#43A047" />
      <path d="M24 38l6 17M40 38l-6 17M32 40v16" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="27" y="45" width="10" height="4" rx="2" fill="#E53935" />
    </svg>
  ),
  kabak: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Alttaki küçük açık renk çiçek ucu */}
      <ellipse
        cx="52.5"
        cy="54"
        rx="3.4"
        ry="1.8"
        fill="#CBCF8E"
        stroke="#5E7A26"
        strokeWidth="1"
        transform="rotate(-42 52.5 54)"
      />
      {/* Üst soldaki oluklu kalın sap */}
      <path
        d="M9.5 11.5l5-4.5c2-1 4 1 5.2 3.8l-6.4 5.6c-2.8-1-4.8-3-3.8-4.9z"
        fill="#6EB917"
        stroke="#366E0E"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M12 10l4 4M14 8.5l4 4" stroke="#366E0E" strokeWidth="1" strokeLinecap="round" />
      {/* Açık fıstık yeşili gövde (üst soldan alt sağa kalınlaşan form) */}
      <path
        d="M12.5 15.5c3.5-3.2 8.8-2.2 12.2 2.4 4.2 5.8 7.5 10.5 14 15.8 7.4 6 15.2 11.4 14.5 18.8-.5 5.2-6.2 8.2-12.5 6.4-7.2-2-13.8-9.8-20.5-19.2-5.4-7.6-12.6-19.8-7.7-24.2z"
        fill="#B8DF84"
        stroke="#4D8818"
        strokeWidth="1.4"
      />
      {/* Dalgalı uzunlamasına koyu yeşil çizgiler */}
      <path
        d="M14 18.5c2.2 7.5 6.5 14.5 12 22 4.5 6.2 9.5 11.2 15.2 14.2"
        stroke="#86CA22"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M16.5 16.5c3.5 6.8 6.8 12.8 11.8 19.5 5.6 7.4 12.2 13.8 19.5 17.5"
        stroke="#7EC21D"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M19.5 15.5c4.5 1.8 7.8 7.2 12 13.2 4.8 6.8 12.5 12 18.2 21.8"
        stroke="#7AC01A"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M23.5 16c4 4.2 8.2 9.8 15 15.2 6.2 5 11.5 9.8 12.6 15.8"
        stroke="#84C820"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sol kenar parlaklığı ve alt gölge */}
      <path
        d="M14.5 23.5c2.8 8.2 10.2 19.8 18.8 28.5"
        stroke="#E4F9B8"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />
      <path
        d="M35 55.2c7.5 2.5 15.2.5 16.8-5.8-.8 3.6-8.5 7-16.8 5.8z"
        fill="#8DC250"
        opacity="0.45"
      />
    </svg>
  ),
  'taze-fasulye': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Arkada sağdan ve soldan görünen alt fasulyeler */}
      <path
        d="M5 36c4 0 8 1 13 3l-2 4C10 43 6 40 5 36z"
        fill="#88BC4B"
        stroke="#222C16"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M59 36c-4 0-8 1-13 3l2 4c6 0 10-3 11-7z"
        fill="#7EB241"
        stroke="#222C16"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M6 30c5-.5 10 0 15 2l-2 4c-5 0-10-2.5-13-6z"
        fill="#7EB241"
        stroke="#222C16"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M57 31c-4-1-9 0-14 2l2 3.5c5 0 9.5-2 12-5.5z"
        fill="#88BC4B"
        stroke="#222C16"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Üst sıradaki fasulye */}
      <path
        d="M10 22c1 4 8 9 19 9.5 11 .4 20-4.2 20.8-9.5.4-2.4-1.5-3.2-4-2-4.2 2-7.5 3.6-11.5 4.2-4 .6-8.2-.2-12.5-1.2-3.8-.8-7.5-1.4-10.2-3-1.2-.8-2 .6-1.6 2z"
        fill="#A4CF5E"
        stroke="#222C16"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <ellipse cx="22" cy="26.5" rx="2.8" ry="1.1" fill="#C7E68A" opacity="0.7" />
      <ellipse cx="37" cy="27" rx="3.2" ry="1.1" fill="#C7E68A" opacity="0.65" />

      {/* Orta sıradaki fasulye */}
      <path
        d="M8.5 28.5c2 4.5 10 9.5 22 9.5s21-5 22.5-11c.5-2.3-1.4-3-3.8-1.6-4.5 2.6-8.8 4.4-13.8 5.2-5 .8-10 .2-15-1-4-1-8.2-1.8-11-3.2-1.2-.6-1.5 1-.9 2.1z"
        fill="#92C34E"
        stroke="#222C16"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <ellipse cx="24" cy="33.5" rx="3" ry="1.1" fill="#BBE07C" opacity="0.6" />
      <ellipse cx="40" cy="32.5" rx="3" ry="1.1" fill="#BBE07C" opacity="0.6" />

      {/* En öndeki fasulye */}
      <path
        d="M13 35.5c1.5 5 9.8 10.5 22.2 10.2 12.2-.3 19.6-6.2 20-12.4.1-2.2-1.8-2.6-4.2-1.2-4.4 2.6-8.8 4.6-14 5.4-5.2.8-10.8.2-15.6-.8-3.6-.8-6-1.6-7.6-2.4-.9-.5-1.1.4-.8 1.2z"
        fill="#7EB03F"
        stroke="#222C16"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M19 42.2c9 3.6 24.5 3 32.5-4.8-7 5-20.5 6.8-32.5 4.8z"
        fill="#5D8C28"
        opacity="0.45"
      />
      <ellipse cx="26" cy="40.5" rx="3" ry="1.1" fill="#A6D466" opacity="0.6" />
      <ellipse cx="42" cy="38.5" rx="3.2" ry="1.1" fill="#A6D466" opacity="0.55" />
    </svg>
  ),
  lahana: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Dış koyu yeşil dalgalı yapraklar */}
      <path
        d="M19 16c2-5 7-7 11-5 4-2 9-2 12 2 4-1 7 2 7 6 4 0 8 3 8 8 3 3 3 8 0 11 2 4 0 9-4 11-2 4-7 7-13 6-6 3-14 3-20 0-6 1-11-2-13-6-4-2-6-7-4-11-3-3-3-8 0-11 0-5 4-8 8-8 0-2 4-3 8-3z"
        fill="#39A424"
        stroke="#1F5E14"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Ana yuvarlak açık yeşil göbek */}
      <circle cx="31" cy="34" r="18.5" fill="#92D360" stroke="#1F5E14" strokeWidth="1.4" />
      {/* Üstten sağa kıvrılan tepe yaprağı */}
      <path
        d="M24 16c10-3 20 1 25 11-4-1-8 0-13-3-4-2-8-5-12-8z"
        fill="#A4DF72"
        stroke="#1F5E14"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Sol üst parlaklık */}
      <ellipse
        cx="21"
        cy="23"
        rx="4.2"
        ry="2"
        fill="#D2F2A4"
        opacity="0.7"
        transform="rotate(-32 21 23)"
      />
      {/* Sol gövde damarları */}
      <path
        d="M22 50c-2-10-2-20 0-30M21 38l-6-7M21 31l7-6"
        stroke="#DAF3B6"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Ön sağ üst üste binen dalgalı yaprak */}
      <path
        d="M29 53c-7-4-8-14-2-20 4-4 8-3 11-7 4-4 9-2 11 4 3 7 0 17-7 21-4 3-9 4-13 2z"
        fill="#7AC549"
        stroke="#1F5E14"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 52c6 1 11-1 14-6 2-4 3-9 2-14-1 8-6 15-16 20z"
        fill="#539F29"
        opacity="0.55"
      />
      {/* Ön yaprak damarları */}
      <path
        d="M38 52c2-7 3-14 3-22M40 43l6-5M39 39l-6-4"
        stroke="#DAF3B6"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  ),
  pirasa: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Alttaki ince kıvrımlı kökler */}
      <path
        d="M29 53c-2 3-5 4-4 7M31 53c0 3-2 5-1 8M33 53c1 3 0 6 2 8M35 53c2 2 5 3 5 7M32 53c2 3 4 5 3 8"
        stroke="#1E1D1A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Beyaz-krem pırasa gövdesi */}
      <path
        d="M28 33h8l1 18c0 2-1.5 2.5-5 2.5s-5-.5-5-2.5z"
        fill="#FAF8E6"
        stroke="#1E1D1A"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Ortadaki koyu yeşil yaprak */}
      <path
        d="M25 6l5 .5 2 18-4 1z"
        fill="#429B46"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Sol iç ve dış düz kesimli yeşil yapraklar */}
      <path
        d="M20 9l5.5.3L31 27l-4 3C23 23 21 16 20 9z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 12l6-.8 9 20-3.5 3C20 27 16 20 14 12z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Sağ iç yaprak */}
      <path
        d="M31.5 6.5l5 1.8L33 27l-3.5 1z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Boyun zikzak geçişi + sağa açılan yapraklar */}
      <path
        d="M38 9l5.5 1.5C41.5 19.5 38 27 33 33.5l-5-1.5c5-6.5 8-14 10-23z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M44 11.5l5.5 2C46.5 22.5 42.5 29.5 36 35l-3.2-2.5c5.5-5.8 8.8-12.8 11.2-21z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M28 31.5l8 .2v4.8l-1.8-2.8-2 3.8-2-3.2-2.2 3z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),
  turp: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M27 20c-6-6-5-13 0-14 4 0 5 7 4 14z" fill="#4CAF50" />
      <path d="M35 20c6-6 5-13 0-14-4 0-5 7-4 14z" fill="#66BB6A" />
      <circle cx="32" cy="35" r="16" fill="#E53935" />
      <circle cx="26" cy="29" r="5" fill="#FF8A80" opacity="0.55" />
      <path d="M29 50c1 5 3 8 3 10 0-2 2-5 3-10z" fill="#FFF8E1" />
    </svg>
  ),
  pancar: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M26 20c-7-7-5-14 0-15 4 0 6 8 5 15z" fill="#388E3C" />
      <path d="M37 20c7-7 5-14 0-15-4 0-6 8-5 15z" fill="#43A047" />
      <path d="M29 19l2-12M35 19l-2-12" stroke="#AD1457" strokeWidth="1.8" />
      <path d="M16 33c0-9 7-15 16-15s16 6 16 15c0 10-10 17-16 24-6-7-16-14-16-24z" fill="#880E4F" />
      <circle cx="25" cy="29" r="5" fill="#C2185B" opacity="0.5" />
    </svg>
  ),
  kereviz: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M26 22V9M32 21V7M38 22V10" stroke="#66BB6A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="25" cy="9" r="4" fill="#4CAF50" />
      <circle cx="32" cy="7" r="4.5" fill="#66BB6A" />
      <circle cx="39" cy="10" r="4" fill="#43A047" />
      <ellipse cx="32" cy="39" rx="17" ry="15" fill="#E6D5B8" stroke="#C5AE8A" strokeWidth="1.5" />
      <path d="M23 44c5 2 13 2 18 0M25 53l-2 4M32 54v4M39 53l2 4" stroke="#A1887F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  ),
  balkabagi: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M32 18c0-6 3-10 7-11" stroke="#4E6E2E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M34 15c6-4 11-1 11 3-4 2-8 1-11-3z" fill="#66BB6A" />
      <ellipse cx="21" cy="36" rx="12" ry="17" fill="#EF6C00" />
      <ellipse cx="43" cy="36" rx="12" ry="17" fill="#EF6C00" />
      <ellipse cx="32" cy="36" rx="11" ry="18" fill="#FB8C00" />
      <ellipse cx="29" cy="30" rx="4" ry="8" fill="#FFB74D" opacity="0.55" />
    </svg>
  ),
  bamya: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path d="M20 17l5-5 5 5-2 4h-6z" fill="#558B2F" />
      <path d="M21 20h8l-2 29c-1 5-3 5-4 0z" fill="#7CB342" />
      <path d="M25 20v29" stroke="#9CCC65" strokeWidth="1.6" />
      <path d="M35 19l5-5 5 5-2 4h-6z" fill="#33691E" />
      <path d="M36 22h8l-2 29c-1 5-3 5-4 0z" fill="#689F38" />
      <path d="M40 22v29" stroke="#8BC34A" strokeWidth="1.6" />
    </svg>
  ),
  maydanoz: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Arka koyu yeşil iki yaprak ve sapları */}
      <path
        d="M30 40c-2-8-6-16-10-22M34 40c2-8 6-16 10-22"
        stroke="#1E1D1A"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M30 40c-2-8-6-16-10-22M34 40c2-8 6-16 10-22"
        stroke="#36883B"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sol arka yaprak */}
      <path
        d="M21 23c-4 0-7-2-7-5 0-2 1-3 3-3-1-3 0-6 2-7 2-1 4 1 5 4 1-2 3-3 5-1 2 2 1 6-1 8 2 1 2 4-1 5-2 1-4 0-6-1z"
        fill="#449C48"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Sağ arka yaprak */}
      <path
        d="M43 23c4 0 7-2 7-5 0-2-1-3-3-3 1-3 0-6-2-7-2-1-4 1-5 4-1-2-3-3-5-1-2 2-1 6 1 8-2 1-2 4 1 5 2 1 4 0 6-1z"
        fill="#449C48"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Alt demet sapları */}
      <path
        d="M29 42c-2 5-5 10-7 13M31 42c-1 6-2 11-2 15M33 42c0 6 1 11 2 15M35 42c2 5 5 10 7 13"
        stroke="#1E1D1A"
        strokeWidth="4.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M29 42c-2 5-5 10-7 13M31 42c-1 6-2 11-2 15M33 42c0 6 1 11 2 15M35 42c2 5 5 10 7 13"
        stroke="#48A849"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Üst demet sapları */}
      <path
        d="M29 40c-4-7-8-12-13-16M35 40c4-7 8-12 13-16M32 40V22"
        stroke="#1E1D1A"
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M29 40c-4-7-8-12-13-16M35 40c4-7 8-12 13-16M32 40V22"
        stroke="#7EC448"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Belindeki beyaz ip sargısı */}
      <rect x="26.5" y="38.2" width="11" height="2" rx="1" fill="#F6F7F2" stroke="#1E1D1A" strokeWidth="1" />
      <rect x="26.2" y="40" width="11.6" height="2" rx="1" fill="#F6F7F2" stroke="#1E1D1A" strokeWidth="1" />
      <rect x="26.8" y="41.8" width="10.4" height="2" rx="1" fill="#E8ECE4" stroke="#1E1D1A" strokeWidth="1" />

      {/* Ön sol parlak yeşil yaprak */}
      <path
        d="M19 29c-2 4-6 6-9 4-2-1-2-3 0-5-3 0-5-2-4-4 1-2 3-2 5-1-3-3-6-7-4-9 2-2 5-1 7 2 0-3 2-5 4-4 2 1 3 5 2 8 3-1 5 2 4 5-1 2-3 3-5 4z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M18 27l-7-7M15 24l-5 1M15 24l1-5" stroke="#D2F096" strokeWidth="1.1" strokeLinecap="round" fill="none" />

      {/* Ön sağ parlak yeşil yaprak */}
      <path
        d="M45 29c2 4 6 6 9 4 2-1 2-3 0-5 3 0 5-2 4-4-1-2-3-2-5-1 3-3 6-7 4-9-2-2-5-1-7 2 0-3-2-5-4-4-2 1-3 5-2 8-3-1-5 2-4 5 1 2 3 3 5 4z"
        fill="#8AC449"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M46 27l7-7M49 24l5 1M49 24l-1-5" stroke="#D2F096" strokeWidth="1.1" strokeLinecap="round" fill="none" />

      {/* Ön orta büyük maydanoz yaprağı */}
      <path
        d="M32 23c-4 1-8 0-9-3 0-1 1-2 2-2-3-1-5-3-4-5 1-2 3-2 5-1-2-3-2-7 0-8 1-1 3 0 4 2 0-3 2-5 4-5s4 2 4 5c1-2 3-3 4-2 2 1 2 5 0 8 2-1 4-1 5 1 1 2-1 4-4 5 1 0 2 1 2 2-1 3-5 4-9 3z"
        fill="#92CE50"
        stroke="#1E1D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M32 23V11M32 22l-6-4M32 22l6-4" stroke="#D7F3A0" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  ),
};

export const PRODUCE_ART: Record<string, (props: ArtProps) => React.ReactElement> = {
  ...BASE_PRODUCE_ART,
  ...MEAL_ART,
};
