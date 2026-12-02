import type { Word } from '../../data/words';
import { getPlantHabit, type PlotStage } from '../../data/orchard';
import { OrchardGrowingProduce } from './OrchardGrowingArt';

export type FarmerAction = 'idle' | 'plant' | 'water' | 'harvest';

/** Tarla sahnesinin bütüncül zemini: gökyüzü, uzak tepeler, ufuk çiti, çayır ve yumuşak kıvrımlı traktör yolları. */
export function OrchardTerrain() {
  return (
    <svg
      className="orchard-terrain"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="orchard-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9ddf7" />
          <stop offset="0.65" stopColor="#d8f0fd" />
          <stop offset="1" stopColor="#eef9ff" />
        </linearGradient>
        <linearGradient id="orchard-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8e898" />
          <stop offset="0.4" stopColor="#94d679" />
          <stop offset="1" stopColor="#72bd5a" />
        </linearGradient>
        <linearGradient id="orchard-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6c493" />
          <stop offset="0.5" stopColor="#d8b077" />
          <stop offset="1" stopColor="#c79b5f" />
        </linearGradient>
      </defs>

      {/* Gökyüzü */}
      <rect width="1600" height="1000" fill="url(#orchard-sky)" />

      {/* Güneş */}
      <circle cx="1475" cy="84" r="46" fill="#ffd864" opacity="0.95" />
      <circle cx="1475" cy="84" r="64" fill="#ffe899" opacity="0.35" />

      {/* Uzak tepeler */}
      <path
        d="M0 168 Q 260 120 560 156 T 1120 144 Q 1380 122 1600 158 V 1000 H 0 Z"
        fill="#cdeeb8"
      />

      {/* Ana yeşil tarla zemini (y=215'ten en alta) */}
      <path
        d="M0 220 Q 400 198 800 214 T 1600 212 V 1000 H 0 Z"
        fill="url(#orchard-meadow)"
      />

      {/* Yumuşak çayır gölgeleri (simetrik merkezlenmiş) */}
      <g fill="#84cb6c" opacity="0.42">
        <ellipse cx="420" cy="390" rx="260" ry="60" />
        <ellipse cx="1180" cy="390" rx="260" ry="60" />
        <ellipse cx="440" cy="735" rx="280" ry="64" />
        <ellipse cx="1160" cy="735" rx="280" ry="64" />
      </g>

      {/* Arka plan ağaçları ve küçük tarla kulübesi */}
      <g transform="translate(84 110)">
        <rect x="26" y="64" width="14" height="44" rx="4" fill="#9a6944" />
        <circle cx="33" cy="52" r="34" fill="#68b658" />
        <circle cx="16" cy="58" r="22" fill="#78c766" />
        <circle cx="50" cy="58" r="22" fill="#5aa84c" />
      </g>
      <g transform="translate(310 116) scale(0.9)">
        <rect x="25" y="62" width="13" height="42" rx="4" fill="#9a6944" />
        <circle cx="32" cy="48" r="32" fill="#73c261" />
        <circle cx="15" cy="55" r="20" fill="#82cf6f" />
        <circle cx="48" cy="54" r="21" fill="#61af50" />
      </g>
      <g transform="translate(755 106) scale(0.95)">
        <rect x="26" y="64" width="14" height="44" rx="4" fill="#9a6944" />
        <circle cx="33" cy="50" r="35" fill="#64b254" />
        <circle cx="14" cy="58" r="22" fill="#77c666" />
        <circle cx="52" cy="57" r="22" fill="#55a246" />
      </g>
      <g transform="translate(1110 114) scale(0.88)">
        <rect x="25" y="62" width="13" height="42" rx="4" fill="#9a6944" />
        <circle cx="32" cy="48" r="32" fill="#6ebb5c" />
        <circle cx="16" cy="56" r="21" fill="#80cc6e" />
        <circle cx="48" cy="55" r="20" fill="#5ba84b" />
      </g>
      <g transform="translate(1330 118)">
        <rect x="16" y="42" width="76" height="54" rx="5" fill="#e9d2b0" stroke="#b38458" strokeWidth="4" />
        <path d="M6 46 L54 14 L102 46 Z" fill="#c95b42" stroke="#8f3b28" strokeWidth="4" strokeLinejoin="round" />
        <rect x="42" y="60" width="24" height="36" rx="3" fill="#9c6b45" />
      </g>

      {/* Ufuk boyunca ahşap çit */}
      <g fill="#c99a63" stroke="#9e6d42" strokeWidth="3">
        <rect x="0" y="206" width="1600" height="8" />
        <rect x="0" y="224" width="1600" height="8" />
        {[40, 180, 320, 460, 600, 740, 880, 1020, 1160, 1300, 1440, 1560].map((x) => (
          <rect key={x} x={x} y="192" width="14" height="50" rx="4" />
        ))}
      </g>

      {/* Doğal kıvrımlı bağlantılı traktör yolu ağı (orta, alt ve her iki yan bağlantı yolu aynı doku ve genişlikte) */}
      {/* 1) Yol kenarı yumuşak toprak gölgesi */}
      <g fill="#74b659" opacity="0.45" transform="translate(0 5)">
        <path d="M0 532 Q 400 520 800 532 T 1600 528 V 604 Q 1200 612 800 602 T 0 606 Z" />
        <path d="M10 594 Q 34 594 34 624 V 846 Q 34 876 10 876 H 134 Q 108 876 108 846 V 624 Q 108 594 134 594 Z" />
        <path d="M1466 594 Q 1492 594 1492 624 V 846 Q 1492 876 1466 876 H 1590 Q 1566 876 1566 846 V 624 Q 1566 594 1590 594 Z" />
      </g>
      {/* Orta traktör yolu (bostanların arasından geçer) */}
      <path
        d="M0 530 Q 400 518 800 530 T 1600 526 V 598 Q 1200 606 800 596 T 0 600 Z"
        fill="url(#orchard-road)"
      />
      {/* Sol bağlantı kolu (çiftçinin beklediği ve alt yola indiği yol — orta ve alt yol ile aynı genişlikte) */}
      <path
        d="M10 594 Q 34 594 34 624 V 846 Q 34 876 10 876 H 134 Q 108 876 108 846 V 624 Q 108 594 134 594 Z"
        fill="url(#orchard-road)"
      />
      {/* Sağ bağlantı kolu (sol kol ile simetrik ve bütünleşik) */}
      <path
        d="M1466 594 Q 1492 594 1492 624 V 846 Q 1492 876 1466 876 H 1590 Q 1566 876 1566 846 V 624 Q 1566 594 1590 594 Z"
        fill="url(#orchard-road)"
      />
      {/* Alt traktör yolu */}
      <path
        d="M0 874 Q 400 864 800 874 T 1600 870 V 956 Q 1200 964 800 956 T 0 958 Z"
        fill="url(#orchard-road)"
      />

      {/* Kesiksiz doğal teker izleri ve yol çakılları (tüm üç yolda tutarlı) */}
      <g stroke="#b68750" strokeWidth="4" opacity="0.32" fill="none">
        <path d="M0 552 Q 400 540 800 552 T 1600 548" />
        <path d="M0 578 Q 400 568 800 578 T 1600 574" />
        <path d="M0 902 Q 400 892 800 902 T 1600 898" />
        <path d="M0 928 Q 400 920 800 928 T 1600 924" />
        {/* Sol dikey bağlantı yolu kıvrımlı teker izleri */}
        <path d="M122 578 Q 85 578 85 620 V 858 Q 85 902 122 902" />
        <path d="M22 578 Q 57 578 57 620 V 858 Q 57 902 22 902" />
        {/* Sağ dikey bağlantı yolu kıvrımlı teker izleri */}
        <path d="M1478 578 Q 1515 578 1515 620 V 858 Q 1515 902 1478 902" />
        <path d="M1578 578 Q 1543 578 1543 620 V 858 Q 1543 902 1578 902" />
      </g>
      <g fill="#ba8d56" opacity="0.45">
        <ellipse cx="260" cy="564" rx="7" ry="3.5" />
        <ellipse cx="640" cy="544" rx="6" ry="3" />
        <ellipse cx="1010" cy="586" rx="8" ry="3.5" />
        <ellipse cx="1340" cy="560" rx="6" ry="3" />
        <ellipse cx="440" cy="914" rx="7" ry="3.5" />
        <ellipse cx="920" cy="888" rx="6" ry="3" />
        <ellipse cx="1230" cy="940" rx="8" ry="3.5" />
        <ellipse cx="70" cy="668" rx="5.5" ry="3" />
        <ellipse cx="74" cy="754" rx="6.5" ry="3.5" />
        <ellipse cx="66" cy="828" rx="5" ry="3" />
        <ellipse cx="1526" cy="676" rx="5.5" ry="3" />
        <ellipse cx="1532" cy="778" rx="6" ry="3.5" />
      </g>

      {/* Çim tutamları ve çiçekler */}
      <g stroke="#59a64d" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M170 286v-14M178 286v-18M186 286v-11" />
        <path d="M1414 290v-14M1422 290v-18M1430 290v-11" />
        <path d="M220 854v-14M228 854v-18M1370 854v-14M1378 854v-17" />
      </g>
      <g>
        <circle cx="154" cy="290" r="5" fill="#fff7d6" />
        <circle cx="154" cy="290" r="2.2" fill="#f4b942" />
        <circle cx="1446" cy="294" r="5" fill="#fff7d6" />
        <circle cx="1446" cy="294" r="2.2" fill="#f4b942" />
        <circle cx="1396" cy="848" r="5" fill="#ffd8e4" />
        <circle cx="1396" cy="848" r="2.2" fill="#f4b942" />
      </g>
    </svg>
  );
}

