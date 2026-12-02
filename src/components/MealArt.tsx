import type { SVGProps } from 'react';

type ArtProps = SVGProps<SVGSVGElement>;

const INK = '#1E1D1A';

function renderRoundPlate(rim = '#DCE3EC') {
  return (
    <g>
      <ellipse
        cx="32"
        cy="39"
        rx="26"
        ry="15"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.5"
      />
      <ellipse
        cx="32"
        cy="38.5"
        rx="20.5"
        ry="10.8"
        fill="#F4F6F9"
        stroke={rim}
        strokeWidth="1.8"
      />
    </g>
  );
}

function renderWarmBowl(broth: string, band = '#E96F3A') {
  return (
    <g>
      <path
        d="M8 31c0 14 9 23 24 23s24-9 24-23H8z"
        fill="#FFFDF8"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 39.5c5.5 3.6 12.8 5.2 20.5 5.2s15-1.6 20.5-5.2"
        fill="none"
        stroke={band}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="32"
        cy="31"
        rx="24"
        ry="9.5"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.5"
      />
      <ellipse
        cx="32"
        cy="31.4"
        rx="20.2"
        ry="7.3"
        fill={broth}
        stroke={INK}
        strokeWidth="1.7"
      />
    </g>
  );
}

/** Oyna Yemekler bölümü için belirgin hatlı, anlaşılır 21 yemek SVG çizimi. */
export const MEAL_ART: Record<string, (props: ArtProps) => React.ReactElement> = {
  corba: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Sıcak buhar çizgileri */}
      <path
        d="M23 19c-2-3 2-5 0-8M32 17c-2-3 2-6 0-9M41 19c-2-3 2-5 0-8"
        stroke="#B8C2CC"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Çorba kaşığı */}
      <path
        d="M42 29l12-12"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M42 29l12-12"
        stroke="#D4DCE5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {renderWarmBowl('#EE642E', '#EA7B41')}
      {/* Koyu mercimek/domates çorbası kremalı girdabı ve nane */}
      <path
        d="M20 31.5c4-3 18-3 22 .5-4 2.5-14 2.5-17-.2"
        fill="none"
        stroke="#FFE09C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="30.8" rx="3.8" ry="2" fill="#4BA83E" stroke={INK} strokeWidth="1.4" />
      <circle cx="24" cy="33.5" r="1.7" fill="#FFF0C4" />
    </svg>
  ),

  makarna: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE8')}
      {/* Kıvrımlı spagetti tepesi */}
      <path
        d="M14 39c0-9 8-15 18-15s18 6 18 15c-5 4.5-31 4.5-36 0z"
        fill="#F8C846"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M17 36c6-6 24-6 30 0M19 39.5c7-4.5 19-4.5 26 0M22 31.5c5-4 15-4 20 0"
        fill="none"
        stroke="#CE8E18"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Kırmızı domates sosu */}
      <path
        d="M22 28.5c2-4 18-4 20 0 1 3-3 5.5-10 5.5s-11-2.5-10-5.5z"
        fill="#E03E2D"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="28" r="3.4" fill="#944726" stroke={INK} strokeWidth="1.6" />
      <circle cx="36.5" cy="29" r="3" fill="#944726" stroke={INK} strokeWidth="1.6" />
      <path d="M32 23.5c2-1.8 4.8-1 5 1-2.2 1.4-4 .8-5-1z" fill="#52AD3E" stroke={INK} strokeWidth="1.3" />
      {/* Sağdaki çatal */}
      <path
        d="M44 26l11-12"
        stroke={INK}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M44 26l11-12"
        stroke="#D2DAE3"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  ),

  pilav: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7E0E8')}
      {/* Kalıp kubbe pirinç pilavı */}
      <path
        d="M15 39c0-11 7.5-19.5 17-19.5S49 28 49 39c-5 4.2-29 4.2-34 0z"
        fill="#FFFDF6"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Şehriye taneleri ve pirinç dokusu */}
      <g fill="#D9982E" stroke={INK} strokeWidth="0.9">
        <ellipse cx="25" cy="29" rx="2.1" ry="1.1" transform="rotate(-24 25 29)" />
        <ellipse cx="38" cy="30" rx="2.1" ry="1.1" transform="rotate(28 38 30)" />
        <ellipse cx="31" cy="35" rx="2.2" ry="1.1" transform="rotate(-10 31 35)" />
        <ellipse cx="22" cy="37" rx="2" ry="1" transform="rotate(18 22 37)" />
        <ellipse cx="42" cy="36.5" rx="2" ry="1" transform="rotate(-20 42 36.5)" />
      </g>
      <g stroke="#DDD4BE" strokeWidth="1.6" strokeLinecap="round">
        <path d="M29 26h3M34 25l2 1M26 33l3 1M36 33.5h3M27 38.5h4" />
      </g>
      {/* Üstte tereyağı & maydanoz süsü */}
      <path
        d="M32 20c-3.5-3.2-2-6.5 1-5 2-2.2 5 .2 3.5 3 2.5.8 1.5 4-1.5 3.5"
        fill="#5EB846"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),

  kofte: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Kıvırcık marul */}
      <path
        d="M12 36c-2-3 2-7 6-6 2-3 7-3 9 0 3 2 2 8-3 9-5 1-10 0-12-3z"
        fill="#66BC44"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Domates dilimi */}
      <circle cx="45" cy="35" r="7" fill="#E63D2E" stroke={INK} strokeWidth="2.1" />
      <circle cx="45" cy="35" r="4.4" fill="#F2725C" />
      {/* 4 adet ızgara köfte */}
      {[
        { cx: 25, cy: 32, r: -16 },
        { cx: 38, cy: 31.5, r: 14 },
        { cx: 24, cy: 40.5, r: 10 },
        { cx: 37.5, cy: 40.5, r: -12 },
      ].map((k, idx) => (
        <g key={idx} transform={`translate(${k.cx} ${k.cy}) rotate(${k.r})`}>
          <ellipse cx="0" cy="0" rx="8" ry="5.2" fill="#8C4828" stroke={INK} strokeWidth="2.2" />
          <path d="M-4 -2.2L-1 2.2M1 -2.5L4 2.2" stroke="#47200F" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),

  'balik-yemek': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Kızarmış bütün balık gövdesi */}
      <path
        d="M46 37l9-6.5v13L46 37z"
        fill="#D98332"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M11 36.5c5.5-8.5 23-10.5 36.5-1-13.5 9.5-31 7.5-36.5-1z"
        fill="#EB9F4B"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M22 31v11" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 32l-2.5 9.5M34 32.5L31.5 41M39.5 33.5L38 40" stroke="#A65817" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="17" cy="35" r="1.8" fill={INK} />
      {/* Limon dilimi ve maydanoz */}
      <path d="M24 44.5a6.5 6.5 0 0 0 12.5 0z" fill="#FAD73E" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="43" cy="27" r="3" fill="#5CB544" stroke={INK} strokeWidth="1.6" />
    </svg>
  ),

  'tavuk-yemek': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Tavuk budu kemiği */}
      <path
        d="M40 34l9.5-5.5a3 3 0 1 1 2.6 4.8 3 3 0 1 1-4 4.2L41 39z"
        fill="#FFF8EA"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Kızarmış dolgun but eti */}
      <path
        d="M14 39.5c-2.5-5.5 2.5-12.5 11.5-14 8-1.3 16 2.5 18 8 1.5 4-1.5 8.5-9.5 9.8-8.5 1.3-17.5 1.7-20-3.8z"
        fill="#DF7B28"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 33c3.5-3.2 10.5-4 15.5-1.8"
        fill="none"
        stroke="#FBB963"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="39" r="1.4" fill="#9E4812" />
      <circle cx="31" cy="38" r="1.3" fill="#9E4812" />
    </svg>
  ),

  pizza: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Kenar hamur kabuğu */}
      <path
        d="M10 17c14-7 30-7 44 0l-3.5 7c-11-5-26-5-37 0z"
        fill="#D98B3A"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Peynirli üçgen dilim */}
      <path
        d="M13.5 24c11-5 26-5 37 0L32 56z"
        fill="#F9CA41"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Sucuk/pepperoni dilimleri ve biber */}
      <circle cx="25" cy="29.5" r="4.5" fill="#D93628" stroke={INK} strokeWidth="1.9" />
      <circle cx="38.5" cy="31" r="4.2" fill="#D93628" stroke={INK} strokeWidth="1.9" />
      <circle cx="31.5" cy="42.5" r="4.2" fill="#D93628" stroke={INK} strokeWidth="1.9" />
      <path d="M31.5 26.5c2 1.2 2 3.5 0 4.8" fill="none" stroke="#47A238" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="27" cy="36.5" r="2.2" fill="none" stroke={INK} strokeWidth="2" />
    </svg>
  ),

  pide: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      <g transform="rotate(-24 32 32)">
        {/* İki ucu sivri klasik kayık pide hamuru */}
        <path
          d="M4 32c7-11 20-14 28-14s21 3 28 14c-7 11-20 14-28 14S11 43 4 32z"
          fill="#E0A14A"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* İç harç (kıymalı & kaşarlı) */}
        <path
          d="M11 32c5.5-7 14-9 21-9s15.5 2 21 9c-5.5 7-14 9-21 9s-15.5-2-21-9z"
          fill="#B94B2A"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Kaşar peyniri parçaları ve yeşil biber */}
        <ellipse cx="23" cy="31" rx="5.5" ry="3.2" fill="#FAD04B" />
        <ellipse cx="38" cy="32.5" rx="6" ry="3.4" fill="#FAD04B" />
        <circle cx="30" cy="34" r="2.2" fill="#52AB3B" stroke={INK} strokeWidth="1.2" />
        <circle cx="43" cy="30" r="1.8" fill="#52AB3B" stroke={INK} strokeWidth="1.2" />
      </g>
    </svg>
  ),

  borek: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Alt dilim */}
      <path
        d="M14 40c2-11 10-16 19-16s16 5 17 15c-6 4.5-29 4.5-36 1z"
        fill="#E8A43E"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Çıtır kol böreği kıvrımları & peynirli ön kesit */}
      <path
        d="M18 35c5-6.5 22-6.5 27 0M21 30.5c5-4.2 17-4.2 21 0"
        fill="none"
        stroke="#B66B1A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M20 40.5c4-3.2 20-3.2 24 0"
        fill="none"
        stroke="#FFF6D6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Çörek otu taneleri */}
      <g fill={INK}>
        <ellipse cx="26" cy="27.5" rx="1.4" ry="0.9" transform="rotate(-20 26 27.5)" />
        <ellipse cx="34" cy="26.5" rx="1.4" ry="0.9" transform="rotate(20 34 26.5)" />
        <ellipse cx="30" cy="32" rx="1.4" ry="0.9" transform="rotate(-10 30 32)" />
        <ellipse cx="39" cy="31" rx="1.4" ry="0.9" transform="rotate(15 39 31)" />
      </g>
    </svg>
  ),

  tost: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Arkadaki üçgen tost dilimi */}
      <path
        d="M15 20h35L20 50z"
        fill="#E09E46"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Öndeki kalın erimiş kaşarlı tost üçgeni */}
      <path
        d="M10 14h42L14 51z"
        fill="#F1BE63"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Erimiş kaşar peyniri katmanı */}
      <path
        d="M15 49l5 4.5L51 22l-3.5-4z"
        fill="#FAD039"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Kızarmış ızgara çizgileri */}
      <path
        d="M17 21l14 4M15 28.5l12 3.5M14 36l9 2.6"
        stroke="#8B4A1B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  ),

  sandvic: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Alt ekmek */}
      <path
        d="M10 42h44c0 6-4 9-10 9H20c-6 0-10-3-10-9z"
        fill="#DF9C4A"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Peynir & domates */}
      <rect x="10" y="36" width="44" height="5" rx="2.2" fill="#E63C2B" stroke={INK} strokeWidth="2" />
      <path
        d="M10 35l11 5.5 11-5.5 11 5.5 11-5.5"
        fill="#FCE043"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Kıvırcık yeşil marul */}
      <path
        d="M8 31c3-3 7-3 10 0s7 3 10 0 7-3 10 0 7 3 10 0 6-3 8 0v4H8v-4z"
        fill="#62BA41"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Kubbeli susamlı üst sandviç ekmeği */}
      <path
        d="M9 28c0-9 10-15 23-15s23 6 23 15H9z"
        fill="#EDA952"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g fill="#FFF5D6">
        <ellipse cx="22" cy="20" rx="2" ry="1.1" transform="rotate(-18 22 20)" />
        <ellipse cx="32" cy="18" rx="2" ry="1.1" />
        <ellipse cx="42" cy="20.5" rx="2" ry="1.1" transform="rotate(18 42 20.5)" />
      </g>
    </svg>
  ),

  menemen: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Sahan kulpları */}
      <path
        d="M11 33c-5 0-7 2.5-7 5.5S6 44 11 44M53 33c5 0 7 2.5 7 5.5S58 44 53 44"
        fill="none"
        stroke={INK}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M11 33c-5 0-7 2.5-7 5.5S6 44 11 44M53 33c5 0 7 2.5 7 5.5S58 44 53 44"
        fill="none"
        stroke="#DF9138"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bakır / çelik sahan */}
      <path
        d="M10 34c0 12 8 18 22 18s22-6 22-18H10z"
        fill="#D67C35"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="33" rx="22" ry="11" fill="#F2E4CE" stroke={INK} strokeWidth="2.5" />
      {/* Menemen harcı (domates, yumurta, yeşil biber) */}
      <ellipse cx="32" cy="33" rx="18.8" ry="8.8" fill="#F7A734" stroke={INK} strokeWidth="1.8" />
      <path
        d="M18 33c4-4 12-4 15 0 4-3 10-3 13 0-3 3.5-9 4-14 2-5 2.5-11 2-14-2z"
        fill="#FDE078"
      />
      <circle cx="24" cy="31.5" r="3" fill="#E03B2B" stroke={INK} strokeWidth="1.3" />
      <circle cx="38" cy="34.5" r="2.8" fill="#E03B2B" stroke={INK} strokeWidth="1.3" />
      <circle cx="32" cy="29.5" r="2.5" fill="#E03B2B" stroke={INK} strokeWidth="1.3" />
      <circle cx="29" cy="35" r="2.2" fill="#52AD3A" stroke={INK} strokeWidth="1.3" />
      <circle cx="42" cy="30.5" r="2.2" fill="#52AD3A" stroke={INK} strokeWidth="1.3" />
    </svg>
  ),

  'haslanmis-yumurta': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Sol yarım haşlanmış yumurta */}
      <g transform="rotate(-14 23 35)">
        <ellipse cx="23" cy="35" rx="9" ry="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <circle cx="23" cy="37.5" r="5" fill="#FBB724" stroke={INK} strokeWidth="1.8" />
        <circle cx="21.5" cy="36" r="1.4" fill="#FFE88D" />
      </g>
      {/* Sağ yarım haşlanmış yumurta */}
      <g transform="rotate(14 41 35)">
        <ellipse cx="41" cy="35" rx="9" ry="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <circle cx="41" cy="37.5" r="5" fill="#FBB724" stroke={INK} strokeWidth="1.8" />
        <circle cx="39.5" cy="36" r="1.4" fill="#FFE88D" />
      </g>
    </svg>
  ),

  manti: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWarmBowl('#FFFFFF', '#6DA9D9')}
      {/* Bohça mantı taneleri */}
      {[
        { cx: 22, cy: 31 },
        { cx: 32, cy: 29 },
        { cx: 42, cy: 31 },
        { cx: 27, cy: 34.5 },
        { cx: 37, cy: 34.5 },
      ].map((m, i) => (
        <g key={i} transform={`translate(${m.cx} ${m.cy})`}>
          <path
            d="M-5 1c0-3 2-5 5-5s5 2 5 5c0 2.4-2.2 3.4-5 3.4S-5 3.4-5 1z"
            fill="#F9E0A7"
            stroke={INK}
            strokeWidth="1.7"
          />
          <path d="M-2.2 -1.2L2.2 1.2M2.2 -1.2L-2.2 1.2" stroke="#B8883C" strokeWidth="1.2" />
        </g>
      ))}
      {/* Kırmızı biberli tereyağı sosu & nane */}
      <path
        d="M19 32c5-2 10 2 14 0s8-2 11 1"
        fill="none"
        stroke="#DC3524"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="31.5" cy="30.5" r="1.5" fill="#4BA83E" />
      <circle cx="39" cy="33" r="1.4" fill="#4BA83E" />
    </svg>
  ),

  'patates-kizartmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Altın patates çubukları */}
      {[
        { x: 16, y: 15, r: -10, h: 24 },
        { x: 22, y: 11, r: -5, h: 28 },
        { x: 29, y: 9, r: 0, h: 30 },
        { x: 36, y: 11, r: 6, h: 28 },
        { x: 42, y: 15, r: 12, h: 24 },
      ].map((f, i) => (
        <rect
          key={i}
          x={f.x}
          y={f.y}
          width="6"
          height={f.h}
          rx="1.8"
          transform={`rotate(${f.r} ${f.x + 3} ${f.y + f.h})`}
          fill="#FAD038"
          stroke={INK}
          strokeWidth="2.2"
        />
      ))}
      {/* Kırmızı karton kutu */}
      <path
        d="M13 28c6 4 12 5.5 19 5.5S45 32 51 28l-5 26H18L13 28z"
        fill="#E23629"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="42" r="4.5" fill="#FAD038" stroke={INK} strokeWidth="1.6" />
    </svg>
  ),

  'kuru-fasulye': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWarmBowl('#D64824', '#D95E38')}
      {/* Belirgin böbrek şekilli beyaz kuru fasulye taneleri */}
      {[
        { cx: 22, cy: 31, rot: -20 },
        { cx: 31, cy: 28.5, rot: 12 },
        { cx: 41, cy: 30.5, rot: -15 },
        { cx: 26, cy: 35, rot: 18 },
        { cx: 36.5, cy: 34.5, rot: -10 },
      ].map((b, i) => (
        <path
          key={i}
          d="M-4.6 -1.4c1.2-2.2 7.2-2.2 8.8 0 1.4 2-.2 4.6-2.4 4.2-1.8-.3-2.2-1-3.8 0-2 .9-3.8-2-2.6-4.2z"
          transform={`translate(${b.cx} ${b.cy}) rotate(${b.rot})`}
          fill="#FFF7E4"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="32" cy="32.5" r="1.5" fill="#52AD3E" />
    </svg>
  ),

  nohut: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWarmBowl('#DE6A2C', '#E68A3E')}
      {/* Yuvarlak gagalı altın nohut taneleri */}
      {[
        { cx: 21, cy: 31.5 },
        { cx: 29, cy: 28.5 },
        { cx: 37, cy: 29 },
        { cx: 43, cy: 32 },
        { cx: 25.5, cy: 35 },
        { cx: 34, cy: 34.5 },
      ].map((n, i) => (
        <g key={i} transform={`translate(${n.cx} ${n.cy})`}>
          <path
            d="M-3.4 0c0-2.2 1.7-3.6 3.6-3.6 2 0 3.6 1.5 3.6 3.4 0 1.8-1.5 3-3.1 3.4-.5.1-1 .6-1.4.2-.8-.7-2.7-1.5-2.7-3.4z"
            fill="#F0CA73"
            stroke={INK}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  ),

  'biber-dolmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* İki dik yeşil dolmalık biber */}
      {[
        { x: 24, y: 31 },
        { x: 40, y: 31 },
      ].map((d, i) => (
        <g key={i} transform={`translate(${d.x} ${d.y})`}>
          {/* Yeşil biber gövdesi */}
          <path
            d="M-9 -6c0-2 4-3 9-3s9 1 9 3l-1.5 16c-.5 3.5-4 4.5-7.5 4.5S-7 13.5-7.5 10L-9 -6z"
            fill="#4FA93A"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M-3 -3v15M3 -3v15" stroke="#357A25" strokeWidth="1.6" strokeLinecap="round" />
          {/* Pirinç iç harcı */}
          <ellipse cx="0" cy="-7" rx="7.5" ry="3.2" fill="#FFF9E6" stroke={INK} strokeWidth="1.8" />
          {/* Üst domates şapkası */}
          <path
            d="M-6.5 -10.5c1.5-3.5 11.5-3.5 13 0z"
            fill="#E23A2B"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  ),

  'yaprak-sarmasi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderRoundPlate('#D7DFE7')}
      {/* Asma yaprağına sarılmış kalem sarmalar */}
      {[
        { cx: 28, cy: 29, r: -14 },
        { cx: 36, cy: 28, r: -8 },
        { cx: 24, cy: 36.5, r: -12 },
        { cx: 33, cy: 36.5, r: -10 },
        { cx: 41, cy: 36, r: -6 },
      ].map((s, i) => (
        <g key={i} transform={`translate(${s.cx} ${s.cy}) rotate(${s.r})`}>
          <rect
            x="-10"
            y="-3.8"
            width="20"
            height="7.6"
            rx="3.6"
            fill="#5D8F35"
            stroke={INK}
            strokeWidth="2"
          />
          <path d="M-5 -3.2L0 3.2M2 -3.2L6 3.2" stroke="#365A1A" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Taze limon dilimi */}
      <path
        d="M36 42.5a7 7 0 0 0 13 0z"
        fill="#FAD73B"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  ),

  'bezelye-yemegi': (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {renderWarmBowl('#DB5C2E', '#63B443')}
      {/* Havuç küpleri */}
      <rect x="20" y="29" width="5" height="5" rx="1.2" fill="#F48924" stroke={INK} strokeWidth="1.6" />
      <rect x="38" y="30" width="5" height="5" rx="1.2" fill="#F48924" stroke={INK} strokeWidth="1.6" />
      {/* Patates küpü */}
      <rect x="29" y="27.5" width="5.5" height="5.5" rx="1.4" fill="#F6DD84" stroke={INK} strokeWidth="1.6" />
      {/* Parlak yeşil bezelye taneleri */}
      {[
        [24, 34.5],
        [30.5, 35],
        [36.5, 34],
        [26.5, 29],
        [35, 28],
        [43, 33],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="2.9"
          fill="#67BE41"
          stroke={INK}
          strokeWidth="1.6"
        />
      ))}
    </svg>
  ),

  hamburger: (p) => (
    <svg viewBox="0 0 64 64" {...p}>
      {/* Alt ekmek */}
      <path
        d="M11 45h42c0 6-4 9-10 9H21c-6 0-10-3-10-9z"
        fill="#E39D46"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Köfte eti */}
      <rect
        x="9"
        y="37"
        width="46"
        height="8.5"
        rx="4"
        fill="#7A3C1E"
        stroke={INK}
        strokeWidth="2.5"
      />
      {/* Erimiş kaşar/cheddar */}
      <path
        d="M11 35l10.5 6.5L32 35l10.5 6.5L53 35z"
        fill="#FAD038"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Domates ve kıvırcık marul */}
      <rect x="12" y="31" width="40" height="4.5" rx="2" fill="#E63C2B" stroke={INK} strokeWidth="2" />
      <path
        d="M9 27c3-2.8 7-2.8 10 0s7 2.8 10 0 7-2.8 10 0 7 2.8 10 0 5-2 6 0v4.2H9V27z"
        fill="#62BC42"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Susamlı üst hamburger ekmeği */}
      <path
        d="M10 25c0-10 9.5-15.5 22-15.5S54 15 54 25H10z"
        fill="#ECA74E"
        stroke={INK}
        strokeWidth="2.5"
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
