/**
 * Çiftlik sahnesinin çizimleri. Hepsi SVG: emoji'ye bağlı değil,
 * her ekranda aynı görünür ve büyütünce bozulmaz.
 */

const OUTLINE = '#00000000';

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
        <linearGradient id="farm-path" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#edd9a8" />
          <stop offset="1" stopColor="#e0c68c" />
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

      {/* toprak yol */}
      <path
        d="M300 806 C 500 722 640 600 880 548 C 1120 496 1360 392 1578 252 L 1600 336 C 1392 452 1170 542 942 592 C 702 642 562 772 382 850 C 332 872 296 850 300 806 Z"
        fill="url(#farm-path)"
      />
      <path
        d="M300 806 C 500 722 640 600 880 548 C 1120 496 1360 392 1578 252"
        fill="none"
        stroke="#d8bd83"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* çayır dokusu */}
      <g fill="#8ed078" opacity="0.7">
        <ellipse cx="1180" cy="820" rx="260" ry="70" />
        <ellipse cx="700" cy="920" rx="300" ry="80" />
        <ellipse cx="300" cy="520" rx="180" ry="46" />
      </g>
      <g fill="#a7e18e" opacity="0.6">
        <ellipse cx="1420" cy="640" rx="170" ry="52" />
        <ellipse cx="880" cy="760" rx="200" ry="46" />
        <ellipse cx="140" cy="880" rx="190" ry="54" />
      </g>
      <rect x="0" y="0" width="1600" height="1000" fill={OUTLINE} />
    </svg>
  );
}

/** Büyük kırmızı ahır. */
export function Barn() {
  return (
    <svg className="farm-barn" viewBox="0 0 420 360" aria-hidden="true" focusable="false">
      <ellipse cx="214" cy="344" rx="196" ry="15" fill="#2b4a22" opacity="0.16" />

      {/* arka kanat */}
      <path d="M28 164 L96 108 L96 312 L28 312 Z" fill="#8f2f24" />
      <path d="M28 164 L96 108 L96 126 L28 182 Z" fill="#5b3a31" />

      {/* gövde */}
      <rect x="92" y="150" width="262" height="164" rx="3" fill="#c0392b" />
      <g stroke="#a32c20" strokeWidth="3" opacity="0.55">
        <path d="M118 152v160M144 152v160M170 152v160M196 152v160M222 152v160M248 152v160M274 152v160M300 152v160M326 152v160" />
      </g>

      {/* çatı */}
      <path d="M56 156 L124 66 L216 34 L308 66 L376 156 Z" fill="#5b4038" />
      <path d="M56 156 L124 66 L216 34 L308 66 L376 156 L362 156 L296 74 L216 46 L136 74 L70 156 Z" fill="#7a5a4c" opacity="0.55" />

      {/* beyaz süpürgelik ve çatı kenarı */}
      <rect x="60" y="146" width="312" height="12" rx="4" fill="#fdf8f2" />
      <rect x="92" y="302" width="262" height="12" fill="#e4d6c2" />

      {/* samanlık kapısı */}
      <rect x="160" y="92" width="118" height="86" rx="4" fill="#8f2a20" stroke="#fdf8f2" strokeWidth="7" />
      <g stroke="#fdf8f2" strokeWidth="7" strokeLinecap="round">
        <path d="M168 100l102 70M270 100l-102 70" />
      </g>

      {/* pencereler */}
      <g>
        <rect x="108" y="184" width="40" height="40" rx="4" fill="#ffe9a8" stroke="#fdf8f2" strokeWidth="5" />
        <path d="M128 184v40M108 204h40" stroke="#c0392b" strokeWidth="3" />
        <rect x="300" y="184" width="40" height="40" rx="4" fill="#ffe9a8" stroke="#fdf8f2" strokeWidth="5" />
        <path d="M320 184v40M300 204h40" stroke="#c0392b" strokeWidth="3" />
      </g>

      {/* büyük kapı */}
      <rect x="170" y="222" width="100" height="92" rx="6" fill="#7a2418" stroke="#fdf8f2" strokeWidth="6" />
      <g stroke="#fdf8f2" strokeWidth="6" strokeLinecap="round" opacity="0.9">
        <path d="M178 232l84 74M262 232l-84 74" />
      </g>
      <circle cx="252" cy="268" r="4" fill="#f2c14e" />
    </svg>
  );
}

