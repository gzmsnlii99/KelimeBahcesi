import type { ReactElement } from 'react';

type GrowingFormFn = () => ReactElement;

/**
 * Meyve ve sebzelerin dalda, sırıkta veya toprakta BÜYÜRKENKİ gerçek görünümleri:
 * soyulmuş muz veya dilimlenmiş karpuz yerine kabuklu muz salkımı, bütün karpuz, bütün kivi vb.
 */
const GROWING_ART: Record<string, GrowingFormFn> = {
  // ── Ağaç Meyveleri (dalda bütün halde) ──
  elma: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 8c1-4 4-6 6-5" stroke="#5D4037" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M18 9c4-3 8-2 9 2-3 2-7 1-9-2z" fill="#43A047" />
      <path
        d="M18 11c-5-2-11 2-11 9 0 7 5 12 9 12 1.2 0 1.8-.6 2-.6s.8.6 2 .6c4 0 9-5 9-12 0-7-6-11-11-9z"
        fill="#E53935"
        stroke="#B71C1C"
        strokeWidth="1.2"
      />
      <ellipse cx="13" cy="17" rx="2.5" ry="4" fill="#FF8A80" opacity="0.55" transform="rotate(-18 13 17)" />
    </svg>
  ),
  portakal: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7V4" stroke="#5D4037" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 8c4-3 8-2 9 2-3 2-7 1-9-2z" fill="#43A047" />
      <circle cx="18" cy="21" r="11.5" fill="#FB8C00" stroke="#E65100" strokeWidth="1.2" />
      <ellipse cx="14" cy="16" rx="3" ry="2" fill="#FFCC80" opacity="0.65" transform="rotate(-25 14 16)" />
    </svg>
  ),
  mandalina: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 9V6" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9c4-3 8-2 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <ellipse cx="18" cy="21.5" rx="12" ry="10" fill="#FF7B14" stroke="#D85600" strokeWidth="1.2" />
      <ellipse cx="14" cy="17" rx="3" ry="1.8" fill="#FFBC70" opacity="0.6" transform="rotate(-20 14 17)" />
    </svg>
  ),
  limon: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 8V5" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9c4-3 8-1 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <path
        d="M7 21c0-5 5-10 11-10s11 5 11 10c0 5-5 10-11 10S7 26 7 21z"
        fill="#FDD835"
        stroke="#C0A010"
        strokeWidth="1.2"
      />
      <circle cx="6.5" cy="21" r="2.2" fill="#FDD835" />
      <circle cx="29.5" cy="21" r="2.2" fill="#FDD835" />
      <ellipse cx="14" cy="17" rx="3" ry="1.6" fill="#FFF59D" opacity="0.7" />
    </svg>
  ),
  armut: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 8c0-3 2-5 4-5" stroke="#5D4037" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M18 9c4-3 7-2 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <path
        d="M18 9c-3.5 0-5.5 3.5-5.5 7 0 2.5-3.5 5-3.5 9.5 0 4.8 4 7.5 9 7.5s9-2.7 9-7.5c0-4.5-3.5-7-3.5-9.5 0-3.5-2-7-5.5-7z"
        fill="#AED548"
        stroke="#7CB342"
        strokeWidth="1.2"
      />
      <ellipse cx="14.5" cy="23" rx="2" ry="3.5" fill="#DCEDC8" opacity="0.6" />
    </svg>
  ),
  kiraz: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 5C14 11 11 17 11 22M18 5c4 6 7 12 7 17" stroke="#558B2F" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="11" cy="25" r="6.5" fill="#D32F2F" stroke="#9A1B1B" strokeWidth="1.1" />
      <circle cx="25" cy="25" r="6.5" fill="#C62828" stroke="#9A1B1B" strokeWidth="1.1" />
      <circle cx="9" cy="22.5" r="1.6" fill="#FF8A80" opacity="0.7" />
      <circle cx="23" cy="22.5" r="1.6" fill="#FF8A80" opacity="0.7" />
    </svg>
  ),
  visne: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 5C14 11 11 17 11 22M18 5c4 6 7 12 7 17" stroke="#558B2F" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="11" cy="25" r="6.2" fill="#880E27" stroke="#560016" strokeWidth="1.1" />
      <circle cx="25" cy="25" r="6.2" fill="#7A0B22" stroke="#560016" strokeWidth="1.1" />
      <circle cx="9.2" cy="22.8" r="1.4" fill="#F48FB1" opacity="0.6" />
      <circle cx="23.2" cy="22.8" r="1.4" fill="#F48FB1" opacity="0.6" />
    </svg>
  ),
  seftali: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 9V6" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9c4-3 8-2 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <circle cx="18" cy="21" r="11" fill="#FF9E66" stroke="#E06D3B" strokeWidth="1.2" />
      <path d="M18 11c-2 6-2 13 0 20" stroke="#E06D3B" strokeWidth="1.3" opacity="0.55" fill="none" />
      <circle cx="22" cy="18" r="5" fill="#FF6E60" opacity="0.45" />
    </svg>
  ),
  kayisi: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 9V6" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="21" r="10.5" fill="#FFA726" stroke="#E65100" strokeWidth="1.2" />
      <path d="M18 11c-1.5 6-1.5 13 0 19" stroke="#E65100" strokeWidth="1.2" opacity="0.45" fill="none" />
      <ellipse cx="14" cy="17" rx="2.5" ry="3.5" fill="#FFE0B2" opacity="0.55" />
    </svg>
  ),
  erik: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 9V6" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9c4-3 8-2 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <circle cx="18" cy="21" r="10.5" fill="#6AC43E" stroke="#3D8A20" strokeWidth="1.2" />
      <ellipse cx="14" cy="17" rx="2.5" ry="4" fill="#B2F27A" opacity="0.6" transform="rotate(-15 14 17)" />
    </svg>
  ),
  incir: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 6V3" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M18 7c-3 0-4 4-6 7-3 4-4 7-4 10a10 10 0 0020 0c0-3-1-6-4-10-2-3-3-7-6-7z"
        fill="#7E4288"
        stroke="#4A1E54"
        strokeWidth="1.2"
      />
      <ellipse cx="14.5" cy="21" rx="2.2" ry="4" fill="#BA68C8" opacity="0.45" transform="rotate(-10 14.5 21)" />
    </svg>
  ),
  nar: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M14 9l2-4 2 3 2-3 2 4z" fill="#B71C1C" />
      <circle cx="18" cy="21" r="11" fill="#D32F2F" stroke="#8E0000" strokeWidth="1.2" />
      <ellipse cx="14" cy="17" rx="2.5" ry="3.5" fill="#FF8A80" opacity="0.5" />
    </svg>
  ),
  ayva: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 8V5" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 9c4-3 7-2 8 2-3 2-6 1-8-2z" fill="#43A047" />
      <path
        d="M18 10c-5 0-9 5-9 11 0 6 4 11 9 11s9-5 9-11c0-6-4-11-9-11z"
        fill="#F4D03F"
        stroke="#B7950B"
        strokeWidth="1.2"
      />
      <ellipse cx="14" cy="18" rx="2.5" ry="4" fill="#FCF3CF" opacity="0.6" />
    </svg>
  ),
  dut: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7V4" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      {[
        [16, 12], [20, 12], [14, 17], [18, 17], [22, 17], [15, 22], [19, 22], [17, 27],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#F8ECEF" stroke="#C79FA9" strokeWidth="1" />
      ))}
    </svg>
  ),

  // ── Muz Ağacı (dalda KABUKLU sarı-yeşil muz salkımı!) ──
  muz: () => (
    <svg viewBox="0 0 42 42" className="orchard-grow-svg" aria-hidden="true">
      {/* Kalın salkım sapı */}
      <path d="M21 3v9" stroke="#689F38" strokeWidth="3.5" strokeLinecap="round" />
      {/* Kabuklu kapalı muzlar (demet/tarak halinde) */}
      <path
        d="M19 10 C11 14 8 23 11 32 C13 33 15 31 15 28 C14 22 16 16 21 13 Z"
        fill="#E6C229"
        stroke="#9E7E08"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M21 11 C17 17 16 26 20 35 C22.5 35 24 33 23.5 30 C22 23 22 17 24 12 Z"
        fill="#F4D03F"
        stroke="#9E7E08"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M23 10 C29 15 32 24 29 33 C27 34 25.5 32 25.5 29 C26.5 22 25 16 21 13 Z"
        fill="#FAD956"
        stroke="#9E7E08"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Uçlardaki koyu kabuk uçları */}
      <circle cx="11.5" cy="32.5" r="1.2" fill="#5D4037" />
      <circle cx="20.5" cy="35" r="1.2" fill="#5D4037" />
      <circle cx="28.5" cy="33" r="1.2" fill="#5D4037" />
    </svg>
  ),

  // ── Sırık & Asma Meyve/Sebzeleri (kabuklu ve bütün halde!) ──
  uzum: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v5" stroke="#558B2F" strokeWidth="2.2" strokeLinecap="round" />
      {[
        [14, 12], [18, 12], [22, 12], [12, 17], [16, 17], [20, 17], [24, 17], [15, 22], [19, 22], [17, 27],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.8" fill="#7B1FA2" stroke="#4A148C" strokeWidth="1" />
      ))}
    </svg>
  ),
  kivi: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7V4" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" />
      {/* Bütün tüylü kahverengi kivi (dilim değil!) */}
      <ellipse cx="18" cy="20" rx="9" ry="11.5" fill="#8D6E48" stroke="#5D4026" strokeWidth="1.3" />
      <path d="M14 14l2 1M21 17l-2 1M15 24l2-1M20 26l-2-1" stroke="#5D4026" strokeWidth="1" opacity="0.6" />
    </svg>
  ),
  domates: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7V4" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="20" r="11" fill="#E53935" stroke="#B71C1C" strokeWidth="1.2" />
      <path d="M18 9l-3 4 3-1 3 1zM13 11l5 1 5-1" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" fill="none" />
      <ellipse cx="14" cy="16" rx="2.5" ry="3.5" fill="#FF8A80" opacity="0.55" />
    </svg>
  ),
  salatalik: () => (
    <svg viewBox="0 0 36 42" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2.2" strokeLinecap="round" />
      {/* Daldan sarkan BÜTÜN salatalık (dilim yok!) */}
      <rect x="12" y="8" width="12" height="29" rx="6" fill="#2E7D32" stroke="#1B5E20" strokeWidth="1.3" />
      <path d="M15 13v18M20 15v17" stroke="#1B5E20" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
      <circle cx="16" cy="16" r="0.9" fill="#66BB6A" />
      <circle cx="20" cy="22" r="0.9" fill="#66BB6A" />
      <circle cx="16" cy="28" r="0.9" fill="#66BB6A" />
    </svg>
  ),
  biber: () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M14 9c0-2 8-2 8 0l2 17c1 6-2 10-4 10-2 0-4-4-5-10z"
        fill="#9CCC65"
        stroke="#558B2F"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  ),
  patlican: () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M14 10h8c2 5 5 12 4 19-1 5-4 8-8 8s-7-3-8-8c-1-7 2-14 4-19z"
        fill="#6A1B9A"
        stroke="#4A148C"
        strokeWidth="1.3"
      />
      <path d="M13 10l5-3 5 3-3 4-2-2-2 2z" fill="#43A047" />
    </svg>
  ),
  bezelye: () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M15 8c6 3 9 14 4 27-4-4-6-16-4-27z"
        fill="#7CB342"
        stroke="#33691E"
        strokeWidth="1.3"
      />
      <circle cx="17.5" cy="15" r="2.2" fill="#AED581" />
      <circle cx="18" cy="21" r="2.2" fill="#AED581" />
      <circle cx="17.5" cy="27" r="2.2" fill="#AED581" />
    </svg>
  ),
  'taze-fasulye': () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" />
      <path d="M15 8c-4 10-3 20 1 28 3-7 3-18-1-28z" fill="#8BC34A" stroke="#33691E" strokeWidth="1.2" />
      <path d="M20 8c4 10 3 20-1 28-3-7-3-18 1-28z" fill="#7CB342" stroke="#33691E" strokeWidth="1.2" />
    </svg>
  ),
  bamya: () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 4v4" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 9h8l-2 25-2 3-2-3z" fill="#689F38" stroke="#33691E" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="18" y1="9" x2="18" y2="35" stroke="#33691E" strokeWidth="1" opacity="0.55" />
    </svg>
  ),

  // ── Uzun Gövdeli (Mısır & Pırasa) ──
  misir: () => (
    <svg viewBox="0 0 36 40" className="orchard-grow-svg" aria-hidden="true">
      <ellipse cx="18" cy="20" rx="6.5" ry="13" fill="#FDD835" stroke="#C0A010" strokeWidth="1.2" />
      <path d="M13 15h10M12 20h12M13 25h10M18 8v24" stroke="#E0A800" strokeWidth="1" opacity="0.65" />
      <path d="M11 22c0 8 4 13 7 14-2-5-3-10-4-14z" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1.1" />
      <path d="M25 22c0 8-4 13-7 14 2-5 3-10 4-14z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="1.1" />
    </svg>
  ),
  pirasa: () => (
    <svg viewBox="0 0 36 42" className="orchard-grow-svg" aria-hidden="true">
      <rect x="14" y="18" width="8" height="20" rx="3" fill="#F1F8E9" stroke="#9CCC65" strokeWidth="1.2" />
      <path d="M14 20l-6-14h5l4 14z" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1.1" />
      <path d="M22 20l6-14h-5l-4 14z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="1.1" />
    </svg>
  ),

  // ── Kök / Yumru Sebzeler (toprağa yarı gömülü bütün halde!) ──
  havuc: () => (
    <svg viewBox="0 0 40 40" className="orchard-grow-svg" aria-hidden="true">
      <path d="M13 11l14 0-5 24c-.5 2-3.5 2-4 0z" fill="#FB8C00" stroke="#D85600" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M16 17h6M17 23h5" stroke="#D85600" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    </svg>
  ),
  patates: () => (
    <svg viewBox="0 0 44 36" className="orchard-grow-svg" aria-hidden="true">
      <ellipse cx="16" cy="21" rx="10" ry="7.5" fill="#D4A36A" stroke="#9E6D3B" strokeWidth="1.2" />
      <ellipse cx="29" cy="23" rx="9" ry="7" fill="#C69156" stroke="#8C5B2E" strokeWidth="1.2" />
      <circle cx="14" cy="20" r="1" fill="#8C5B2E" />
      <circle cx="31" cy="22" r="1" fill="#8C5B2E" />
    </svg>
  ),
  sogan: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7c-7 5-10 10-10 15a10 10 0 0020 0c0-5-3-10-10-15z" fill="#E8B86D" stroke="#A67432" strokeWidth="1.3" />
      <path d="M18 8c-3 6-3 15 0 23M18 8c3 6 3 15 0 23" stroke="#C79248" strokeWidth="1" opacity="0.6" fill="none" />
    </svg>
  ),
  sarimsak: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M18 7c-7 5-10 10-10 15a10 10 0 0020 0c0-5-3-10-10-15z" fill="#FFF8EE" stroke="#C9B8A3" strokeWidth="1.3" />
      <path d="M18 8c-3 6-3 15 0 23M18 8c3 6 3 15 0 23" stroke="#D9C8B4" strokeWidth="1.2" fill="none" />
    </svg>
  ),
  turp: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <circle cx="18" cy="19" r="10.5" fill="#E53955" stroke="#9E1B32" strokeWidth="1.3" />
      <ellipse cx="18" cy="25" rx="6" ry="3.5" fill="#FFF5F7" opacity="0.8" />
    </svg>
  ),
  pancar: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <circle cx="18" cy="19" r="11" fill="#8E2452" stroke="#560E2E" strokeWidth="1.3" />
      <ellipse cx="14" cy="15" rx="2.5" ry="3.5" fill="#D86C9A" opacity="0.45" />
    </svg>
  ),
  kereviz: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <ellipse cx="18" cy="21" rx="11.5" ry="10" fill="#E2D3B0" stroke="#9E8C68" strokeWidth="1.3" />
      <path d="M12 27l-2 4M18 28v4M24 27l2 4" stroke="#9E8C68" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),

  // ── Yer Bitkileri (doğrudan toprak üzerinde bütün halde!) ──
  karpuz: () => (
    <svg viewBox="0 0 48 38" className="orchard-grow-svg" aria-hidden="true">
      {/* Toprak üzerinde BÜTÜN koyu yeşil çizgili karpuz (dilim değil!) */}
      <path d="M24 6c0-2 2-4 5-4" stroke="#558B2F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="24" cy="22" rx="18" ry="14" fill="#388E3C" stroke="#1B5E20" strokeWidth="1.4" />
      <path d="M14 9c-4 8-4 18 0 26M24 8v28M34 9c4 8 4 18 0 26" stroke="#1B5E20" strokeWidth="2.8" fill="none" opacity="0.75" />
      <ellipse cx="18" cy="15" rx="4" ry="2.2" fill="#81C784" opacity="0.55" transform="rotate(-20 18 15)" />
    </svg>
  ),
  kavun: () => (
    <svg viewBox="0 0 48 38" className="orchard-grow-svg" aria-hidden="true">
      {/* Toprak üzerinde BÜTÜN Kırkağaç kavunu (dilim yok!) */}
      <path d="M24 6c0-2 2-4 5-4" stroke="#6D4C41" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="24" cy="22" rx="18" ry="13.5" fill="#E8C643" stroke="#9C8218" strokeWidth="1.3" />
      <path
        d="M11 16c8-3 18-3 26 0M9 22c10 2 20 2 30 0M11 28c8 2 18 2 26 0"
        stroke="#2E5E24"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        fill="none"
        opacity="0.8"
      />
    </svg>
  ),
  cilek: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M11 11c0-3 14-3 14 0l-3 3-4-2-4 2z" fill="#43A047" />
      <path
        d="M11 12c-3 2-3 8 1 13 3 4 5 7 6 7s3-3 6-7c4-5 4-11 1-13-4-2-10-2-14 0z"
        fill="#E53935"
        stroke="#B71C1C"
        strokeWidth="1.2"
      />
      <circle cx="15" cy="18" r="0.9" fill="#FFF59D" />
      <circle cx="21" cy="18" r="0.9" fill="#FFF59D" />
      <circle cx="18" cy="24" r="0.9" fill="#FFF59D" />
    </svg>
  ),
  bogurtlen: () => (
    <svg viewBox="0 0 36 36" className="orchard-grow-svg" aria-hidden="true">
      {[
        [15, 13], [21, 13], [13, 18], [18, 17], [23, 18], [15, 23], [20, 23], [18, 27],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.8" fill="#3B2B54" stroke="#1F1430" strokeWidth="1" />
      ))}
    </svg>
  ),
  ananas: () => (
    <svg viewBox="0 0 38 44" className="orchard-grow-svg" aria-hidden="true">
      <path d="M19 16l-8-12 6 6 2-9 2 9 6-6z" fill="#43A047" stroke="#2E7D32" strokeWidth="1.1" strokeLinejoin="round" />
      <ellipse cx="19" cy="29" rx="10" ry="12" fill="#F9A825" stroke="#C67100" strokeWidth="1.3" />
      <path d="M12 23l14 12M26 23L12 35" stroke="#C67100" strokeWidth="1.1" opacity="0.6" />
    </svg>
  ),
  balkabagi: () => (
    <svg viewBox="0 0 46 38" className="orchard-grow-svg" aria-hidden="true">
      <path d="M23 9c0-4 2-6 4-6" stroke="#558B2F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="15" cy="23" rx="9" ry="12" fill="#EF6C00" stroke="#B54800" strokeWidth="1.2" />
      <ellipse cx="31" cy="23" rx="9" ry="12" fill="#EF6C00" stroke="#B54800" strokeWidth="1.2" />
      <ellipse cx="23" cy="23" rx="8.5" ry="12.5" fill="#FB8C00" stroke="#B54800" strokeWidth="1.2" />
    </svg>
  ),
  kabak: () => (
    <svg viewBox="0 0 44 36" className="orchard-grow-svg" aria-hidden="true">
      <path d="M7 22c0-5 7-8 16-7 9 1 15 3 15 7s-6 7-15 7c-9 0-16-2-16-7z" fill="#9CCC65" stroke="#558B2F" strokeWidth="1.3" />
      <path d="M12 20c8 1 16 1 22 0" stroke="#7CB342" strokeWidth="1.2" fill="none" />
    </svg>
  ),
  lahana: () => (
    <svg viewBox="0 0 42 38" className="orchard-grow-svg" aria-hidden="true">
      <circle cx="21" cy="22" r="13" fill="#81C784" stroke="#388E3C" strokeWidth="1.4" />
      <path d="M13 15c6 3 12 3 16 0M11 24c8 4 14 4 20 0" stroke="#4CAF50" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  marul: () => (
    <svg viewBox="0 0 42 38" className="orchard-grow-svg" aria-hidden="true">
      <circle cx="15" cy="22" r="9" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1.2" />
      <circle cx="27" cy="22" r="9" fill="#66BB6A" stroke="#2E7D32" strokeWidth="1.2" />
      <circle cx="21" cy="19" r="10" fill="#81C784" stroke="#2E7D32" strokeWidth="1.2" />
    </svg>
  ),
  ispanak: () => (
    <svg viewBox="0 0 40 38" className="orchard-grow-svg" aria-hidden="true">
      <ellipse cx="14" cy="20" rx="6" ry="10" fill="#388E3C" stroke="#1B5E20" strokeWidth="1.2" transform="rotate(-18 14 20)" />
      <ellipse cx="26" cy="20" rx="6" ry="10" fill="#43A047" stroke="#1B5E20" strokeWidth="1.2" transform="rotate(18 26 20)" />
      <ellipse cx="20" cy="18" rx="6.5" ry="11" fill="#4CAF50" stroke="#1B5E20" strokeWidth="1.2" />
    </svg>
  ),
  brokoli: () => (
    <svg viewBox="0 0 40 38" className="orchard-grow-svg" aria-hidden="true">
      <rect x="16" y="21" width="8" height="12" rx="3" fill="#9CCC65" stroke="#558B2F" strokeWidth="1.2" />
      <circle cx="14" cy="17" r="6" fill="#2E7D32" />
      <circle cx="26" cy="17" r="6" fill="#2E7D32" />
      <circle cx="20" cy="14" r="7" fill="#388E3C" />
    </svg>
  ),
  karnabahar: () => (
    <svg viewBox="0 0 42 38" className="orchard-grow-svg" aria-hidden="true">
      <circle cx="15" cy="18" r="6.5" fill="#FFF8EE" stroke="#D7CCC8" strokeWidth="1.2" />
      <circle cx="27" cy="18" r="6.5" fill="#FFF8EE" stroke="#D7CCC8" strokeWidth="1.2" />
      <circle cx="21" cy="15" r="7.5" fill="#FFFFFF" stroke="#D7CCC8" strokeWidth="1.2" />
      <path d="M9 22c5 8 19 8 24 0" stroke="#43A047" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  ),
  maydanoz: () => (
    <svg viewBox="0 0 40 38" className="orchard-grow-svg" aria-hidden="true">
      <path d="M20 33V16M20 28l-7-9M20 28l7-9" stroke="#2E7D32" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="13" cy="16" r="5" fill="#43A047" />
      <circle cx="27" cy="16" r="5" fill="#43A047" />
      <circle cx="20" cy="12" r="5.5" fill="#66BB6A" />
    </svg>
  ),
  mantar: () => (
    <svg viewBox="0 0 40 38" className="orchard-grow-svg" aria-hidden="true">
      <rect x="16" y="20" width="8" height="13" rx="3" fill="#FFF8EE" stroke="#BCAAA4" strokeWidth="1.2" />
      <path d="M8 22c0-9 5-14 12-14s12 5 12 14z" fill="#D7B899" stroke="#8D6E63" strokeWidth="1.3" />
    </svg>
  ),
};

/** Bostanda büyüyen veya traktör kasasına yüklenen ürünün bütün/kabuklu halini çizer. */
export function OrchardGrowingProduce({ wordId, emoji }: { wordId: string; emoji: string }) {
  const Render = GROWING_ART[wordId];
  if (Render) return <Render />;
  return <span aria-hidden="true">{emoji}</span>;
}
