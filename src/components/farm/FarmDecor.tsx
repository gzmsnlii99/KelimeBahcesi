/**
 * Çiftlik sahnesinin çizimleri. Hepsi SVG: emoji'ye bağlı değil,
 * her ekranda aynı görünür ve büyütünce bozulmaz.
 * Yapılar referanstaki yuvalara benzetildi: ahır, tavla, kümes, ağıl,
 * keçi evi, köpek kulübesi, tavşan yuvası, göl ve kovan.
 */

const WOOD = '#c99a63';
const WOOD_DARK = '#a9744f';
const WOOD_LIGHT = '#e0bb86';
const ROOF_RED = '#b5462f';
const ROOF_DARK = '#7f3a28';
const ROOF_GREEN = '#4f8a4a';
const WHITE_TRIM = '#fdf8f2';
const DIRT = '#d9b98a';

/** Zemin: gökyüzü, tepeler, çayır ve toprak yol. Kutuyu doldurur. */
export function Terrain() {
  return (
    <svg
      className="farm-terrain"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="farm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9ddf7" />
          <stop offset="0.55" stopColor="#d8f0fd" />
          <stop offset="1" stopColor="#eaf8ff" />
        </linearGradient>
        <linearGradient id="farm-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bdea9f" />
          <stop offset="0.45" stopColor="#9ddc84" />
          <stop offset="1" stopColor="#7bc663" />
        </linearGradient>
        <linearGradient id="farm-path" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eeddaf" />
          <stop offset="1" stopColor="#ddc189" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1000" fill="url(#farm-sky)" />

      {/* uzak tepeler */}
      <path
        d="M0 330 Q 190 232 430 296 T 900 288 Q 1150 218 1390 296 T 1600 268 V 1000 H 0 Z"
        fill="#cdeeb8"
      />
      <path
        d="M0 392 Q 300 306 620 366 T 1180 356 Q 1420 322 1600 382 V 1000 H 0 Z"
        fill="url(#farm-meadow)"
      />

      {/* toprak yol: ahırdan aşağıya */}
      <path
        d="M250 470 C 400 520 520 610 600 760 C 650 860 690 940 700 1000 L 840 1000 C 820 930 780 840 730 750 C 650 600 520 500 380 450 Z"
        fill="url(#farm-path)"
      />
      <path
        d="M250 470 C 400 520 520 610 600 760 C 650 860 690 940 700 1000"
        fill="none"
        stroke="#d8bd83"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M380 450 C 520 500 650 600 730 750"
        fill="none"
        stroke="#d8bd83"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* çayır dokusu */}
      <g fill="#8ed078" opacity="0.7">
        <ellipse cx="1180" cy="820" rx="260" ry="70" />
        <ellipse cx="760" cy="930" rx="300" ry="80" />
        <ellipse cx="300" cy="590" rx="180" ry="46" />
      </g>
      <g fill="#a7e18e" opacity="0.6">
        <ellipse cx="1420" cy="660" rx="170" ry="52" />
        <ellipse cx="880" cy="770" rx="200" ry="46" />
        <ellipse cx="140" cy="900" rx="190" ry="54" />
      </g>
    </svg>
  );
}