/** Bostanların yanında nöbet tutan neşeli korkuluk. */
export function OrchardScarecrow() {
  return (
    <svg viewBox="0 0 96 124" className="orchard-scarecrow__svg" aria-hidden="true">
      <ellipse cx="48" cy="116" rx="18" ry="5" fill="#4A7A3A" opacity="0.28" />
      {/* Ahşap direk ve çapraz kol sopası */}
      <rect x="44" y="34" width="8" height="82" rx="3" fill="#9D6B43" stroke="#6E4627" strokeWidth="2" />
      <rect x="14" y="54" width="68" height="7" rx="3" fill="#9D6B43" stroke="#6E4627" strokeWidth="2" />
      {/* Kol uçlarından çıkan samanlar */}
      <g stroke="#F2C85B" strokeWidth="3" strokeLinecap="round">
        <path d="M14 57l-7-4M14 59l-8 1M14 61l-6 5" />
        <path d="M82 57l7-4M82 59l8 1M82 61l6 5" />
        <path d="M40 94l-4 9M46 95v10M52 95l2 9M58 94l4 8" />
      </g>
      {/* Yamalı kareli gömlek */}
      <path d="M22 50h52v14H62v30H34V64H22z" fill="#E87A56" stroke="#A64628" strokeWidth="2" strokeLinejoin="round" />
      <rect x="49" y="69" width="10" height="10" rx="2" fill="#5DA9E9" stroke="#2F74B5" strokeWidth="1.4" />
      <line x1="34" y1="70" x2="62" y2="70" stroke="#A64628" strokeWidth="2.5" />
      {/* Çuval bezinden gülen yüz */}
      <circle cx="48" cy="36" r="14" fill="#F2D7A0" stroke="#B68B4C" strokeWidth="2" />
      <circle cx="43" cy="34" r="2.2" fill="#3D3A35" />
      <circle cx="53" cy="34" r="2.2" fill="#3D3A35" />
      <polygon points="48,36 46,40 50,40" fill="#E87A3E" />
      <path d="M42 43c3 3 9 3 12 0" stroke="#6E4627" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Hasır şapka ve üstündeki minik çiçek */}
      <path d="M32 25c3-12 29-12 32 0z" fill="#F4C96B" stroke="#C89332" strokeWidth="1.8" />
      <ellipse cx="48" cy="26" rx="23" ry="5" fill="#F7D57E" stroke="#C89332" strokeWidth="1.8" />
      <circle cx="60" cy="20" r="3.5" fill="#FFF7D6" />
      <circle cx="60" cy="20" r="1.4" fill="#F4A259" />
      {/* Taban çimeni */}
      <g stroke="#59A64D" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M36 116l-3-8M42 117v-10M54 117v-9M60 116l3-8" />
      </g>
    </svg>
  );
}

