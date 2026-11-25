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

/** Kümes: büyütülmüş ahşap tavuk evi + hindi için büyütülmüş, çitle ayrılmış yan alan. */
export function Coop() {
  return (
    <svg className="farm-art" viewBox="0 0 620 395" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="coop-shingles">
          <path d="M10 158 L196 36 L382 158 Z" />
        </clipPath>
      </defs>

      {/* ana kümes gölgesi ve zemin */}
      <ellipse cx="196" cy="348" rx="176" ry="15" fill="#2b4a22" opacity="0.16" />

      {/* hindi için ayrılan büyütülmüş alanın zemini ve arka siperliği */}
      <path
        d="M388 254 C 440 236 558 236 606 256 L 612 354 C 552 374 440 374 382 354 Z"
        fill="#dfc18d"
      />
      <path
        d="M394 264 C 444 248 552 248 598 264 L 602 286 C 552 270 444 270 390 286 Z"
        fill="#cfa972"
        opacity="0.55"
      />

      {/* hindi alanı ahşap sundurma */}
      <g>
        <path d="M456 178 L584 178 L594 268 L450 268 Z" fill={WOOD} stroke={WOOD_DARK} strokeWidth="3" />
        <rect x="468" y="196" width="106" height="72" rx="4" fill="#4a2f1c" />
        <path d="M440 180 L472 142 L600 142 L592 180 Z" fill="#8a5a2b" stroke="#7a4a26" strokeWidth="3" />
        <rect x="440" y="178" width="152" height="9" rx="4" fill={WHITE_TRIM} opacity="0.85" />
        {/* saman yığını */}
        <path
          d="M482 264 c8-16 22-23 36-19 c5-10 22-11 28 2 c10-5 22 4 23 17 z"
          fill="#e9c46a"
        />
        <path d="M498 264 c4-11 11-16 19-16 M530 264 c3-10 8-14 15-14" stroke="#cfa74e" strokeWidth="2.5" fill="none" />
      </g>

      {/* hindi alanı arka ve ara bölme çiti (tavuk, civciv ve horozdan ayıran çit) */}
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        {/* arka çit */}
        <rect x="386" y="218" width="13" height="56" rx="3" />
        <rect x="462" y="216" width="13" height="56" rx="3" />
        <rect x="590" y="220" width="14" height="62" rx="3" />
        <rect x="382" y="228" width="224" height="9" rx="4" />
        <rect x="382" y="248" width="224" height="9" rx="4" />
        {/* sağ yan çit direği */}
        <rect x="594" y="276" width="13" height="78" rx="3" />
        {/* kümes ile hindi alanını ayıran ara çit */}
        <rect x="376" y="242" width="14" height="112" rx="4" />
        <rect x="372" y="268" width="12" height="82" rx="3" />
      </g>
      <g stroke={WOOD_DARK} strokeWidth="3" fill={WOOD_LIGHT}>
        <path d="M380 258 L392 336" strokeWidth="7" strokeLinecap="round" />
        <path d="M380 286 L392 350" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* hindi yem kabı */}
      <g>
        <ellipse cx="430" cy="288" rx="22" ry="8" fill="#9c8467" stroke={WOOD_DARK} strokeWidth="2.5" />
        <ellipse cx="430" cy="285" rx="15" ry="5" fill="#e9c46a" />
      </g>

      {/* ana kümes kazıkları */}
      <g stroke={WOOD_DARK} strokeWidth="4">
        <rect x="64" y="236" width="18" height="98" rx="4" fill={WOOD} />
        <rect x="138" y="236" width="18" height="104" rx="4" fill={WOOD} />
        <rect x="236" y="236" width="18" height="104" rx="4" fill={WOOD} />
        <rect x="310" y="236" width="18" height="98" rx="4" fill={WOOD} />
      </g>
      <g stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" opacity="0.75">
        <path d="M78 252 L144 316M314 252 L248 316" />
      </g>

      {/* platform */}
      <rect x="44" y="220" width="304" height="20" rx="5" fill={WOOD} stroke={WOOD_DARK} strokeWidth="4" />
      <rect x="44" y="238" width="304" height="8" fill="#8a5a2b" opacity="0.35" />

      {/* çatı */}
      <path d="M10 158 L196 36 L382 158 Z" fill="#a9744f" />
      <g clipPath="url(#coop-shingles)">
        <g fill="#b58254">
          <path d="M0 62h400v26H0z" />
          <path d="M0 110h400v26H0z" />
        </g>
        <g stroke="#7a4a26" strokeWidth="3" opacity="0.6">
          <path d="M0 62h400M0 88h400M0 110h400M0 136h400M0 162h400" />
          <path d="M32 34v136M70 34v136M108 34v136M146 34v136M184 34v136M222 34v136M260 34v136M298 34v136M336 34v136M374 34v136" />
        </g>
      </g>
      <path d="M10 158 L196 36 L382 158 L360 166 L196 52 L32 166 Z" fill="#cf9a63" opacity="0.5" />

      {/* gövde + alınlık */}
      <rect x="54" y="144" width="284" height="92" rx="3" fill={WOOD_LIGHT} />
      <path d="M54 144 L196 66 L338 144 Z" fill={WOOD_LIGHT} />
      <g stroke="#cfa76f" strokeWidth="3" opacity="0.9">
        <path d="M54 170h284M54 196h284M54 220h284" />
      </g>
      <g stroke="#cfa76f" strokeWidth="3" opacity="0.7">
        <path d="M196 68 V144M142 104 L196 66 L250 104M112 126 L196 66 L280 126" />
      </g>

      {/* saçak tahtası + mahya kütüğü */}
      <rect x="8" y="140" width="376" height="15" rx="5" fill={WOOD_DARK} />
      <rect
        x="184"
        y="30"
        width="24"
        height="11"
        rx="5"
        fill={WOOD}
        stroke={WOOD_DARK}
        strokeWidth="3"
        transform="rotate(-27 196 36)"
      />

      {/* kapı */}
      <rect x="220" y="164" width="92" height="72" rx="5" fill="#3a2415" />
      <rect x="224" y="168" width="32" height="68" rx="3" fill="#8a5a2b" />
      <path d="M233 170v64M246 170v64" stroke="#a9744f" strokeWidth="2.5" opacity="0.8" />
      <circle cx="303" cy="202" r="3.2" fill="#f2c14e" />
      <path d="M220 164h92" stroke="#5a3418" strokeWidth="4" />

      {/* yuvarlak pencere */}
      <circle cx="116" cy="188" r="27" fill="#3a2415" stroke={WOOD_DARK} strokeWidth="5" />
      <circle cx="116" cy="188" r="19" fill="#241a12" />
      <ellipse cx="112" cy="190" rx="11" ry="7.5" fill="#fdf8f2" opacity="0.85" />
      <circle cx="120" cy="184" r="6" fill="#fdf8f2" opacity="0.9" />
      <path d="M124 184l4.5 2.2-4.5 2.2z" fill="#f2c14e" />

      {/* merdiven */}
      <g stroke={WOOD_DARK} strokeWidth="4" strokeLinecap="round">
        <path d="M286 240 L328 336" />
        <path d="M318 240 L360 336" />
        <path d="M291 258h30M297 278h30M303 298h30M309 318h30" strokeWidth="5" />
      </g>

      {/* kütük */}
      <g>
        <rect x="24" y="318" width="76" height="32" rx="12" fill="#b98a55" stroke="#8a5a2b" strokeWidth="4" />
        <ellipse cx="98" cy="334" rx="12" ry="16" fill="#d9b98a" stroke="#8a5a2b" strokeWidth="4" />
        <ellipse cx="98" cy="334" rx="6" ry="8" fill="none" stroke="#b98a55" strokeWidth="3" />
        <path d="M38 322v24M52 320v28M68 322v24" stroke="#a9744f" strokeWidth="3" opacity="0.6" />
      </g>

      {/* çimen + çiçek */}
      <g stroke="#5aa85f" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M54 344v-12M60 344v-17M66 344v-9M340 344v-13M346 344v-17M352 344v-10M572 362v-11M578 362v-15" />
      </g>
      <g>
        <circle cx="152" cy="340" r="3.8" fill="#ffd166" />
        <circle cx="153" cy="339" r="1.4" fill="#f2a03d" />
      </g>
    </svg>
  );
}