/** İnek çayırı: kırmızı ahır ve çitlerle çevrili yeşil otlak. */
export function CowPasture() {
  return (
    <svg className="farm-art" viewBox="0 0 460 430" aria-hidden="true" focusable="false">
      <ellipse cx="230" cy="414" rx="216" ry="16" fill="#2b4a22" opacity="0.18" />

      {/* otlak zemini */}
      <path d="M6 258c64-30 384-30 448 0v128c-84 26-364 26-448 0z" fill="#9ddc84" />
      <path d="M6 258c64-30 384-30 448 0v18c-96-24-352-24-448 0z" fill="#b7e79d" opacity="0.85" />
      <g fill="#8ed078" opacity="0.7">
        <ellipse cx="92" cy="300" rx="58" ry="16" />
        <ellipse cx="372" cy="322" rx="54" ry="15" />
        <ellipse cx="240" cy="344" rx="72" ry="17" />
      </g>

      {/* ahır: gövde */}
      <rect x="42" y="112" width="250" height="152" rx="3" fill="#c0392b" />
      <g stroke="#a32c20" strokeWidth="3" opacity="0.5">
        <path d="M70 114v148M98 114v148M126 114v148M154 114v148M182 114v148M210 114v148M238 114v148M266 114v148" />
      </g>

      {/* çatı */}
      <path d="M14 118 L92 44 L160 18 L228 44 L306 118 Z" fill="#4b4741" />
      <path d="M14 118 L92 44 L160 18 L228 44 L306 118 L292 118 L224 54 L160 32 L96 54 L28 118 Z" fill="#6b665e" opacity="0.6" />

      {/* beyaz çatı kenarı ve süpürgelik */}
      <rect x="18" y="108" width="294" height="12" rx="4" fill={WHITE_TRIM} />
      <rect x="42" y="254" width="250" height="10" fill="#e4d6c2" />

      {/* samanlık kapısı */}
      <rect x="112" y="62" width="96" height="70" rx="4" fill="#8f2a20" stroke={WHITE_TRIM} strokeWidth="6" />
      <g stroke={WHITE_TRIM} strokeWidth="6" strokeLinecap="round">
        <path d="M120 70l80 54M200 70l-80 54" />
      </g>

      {/* pencereler */}
      <rect x="54" y="152" width="38" height="38" rx="4" fill="#ffe9a8" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M73 152v38M54 171h38" stroke="#c0392b" strokeWidth="3" />
      <rect x="248" y="152" width="38" height="38" rx="4" fill="#ffe9a8" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M267 152v38M248 171h38" stroke="#c0392b" strokeWidth="3" />

      {/* büyük kapı */}
      <rect x="126" y="186" width="86" height="78" rx="5" fill="#7a2418" stroke={WHITE_TRIM} strokeWidth="5" />
      <g stroke={WHITE_TRIM} strokeWidth="5" strokeLinecap="round" opacity="0.9">
        <path d="M134 194l70 62M204 194l-70 62" />
      </g>
      <circle cx="198" cy="230" r="3.5" fill="#f2c14e" />

      {/* saman balyaları */}
      <g>
        <rect x="304" y="236" width="52" height="30" rx="11" fill="#e9c46a" />
        <g stroke="#cfa74e" strokeWidth="3">
          <path d="M318 238v26M334 238v26M350 238v26" />
        </g>
        <rect x="316" y="206" width="48" height="28" rx="11" fill="#f0d489" />
        <g stroke="#d3ab52" strokeWidth="3">
          <path d="M330 208v24M346 208v24M360 208v24" />
        </g>
      </g>

      {/* yemlik */}
      <g>
        <rect x="330" y="292" width="94" height="26" rx="8" fill={WOOD} stroke={WOOD_DARK} strokeWidth="3" />
        <path d="M336 300h82" stroke="#e9c46a" strokeWidth="8" strokeLinecap="round" />
        <path d="M342 318l-6 12M412 318l6 12" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* çimen tutamları */}
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M36 306v-12M42 306v-16M48 306v-9M268 330v-13M274 330v-17M424 336v-11M430 336v-15" />
      </g>
      <g>
        <circle cx="284" cy="320" r="4" fill="#ffd166" />
        <circle cx="286" cy="318" r="1.6" fill="#f2a03d" />
        <circle cx="386" cy="342" r="3.6" fill="#f78fb3" />
        <circle cx="388" cy="340" r="1.4" fill="#f2a03d" />
      </g>
    </svg>
  );
}

/** İnek çayırının ön çiti: hayvanların önünde çizilir, çitin içinde dururlar. */
export function CowYardFence() {
  return (
    <svg className="farm-front-art" viewBox="0 0 460 430" aria-hidden="true" focusable="false">
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="-4" y="365" width="18" height="65" rx="4" />
        <rect x="108" y="371" width="16" height="59" rx="4" />
        <rect x="222" y="365" width="18" height="65" rx="4" />
        <rect x="336" y="371" width="16" height="59" rx="4" />
        <rect x="446" y="365" width="18" height="65" rx="4" />
      </g>
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="-4" y="382" width="468" height="13" rx="5" />
        <rect x="-4" y="405" width="468" height="13" rx="5" />
      </g>
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M62 428v-14M68 428v-18M74 428v-11M268 428v-15M274 428v-19" />
      </g>
    </svg>
  );
}