/** Gökyüzünden ara sıra geçen kanat çırpan kuş SVG'si. */
export function OrchardBird() {
  return (
    <svg viewBox="0 0 48 32" className="orchard-bird__svg" aria-hidden="true">
      <ellipse cx="24" cy="18" rx="11" ry="6.5" fill="#5D7E9E" />
      <circle cx="34" cy="15" r="5" fill="#5D7E9E" />
      <polygon points="39,14 45,16 39,18" fill="#F4B942" />
      <circle cx="35.5" cy="14" r="1.1" fill="#fff" />
      <path d="M13 18l-8-4 2 6z" fill="#466380" />
      <path className="orchard-bird__wing" d="M20 16c-2-10 6-14 10-4z" fill="#7FA4C7" />
    </svg>
  );
}

/** Doğal 4-zamanlı yürüyüş için eklemli bacak ve kuyruk gruplarına sahip tarla köpeği SVG'si (sağa bakar). */
export function OrchardDog() {
  return (
    <svg viewBox="0 0 120 100" className="orchard-critter__svg orchard-critter__svg--dog" aria-hidden="true">
      {/* Uzak taraftaki bacaklar (sağ arka ve sağ ön) */}
      <g className="critter-leg critter-leg--br">
        <rect x="44" y="65" width="7" height="19" rx="3" fill="#9c6330" />
        <rect x="44" y="80" width="7" height="6" rx="3" fill="#59371b" />
      </g>
      <g className="critter-leg critter-leg--fr">
        <rect x="70" y="65" width="7" height="19" rx="3" fill="#9c6330" />
        <rect x="70" y="80" width="7" height="6" rx="3" fill="#59371b" />
      </g>

      {/* Gövde, kuyruk ve baş (köpekte hafif sarkaç salınımı) */}
      <g className="critter-body critter-body--dog">
        <path className="critter-tail critter-tail--dog" d="M29 53c-8-7-11-15-9-23 5 4 9 8 11 14" fill="#b87a3f" />
        <ellipse cx="55" cy="58" rx="26" ry="15.5" fill="#d99a5b" />
        <ellipse cx="52" cy="61" rx="14" ry="8.5" fill="#eab77f" opacity="0.7" />
        <rect x="63" y="46" width="18" height="6" rx="3" fill="#d94f3d" />
        <circle cx="72" cy="52" r="3" fill="#f2c14e" />

        <g className="critter-head critter-head--dog">
          <circle cx="82" cy="44" r="14" fill="#d99a5b" />
          <path className="critter-ear" d="M70 33c-7 2-9 12-4 19 3 4 8 3 8-2 0-6-1-11-4-17z" fill="#b87a3f" />
          <ellipse cx="92" cy="51" rx="10" ry="8" fill="#f0d3b0" />
          <ellipse cx="99" cy="49" rx="4" ry="3" fill="#3b2f2a" />
          <circle cx="85" cy="41" r="2.2" fill="#3b2f2a" />
          <circle cx="83" cy="40" r="0.8" fill="#fff" />
          <path d="M92 57c2 3 5 3 7 0" stroke="#8a5533" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M94 63c2 4 7 4 9 0" stroke="#e8735f" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* Yakın taraftaki bacaklar (sol arka ve sol ön) */}
      <g className="critter-leg critter-leg--bl">
        <rect x="36" y="66" width="7.5" height="20" rx="3" fill="#b87a3f" />
        <rect x="36" y="81" width="7.5" height="6" rx="3" fill="#6b4423" />
      </g>
      <g className="critter-leg critter-leg--fl">
        <rect x="62" y="66" width="7.5" height="20" rx="3" fill="#b87a3f" />
        <rect x="62" y="81" width="7.5" height="6" rx="3" fill="#6b4423" />
      </g>
    </svg>
  );
}

