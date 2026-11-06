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
      </defs>

      <rect width="1600" height="1000" fill="url(#farm-sky)" />

      {/* uzak tepeler */}
      <path
        d="M0 176 Q 240 148 470 168 T 940 172 Q 1230 146 1450 170 T 1600 166 V 1000 H 0 Z"
        fill="#cdeeb8"
      />
      <path
        d="M0 296 Q 340 246 660 284 T 1200 280 Q 1440 252 1600 292 V 1000 H 0 Z"
        fill="url(#farm-meadow)"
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

/** İnek çayırı: çitlerle çevrili yeşil otlak, yemlik ve su yalağı. */
export function CowField() {
  return (
    <svg className="farm-art" viewBox="0 0 460 350" aria-hidden="true" focusable="false">
      {/* otlak zemini */}
      <path d="M8 108c74-24 370-24 444 0l-8 224c-120 24-306 24-424 0z" fill="#9ddc84" />
      <path d="M8 108c74-24 370-24 444 0l-2 24c-120-24-352-24-440 0z" fill="#b7e79d" opacity="0.9" />
      <g fill="#8ed078" opacity="0.65">
        <ellipse cx="92" cy="222" rx="60" ry="15" />
        <ellipse cx="370" cy="244" rx="58" ry="14" />
        <ellipse cx="234" cy="292" rx="84" ry="16" />
      </g>

      {/* arka çit */}
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="12" y="76" width="15" height="60" rx="4" />
        <rect x="90" y="72" width="15" height="64" rx="4" />
        <rect x="168" y="70" width="15" height="66" rx="4" />
        <rect x="246" y="70" width="15" height="66" rx="4" />
        <rect x="324" y="72" width="15" height="64" rx="4" />
        <rect x="402" y="76" width="15" height="60" rx="4" />
      </g>
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="4" y="88" width="452" height="10" rx="5" />
        <rect x="4" y="108" width="452" height="10" rx="5" />
      </g>

      {/* yan çitler */}
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="6" y="136" width="14" height="188" rx="4" />
        <rect x="440" y="136" width="14" height="188" rx="4" />
      </g>
      <g fill={WOOD_LIGHT} opacity="0.9">
        <rect x="12" y="148" width="8" height="168" rx="4" />
        <rect x="440" y="148" width="8" height="168" rx="4" />
      </g>

      {/* su yalağı */}
      <g>
        <rect x="36" y="234" width="100" height="24" rx="7" fill="#8fc3dd" stroke={WOOD_DARK} strokeWidth="3" />
        <rect x="42" y="238" width="88" height="9" rx="4" fill="#bfe8fa" />
        <path d="M46 258v15M126 258v15" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* yemlik */}
      <g>
        <rect x="326" y="210" width="104" height="20" rx="6" fill={WOOD} stroke={WOOD_DARK} strokeWidth="3" />
        <path d="M334 222h88" stroke="#e9c46a" strokeWidth="10" strokeLinecap="round" />
        <path d="M340 230v20M414 230v20" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />
        <path d="M346 206c8-13 19-19 32-18M366 204c9-11 21-13 33-9" stroke="#e9c46a" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>

      {/* saman balyası */}
      <g>
        <rect x="334" y="152" width="66" height="40" rx="14" fill="#e9c46a" />
        <g stroke="#cfa74e" strokeWidth="3">
          <path d="M350 154v36M368 154v36M386 154v36" />
        </g>
      </g>

      {/* çimen ve çiçekler */}
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M60 282v-14M66 282v-18M72 282v-11M160 310v-13M166 310v-17M298 322v-12M304 322v-16M424 292v-14M430 292v-10" />
      </g>
      <g>
        <circle cx="150" cy="276" r="4" fill="#ffd166" />
        <circle cx="152" cy="274" r="1.6" fill="#f2a03d" />
        <circle cx="394" cy="278" r="3.6" fill="#f78fb3" />
        <circle cx="396" cy="276" r="1.4" fill="#f2a03d" />
      </g>
    </svg>
  );
}