/** At tavlası: ahşap duvar, yeşil çatı, açık kapı. */
export function Stable() {
  return (
    <svg className="farm-art" viewBox="0 0 340 290" aria-hidden="true" focusable="false">
      <ellipse cx="170" cy="278" rx="150" ry="12" fill="#2b4a22" opacity="0.16" />

      {/* gövde */}
      <rect x="42" y="118" width="256" height="146" rx="4" fill={WOOD} />
      <g stroke={WOOD_DARK} strokeWidth="3" opacity="0.65">
        <path d="M74 120v142M106 120v142M138 120v142M170 120v142M202 120v142M234 120v142M266 120v142" />
      </g>
      <rect x="42" y="248" width="256" height="16" fill={WOOD_DARK} />

      {/* çatı */}
      <path d="M18 124 L170 36 L322 124 Z" fill={ROOF_GREEN} />
      <path d="M18 124 L170 36 L322 124 L306 124 L170 52 L34 124 Z" fill="#3c6f38" opacity="0.65" />
      <rect x="14" y="118" width="312" height="12" rx="4" fill={WHITE_TRIM} opacity="0.9" />
      <circle cx="170" cy="62" r="9" fill="#3c6f38" />

      {/* açık kapı */}
      <rect x="132" y="154" width="86" height="106" rx="5" fill="#4a2f1c" />
      <path d="M132 154 L218 154 L218 172 L132 172 Z" fill="#3a2415" />
      <rect x="140" y="244" width="70" height="16" rx="4" fill={WOOD_DARK} />

      {/* pencere */}
      <rect x="238" y="162" width="42" height="42" rx="4" fill="#ffe9a8" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M259 162v42M238 183h42" stroke={WOOD_DARK} strokeWidth="3" />

      {/* yemlik */}
      <g>
        <rect x="66" y="226" width="46" height="28" rx="6" fill={WOOD_LIGHT} stroke={WOOD_DARK} strokeWidth="3" />
        <path d="M70 232h38" stroke="#e9c46a" strokeWidth="6" strokeLinecap="round" />
        <path d="M66 254v8M112 254v8" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Kümes: kırmızı çatılı ahşap ev, rampa ve tel pencere. */
export function Coop() {
  return (
    <svg className="farm-art" viewBox="0 0 300 280" aria-hidden="true" focusable="false">
      <ellipse cx="150" cy="266" rx="132" ry="12" fill="#2b4a22" opacity="0.16" />

      {/* gövde */}
      <rect x="42" y="112" width="216" height="112" rx="4" fill={WOOD_LIGHT} />
      <g stroke="#cfa76f" strokeWidth="3" opacity="0.8">
        <path d="M70 114v108M98 114v108M126 114v108M154 114v108M182 114v108M210 114v108M238 114v108" />
      </g>
      <rect x="42" y="212" width="216" height="14" fill={WOOD_DARK} />

      {/* çatı */}
      <path d="M18 118 L150 34 L282 118 Z" fill={ROOF_RED} />
      <path d="M18 118 L150 34 L282 118 L266 118 L150 50 L34 118 Z" fill={ROOF_DARK} opacity="0.55" />
      <rect x="14" y="112" width="272" height="11" rx="4" fill={WHITE_TRIM} />

      {/* kapı + rampa */}
      <rect x="60" y="150" width="58" height="70" rx="6" fill="#5b3a25" />
      <rect x="68" y="160" width="42" height="52" rx="4" fill="#3f2717" />
      <path d="M46 224 L96 240 L96 250 L40 232 Z" fill={WOOD} />
      <g stroke={WOOD_DARK} strokeWidth="3">
        <path d="M58 228l42 12M52 234l44 12" />
      </g>

      {/* tel pencere */}
      <rect x="170" y="152" width="58" height="52" rx="4" fill="#f6ecd8" stroke={WHITE_TRIM} strokeWidth="5" />
      <g stroke="#b08a5c" strokeWidth="2.4" opacity="0.85">
        <path d="M180 152v52M190 152v52M200 152v52M210 152v52M220 152v52M170 166h58M170 180h58M170 194h58" />
      </g>

      {/* tünek */}
      <rect x="170" y="212" width="66" height="7" rx="3" fill={WOOD_DARK} />
      <circle cx="248" cy="130" r="5" fill="#f2c14e" />
    </svg>
  );
}

/** Koyun ağılı: çitlerle çevrili toprak alan, yemlik ve su yalağı. */
export function Pen() {
  return (
    <svg className="farm-art" viewBox="0 0 440 300" aria-hidden="true" focusable="false">
      {/* toprak zemin */}
      <path
        d="M30 116 C 120 92 320 92 410 116 L 428 214 C 330 246 108 246 12 214 Z"
        fill={DIRT}
      />
      <path
        d="M30 116 C 120 92 320 92 410 116 L 414 136 C 320 112 120 112 26 136 Z"
        fill="#c8a474"
        opacity="0.6"
      />
      <g fill="#c2a071" opacity="0.55">
        <ellipse cx="150" cy="176" rx="42" ry="12" />
        <ellipse cx="286" cy="196" rx="36" ry="10" />
        <ellipse cx="246" cy="150" rx="24" ry="8" />
      </g>

      {/* arka çit */}
      <g stroke={WOOD_DARK} strokeWidth="3" fill={WOOD}>
        <rect x="52" y="96" width="16" height="64" rx="3" />
        <rect x="152" y="92" width="16" height="64" rx="3" />
        <rect x="252" y="92" width="16" height="64" rx="3" />
        <rect x="352" y="96" width="16" height="64" rx="3" />
        <rect x="42" y="106" width="336" height="12" rx="4" />
        <rect x="42" y="132" width="336" height="12" rx="4" />
      </g>

      {/* yemlik */}
      <g>
        <rect x="168" y="112" width="96" height="26" rx="8" fill={WOOD} stroke={WOOD_DARK} strokeWidth="3" />
        <path d="M174 120h84" stroke="#e9c46a" strokeWidth="8" strokeLinecap="round" />
        <path d="M180 138l-6 12M252 138l6 12" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* su yalağı */}
      <g>
        <ellipse cx="336" cy="192" rx="38" ry="14" fill="#9c8467" />
        <ellipse cx="336" cy="188" rx="30" ry="10" fill="#7fc3e8" />
        <ellipse cx="326" cy="185" rx="9" ry="3.5" fill="#c8ecfb" opacity="0.9" />
      </g>

      {/* ön çit */}
      <g stroke={WOOD_DARK} strokeWidth="3" fill={WOOD}>
        <rect x="20" y="196" width="20" height="76" rx="4" />
        <rect x="138" y="200" width="20" height="76" rx="4" />
        <rect x="256" y="200" width="20" height="76" rx="4" />
        <rect x="382" y="196" width="20" height="76" rx="4" />
        <rect x="10" y="206" width="404" height="14" rx="5" />
        <rect x="10" y="240" width="404" height="14" rx="5" />
      </g>
      <path d="M10 254 L414 254" stroke={WOOD_DARK} strokeWidth="2" opacity="0.4" />
    </svg>
  );
}

/** Keçi evi: tek eğimli ahşap kulübe. */
export function GoatShed() {
  return (
    <svg className="farm-art" viewBox="0 0 320 280" aria-hidden="true" focusable="false">
      <ellipse cx="160" cy="268" rx="140" ry="12" fill="#2b4a22" opacity="0.16" />

      {/* gövde */}
      <path d="M40 120 L250 120 L272 248 L58 248 Z" fill={WOOD} />
      <g stroke={WOOD_DARK} strokeWidth="3" opacity="0.6">
        <path d="M72 124v120M104 124v122M136 124v124M168 124v124M200 124v124M232 124v122" />
      </g>

      {/* eğimli çatı */}
      <path d="M18 122 L64 74 L292 74 L268 122 Z" fill="#8a5a2b" />
      <path d="M18 122 L64 74 L292 74 L284 88 L72 88 L34 122 Z" fill="#a9744f" opacity="0.7" />
      <rect x="20" y="120" width="248" height="9" rx="4" fill={WHITE_TRIM} opacity="0.85" />

      {/* açık ön yüz + saman */}
      <path d="M96 150 L212 150 L224 248 L84 248 Z" fill="#3f2a1a" />
      <path d="M96 150 L212 150 L214 168 L94 168 Z" fill="#2f1e12" />
      <g fill="#e9c46a">
        <path d="M104 240c8-22 24-34 40-30 4-12 22-14 28 2 12-6 26 4 26 28z" />
      </g>
      <g stroke="#cfa74e" strokeWidth="3" fill="none">
        <path d="M120 240c4-14 12-22 22-22M154 240c2-14 8-22 16-22M186 240c0-12 6-20 14-20" />
      </g>

      {/* çalı */}
      <g>
        <circle cx="276" cy="230" r="22" fill="#5aa85f" />
        <circle cx="296" cy="222" r="16" fill="#69b96c" />
      </g>
      <circle cx="250" cy="216" r="4" fill="#f2c14e" />
    </svg>
  );
}

/** Köpek kulübesi: kırmızı çatılı, kemerli kapı, su kabı. */
export function Kennel() {
  return (
    <svg className="farm-art" viewBox="0 0 260 230" aria-hidden="true" focusable="false">
      <ellipse cx="128" cy="220" rx="110" ry="10" fill="#2b4a22" opacity="0.16" />

      {/* gövde */}
      <rect x="40" y="96" width="176" height="118" rx="4" fill={WOOD} />
      <g stroke={WOOD_DARK} strokeWidth="3" opacity="0.65">
        <path d="M68 98v114M96 98v114M124 98v114M152 98v114M180 98v114" />
      </g>

      {/* çatı */}
      <path d="M18 102 L128 34 L242 102 Z" fill={ROOF_RED} />
      <path d="M18 102 L128 34 L242 102 L226 102 L128 50 L32 102 Z" fill={ROOF_DARK} opacity="0.55" />
      <rect x="14" y="96" width="232" height="10" rx="4" fill={WHITE_TRIM} />

      {/* kemerli kapı */}
      <path d="M92 214 L92 152 A 38 38 0 0 1 168 152 L168 214 Z" fill="#3f2717" />
      <path d="M104 214 L104 154 A 26 26 0 0 1 156 154 L156 214 Z" fill="#241610" />

      {/* su kabı */}
      <g>
        <ellipse cx="212" cy="212" rx="26" ry="9" fill="#9c8467" />
        <ellipse cx="212" cy="209" rx="19" ry="6.5" fill="#7fc3e8" />
      </g>

      {/* pati izleri */}
      <g fill={WOOD_DARK} opacity="0.5">
        <circle cx="42" cy="196" r="4" />
        <circle cx="52" cy="194" r="4" />
        <circle cx="34" cy="208" r="3" />
      </g>
    </svg>
  );
}

/** Tavşan yuvası: çimenli tümsek, karanlık delik, taşlar ve havuç. */
export function Burrow() {
  return (
    <svg className="farm-art" viewBox="0 0 260 180" aria-hidden="true" focusable="false">
      {/* tümsek */}
      <path d="M16 156 C 20 96 74 62 132 62 C 196 62 242 100 246 156 Z" fill="#8fd07a" />
      <path d="M16 156 C 20 130 44 112 76 108 C 60 132 58 148 56 156 Z" fill="#a7e18e" opacity="0.8" />
      <path d="M120 156 C 150 120 190 106 216 116 C 232 128 242 142 246 156 Z" fill="#7bc663" opacity="0.7" />
      <path d="M12 156 H 250" stroke="#6bb055" strokeWidth="6" strokeLinecap="round" opacity="0.5" />

      {/* delik */}
      <path d="M96 156 C 96 118 116 104 134 104 C 154 104 172 120 172 156 Z" fill="#3b2f24" />
      <path d="M106 156 C 106 128 120 116 134 116 C 150 116 162 130 162 156 Z" fill="#241b13" />

      {/* taşlar */}
      <g fill="#b9b2a6">
        <ellipse cx="80" cy="152" rx="14" ry="8" />
        <ellipse cx="188" cy="150" rx="11" ry="7" />
        <ellipse cx="204" cy="158" rx="7" ry="4.5" />
      </g>

      {/* havuçlar */}
      <g>
        <path d="M54 150 L62 150 L58 168 Z" fill="#f08a3c" />
        <path d="M56 148c-5-6-4-10 2-12 2 5 2 8 2 12z" fill="#4fae63" />
        <path d="M212 144 L220 144 L216 160 Z" fill="#f08a3c" />
        <path d="M214 142c-5-6-4-10 2-12 2 5 2 8 2 12z" fill="#4fae63" />
      </g>

      {/* çimen tutamları */}
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M40 156v-10M46 156v-14M52 156v-8M220 156v-9M226 156v-13" />
      </g>
    </svg>
  );
}

/** Göl: taşlarla çevrili, nilüferli gölet. */
export function Pond() {
  return (
    <svg className="farm-art" viewBox="0 0 520 300" aria-hidden="true" focusable="false">
      <path
        d="M46 158 C 62 82 186 44 306 58 C 428 72 496 124 474 190 C 452 258 320 282 196 266 C 88 252 28 224 46 158 Z"
        fill={DIRT}
      />
      <path
        d="M62 158 C 78 94 190 62 302 74 C 414 86 472 130 452 188 C 432 246 314 266 200 252 C 104 240 50 216 62 158 Z"
        fill="#6fbde8"
      />
      <path
        d="M74 160 C 92 108 196 82 298 92 C 396 102 444 138 426 184 C 408 230 306 246 202 234 C 112 224 62 204 74 160 Z"
        fill="#8fd2f2"
      />
      <g fill="#b7e4f8" opacity="0.85">
        <ellipse cx="206" cy="126" rx="44" ry="9" />
        <ellipse cx="330" cy="150" rx="30" ry="6" />
        <ellipse cx="150" cy="196" rx="26" ry="5" />
      </g>

      {/* nilüfer yaprakları */}
      <g fill="#4fae63">
        <path d="M118 210a24 15 0 1 0 44-8l-16 8z" />
        <path d="M336 214a22 14 0 1 1 40-6l-15 8z" />
        <path d="M262 112a18 11 0 1 1 32-4l-12 6z" />
      </g>
      <g fill="#f7bcc4">
        <circle cx="140" cy="206" r="5" />
        <circle cx="356" cy="210" r="4.5" />
      </g>

      {/* kenar taşları */}
      <g fill="#b9b2a6">
        <ellipse cx="72" cy="146" rx="17" ry="10" />
        <ellipse cx="98" cy="106" rx="15" ry="9" />
        <ellipse cx="146" cy="76" rx="14" ry="8" />
        <ellipse cx="214" cy="58" rx="16" ry="9" />
        <ellipse cx="300" cy="54" rx="15" ry="9" />
        <ellipse cx="388" cy="72" rx="17" ry="9" />
        <ellipse cx="442" cy="106" rx="15" ry="9" />
        <ellipse cx="470" cy="154" rx="17" ry="10" />
        <ellipse cx="452" cy="210" rx="16" ry="9" />
        <ellipse cx="386" cy="246" rx="18" ry="10" />
        <ellipse cx="296" cy="264" rx="16" ry="9" />
        <ellipse cx="206" cy="268" rx="17" ry="10" />
        <ellipse cx="118" cy="252" rx="16" ry="9" />
        <ellipse cx="56" cy="208" rx="15" ry="9" />
      </g>
      <g fill="#cfc8bb" opacity="0.7">
        <ellipse cx="206" cy="264" rx="8" ry="4" />
        <ellipse cx="388" cy="242" rx="9" ry="4" />
        <ellipse cx="72" cy="144" rx="8" ry="4" />
      </g>

      {/* sazlar */}
      <g stroke="#3f8f4f" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M60 214c-6-18-4-36 4-52M72 218c-2-22 2-40 10-56M462 214c6-20 4-38-4-54" />
      </g>
      <g fill="#8a5a2b">
        <ellipse cx="63" cy="158" rx="5" ry="10" />
        <ellipse cx="83" cy="158" rx="5" ry="10" />
      </g>
    </svg>
  );
}

/** Arı kovanı: direk üstünde altın renkli kovan. */
export function Hive() {
  return (
    <svg className="farm-art" viewBox="0 0 130 220" aria-hidden="true" focusable="false">
      <ellipse cx="64" cy="210" rx="34" ry="6" fill="#2b4a22" opacity="0.16" />
      <rect x="54" y="148" width="18" height="58" fill={WOOD_DARK} />
      <rect x="26" y="52" width="76" height="25" rx="4" fill="#f4b942" />
      <rect x="23" y="79" width="82" height="27" rx="4" fill="#e8a72f" />
      <rect x="26" y="108" width="76" height="27" rx="4" fill="#f4b942" />
      <rect x="29" y="137" width="70" height="19" rx="4" fill="#e8a72f" />
      <path d="M14 56 L64 24 L112 56 Z" fill={ROOF_RED} />
      <path d="M14 56 L64 24 L112 56 L104 56 L64 32 L22 56 Z" fill={ROOF_DARK} opacity="0.5" />
      <rect x="51" y="120" width="24" height="13" rx="6" fill="#5b3a31" />
      <circle cx="64" cy="90" r="4" fill="#5b3a31" opacity="0.4" />
      <g fill="#3b3b3b" opacity="0.75">
        <ellipse cx="24" cy="70" rx="4" ry="2.6" />
        <ellipse cx="108" cy="100" rx="4" ry="2.6" />
      </g>
    </svg>
  );
}

/** Ağaç. */
export function Tree({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      className={`farm-tree ${className}`}
      viewBox="0 0 200 240"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <ellipse cx="100" cy="232" rx="58" ry="9" fill="#2b4a22" opacity="0.14" />
      <path d="M92 228c-4-34-4-62 2-88h14c4 28 4 56 2 88z" fill="#a9744f" />
      <path d="M96 150c-10-12-24-20-38-22 10 16 24 26 38 30z" fill="#8c5c3b" />
      <circle cx="70" cy="104" r="44" fill="#63b268" />
      <circle cx="126" cy="96" r="48" fill="#74c176" />
      <circle cx="102" cy="58" r="42" fill="#86cd80" />
      <circle cx="44" cy="140" r="30" fill="#5aa85f" />
      <circle cx="150" cy="140" r="28" fill="#5aa85f" />
      <circle cx="84" cy="78" r="18" fill="#9ad793" opacity="0.7" />
    </svg>
  );
}

/** Çalı. */
export function Bush({ className = '' }: { className?: string }) {
  return (
    <svg className={`farm-bush ${className}`} viewBox="0 0 220 140" aria-hidden="true" focusable="false">
      <circle cx="62" cy="86" r="42" fill="#5aa85f" />
      <circle cx="118" cy="70" r="48" fill="#69b96c" />
      <circle cx="168" cy="92" r="38" fill="#5aa85f" />
      <circle cx="112" cy="102" r="36" fill="#74c176" />
      <circle cx="86" cy="58" r="16" fill="#9ad793" opacity="0.65" />
    </svg>
  );
}

/** Beyaz ahşap çit. */
export function Fence() {
  return (
    <svg className="farm-fence" viewBox="0 0 620 150" aria-hidden="true" focusable="false">
      <g fill={WHITE_TRIM} stroke="#d9cfc0" strokeWidth="3">
        <path d="M28 62l16-14 16 14v70H28z" />
        <path d="M108 52l16-14 16 14v80h-32z" />
        <path d="M188 42l16-14 16 14v90h-32z" />
        <path d="M268 32l16-14 16 14v100h-32z" />
        <path d="M348 32l16-14 16 14v100h-32z" />
        <path d="M428 42l16-14 16 14v90h-32z" />
        <path d="M508 52l16-14 16 14v80h-32z" />
      </g>
      <g fill={WHITE_TRIM} stroke="#d9cfc0" strokeWidth="3">
        <path d="M8 78h604v16H8z" />
        <path d="M8 112h604v14H8z" />
      </g>
    </svg>
  );
}

/** Saman balyası. */
export function HayBale() {
  return (
    <svg className="farm-hay" viewBox="0 0 140 110" aria-hidden="true" focusable="false">
      <ellipse cx="70" cy="102" rx="58" ry="8" fill="#2b4a22" opacity="0.14" />
      <rect x="8" y="30" width="124" height="70" rx="20" fill="#e9c46a" />
      <rect x="8" y="30" width="124" height="20" rx="10" fill="#f0d489" />
      <g stroke="#d3ab52" strokeWidth="3">
        <path d="M30 34v62M52 34v62M74 34v62M96 34v62M118 34v62" />
      </g>
      <g stroke="#c79b43" strokeWidth="4" fill="none">
        <circle cx="46" cy="66" r="16" />
        <circle cx="46" cy="66" r="8" />
      </g>
    </svg>
  );
}