/** Düz ve sessiz adımlı ("direct-register") eklemli yürüyüşe sahip tarla kedisi SVG'si (sağa bakar). */
export function OrchardCat() {
  return (
    <svg viewBox="0 0 120 100" className="orchard-critter__svg orchard-critter__svg--cat" aria-hidden="true">
      {/* Uzak taraftaki bacaklar (sağ arka ve sağ ön) */}
      <g className="critter-leg critter-leg--br">
        <rect x="46" y="66" width="6.5" height="20" rx="3" fill="#ba6b2c" />
        <ellipse cx="49.2" cy="86" rx="4" ry="2.2" fill="#f2e6d5" />
      </g>
      <g className="critter-leg critter-leg--fr">
        <rect x="72" y="66" width="6.5" height="20" rx="3" fill="#ba6b2c" />
        <ellipse cx="75.2" cy="86" rx="4" ry="2.2" fill="#f2e6d5" />
      </g>

      {/* Gövde, denge kuyruğu ve sabit hizalı baş */}
      <g className="critter-body critter-body--cat">
        <path
          className="critter-tail critter-tail--cat"
          d="M34 57c-12-6-16-20-8-27 5-3 9 1 6 6-4 7-1 14 5 18"
          stroke="#e89a54"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="58" cy="59" rx="23.5" ry="13" fill="#f2a663" />
        <path d="M48 48v8M56 47v9M64 48v8" stroke="#c96f2b" strokeWidth="3" strokeLinecap="round" />

        <g className="critter-head critter-head--cat">
          <polygon points="73,37 78,21 87,32" fill="#f2a663" />
          <polygon points="88,33 95,21 98,37" fill="#f2a663" />
          <polygon points="76,34 79,25 84,32" fill="#f7b7c4" />
          <polygon points="90,33 94,25 96,35" fill="#f7b7c4" />
          <circle cx="85" cy="43" r="13.5" fill="#f2a663" />
          <ellipse cx="89" cy="48" rx="7.5" ry="5.5" fill="#fff7eb" />
          <circle cx="82" cy="41" r="2.1" fill="#3b2f2a" />
          <circle cx="92" cy="41" r="2.1" fill="#3b2f2a" />
          <polygon points="87,45 89.5,48 84.5,48" fill="#f08090" />
          <path d="M76 47l-8-1M76 50l-8 2M98 47l8-1M98 50l8 2" stroke="#8a5533" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Yakın taraftaki bacaklar (sol arka ve sol ön) */}
      <g className="critter-leg critter-leg--bl">
        <rect x="38" y="67" width="7" height="20" rx="3.5" fill="#d9833c" />
        <ellipse cx="41.5" cy="87" rx="4.5" ry="2.5" fill="#fff7eb" />
      </g>
      <g className="critter-leg critter-leg--fl">
        <rect x="64" y="67" width="7" height="20" rx="3.5" fill="#d9833c" />
        <ellipse cx="67.5" cy="87" rx="4.5" ry="2.5" fill="#fff7eb" />
      </g>
    </svg>
  );
}