/** Kümesin hindi bölümünün ön çiti: hindi kendi ayrılmış alanının içinde görünür. */
export function CoopFence() {
  return (
    <svg className="farm-front-art" viewBox="0 0 620 395" aria-hidden="true" focusable="false">
      <g fill={WOOD} stroke={WOOD_DARK} strokeWidth="3">
        <rect x="378" y="330" width="14" height="50" rx="3" />
        <rect x="486" y="334" width="14" height="48" rx="3" />
        <rect x="594" y="330" width="14" height="50" rx="3" />
        <rect x="374" y="340" width="238" height="10" rx="4" />
        <rect x="374" y="360" width="238" height="10" rx="4" />
      </g>
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M418 386v-12M424 386v-16M544 386v-12M550 386v-15" />
      </g>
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

      {/* ön çit ayrı katmanda çizilir: hayvanlar çitin içinde kalsın. */}
    </svg>
  );
}

/** Koyun ağılının ön çiti: hayvanların önünde çizilir, çitin içinde dururlar. */
export function PenFence() {
  return (
    <svg className="farm-front-art" viewBox="0 0 440 300" aria-hidden="true" focusable="false">
      <g stroke={WOOD_DARK} strokeWidth="3" fill={WOOD}>
        <rect x="20" y="196" width="20" height="76" rx="4" />
        <rect x="138" y="200" width="20" height="76" rx="4" />
        <rect x="256" y="200" width="20" height="76" rx="4" />
        <rect x="382" y="196" width="20" height="76" rx="4" />
        <rect x="10" y="206" width="404" height="14" rx="5" />
        <rect x="10" y="240" width="404" height="14" rx="5" />
      </g>
      <path d="M10 254 L414 254" stroke={WOOD_DARK} strokeWidth="2" opacity="0.4" />
      <g stroke="#5aa85f" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M52 300v-12M58 300v-16M64 300v-9M332 300v-13M338 300v-17" />
      </g>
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
      <path d="M16 156 C 20 96 74 62 132 62 C 196 62 242 100 246 156 Z" fill="#4f9138" stroke="#356523" strokeWidth="4" />
      <path d="M16 156 C 20 130 44 112 76 108 C 60 132 58 148 56 156 Z" fill="#6aae4f" opacity="0.85" />
      <path d="M120 156 C 150 120 190 106 216 116 C 232 128 242 142 246 156 Z" fill="#3f7a2e" opacity="0.75" />
      <path d="M12 156 H 250" stroke="#356523" strokeWidth="6" strokeLinecap="round" opacity="0.55" />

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

/** Arı kovanı: gövdesi, tacı ve dalıyla bir ağaç; kovan dalından sarkar. */
export function Hive() {
  return (
    <svg className="farm-art" viewBox="0 0 300 400" aria-hidden="true" focusable="false">
      {/* gölge */}
      <ellipse cx="196" cy="390" rx="106" ry="10" fill="#2b4a22" opacity="0.14" />

      {/* gövde */}
      <path
        d="M198 388 C 193 330 196 262 202 208 L 205 130 L 229 130 L 232 210 C 238 264 240 332 236 388 Z"
        fill="#8a5a2b"
        stroke="#6b431f"
        strokeWidth="4"
      />
      <path
        d="M206 384 C 202 328 205 262 210 210 L 212 138 L 220 138 L 222 212 C 227 264 229 330 225 384 Z"
        fill="#a9744f"
        opacity="0.5"
      />
      <g stroke="#6b431f" strokeWidth="3" strokeLinecap="round" opacity="0.4">
        <path d="M214 168c4 24 3 48 1 70M222 244c3 20 3 42 1 58M212 316c2 14 2 30 1 44" />
      </g>

      {/* kökler */}
      <path d="M198 372c-16 8-32 14-44 20 16 5 34 2 48-4z" fill="#8a5a2b" stroke="#6b431f" strokeWidth="3" />
      <path d="M236 372c16 8 30 14 40 20-14 5-30 2-42-4z" fill="#8a5a2b" stroke="#6b431f" strokeWidth="3" />

      {/* taç */}
      <g fill="#4f9b4b">
        <circle cx="96" cy="66" r="34" />
        <circle cx="138" cy="44" r="31" />
        <circle cx="182" cy="44" r="33" />
        <circle cx="220" cy="66" r="32" />
        <circle cx="252" cy="92" r="26" />
        <circle cx="66" cy="100" r="25" />
      </g>
      <g fill="#5aa85f">
        <circle cx="112" cy="74" r="19" />
        <circle cx="158" cy="60" r="18" />
        <circle cx="200" cy="82" r="17" />
        <circle cx="240" cy="100" r="15" />
        <circle cx="78" cy="92" r="14" />
      </g>
      <g fill="#69b96c">
        <circle cx="124" cy="52" r="11" />
        <circle cx="176" cy="74" r="10" />
        <circle cx="214" cy="98" r="9" />
      </g>
      <g fill="#356523" opacity="0.75">
        <circle cx="100" cy="112" r="7" />
        <circle cx="150" cy="116" r="6" />
        <circle cx="200" cy="116" r="6" />
        <circle cx="240" cy="120" r="5" />
      </g>

      {/* dal */}
      <path d="M210 158 C 180 148 142 136 104 124" fill="none" stroke="#7a4a26" strokeWidth="13" strokeLinecap="round" />
      <path d="M208 152 C 180 142 142 130 106 118" fill="none" stroke="#a9744f" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <g fill="#5aa85f">
        <circle cx="150" cy="134" r="9" />
        <circle cx="132" cy="152" r="7" />
        <circle cx="178" cy="143" r="7" />
      </g>

      {/* askı kayışları */}
      <path d="M112 128 C 112 144 112 156 113 168" stroke="#7a4a26" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M166 140 C 166 152 165 162 164 174" stroke="#7a4a26" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* üst tahta */}
      <rect x="88" y="166" width="96" height="15" rx="6" fill={WOOD} stroke="#7a4a26" strokeWidth="4" />
      <circle cx="99" cy="173" r="2" fill="#7a4a26" opacity="0.45" />
      <circle cx="173" cy="173" r="2" fill="#7a4a26" opacity="0.45" />

      {/* kovan halkaları */}
      <g stroke="#7a4a26" strokeWidth="5">
        <ellipse cx="136" cy="345" rx="44" ry="14" fill="#e8a62c" />
        <ellipse cx="136" cy="329" rx="56" ry="17" fill="#f2b53a" />
        <ellipse cx="136" cy="311" rx="66" ry="18" fill="#ffc94a" />
        <ellipse cx="136" cy="293" rx="73" ry="19" fill="#f2b53a" />
        <ellipse cx="136" cy="274" rx="76" ry="19" fill="#ffc94a" />
        <ellipse cx="136" cy="255" rx="74" ry="19" fill="#f2b53a" />
        <ellipse cx="136" cy="236" rx="69" ry="18" fill="#ffc94a" />
        <ellipse cx="136" cy="219" rx="62" ry="17" fill="#f2b53a" />
        <ellipse cx="136" cy="202" rx="52" ry="16" fill="#ffc94a" />
        <ellipse cx="136" cy="186" rx="43" ry="13" fill="#e8a62c" />
      </g>

      {/* giriş deliği + tünek */}
      <ellipse cx="136" cy="278" rx="26" ry="28" fill="#241a14" stroke="#5a3418" strokeWidth="6" />
      <path d="M134 252c8 4 13 13 13 23" stroke="#5a3a2c" strokeWidth="3" fill="none" opacity="0.5" />
      <rect x="106" y="300" width="60" height="10" rx="4" fill={WOOD} stroke="#7a4a26" strokeWidth="4" />

      {/* alt tahta */}
      <ellipse cx="136" cy="360" rx="42" ry="11" fill={WOOD_LIGHT} stroke="#7a4a26" strokeWidth="5" />

      {/* parıltılar */}
      <g fill="#fff2b0" opacity="0.5">
        <ellipse cx="100" cy="232" rx="10" ry="4" />
        <ellipse cx="92" cy="272" rx="8" ry="3.5" />
        <ellipse cx="100" cy="310" rx="7" ry="3" />
        <circle cx="112" cy="250" r="2.5" />
      </g>

      {/* çimen */}
      <g stroke="#5aa85f" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M60 388v-12M67 388v-17M74 388v-9M270 386v-11M277 386v-15" />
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