/** Kümes. */
export function Coop() {
  return (
    <svg className="farm-coop" viewBox="0 0 300 260" aria-hidden="true" focusable="false">
      <ellipse cx="152" cy="246" rx="132" ry="12" fill="#2b4a22" opacity="0.16" />
      <rect x="44" y="118" width="212" height="106" rx="4" fill="#f3e0b8" />
      <g stroke="#dcc79c" strokeWidth="3" opacity="0.8">
        <path d="M72 120v102M100 120v102M128 120v102M156 120v102M184 120v102M212 120v102M240 120v102" />
      </g>
      <path d="M22 122 L150 38 L278 122 Z" fill="#b5462f" />
      <path d="M22 122 L150 38 L278 122 L266 122 L150 52 L34 122 Z" fill="#8f3324" opacity="0.5" />
      <rect x="20" y="116" width="260" height="10" rx="4" fill="#fdf8f2" />
      <rect x="44" y="212" width="212" height="10" fill="#e4d6c2" />
      <circle cx="94" cy="150" r="15" fill="#ffe9a8" stroke="#fdf8f2" strokeWidth="5" />
      <rect x="128" y="152" width="58" height="72" rx="6" fill="#7a4a2b" stroke="#fdf8f2" strokeWidth="5" />
      <path d="M186 224 L244 244 L244 252 L182 232 Z" fill="#e0c68c" />
      <rect x="212" y="164" width="34" height="7" rx="3" fill="#8a5a2b" />
      <circle cx="248" cy="146" r="5" fill="#f2c14e" />
    </svg>
  );
}

/** Gölet. */
export function Pond() {
  return (
    <svg className="farm-pond" viewBox="0 0 520 300" aria-hidden="true" focusable="false">
      <path
        d="M46 158 C 62 82 186 44 306 58 C 428 72 496 124 474 190 C 452 258 320 282 196 266 C 88 252 28 224 46 158 Z"
        fill="#e9d9a8"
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

      {/* sazlar */}
      <g stroke="#3f8f4f" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M84 232c-6-18-4-36 4-52M96 236c-2-22 2-40 10-56M446 236c6-20 4-38-4-54" />
      </g>
      <g fill="#8a5a2b">
        <ellipse cx="87" cy="176" rx="5" ry="10" />
        <ellipse cx="107" cy="176" rx="5" ry="10" />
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
      <g fill="#fdf8f2" stroke="#d9cfc0" strokeWidth="3">
        <path d="M28 62l16-14 16 14v70H28z" />
        <path d="M108 52l16-14 16 14v80h-32z" />
        <path d="M188 42l16-14 16 14v90h-32z" />
        <path d="M268 32l16-14 16 14v100h-32z" />
        <path d="M348 32l16-14 16 14v100h-32z" />
        <path d="M428 42l16-14 16 14v90h-32z" />
        <path d="M508 52l16-14 16 14v80h-32z" />
      </g>
      <g fill="#fdf8f2" stroke="#d9cfc0" strokeWidth="3">
        <path d="M8 78h604v16H8z" />
        <path d="M8 112h604v14H8z" />
      </g>
    </svg>
  );
}

/** Kovan (arı evi). */
export function Hive() {
  return (
    <svg className="farm-hive" viewBox="0 0 120 210" aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="202" rx="34" ry="6" fill="#2b4a22" opacity="0.16" />
      <rect x="52" y="150" width="16" height="52" fill="#a9744f" />
      <rect x="24" y="52" width="72" height="24" rx="4" fill="#f4b942" />
      <rect x="22" y="78" width="76" height="26" rx="4" fill="#e8a72f" />
      <rect x="24" y="106" width="72" height="26" rx="4" fill="#f4b942" />
      <rect x="26" y="134" width="68" height="18" rx="4" fill="#e8a72f" />
      <path d="M14 54 L60 26 L106 54 Z" fill="#b5462f" />
      <rect x="50" y="120" width="20" height="12" rx="6" fill="#5b3a31" />
      <circle cx="60" cy="90" r="4" fill="#5b3a31" opacity="0.5" />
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

/** "Burada kim yaşıyor?" tabelası. */
export function HomeSign({
  label,
  tone = '#c98f4e',
  className = '',
}: {
  label: string;
  tone?: string;
  className?: string;
}) {
  return (
    <span className={`farm-sign ${className}`} style={{ background: tone }} aria-hidden="true">
      {label}
    </span>
  );
}