/** Çiftçi karakteri: koşarken bacakları ve kolları hareket eder. */
export function OrchardFarmer({
  action,
  running = false,
  facing = 1,
}: {
  action: FarmerAction;
  running?: boolean;
  facing?: 1 | -1;
}) {
  return (
    <svg
      viewBox="0 0 96 116"
      className={`orchard-farmer__svg ${running ? 'is-running' : ''}`}
      style={{ transform: facing === -1 ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <ellipse cx="48" cy="109" rx="22" ry="5" fill="#4A7A3A" opacity="0.28" />

      <g className="orchard-leg orchard-leg--l">
        <rect x="35" y="82" width="10" height="17" rx="4" fill="#3B74AE" />
        <rect x="33" y="96" width="14" height="8" rx="3.5" fill="#5D4037" />
        <rect x="32" y="101" width="16" height="4.5" rx="2" fill="#3E2723" />
      </g>

      <g className="orchard-leg orchard-leg--r">
        <rect x="51" y="82" width="10" height="17" rx="4" fill="#4A89C8" />
        <rect x="50" y="96" width="14" height="8" rx="3.5" fill="#6D4C41" />
        <rect x="49" y="101" width="16" height="4.5" rx="2" fill="#4E342E" />
      </g>

      <g className="orchard-torso">
        <rect x="30" y="54" width="36" height="22" rx="10" fill="#E57357" />
        <path d="M33 60h30v26c0 3-2 5-5 5H38c-3 0-5-2-5-5V60z" fill="#4A89C8" />
        <rect x="36" y="55" width="6" height="12" rx="2" fill="#4A89C8" />
        <rect x="54" y="55" width="6" height="12" rx="2" fill="#4A89C8" />
        <circle cx="39" cy="65" r="2" fill="#F4D06F" />
        <circle cx="57" cy="65" r="2" fill="#F4D06F" />
        <rect x="40" y="71" width="16" height="10" rx="3" fill="#3B74AE" />

        <g className="orchard-arm orchard-arm--l">
          <path
            d="M31 59c-8 4-11 10-8 16"
            stroke="#E57357"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="23" cy="75" r="4.5" fill="#F9CBA7" />
        </g>

        <g className="orchard-arm orchard-arm--r">
          <path
            d="M65 59c9 3 13 8 11 15"
            stroke="#E57357"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="76" cy="74" r="4.5" fill="#F9CBA7" />
          {action === 'water' ? (
            <g transform="translate(68 62)">
              <rect x="2" y="6" width="16" height="12" rx="3.5" fill="#5DA9E9" stroke="#367BB5" strokeWidth="1.5" />
              <path d="M18 10l7-4v5l-7 3z" fill="#5DA9E9" stroke="#367BB5" strokeWidth="1.2" />
            </g>
          ) : (
            <g transform="translate(70 60)">
              <rect x="4" y="10" width="3.5" height="10" rx="1.5" fill="#8D6E63" />
              <path d="M2 10l4-8 4 8z" fill="#90A4AE" stroke="#546E7A" strokeWidth="1.2" />
            </g>
          )}
        </g>

        <circle cx="48" cy="38" r="16" fill="#F9CBA7" />
        <ellipse cx="38" cy="42" rx="3.2" ry="2" fill="#F29999" opacity="0.65" />
        <ellipse cx="58" cy="42" rx="3.2" ry="2" fill="#F29999" opacity="0.65" />
        <circle cx="42" cy="37" r="2.2" fill="#3D3A35" />
        <circle cx="54" cy="37" r="2.2" fill="#3D3A35" />
        <path d="M43 44c2.5 3 7.5 3 10 0" stroke="#3D3A35" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        <path d="M31 26c2-11 32-11 34 0z" fill="#F4C96B" stroke="#C89332" strokeWidth="1.5" />
        <rect x="32" y="23" width="32" height="4" rx="2" fill="#D96B43" />
        <ellipse cx="48" cy="27" rx="26" ry="5.5" fill="#F7D57E" stroke="#C89332" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Sürüklenebilir Sulama Kabı görseli. */
export function WateringCanSvg({ pouring = false }: { pouring?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 64"
      className={`orchard-tool-svg ${pouring ? 'is-pouring' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M18 28c-9 0-11 16 0 18M24 22c2-11 22-11 24 0"
        stroke="#2F74B5"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="18" y="22" width="32" height="28" rx="7" fill="#5DA9E9" stroke="#2F74B5" strokeWidth="2.4" />
      <ellipse cx="34" cy="24" rx="11" ry="3.2" fill="#A6D7FA" />
      <path d="M49 38L68 23l4 5-20 17z" fill="#5DA9E9" stroke="#2F74B5" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="70" cy="25" rx="4.5" ry="6.5" fill="#90CAF9" stroke="#2F74B5" strokeWidth="2" transform="rotate(-38 70 25)" />
      <path d="M34 31c-3 4-4 6.5-4 8.5a4 4 0 008 0c0-2-1-4.5-4-8.5z" fill="#E3F4FF" />
    </svg>
  );
}

/** Sürüklenebilir Hasat Traktörü aracı ikonu. */
export function TractorToolSvg() {
  return (
    <svg viewBox="0 0 88 64" className="orchard-tool-svg" aria-hidden="true">
      <circle cx="58" cy="11" r="3.5" fill="#E0ECE4" />
      <rect x="55" y="16" width="4.5" height="12" rx="2" fill="#5D564E" />
      <path d="M22 14h24c2 0 4 2 4 4v14H20V18c0-2 1-4 2-4z" fill="#E65C47" stroke="#9C3424" strokeWidth="2.2" />
      <rect x="26" y="18" width="18" height="11" rx="2" fill="#D5F0FF" stroke="#6FA6C9" strokeWidth="1.5" />
      <rect x="46" y="26" width="24" height="17" rx="4" fill="#F06D58" stroke="#9C3424" strokeWidth="2.2" />
      <rect x="18" y="34" width="52" height="11" rx="3" fill="#D94E3A" />
      <circle cx="63" cy="48" r="9.5" fill="#3D3A35" />
      <circle cx="63" cy="48" r="4.5" fill="#F4C96B" />
      <circle cx="29" cy="44" r="14" fill="#3D3A35" />
      <circle cx="29" cy="44" r="7" fill="#F4C96B" />
      <circle cx="29" cy="44" r="2.5" fill="#5D564E" />
    </svg>
  );
}

/**
 * Zeminle birleşik 2.5D perspektifli ahşap çerçeveli toprak bostan yatağı.
 * Her meyve ve sebzeyi kendi gerçek botanik formunda (ağaç, muz ağacı, sırık, kök, yer bitkisi) büyütür.
 */
export function BostanBedArt({
  stage,
  word,
  damp,
  highlight,
}: {
  stage: PlotStage;
  word?: Word;
  damp: boolean;
  highlight: 'none' | 'water' | 'harvest' | 'selected' | 'needsWater' | 'ripe';
}) {
  const habit = getPlantHabit(word?.id);
  const soilTop = damp ? '#6E4223' : '#965F38';
  const soilMid = damp ? '#593319' : '#7E4D2B';
  const ridgeColor = damp ? '#472610' : '#653A1E';
  const frameStroke =
    highlight === 'water'
      ? '#3EA8F4'
      : highlight === 'harvest' || highlight === 'ripe'
        ? '#F6C244'
        : highlight === 'selected'
          ? '#FFF3A1'
          : '#8D5B34';

  const isTreeForm = habit === 'tree' || habit === 'banana';
  const isTrellisOrTall = habit === 'trellis' || habit === 'tall';
  const isRootForm = habit === 'root';

  return (
    <div className="orchard-bed-wrap">
      <svg viewBox="0 0 180 132" className="orchard-bed__svg" aria-hidden="true">
        {/* Zemin gölgesi */}
        <ellipse cx="90" cy="116" rx="82" ry="11" fill="#4B883A" opacity="0.32" />

        {/* 2.5D Bostan Çerçevesi */}
        <path
          d="M24 72 L156 72 L170 108 L10 108 Z"
          fill="#BA8754"
          stroke={frameStroke}
          strokeWidth={highlight === 'none' ? '3' : '4.5'}
          strokeLinejoin="round"
        />
        <path
          d="M10 108 L170 108 L168 120 Q 90 125 12 120 Z"
          fill="#9E6C40"
          stroke="#734926"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="56" y1="110" x2="55" y2="121" stroke="#734926" strokeWidth="2" opacity="0.6" />
        <line x1="124" y1="110" x2="125" y2="121" stroke="#734926" strokeWidth="2" opacity="0.6" />

        <rect x="20" y="65" width="9" height="13" rx="2.5" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="151" y="65" width="9" height="13" rx="2.5" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="8" y="101" width="11" height="20" rx="3" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="161" y="101" width="11" height="20" rx="3" fill="#B5804D" stroke="#734926" strokeWidth="2" />

        {/* Toprak ve karıklar */}
        <path d="M29 76 L151 76 L161 104 L19 104 Z" fill={soilTop} />
        <path d="M22 92 L158 92 L161 104 L19 104 Z" fill={soilMid} opacity="0.7" />
        <path d="M32 83 Q 90 80 148 83" stroke={ridgeColor} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M27 91 Q 90 88 153 91" stroke={ridgeColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d="M23 99 Q 90 96 157 99" stroke={ridgeColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.8" />
        <circle cx="44" cy="87" r="2" fill={ridgeColor} opacity="0.55" />
        <circle cx="136" cy="95" r="2.2" fill={ridgeColor} opacity="0.55" />

        {highlight === 'needsWater' ? (
          <path
            d="M150 81c-3.5 5-5 8-5 10.5a5 5 0 0010 0c0-2.5-1.5-5.5-5-10.5z"
            fill="#72C5F8"
            stroke="#2B7EC0"
            strokeWidth="1.5"
          />
        ) : null}

        {/* Ön çim tutamları */}
        <g stroke="#59A64D" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M22 123l-3-9M27 124l1-11M32 123l4-8" />
          <path d="M84 125l-2-8M90 125v-10M96 125l3-8" />
          <path d="M146 123l-3-8M152 124l1-11M157 123l3-9" />
        </g>

        {/* Aşama 1: Toprağa gömülü tohumlar */}
        {stage === 1 ? (
          <g>
            <ellipse cx="70" cy="88" rx="6" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" transform="rotate(-16 70 88)" />
            <ellipse cx="90" cy="84" rx="6.2" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" />
            <ellipse cx="110" cy="88" rx="6" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" transform="rotate(16 110 88)" />
          </g>
        ) : null}

        {/* 1) MEYVE AĞACI FORMU (elma, portakal, armut, kiraz, şeftali, erik, limon...) */}
        {stage >= 2 && habit === 'tree' ? (
          <g>
            <ellipse cx="90" cy="91" rx={stage === 4 ? 19 : 13} ry="5" fill={ridgeColor} opacity="0.65" />
            {stage === 2 ? (
              <>
                <path d="M90 90V52" stroke="#8C5B34" strokeWidth="5" strokeLinecap="round" />
                <path d="M90 66c-9-8-18-5-15 3 4 4 10 3 15-3z" fill="#7AD268" stroke="#3A863D" strokeWidth="1.5" />
                <path d="M90 58c9-9 18-5 15 3-4 4-10 3-15-3z" fill="#66C255" stroke="#3A863D" strokeWidth="1.5" />
                <circle cx="90" cy="48" r="7" fill="#77CE65" stroke="#3A863D" strokeWidth="1.5" />
              </>
            ) : (
              <>
                {/* Kalın ağaç gövdesi ve dallar */}
                <path d="M84 91 L86 48 L94 48 L96 91 Z" fill="#8C5B34" stroke="#5E3A1E" strokeWidth="1.8" />
                <path d="M88 58 L70 42 M92 56 L110 42" stroke="#8C5B34" strokeWidth="4.5" strokeLinecap="round" />
                {/* Gür yapraklı taç */}
                <circle cx="64" cy="42" r="21" fill="#5CB852" stroke="#357A38" strokeWidth="1.8" />
                <circle cx="116" cy="42" r="21" fill="#5CB852" stroke="#357A38" strokeWidth="1.8" />
                <circle cx="90" cy="27" r="25" fill="#6EC962" stroke="#357A38" strokeWidth="1.8" />
                <circle cx="90" cy="43" r="22" fill="#64C058" />
                {/* Aşama 3'te çiçek tomurcukları */}
                {stage === 3 ? (
                  <g>
                    <circle cx="66" cy="36" r="4.5" fill="#FFF7E6" stroke="#F4A8B8" strokeWidth="1.6" />
                    <circle cx="92" cy="20" r="5" fill="#FFF7E6" stroke="#F4A8B8" strokeWidth="1.6" />
                    <circle cx="112" cy="38" r="4.5" fill="#FFF7E6" stroke="#F4A8B8" strokeWidth="1.6" />
                    <circle cx="80" cy="46" r="4" fill="#FFF7E6" stroke="#F4A8B8" strokeWidth="1.5" />
                  </g>
                ) : null}
              </>
            )}
          </g>
        ) : null}

        {/* 2) MUZ AĞACI FORMU (tropik palmiye yaprakları) */}
        {stage >= 2 && habit === 'banana' ? (
          <g>
            <ellipse cx="90" cy="91" rx="18" ry="5" fill={ridgeColor} opacity="0.6" />
            {stage === 2 ? (
              <>
                <rect x="86" y="54" width="8" height="36" rx="3" fill="#6BB34A" stroke="#3C7A26" strokeWidth="1.5" />
                <path d="M88 56c-18-10-32-2-26 10 8 3 18 0 26-10z" fill="#7AD268" stroke="#3C7A26" strokeWidth="1.5" />
                <path d="M92 56c18-10 32-2 26 10-8 3-18 0-26-10z" fill="#68C456" stroke="#3C7A26" strokeWidth="1.5" />
              </>
            ) : (
              <>
                {/* Kalın muz ağacı gövdesi */}
                <path d="M84 91 L86 44 L94 44 L96 91 Z" fill="#7EA650" stroke="#4F702B" strokeWidth="1.8" />
                <path d="M85 72h10M85 60h10" stroke="#5D8235" strokeWidth="1.6" opacity="0.6" />
                {/* Geniş kavisli muz yaprakları */}
                <path d="M90 44 C64 20 34 26 28 48 C48 44 68 42 90 46 Z" fill="#5CB84B" stroke="#2F7A26" strokeWidth="1.6" />
                <path d="M90 44 C116 20 146 26 152 48 C132 44 112 42 90 46 Z" fill="#69C757" stroke="#2F7A26" strokeWidth="1.6" />
                <path d="M90 42 C68 12 46 10 42 28 C58 28 74 34 90 42 Z" fill="#77D465" stroke="#2F7A26" strokeWidth="1.5" />
                <path d="M90 42 C112 12 134 10 138 28 C122 28 106 34 90 42 Z" fill="#6EC95D" stroke="#2F7A26" strokeWidth="1.5" />
                {stage === 3 ? (
                  <ellipse cx="90" cy="54" rx="5" ry="9" fill="#9E3B52" />
                ) : null}
              </>
            )}
          </g>
        ) : null}

        {/* 3) SIRIK / ASMA FORMU (domates, salatalık, biber, üzüm, bezelye, fasulye...) */}
        {stage >= 2 && habit === 'trellis' ? (
          <g>
            {/* Ahşap sırık çubukları */}
            <rect x="64" y="26" width="5" height="65" rx="2" fill="#A67449" stroke="#6E4627" strokeWidth="1.4" />
            <rect x="111" y="26" width="5" height="65" rx="2" fill="#A67449" stroke="#6E4627" strokeWidth="1.4" />
            <rect x="60" y="40" width="60" height="4.5" rx="2" fill="#B5804D" stroke="#6E4627" strokeWidth="1.2" />
            <rect x="60" y="64" width="60" height="4.5" rx="2" fill="#B5804D" stroke="#6E4627" strokeWidth="1.2" />
            {/* Tırmanan yeşil sarmaşık */}
            <path
              d={
                stage === 2
                  ? 'M68 89 Q 76 72 68 58 M112 89 Q 104 72 112 58'
                  : 'M68 89 Q 84 68 68 48 Q 84 32 94 28 M112 89 Q 96 68 112 48 Q 98 34 86 30'
              }
              stroke="#489E44"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="72" cy="60" r="8" fill="#64C056" stroke="#357A38" strokeWidth="1.3" />
            <circle cx="108" cy="58" r="8" fill="#5CB850" stroke="#357A38" strokeWidth="1.3" />
            {stage >= 3 ? (
              <>
                <circle cx="88" cy="40" r="10" fill="#70CC62" stroke="#357A38" strokeWidth="1.4" />
                <circle cx="68" cy="38" r="8" fill="#63BE54" stroke="#357A38" strokeWidth="1.3" />
                <circle cx="110" cy="38" r="8" fill="#63BE54" stroke="#357A38" strokeWidth="1.3" />
              </>
            ) : null}
            {stage === 3 ? (
              <g>
                <circle cx="75" cy="48" r="3.8" fill="#FFE866" stroke="#D9A826" strokeWidth="1.2" />
                <circle cx="104" cy="46" r="3.8" fill="#FFE866" stroke="#D9A826" strokeWidth="1.2" />
              </g>
            ) : null}
          </g>
        ) : null}

        {/* 4) UZUN GÖVDELİ FORM (mısır, pırasa) */}
        {stage >= 2 && habit === 'tall' ? (
          <g>
            {[68, 112].map((cx) => (
              <g key={cx}>
                <path
                  d={`M${cx} 91 V ${stage === 2 ? 56 : stage === 3 ? 36 : 26}`}
                  stroke="#53A848"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path d={`M${cx} 74c-12-8-22-4-18 5 6 4 12 2 18-5z`} fill="#73CC62" stroke="#357A38" strokeWidth="1.4" />
                <path d={`M${cx} 68c12-8 22-4 18 5-6 4-12 2-18-5z`} fill="#65BE54" stroke="#357A38" strokeWidth="1.4" />
                {stage >= 3 ? (
                  <>
                    <path d={`M${cx} 48c-11-9-20-5-16 4 5 4 11 2 16-4z`} fill="#7DD46C" stroke="#357A38" strokeWidth="1.4" />
                    <path d={`M${cx} 46c11-9 20-5 16 4-5 4-11 2-16-4z`} fill="#6CC65C" stroke="#357A38" strokeWidth="1.4" />
                  </>
                ) : null}
                {stage >= 3 && word?.id === 'misir' ? (
                  <path d={`M${cx} 26l-5-8M${cx} 26v-10M${cx} 26l5-8`} stroke="#E8C254" strokeWidth="2.2" strokeLinecap="round" />
                ) : null}
              </g>
            ))}
          </g>
        ) : null}

        {/* 5) KÖK / TOPRAK ALTI SEBZE FORMU (havuç, patates, soğan, turp, pancar...) */}
        {stage >= 2 && habit === 'root' ? (
          <g>
            {/* Kökün etrafında yükselen toprak öbeği */}
            <ellipse cx="90" cy="90" rx="28" ry="8" fill={ridgeColor} opacity="0.7" />
            {/* Üstte tüylü / yeşil yaprak demeti */}
            <path d="M90 82c-12-20-26-26-22-34 8 2 18 14 22 34z" fill="#5CB852" stroke="#2E7828" strokeWidth="1.5" />
            <path d="M90 82c12-20 26-26 22-34-8 2-18 14-22 34z" fill="#6EC962" stroke="#2E7828" strokeWidth="1.5" />
            <path d="M90 82c-3-24-4-34 0-40 4 6 3 16 0 40z" fill="#7ED670" stroke="#2E7828" strokeWidth="1.5" />
            {stage >= 3 ? (
              <>
                <path d="M90 78c-18-14-34-12-30-2 8 3 18 4 30 2z" fill="#53AE49" stroke="#2E7828" strokeWidth="1.4" />
                <path d="M90 78c18-14 34-12 30-2-8 3-18 4-30 2z" fill="#63BE56" stroke="#2E7828" strokeWidth="1.4" />
              </>
            ) : null}
          </g>
        ) : null}

        {/* 6) YER BİTKİSİ FORMU (çilek, karpuz, kavun, balkabağı, lahana, marul, mantar...) */}
        {stage >= 2 && habit === 'ground' ? (
          <g>
            <ellipse cx="90" cy="91" rx={stage === 4 ? 36 : 22} ry="6.5" fill={ridgeColor} opacity="0.55" />
            {/* Toprağa yayılan sürünen yapraklar */}
            <path d="M88 90c-18-10-36-3-31 9 7 7 21 4 31-9z" fill="#52B547" stroke="#2D7827" strokeWidth="1.6" />
            <path d="M92 90c18-10 36-3 31 9-7 7-21 4-31-9z" fill="#65C958" stroke="#2D7827" strokeWidth="1.6" />
            {stage >= 3 ? (
              <>
                <path d="M86 86c-14-14-28-10-24 1 6 5 16 4 24-1z" fill="#72D165" stroke="#2D7827" strokeWidth="1.5" />
                <path d="M94 86c14-14 28-10 24 1-6 5-16 4-24-1z" fill="#66C458" stroke="#2D7827" strokeWidth="1.5" />
              </>
            ) : null}
            {stage === 3 ? (
              <g>
                <circle cx="72" cy="84" r="4.2" fill="#FFFDF5" stroke="#F4C542" strokeWidth="1.5" />
                <circle cx="72" cy="84" r="1.6" fill="#F4A259" />
                <circle cx="108" cy="84" r="4.2" fill="#FFFDF5" stroke="#F4C542" strokeWidth="1.5" />
                <circle cx="108" cy="84" r="1.6" fill="#F4A259" />
              </g>
            ) : null}
          </g>
        ) : null}
      </svg>

      {/* Aşama 4 olgun ürün görselleri: dalda/sırıkta/toprakta kabuklu ve bütün doğal form */}
      {stage === 4 && word ? (
        isTreeForm ? (
          <div className={`orchard-bed__canopy orchard-bed__canopy--${habit}`}>
            <span className="orchard-canopy-fruit orchard-canopy-fruit--a">
              <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
            </span>
            <span className="orchard-canopy-fruit orchard-canopy-fruit--b">
              <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
            </span>
            {habit === 'tree' ? (
              <span className="orchard-canopy-fruit orchard-canopy-fruit--c">
                <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
              </span>
            ) : null}
          </div>
        ) : isTrellisOrTall ? (
          <div className="orchard-bed__trellis-fruits">
            <span className="orchard-trellis-fruit orchard-trellis-fruit--a">
              <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
            </span>
            <span className="orchard-trellis-fruit orchard-trellis-fruit--b">
              <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
            </span>
          </div>
        ) : isRootForm ? (
          <div className="orchard-bed__produce orchard-bed__produce--root">
            <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
          </div>
        ) : (
          <div className="orchard-bed__produce orchard-bed__produce--ground">
            <OrchardGrowingProduce wordId={word.id} emoji={word.emoji} />
          </div>
        )
      ) : null}
    </div>
  );
}

/**
 * Hasat sırasında bostanların arasındaki yoldan yavaşça gelen römorklu traktör.
 * Ürünler arka ahşap duvar ile ön çıtalar arasına — kasaya — doğal şekilde oturur.
 */
export function OrchardTractor({
  loadedWords,
  rolling,
}: {
  loadedWords: Word[];
  rolling: boolean;
}) {
  return (
    <div className={`orchard-tractor ${rolling ? 'is-rolling' : ''}`} aria-hidden="true">
      {/* 1. Katman: Römork arka duvarı ve traktör gövdesi */}
      <svg viewBox="0 0 210 86" className="orchard-tractor__svg">
        {/* Römork arka ahşap duvarı ve içindeki saman tabanı */}
        <rect x="8" y="22" width="82" height="34" rx="3" fill="#B57B42" stroke="#7A4B20" strokeWidth="2.2" />
        <ellipse cx="49" cy="50" rx="36" ry="7" fill="#E8C66B" />

        {/* Çeki demiri */}
        <line x1="90" y1="58" x2="112" y2="58" stroke="#4D463F" strokeWidth="4" strokeLinecap="round" />

        {/* Traktör kabin ve motor */}
        <rect x="164" y="16" width="5" height="16" rx="2" fill="#5D564E" />
        <path d="M116 16h30c3 0 5 2 5 5v18h-38V21c0-3 1-5 3-5z" fill="#E65C47" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="121" y="21" width="22" height="14" rx="2.5" fill="#D5F0FF" stroke="#6FA6C9" strokeWidth="1.5" />
        <rect x="148" y="32" width="38" height="22" rx="5" fill="#F06D58" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="112" y="44" width="74" height="12" rx="3" fill="#D94E3A" />
        <circle cx="184" cy="42" r="3.5" fill="#FFE082" />
      </svg>

      {/* 2. Katman: Kasaya oturan toplanmış ürünler (arka duvarın önünde, ön çıtaların arkasında) */}
      <div className="orchard-tractor__cargo">
        {loadedWords.slice(0, 4).map((w, idx) => (
          <span key={`${w.id}-${idx}`} className="orchard-tractor__item">
            <OrchardGrowingProduce wordId={w.id} emoji={w.emoji} />
          </span>
        ))}
      </div>

      {/* 3. Katman: Ön ahşap kasa korkulukları ve tekerlekler (ürünün alt kısmını sarar) */}
      <svg viewBox="0 0 210 86" className="orchard-tractor__svg orchard-tractor__svg--front">
        {/* Ön kasa yan tahtaları */}
        <rect x="6" y="38" width="84" height="20" rx="3" fill="#D99B52" stroke="#8C5B28" strokeWidth="2.4" />
        <line x1="6" y1="48" x2="90" y2="48" stroke="#8C5B28" strokeWidth="2" />
        <line x1="34" y1="38" x2="34" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <line x1="62" y1="38" x2="62" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <rect x="4" y="58" width="88" height="6" rx="2.5" fill="#5D564E" />

        {/* Römork tekerlekleri */}
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="28" cy="67" r="11" fill="#3D3A35" />
          <circle cx="28" cy="67" r="5" fill="#D9D3C7" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="68" cy="67" r="11" fill="#3D3A35" />
          <circle cx="68" cy="67" r="5" fill="#D9D3C7" />
        </g>

        {/* Traktör tekerlekleri */}
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="126" cy="59" r="17" fill="#3D3A35" />
          <circle cx="126" cy="59" r="8.5" fill="#F4C96B" />
          <circle cx="126" cy="59" r="3" fill="#5D564E" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="177" cy="66" r="11.5" fill="#3D3A35" />
          <circle cx="177" cy="66" r="5.5" fill="#F4C96B" />
          <circle cx="177" cy="66" r="2" fill="#5D564E" />
        </g>
      </svg>
    </div>
  );
}