/** İnek çayırının ön çiti: hayvanların önünde çizilir, çitin içinde dururlar. */
export function CowFieldFence() {
  return (
    <svg className="farm-front-art" viewBox="0 0 460 350" aria-hidden="true" focusable="false">
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="-4" y="282" width="18" height="66" rx="4" />
        <rect x="108" y="288" width="16" height="60" rx="4" />
        <rect x="222" y="282" width="18" height="66" rx="4" />
        <rect x="336" y="288" width="16" height="60" rx="4" />
        <rect x="446" y="282" width="18" height="66" rx="4" />
      </g>
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="-4" y="298" width="468" height="13" rx="5" />
        <rect x="-4" y="320" width="468" height="13" rx="5" />
      </g>
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M62 348v-14M68 348v-18M74 348v-11M268 348v-15M274 348v-19" />
      </g>
    </svg>
  );
}

/** At ahırı: kırmızı ahşap ahır, samanlık kapısı ve büyük açık stall. */
export function HorseBarn() {
  return (
    <svg className="farm-art" viewBox="0 0 340 290" aria-hidden="true" focusable="false">
      <ellipse cx="170" cy="280" rx="152" ry="11" fill="#2b4a22" opacity="0.16" />

      {/* gövde */}
      <rect x="30" y="104" width="280" height="160" rx="3" fill="#c0392b" />
      <g stroke="#a32c20" strokeWidth="3" opacity="0.45">
        <path d="M58 106v156M86 106v156M114 106v156M142 106v156M170 106v156M198 106v156M226 106v156M254 106v156M282 106v156" />
      </g>

      {/* çatı */}
      <path d="M4 110 L170 22 L336 110 Z" fill="#4b4741" />
      <path d="M4 110 L170 22 L336 110 L320 110 L170 40 L20 110 Z" fill="#6b665e" opacity="0.55" />
      <rect x="10" y="100" width="320" height="12" rx="4" fill={WHITE_TRIM} />

      {/* samanlık kapısı */}
      <rect x="140" y="50" width="60" height="44" rx="4" fill="#8f2a20" stroke={WHITE_TRIM} strokeWidth="5" />
      <g stroke={WHITE_TRIM} strokeWidth="5" strokeLinecap="round">
        <path d="M147 57l46 30M193 57l-46 30" />
      </g>

      {/* pencereler */}
      <rect x="48" y="142" width="42" height="42" rx="4" fill="#ffe9a8" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M69 142v42M48 163h42" stroke="#c0392b" strokeWidth="3" />
      <rect x="250" y="142" width="42" height="42" rx="4" fill="#ffe9a8" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M271 142v42M250 163h42" stroke="#c0392b" strokeWidth="3" />

      {/* beyaz süpürgelik */}
      <rect x="30" y="252" width="280" height="12" fill="#e4d6c2" />

      {/* büyük açık kapı */}
      <rect x="118" y="158" width="104" height="106" rx="5" fill="#4a2f1c" stroke={WHITE_TRIM} strokeWidth="5" />
      <path d="M118 158h104v15H118z" fill="#3a2415" />
      <path d="M126 266h88" stroke={WOOD_DARK} strokeWidth="6" strokeLinecap="round" />
      <path d="M122 170v88M218 170v88" stroke={WHITE_TRIM} strokeWidth="4" opacity="0.55" />

      {/* stall çiti */}
      <g stroke={WOOD_LIGHT} strokeWidth="4" strokeLinecap="round" opacity="0.85">
        <path d="M128 214h84M128 232h84" />
      </g>

      {/* fener */}
      <path d="M230 186v-9" stroke={WOOD_DARK} strokeWidth="3" />
      <rect x="224" y="186" width="12" height="15" rx="3" fill="#f2c14e" stroke={WOOD_DARK} strokeWidth="2" />

      {/* saman balyaları */}
      <g>
        <rect x="42" y="232" width="54" height="32" rx="11" fill="#e9c46a" />
        <g stroke="#cfa74e" strokeWidth="3">
          <path d="M56 234v28M72 234v28M88 234v28" />
        </g>
        <rect x="250" y="242" width="46" height="28" rx="10" fill="#f0d489" />
        <g stroke="#d3ab52" strokeWidth="3">
          <path d="M264 244v24M280 244v24" />
        </g>
      </g>

      {/* rüzgar gülü */}
      <g stroke="#3b3b3b" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M170 22v-14M156 14h28M170 8l-6-6M170 8l6-6" />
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

/** Arı kovanı: daldan sarkan, altın halkalı kovan. */
export function Hive() {
  return (
    <svg className="farm-art" viewBox="0 0 240 300" aria-hidden="true" focusable="false">
      {/* gölge */}
      <ellipse cx="146" cy="288" rx="56" ry="8" fill="#2b4a22" opacity="0.16" />

      {/* dal */}
      <path
        d="M-12 58 C 30 44 62 52 96 46 C 128 40 158 46 188 38 C 210 32 228 34 252 42"
        fill="none"
        stroke="#7a4a26"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M-8 52 C 32 40 62 47 96 41 C 128 35 158 41 188 33 C 210 27 228 29 250 37"
        fill="none"
        stroke="#9a6234"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* yapraklar */}
      <g fill="#6fb344" stroke="#4e8a2f" strokeWidth="2">
        <path d="M42 46 C 20 24 22 4 44 16 C 58 24 58 38 52 50 Z" />
        <path d="M74 42 C 58 18 64 2 84 14 C 96 22 94 36 86 46 Z" />
        <path d="M108 38 C 96 12 108 0 124 12 C 134 20 130 34 120 42 Z" />
        <path d="M154 40 C 146 14 160 2 176 14 C 186 22 180 36 168 44 Z" />
        <path d="M190 34 C 184 8 198 -2 214 10 C 224 18 218 32 206 40 Z" />
        <path d="M22 54 C 4 68 2 86 20 82 C 34 76 38 62 32 52 Z" />
        <path d="M60 54 C 46 72 48 90 66 84 C 78 78 80 64 72 52 Z" />
        <path d="M140 50 C 132 70 138 86 154 78 C 164 72 162 58 152 48 Z" />
        <path d="M208 46 C 202 66 210 80 224 72 C 234 66 230 52 220 44 Z" />
      </g>
      <g fill="none" stroke="#4e8a2f" strokeWidth="1.6" opacity="0.65">
        <path d="M42 46 C 40 34 42 24 46 18" />
        <path d="M74 42 C 74 30 78 20 82 16" />
        <path d="M108 38 C 110 26 116 16 121 13" />
        <path d="M154 40 C 156 28 162 18 172 15" />
        <path d="M190 34 C 194 22 202 14 210 11" />
      </g>

      {/* askı */}
      <path d="M150 48 C 151 62 150 76 149 90" fill="none" stroke="#7a4a26" strokeWidth="6" strokeLinecap="round" />

      {/* kovan gövdesi: alttan üste halkalar */}
      <g stroke="#7a3f1d" strokeWidth="4.5">
        <ellipse cx="146" cy="252" rx="48" ry="20" fill="#f2b02a" />
        <ellipse cx="146" cy="233" rx="57" ry="21" fill="#ffc733" />
        <ellipse cx="146" cy="214" rx="63" ry="22" fill="#f7b622" />
        <ellipse cx="146" cy="195" rx="67" ry="22" fill="#ffcd3a" />
        <ellipse cx="146" cy="176" rx="68" ry="22" fill="#f7b622" />
        <ellipse cx="146" cy="157" rx="65" ry="22" fill="#ffcd3a" />
        <ellipse cx="146" cy="138" rx="60" ry="21" fill="#f7b622" />
        <ellipse cx="146" cy="120" rx="53" ry="20" fill="#ffd24a" />
        <ellipse cx="146" cy="104" rx="45" ry="18" fill="#f7b52a" />
      </g>

      {/* giriş deliği */}
      <ellipse cx="146" cy="207" rx="30" ry="36" fill="#211a16" stroke="#5a2f18" strokeWidth="5" />
      <ellipse cx="137" cy="196" rx="6" ry="10" fill="#4a3a30" opacity="0.55" />

      {/* parıltılar */}
      <g fill="#fff2b0">
        <ellipse cx="118" cy="118" rx="12" ry="5" opacity="0.7" />
        <ellipse cx="108" cy="156" rx="10" ry="4" opacity="0.6" />
        <ellipse cx="100" cy="194" rx="8" ry="3.5" opacity="0.5" />
        <ellipse cx="120" cy="230" rx="9" ry="4" opacity="0.45" />
        <circle cx="132" cy="142" r="3" opacity="0.55" />
        <circle cx="164" cy="182" r="2.5" opacity="0.5" />
      </g>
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
