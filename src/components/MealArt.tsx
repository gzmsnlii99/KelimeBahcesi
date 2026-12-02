import type { SVGProps } from 'react';

type ArtProps = SVGProps<SVGSVGElement>;

// Yüklenen referans çizim stiline uygun sıcak koyu dış kontur rengi
const INK = '#422112';

function renderWhitePlate(cy = 40, ry = 13.5, rx = 26) {
  return (
    <g>
      <ellipse
        cx="32"
        cy={cy + 2.2}
        rx={rx - 1}
        ry={ry - 0.8}
        fill="#CBD5DF"
        stroke={INK}
        strokeWidth="2.1"
      />
      <ellipse
        cx="32"
        cy={cy}
        rx={rx}
        ry={ry}
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.3"
      />
      <ellipse
        cx="32"
        cy={cy - 0.3}
        rx={rx - 5.5}
        ry={ry - 3.6}
        fill="#EEF3F8"
        stroke="#C9D3DF"
        strokeWidth="1.4"
      />
    </g>
  );
}

/** Referans illüstrasyon sayfasındaki çizimlerle birebir uyumlu 21 yemek SVG çizimi. */
export const MEAL_ART: Record<string, (props: ArtProps) => React.ReactElement> = {
  // 1. ÇORBA: Kırmızı iki kulplu kase, sağa uzanan metal kaşık, turuncu çorba ve yeşil yaprak + 3 buhar
  corba: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Buhar çizgileri */}
      <path
        d="M23 16c-1.5-2.5 1.5-4.5 0-7M31 14.5c-1.5-2.8 1.5-4.8 0-7.5M39 16c-1.5-2.5 1.5-4.5 0-7"
        fill="none"
        stroke="#C4B6AA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sol ve sağ kulplar */}
      <path
        d="M12 29c-4.5 0-6 2.5-5.5 5.5s2.8 4.8 6.8 4.2M52 29c4.5 0 6 2.5 5.5 5.5s-2.8 4.8-6.8 4.2"
        fill="#DF5850"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Çorba kasesi */}
      <path
        d="M11 26c0 15 8.5 26 21 26s21-11 21-26H11z"
        fill="#DF5850"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 50c3.5 3 16.5 3 20 0"
        fill="#C9453E"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Ağız kenarı & çorba yüzeyi */}
      <ellipse cx="32" cy="26" rx="21" ry="8.4" fill="#F29B92" stroke={INK} strokeWidth="2.3" />
      <ellipse cx="32" cy="26.4" rx="18.2" ry="6.4" fill="#F28A30" stroke={INK} strokeWidth="1.8" />
      {/* Çorba içindeki taneler & orta yeşil yaprak */}
      <circle cx="22" cy="26.5" r="1.4" fill="#FFD17A" />
      <circle cx="40.5" cy="27.5" r="1.4" fill="#C94B1A" />
      <circle cx="27" cy="29.5" r="1.2" fill="#C94B1A" />
      <path
        d="M28 26.2c1.2-2.6 5.8-2.6 7 0-1.5 2-5.5 2-7 0z"
        fill="#6AB846"
        stroke={INK}
        strokeWidth="1.4"
      />
      {/* Sağa uzanan metal çorba kaşığı */}
      <path
        d="M39 24.5L54 11"
        stroke={INK}
        strokeWidth="5.4"
        strokeLinecap="round"
      />
      <path
        d="M39 24.5L54 11"
        stroke="#D4DCE5"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  ),

  // 2. MAKARNA: Beyaz tabakta spagetti yumağı, üstte kırmızı sos + fesleğen + sağa uzanan çatal
  makarna: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(42, 13.2, 26)}
      {/* Spagetti yumağı */}
      <path
        d="M14 41c0-9.5 8-15.5 18-15.5s18 6 18 15.5c-5 4.8-31 4.8-36 0z"
        fill="#F6C548"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 38.5c6-5.5 25-5.5 31 0M18 42.2c7-4.5 21-4.5 28 0M21 33.5c5.5-3.8 16.5-3.8 22 0"
        fill="none"
        stroke="#CF8A1F"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Üstte parlak kırmızı domates sosu */}
      <path
        d="M20.5 29c2.2-4.8 20.8-4.8 23 0 1.2 3.2-2.2 6.8-4.5 5.2-1.8 2.8-5.5 2.8-7 .4-2 2.4-6.2 2-7.5-.4-2.8 1-5-2.2-4-5.2z"
        fill="#DF3F2E"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Fesleğen yaprağı */}
      <path
        d="M27.5 24c2-2.8 6.5-2.8 8.5 0-2 2.2-6.5 2.2-8.5 0z"
        fill="#62B642"
        stroke={INK}
        strokeWidth="1.5"
      />
      {/* Sağdan çıkan metal çatal */}
      <path d="M40 27L52 11" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M40 27L52 11" stroke="#D5DDE6" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M47 17l3-4M49.5 19l3-4" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),

  // 3. PİLAV: Beyaz tabakta kubbe pirinç pilavı, tepede maydanoz, iki yanında bezelye & havuç taneleri
  pilav: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(41, 13.5, 26)}
      {/* Kalıp kubbe pirinç */}
      <path
        d="M17 39c0-11 6.5-19 15-19s15 8 15 19c-4.5 3.6-25.5 3.6-30 0z"
        fill="#FFFDF6"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <g stroke="#DDD2BA" strokeWidth="1.5" strokeLinecap="round">
        <path d="M26 26h2.8M34 25.5l2.2 1M24 32l3 .5M36 31.5l2.8.5M28 36.5h3.5M34 37.5l2.4-.5" />
      </g>
      {/* Tepede yeşil maydanoz */}
      <path
        d="M30 20c-2-3.5 0-6.2 2-5.2 2-2 4.5.8 2.5 3.5 2 .6 1 3.6-2 3.2"
        fill="#64B944"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Sol ve sağ yanda bezelye ve havuç garnitürü */}
      <circle cx="16.5" cy="40" r="2.2" fill="#63BA42" stroke={INK} strokeWidth="1.4" />
      <circle cx="20.5" cy="42.5" r="2.2" fill="#63BA42" stroke={INK} strokeWidth="1.4" />
      <rect x="12.5" y="41" width="3.8" height="3.8" rx="1" fill="#F08624" stroke={INK} strokeWidth="1.3" />
      <circle cx="47.5" cy="40" r="2.2" fill="#63BA42" stroke={INK} strokeWidth="1.4" />
      <circle cx="43.5" cy="42.5" r="2.2" fill="#63BA42" stroke={INK} strokeWidth="1.4" />
      <rect x="47.8" y="41" width="3.8" height="3.8" rx="1" fill="#F08624" stroke={INK} strokeWidth="1.3" />
    </svg>
  ),

  // 4. KÖFTE: Üstte 3 buhar, beyaz tabak solunda kızarmış patates dilimleri, sağında 4 yuvarlak ızgara köfte
  kofte: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Buhar */}
      <path
        d="M25 18c-1.2-2.2 1.2-4 0-6.2M32 16.5c-1.2-2.4 1.2-4.2 0-6.6M39 18c-1.2-2.2 1.2-4 0-6.2"
        fill="none"
        stroke="#C5B6AA"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {renderWhitePlate(40, 14, 26)}
      {/* Sol tarafta kızarmış patates dilimleri */}
      <ellipse cx="22" cy="34" rx="5.5" ry="3.8" fill="#F3C55B" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="17" cy="38.5" rx="5.5" ry="3.8" fill="#F6D06F" stroke={INK} strokeWidth="1.9" />
      <ellipse cx="23.5" cy="42" rx="5.5" ry="3.8" fill="#EEB84A" stroke={INK} strokeWidth="1.9" />
      {/* Sağ tarafta 4 adet ızgara köfte */}
      {[
        { cx: 36, cy: 33.5 },
        { cx: 45.5, cy: 36.5 },
        { cx: 34.5, cy: 42 },
        { cx: 43, cy: 43.5 },
      ].map((k, idx) => (
        <g key={idx} transform={`translate(${k.cx} ${k.cy})`}>
          <ellipse cx="0" cy="0" rx="6.6" ry="4.8" fill="#8C4828" stroke={INK} strokeWidth="2.1" />
          <path d="M-3.5 -1.8L2 2.2M0 -2.4L4 1" stroke="#4D210E" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),

  // 5. BALIK: Beyaz oval tabakta gümüş-mavi bütün ızgara balık ve sağ altta 2 sarı limon dilimi
  'balik-yemek': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(38, 14.5, 26.5)}
      {/* Kuyruk yüzgeci */}
      <path
        d="M44 35l9.5-7.5-2.2 7.5 2.2 7.5z"
        fill="#95A7B3"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Üst ve alt yüzgeç */}
      <path d="M27 25l6-4.5 3 4.5z" fill="#95A7B3" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Bütün gümüş-gri balık gövdesi */}
      <path
        d="M10 35c5.5-9.5 22-11.5 35.5-0.5C32 45.5 15.5 44 10 35z"
        fill="#B6C6D0"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M21 28.8v12.2" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M27 29.8L25 40M32.5 30L30.8 40M38 31l-1.4 8" stroke="#6E8290" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16.2" cy="33.5" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <circle cx="16.2" cy="33.5" r="1" fill={INK} />
      {/* İki limon dilimi */}
      <path d="M35 45a6.5 6.5 0 0 0 12.5 0z" fill="#FAD53E" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M43 41.5a5.8 5.8 0 0 0 11 0z" fill="#FCE05B" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),

  // 6. TAVUK: Yeşil marul yatağı üzerinde bütün kızarmış tavuk, kırmızı domates süsü ve beyaz but kemik uçları
  'tavuk-yemek': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(42, 13.5, 26.5)}
      {/* Kıvırcık yeşil marul yatağı */}
      <path
        d="M11 40c-2-3 2-6 5.5-5 2.5-3 7-3 9 0 3.5-2 7.5-2 10 0 3.5-2 8-2 10 0 4-1 7 2 5 5-3 5-36 5-39.5 0z"
        fill="#66BA42"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Küçük kırmızı domates süsleri */}
      <circle cx="17" cy="43" r="3" fill="#E43D2C" stroke={INK} strokeWidth="1.5" />
      <circle cx="47" cy="43" r="3" fill="#E43D2C" stroke={INK} strokeWidth="1.5" />
      {/* Sağdaki tavuk kemik ucu */}
      <path
        d="M44 25l6.5-4.8a2.6 2.6 0 1 1 2.2 4.3 2.6 2.6 0 1 1-3.4 3.5L43 30z"
        fill="#FFF8EC"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Bütün kızarmış tavuk gövdesi */}
      <path
        d="M14.5 34c-1.5-8.5 7-15.5 17-15.5s17.5 6.5 16.5 14.5c-.8 6.5-7 9-16.5 9-9.5 0-15.8-2.2-17-8z"
        fill="#D67C2B"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Kızarmış ön but */}
      <path
        d="M27 33.5c3.5-4 11-5 15.5-2 3.2 2.2 2.2 6.8-3 8-4.5 1-11.2 1-13.5-2.2"
        fill="#E5933E"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M21 25.5c4-2.5 10-3 14.5-1.2" fill="none" stroke="#F8BE74" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),

  // 7. PİZZA: Üst sağından tek üçgen dilimi ayrılmış yuvarlak bütün pizza
  pizza: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Ana yuvarlak pizza (üst-sağ dilimi kesilmiş) */}
      <path
        d="M32 34L32 10A24 24 0 1 0 53 45z"
        fill="#DFA150"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 34L32 14A20 20 0 1 0 49.5 43z"
        fill="#FAD046"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Ayrılan dilim sağ üstte */}
      <g transform="translate(5 -4)">
        <path
          d="M32 32L32 12A22 22 0 0 1 51 22z"
          fill="#DFA150"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 32L32 15.5A18.5 18.5 0 0 1 48 23.8z"
          fill="#FAD046"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="38" cy="23" r="2.6" fill="#D93628" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Pizza üzerindeki sucuk, zeytin ve yeşil biber */}
      <circle cx="23" cy="23" r="3.4" fill="#D93628" stroke={INK} strokeWidth="1.6" />
      <circle cx="17" cy="36" r="3.4" fill="#D93628" stroke={INK} strokeWidth="1.6" />
      <circle cx="29" cy="48" r="3.4" fill="#D93628" stroke={INK} strokeWidth="1.6" />
      <circle cx="42" cy="43" r="3.2" fill="#D93628" stroke={INK} strokeWidth="1.6" />
      <circle cx="26" cy="34" r="2" fill="none" stroke={INK} strokeWidth="1.9" />
      <circle cx="37" cy="49" r="1.9" fill="none" stroke={INK} strokeWidth="1.9" />
      <path d="M18 28c1.5-1.5 3.5-1 4 .8M35 39l3 2" fill="none" stroke="#53AD3A" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  ),

  // 8. PİDE: Çapraz yerleştirilmiş iki ucu sivri kayık Türk pidesi
  pide: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <g transform="rotate(-26 32 32)">
        <path
          d="M4 32c7.5-11.5 19.5-14 28-14s20.5 2.5 28 14c-7.5 11.5-19.5 14-28 14S11.5 43.5 4 32z"
          fill="#E5A248"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M11 32c5.5-7 13.5-8.8 21-8.8s15.5 1.8 21 8.8c-5.5 7-13.5 8.8-21 8.8S16.5 39 11 32z"
          fill="#E5AE44"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Kıymalı/peynirli & kırmızı-yeşil biberli harç dokusu */}
        <ellipse cx="22" cy="32" rx="4.2" ry="2.6" fill="#FAD55B" />
        <ellipse cx="37" cy="31" rx="4.8" ry="2.8" fill="#FAD55B" />
        <circle cx="17" cy="32.5" r="2" fill="#C44428" stroke={INK} strokeWidth="1.1" />
        <circle cx="29" cy="29.5" r="2.1" fill="#C44428" stroke={INK} strokeWidth="1.1" />
        <circle cx="44" cy="33" r="2" fill="#C44428" stroke={INK} strokeWidth="1.1" />
        <circle cx="27" cy="35" r="1.9" fill="#5DB442" stroke={INK} strokeWidth="1.1" />
        <circle cx="39" cy="34.5" r="1.9" fill="#5DB442" stroke={INK} strokeWidth="1.1" />
      </g>
    </svg>
  ),

  // 9. BÖREK: Beyaz tabak üzerinde 3 adet dikdörtgen katlı altın tepsi/su böreği dilimi
  borek: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(41, 13.5, 26)}
      {/* Alt sol dilim */}
      <g transform="translate(21 36) rotate(-14)">
        <rect x="-10" y="-5" width="20" height="10" rx="2" fill="#F0B14E" stroke={INK} strokeWidth="2.2" />
        <path d="M-9 2h18" stroke="#D17E24" strokeWidth="2" />
        <path d="M-6 -3l4 3M1 -3l4 3" stroke="#C8751C" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Alt sağ dilim */}
      <g transform="translate(42 37) rotate(12)">
        <rect x="-9.5" y="-5" width="19" height="10" rx="2" fill="#E8A23E" stroke={INK} strokeWidth="2.2" />
        <path d="M-8.5 2h17" stroke="#C8751C" strokeWidth="2" />
        <path d="M-5 -3l4 3M2 -3l3.5 3" stroke="#B66816" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Üst ortadaki dilim */}
      <g transform="translate(32 27) rotate(-8)">
        <rect x="-10.5" y="-5.5" width="21" height="11" rx="2.2" fill="#F5BC58" stroke={INK} strokeWidth="2.3" />
        <path d="M-9.5 1.8h19" stroke="#FFF4CF" strokeWidth="2.2" />
        <path d="M-6 -3l4 2.5M1 -3l4 2.5" stroke="#C8751C" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  ),

  // 10. TOST: Yan yana dik iki üçgen tost ve ortalarından uzayan erimiş kaşar peyniri
  tost: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Sağdaki üçgen tost dilimi */}
      <g transform="translate(15 0)">
        <path
          d="M18 16h25L24 44z"
          fill="#E5A248"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M23 22l12 2M21 28l9 2" stroke="#9B5620" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M22 42l21-24-4-2-17 20z" fill="#FAD246" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* Soldaki üçgen tost dilimi */}
      <g transform="translate(-5 3)">
        <path
          d="M11 20h26L15 47z"
          fill="#F0B75E"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="M16 26l12 2M15 32l9 2" stroke="#9B5620" strokeWidth="2.2" strokeLinecap="round" />
        {/* Taşan erimiş kaşar uzantısı */}
        <path
          d="M15 44c4-2 8 2 11 4.5s6-4 11-9l4-4-23-5z"
          fill="#FAD246"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      {/* İki dilim arası erimiş peynir köprüsü */}
      <path
        d="M32 39c3 2.2 6.5 2 9.5-.5"
        fill="none"
        stroke="#FAD246"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  ),

  // 11. SANDVİÇ: Uzun yatay sandviç ekmeği, içi marul, domates, kaşar ve köfte katmanlı
  sandvic: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Alt ekmek */}
      <path
        d="M9 40c0 6 5 10 23 10s23-4 23-10H9z"
        fill="#E09D46"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Domates ve peynir */}
      <rect x="10" y="34.5" width="44" height="5" rx="2.2" fill="#E33E2D" stroke={INK} strokeWidth="1.9" />
      <path
        d="M9 33.5l11 6 12-6 12 6 11-6"
        fill="#FCE043"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Yeşil kıvırcık marul */}
      <path
        d="M8 29c3-2.8 7-2.8 10 0s7 2.8 10 0 7-2.8 10 0 7 2.8 10 0 6-2 7 0v4.5H8V29z"
        fill="#66BC43"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Çizgili uzun üst sandviç ekmeği */}
      <path
        d="M8 27.5C8 17 17 13 32 13s24 4 24 14.5H8z"
        fill="#EDA952"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M21 15.5l4 5.5M32 14l4 6M43 15.5l3 5"
        stroke="#B87124"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  ),

  // 12. MENEMEN: Siyah tava içinde turuncu-kırmızı yumurtalı domates harcı ve yeşil yaprak/saplı tava
  menemen: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Tava sapı sağ üste uzanıyor */}
      <path d="M44 26l14-11" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M44 26l14-11" stroke="#4D5259" strokeWidth="3.5" strokeLinecap="round" />
      {/* Koyu tava gövdesi */}
      <path
        d="M8 35c0 11 8.5 18 22 18s22-7 22-18H8z"
        fill="#4A4E54"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="30" cy="34" rx="22" ry="12" fill="#5E636B" stroke={INK} strokeWidth="2.4" />
      {/* Menemen harcı */}
      <ellipse cx="30" cy="34.2" rx="18.5" ry="9.4" fill="#F29C2E" stroke={INK} strokeWidth="1.9" />
      <path d="M16 34c4-4 11-4 14 0 4-3 10-3 13 0-3 3.5-9 4-14 2-5 2-10 1.5-13-2z" fill="#FAD968" />
      <circle cx="21" cy="33" r="3" fill="#DF3D2C" stroke={INK} strokeWidth="1.3" />
      <circle cx="37" cy="36" r="2.8" fill="#DF3D2C" stroke={INK} strokeWidth="1.3" />
      <circle cx="31" cy="29.5" r="2.4" fill="#DF3D2C" stroke={INK} strokeWidth="1.3" />
      <ellipse cx="30" cy="34.5" rx="3.8" ry="2.1" fill="#63BA42" stroke={INK} strokeWidth="1.3" />
    </svg>
  ),

  // 13. HAŞLANMIŞ YUMURTA: Biri bütün, biri ortadan kesik sarı göbekli 2 beyaz haşlanmış yumurta
  'haslanmis-yumurta': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Bütün beyaz yumurta (sol) */}
      <ellipse
        cx="22"
        cy="34"
        rx="11"
        ry="15.5"
        transform="rotate(-8 22 34)"
        fill="#FFFDF8"
        stroke={INK}
        strokeWidth="2.4"
      />
      <ellipse cx="18.5" cy="26" rx="3" ry="5" transform="rotate(-12 18.5 26)" fill="#FFFFFF" opacity="0.8" />
      {/* Kesik yarı haşlanmış yumurta (sağ) */}
      <g transform="rotate(8 42 35)">
        <ellipse cx="42" cy="35" rx="11.5" ry="16" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="42" cy="37" rx="6.8" ry="7.4" fill="#FBB924" stroke={INK} strokeWidth="1.9" />
        <circle cx="40" cy="34.5" r="1.8" fill="#FFE78C" />
      </g>
    </svg>
  ),

  // 14. MANTI: Beyaz tabakta dizili mantı bohçaları, üstte beyaz yoğurt + kırmızı sos + nane
  manti: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(41, 13.5, 26)}
      {/* Dış çember mantı taneleri */}
      {[
        { cx: 18, cy: 38 },
        { cx: 24, cy: 42 },
        { cx: 32, cy: 43 },
        { cx: 40, cy: 42 },
        { cx: 46, cy: 38 },
        { cx: 21, cy: 33 },
        { cx: 43, cy: 33 },
      ].map((m, idx) => (
        <path
          key={idx}
          d="M-4.6 1c0-2.8 1.8-4.8 4.6-4.8s4.6 2 4.6 4.8c0 2.2-2 3.2-4.6 3.2S-4.6 3.2-4.6 1z"
          transform={`translate(${m.cx} ${m.cy})`}
          fill="#F5DA9D"
          stroke={INK}
          strokeWidth="1.7"
        />
      ))}
      {/* Üstte beyaz yoğurt örtüsü */}
      <path
        d="M21 33c2-5.5 20-5.5 22 0 1 3-3.5 6.2-11 6.2s-12-3.2-11-6.2z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.9"
      />
      {/* Ortada kırmızı salçalı tereyağı sosu */}
      <path
        d="M25.5 31c1.8-3 11.2-3 13 0 1 2.2-2.5 4.2-6.5 4.2s-7.5-2-6.5-4.2z"
        fill="#DD3B2A"
        stroke={INK}
        strokeWidth="1.5"
      />
      <circle cx="31.5" cy="30.5" r="1.4" fill="#5EB440" />
    </svg>
  ),

  // 15. PATATES KIZARTMASI: Beyaz tabakta altın rengi kızarmış patates çubukları
  'patates-kizartmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(43, 12.8, 25)}
      {[
        { x: 14, y: 31, r: -18, w: 22 },
        { x: 24, y: 27, r: -8, w: 24 },
        { x: 20, y: 36, r: 12, w: 25 },
        { x: 30, y: 33, r: -14, w: 23 },
        { x: 17, y: 40, r: 4, w: 26 },
        { x: 27, y: 39, r: 16, w: 22 },
      ].map((f, i) => (
        <rect
          key={i}
          x={f.x}
          y={f.y}
          width={f.w}
          height="5.2"
          rx="1.6"
          transform={`rotate(${f.r} ${f.x + f.w / 2} ${f.y + 2.6})`}
          fill="#FAD03A"
          stroke={INK}
          strokeWidth="1.9"
        />
      ))}
    </svg>
  ),

  // 16. KURU FASULYE: Toprak kahverengi kase içinde turuncu salçalı sos ve beyaz kuru fasulye taneleri + yaprak
  'kuru-fasulye': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Kahverengi güveç kase */}
      <path
        d="M8 31c0 14 9 23 24 23s24-9 24-23H8z"
        fill="#9E5236"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="31" rx="24" ry="9.5" fill="#B56547" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="32" cy="31.5" rx="20" ry="7.4" fill="#DC5528" stroke={INK} strokeWidth="1.8" />
      {/* Böbrek şekilli fasulye taneleri */}
      {[
        { cx: 20, cy: 31, rot: -18 },
        { cx: 28, cy: 28.5, rot: 14 },
        { cx: 37, cy: 28.8, rot: -12 },
        { cx: 44, cy: 31.5, rot: 22 },
        { cx: 24, cy: 35, rot: 15 },
        { cx: 33, cy: 35.5, rot: -10 },
        { cx: 41, cy: 34.8, rot: 10 },
      ].map((b, i) => (
        <path
          key={i}
          d="M-4 -1.2c1.2-2 6.5-2 7.8 0 1.2 1.8-.2 4-2.1 3.6-1.4-.2-1.8-.8-3.4 0-1.8.8-3.3-1.8-2.3-3.6z"
          transform={`translate(${b.cx} ${b.cy}) rotate(${b.rot})`}
          fill="#FAD8AF"
          stroke={INK}
          strokeWidth="1.6"
        />
      ))}
      <path d="M28 30.8c1.5-2.6 6.5-2.6 8 0-1.8 2-6.2 2-8 0z" fill="#62B741" stroke={INK} strokeWidth="1.4" />
    </svg>
  ),

  // 17. NOHUT: Beyaz derin kase içinde açık sarı sos ve yuvarlak nohut taneleri + yeşil yaprak
  nohut: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path
        d="M9 31c0 14 9 23 23 23s23-9 23-23H9z"
        fill="#FFFDF8"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="31" rx="23" ry="9.4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="32" cy="31.5" rx="19.5" ry="7.3" fill="#E3974F" stroke={INK} strokeWidth="1.8" />
      {[
        [19, 31],
        [26, 28.5],
        [33, 28],
        [40, 29],
        [45, 31.5],
        [23, 35],
        [30, 35],
        [37, 34.5],
        [43, 34],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="3.2"
          fill="#F2C87B"
          stroke={INK}
          strokeWidth="1.5"
        />
      ))}
      <path d="M28.5 31c1.4-2.5 5.6-2.5 7 0-1.6 1.8-5.4 1.8-7 0z" fill="#63B842" stroke={INK} strokeWidth="1.4" />
    </svg>
  ),

  // 18. BİBER DOLMASI: Beyaz tabakta kırmızı domates şapkalı 4 yeşil dolmalık biber
  'biber-dolmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(43, 13, 26)}
      {[
        { x: 25, y: 29 },
        { x: 39, y: 29 },
        { x: 29, y: 39 },
        { x: 42, y: 38 },
      ].map((d, i) => (
        <g key={i} transform={`translate(${d.x} ${d.y})`}>
          <path
            d="M-7.5 -4c0-1.8 3.5-2.6 7.5-2.6s7.5.8 7.5 2.6L6.2 8.5c-.4 2.8-3.2 3.5-6.2 3.5s-5.8-.7-6.2-3.5L-7.5 -4z"
            fill="#6EB23D"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="0" cy="-5" rx="6.2" ry="2.6" fill="#FFF8E2" stroke={INK} strokeWidth="1.6" />
          <path
            d="M-5.5 -7.5c1.5-3.2 9.5-3.2 11 0z"
            fill="#E03B2C"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  ),

  // 19. YAPRAK SARMASI: Beyaz tabakta üst üste piramit dizilmiş zeytin yeşili yaprak sarmalar
  'yaprak-sarmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(41, 13.5, 26)}
      {[
        { cx: 24, cy: 40, r: -18 },
        { cx: 34, cy: 41, r: -14 },
        { cx: 43, cy: 39.5, r: -10 },
        { cx: 28, cy: 34, r: -16 },
        { cx: 38, cy: 33.5, r: -14 },
        { cx: 33, cy: 27.5, r: -15 },
      ].map((s, i) => (
        <g key={i} transform={`translate(${s.cx} ${s.cy}) rotate(${s.r})`}>
          <rect x="-9" y="-3.6" width="18" height="7.2" rx="3.4" fill="#638F34" stroke={INK} strokeWidth="1.9" />
          <path d="M-4 -3l4 6M2.5 -3l3.5 6" stroke="#3F611D" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),

  // 20. BEZELYE YEMEĞİ: Beyaz sığ tabak/kasede sarı sos içinde yeşil bezelyeler, turuncu havuç ve beyaz patates küpleri
  'bezelye-yemegi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWhitePlate(40, 14, 26)}
      <ellipse cx="32" cy="39.5" rx="19.5" ry="9.5" fill="#DFAA4D" stroke={INK} strokeWidth="1.8" />
      <rect x="20" y="36" width="5" height="5" rx="1.2" fill="#FFF7DC" stroke={INK} strokeWidth="1.5" />
      <rect x="35" y="38" width="5" height="5" rx="1.2" fill="#FFF7DC" stroke={INK} strokeWidth="1.5" />
      <rect x="29" y="34" width="4.6" height="4.6" rx="1.1" fill="#F07B22" stroke={INK} strokeWidth="1.5" />
      <circle cx="42" cy="36" r="2.6" fill="#F07B22" stroke={INK} strokeWidth="1.4" />
      <circle cx="24" cy="43" r="2.6" fill="#F07B22" stroke={INK} strokeWidth="1.4" />
      {[
        [18, 41],
        [27, 40],
        [33, 44],
        [39, 43],
        [36, 35],
        [24, 34],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.7" fill="#64BA40" stroke={INK} strokeWidth="1.5" />
      ))}
    </svg>
  ),

  // 21. HAMBURGER: Susamlı üst ekmek, yeşil marul, domates, üçgen sarı peynir, köfte ve alt ekmek
  hamburger: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <path
        d="M11 45h42c0 6-4 9-10 9H21c-6 0-10-3-10-9z"
        fill="#E59E44"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="9" y="37" width="46" height="8.5" rx="4" fill="#823F1F" stroke={INK} strokeWidth="2.4" />
      <path
        d="M11 35l10.5 7.5L32 35l10.5 7.5L53 35z"
        fill="#FAD038"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="12" y="31" width="40" height="4.4" rx="2" fill="#E63C2B" stroke={INK} strokeWidth="1.9" />
      <path
        d="M9 27c3-2.8 7-2.8 10 0s7 2.8 10 0 7-2.8 10 0 7 2.8 10 0 5-2 6 0v4.2H9V27z"
        fill="#62BC42"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M10 25c0-10 9.5-15.5 22-15.5S54 15 54 25H10z"
        fill="#EEA84F"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <g fill="#FFF5D6">
        <ellipse cx="22" cy="17.5" rx="2.1" ry="1.1" transform="rotate(-15 22 17.5)" />
        <ellipse cx="32" cy="14.5" rx="2.1" ry="1.1" />
        <ellipse cx="42" cy="17.5" rx="2.1" ry="1.1" transform="rotate(15 42 17.5)" />
        <ellipse cx="27" cy="21" rx="1.9" ry="1" transform="rotate(10 27 21)" />
        <ellipse cx="37" cy="21" rx="1.9" ry="1" transform="rotate(-10 37 21)" />
      </g>
    </svg>
  ),
};
