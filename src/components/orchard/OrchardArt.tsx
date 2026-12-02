import type { Word } from '../../data/words';
import type { PlotStage } from '../../data/orchard';
import { WordArt } from '../WordArt';

export type FarmerAction = 'idle' | 'plant' | 'water' | 'harvest';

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
      {/* Zemin gölgesi */}
      <ellipse cx="48" cy="109" rx="22" ry="5" fill="#4A7A3A" opacity="0.28" />

      {/* Sol bacak (animasyonlu koşu için ayrı grup) */}
      <g className="orchard-leg orchard-leg--l">
        <rect x="35" y="82" width="10" height="17" rx="4" fill="#3B74AE" />
        <rect x="33" y="96" width="14" height="8" rx="3.5" fill="#5D4037" />
        <rect x="32" y="101" width="16" height="4.5" rx="2" fill="#3E2723" />
      </g>

      {/* Sağ bacak */}
      <g className="orchard-leg orchard-leg--r">
        <rect x="51" y="82" width="10" height="17" rx="4" fill="#4A89C8" />
        <rect x="50" y="96" width="14" height="8" rx="3.5" fill="#6D4C41" />
        <rect x="49" y="101" width="16" height="4.5" rx="2" fill="#4E342E" />
      </g>

      {/* Gövde / Gömlek & Tulum */}
      <g className="orchard-torso">
        <rect x="30" y="54" width="36" height="22" rx="10" fill="#E57357" />
        <path d="M33 60h30v26c0 3-2 5-5 5H38c-3 0-5-2-5-5V60z" fill="#4A89C8" />
        <rect x="36" y="55" width="6" height="12" rx="2" fill="#4A89C8" />
        <rect x="54" y="55" width="6" height="12" rx="2" fill="#4A89C8" />
        <circle cx="39" cy="65" r="2" fill="#F4D06F" />
        <circle cx="57" cy="65" r="2" fill="#F4D06F" />
        <rect x="40" y="71" width="16" height="10" rx="3" fill="#3B74AE" />

        {/* Sol kol */}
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

        {/* Sağ kol ve el aleti */}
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

        {/* Baş & Hasır Şapka */}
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
      {/* Sap */}
      <path
        d="M18 28c-9 0-11 16 0 18M24 22c2-11 22-11 24 0"
        stroke="#2F74B5"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Gövde */}
      <rect x="18" y="22" width="32" height="28" rx="7" fill="#5DA9E9" stroke="#2F74B5" strokeWidth="2.4" />
      <ellipse cx="34" cy="24" rx="11" ry="3.2" fill="#A6D7FA" />
      {/* Emzik */}
      <path d="M49 38L68 23l4 5-20 17z" fill="#5DA9E9" stroke="#2F74B5" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="70" cy="25" rx="4.5" ry="6.5" fill="#90CAF9" stroke="#2F74B5" strokeWidth="2" transform="rotate(-38 70 25)" />
      {/* Küçük damla süsü */}
      <path d="M34 31c-3 4-4 6.5-4 8.5a4 4 0 008 0c0-2-1-4.5-4-8.5z" fill="#E3F4FF" />
    </svg>
  );
}

/** Sürüklenebilir Hasat Traktörü aracı ikonu. */
export function TractorToolSvg() {
  return (
    <svg viewBox="0 0 88 64" className="orchard-tool-svg" aria-hidden="true">
      {/* Egzoz dumanı */}
      <circle cx="58" cy="11" r="3.5" fill="#E0ECE4" />
      <rect x="55" y="16" width="4.5" height="12" rx="2" fill="#5D564E" />
      {/* Kabin */}
      <path d="M22 14h24c2 0 4 2 4 4v14H20V18c0-2 1-4 2-4z" fill="#E65C47" stroke="#9C3424" strokeWidth="2.2" />
      <rect x="26" y="18" width="18" height="11" rx="2" fill="#D5F0FF" stroke="#6FA6C9" strokeWidth="1.5" />
      {/* Motor kaputu */}
      <rect x="46" y="26" width="24" height="17" rx="4" fill="#F06D58" stroke="#9C3424" strokeWidth="2.2" />
      <rect x="18" y="34" width="52" height="11" rx="3" fill="#D94E3A" />
      {/* Ön ve arka tekerlek */}
      <circle cx="63" cy="48" r="9.5" fill="#3D3A35" />
      <circle cx="63" cy="48" r="4.5" fill="#F4C96B" />
      <circle cx="29" cy="44" r="14" fill="#3D3A35" />
      <circle cx="29" cy="44" r="7" fill="#F4C96B" />
      <circle cx="29" cy="44" r="2.5" fill="#5D564E" />
    </svg>
  );
}

/** Toprak bostanı içinde aşamalı bitki görselleri. */
export function OrchardCropArt({
  stage,
  word,
}: {
  stage: PlotStage;
  word?: Word;
}) {
  if (stage === 0) {
    return (
      <svg viewBox="0 0 84 60" className="orchard-crop__svg" aria-hidden="true">
        <path d="M10 38c18-5 46-5 64 0" stroke="#7A4C2A" strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
        <path d="M14 48c16-4 40-4 56 0" stroke="#7A4C2A" strokeWidth="2.6" strokeLinecap="round" opacity="0.4" fill="none" />
      </svg>
    );
  }

  if (stage === 1) {
    return (
      <svg viewBox="0 0 84 60" className="orchard-crop__svg" aria-hidden="true">
        <path d="M18 48c9-10 39-10 48 0z" fill="#7D4F2E" />
        <ellipse cx="33" cy="40" rx="4" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" transform="rotate(-20 33 40)" />
        <ellipse cx="42" cy="37" rx="4.2" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" />
        <ellipse cx="51" cy="40" rx="4" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" transform="rotate(20 51 40)" />
      </svg>
    );
  }

  if (stage === 2) {
    return (
      <svg viewBox="0 0 84 60" className="orchard-crop__svg" aria-hidden="true">
        <path d="M20 50c9-8 35-8 44 0z" fill="#7D4F2E" />
        <path d="M42 46V28" stroke="#4FA052" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M42 31c-8-9-17-6-15 2 3 4 10 3 15-2z" fill="#7AD268" stroke="#3D8A40" strokeWidth="1.3" />
        <path d="M42 29c8-9 17-6 15 2-3 4-10 3-15-2z" fill="#68C456" stroke="#3D8A40" strokeWidth="1.3" />
      </svg>
    );
  }

  if (stage === 3) {
    return (
      <svg viewBox="0 0 84 60" className="orchard-crop__svg" aria-hidden="true">
        <path d="M18 51c10-8 38-8 48 0z" fill="#7D4F2E" />
        <path d="M42 47V20" stroke="#3D8A40" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M42 38c-10-8-21-4-18 5 4 5 12 3 18-5z" fill="#63BE52" stroke="#357A38" strokeWidth="1.3" />
        <path d="M42 38c10-8 21-4 18 5-4 5-12 3-18-5z" fill="#77CE65" stroke="#357A38" strokeWidth="1.3" />
        <path d="M42 26c-9-9-18-5-15 3 3 4 10 3 15-3z" fill="#83D970" stroke="#357A38" strokeWidth="1.3" />
        <path d="M42 26c9-9 18-5 15 3-3 4-10 3-15-3z" fill="#74CC62" stroke="#357A38" strokeWidth="1.3" />
        <circle cx="32" cy="19" r="3.8" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.4" />
        <circle cx="52" cy="18" r="3.8" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.4" />
        <circle cx="42" cy="13" r="4.2" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.4" />
        <circle cx="42" cy="13" r="1.7" fill="#F4A259" />
      </svg>
    );
  }

  return (
    <div className="orchard-crop__ripe">
      <div className="orchard-crop__foliage" aria-hidden="true">
        <span className="orchard-crop__leaf orchard-crop__leaf--l" />
        <span className="orchard-crop__leaf orchard-crop__leaf--r" />
      </div>
      <div className="orchard-crop__produce">
        {word ? <WordArt wordId={word.id} emoji={word.emoji} /> : '🍎'}
      </div>
    </div>
  );
}

/** Hasat sırasında bostanların arasındaki yoldan geçen kasalı römorklu traktör. */
export function OrchardTractor({
  loadedWords,
  rolling,
}: {
  loadedWords: Word[];
  rolling: boolean;
}) {
  return (
    <div className={`orchard-tractor ${rolling ? 'is-rolling' : ''}`} aria-hidden="true">
      {/* Römork kasası içindeki toplanan meyve/sebzeler */}
      <div className="orchard-tractor__cargo">
        {loadedWords.slice(0, 4).map((w, idx) => (
          <span key={`${w.id}-${idx}`} className="orchard-tractor__item">
            <WordArt wordId={w.id} emoji={w.emoji} />
          </span>
        ))}
      </div>

      <svg viewBox="0 0 210 82" className="orchard-tractor__svg">
        {/* Römork (ahşap kasa) */}
        <rect x="6" y="26" width="84" height="32" rx="4" fill="#D99B52" stroke="#8C5B28" strokeWidth="2.4" />
        <line x1="6" y1="37" x2="90" y2="37" stroke="#8C5B28" strokeWidth="2" />
        <line x1="6" y1="48" x2="90" y2="48" stroke="#8C5B28" strokeWidth="2" />
        <line x1="34" y1="26" x2="34" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <line x1="62" y1="26" x2="62" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <rect x="4" y="57" width="88" height="6" rx="2.5" fill="#5D564E" />
        {/* Çeki demiri */}
        <line x1="90" y1="56" x2="112" y2="56" stroke="#4D463F" strokeWidth="4" strokeLinecap="round" />

        {/* Römork tekerlekleri */}
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="28" cy="65" r="11" fill="#3D3A35" />
          <circle cx="28" cy="65" r="5" fill="#D9D3C7" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="68" cy="65" r="11" fill="#3D3A35" />
          <circle cx="68" cy="65" r="5" fill="#D9D3C7" />
        </g>

        {/* Traktör */}
        <rect x="164" y="14" width="5" height="16" rx="2" fill="#5D564E" />
        <path d="M116 14h30c3 0 5 2 5 5v18h-38V19c0-3 1-5 3-5z" fill="#E65C47" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="121" y="19" width="22" height="14" rx="2.5" fill="#D5F0FF" stroke="#6FA6C9" strokeWidth="1.5" />
        <rect x="148" y="30" width="38" height="22" rx="5" fill="#F06D58" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="112" y="42" width="74" height="12" rx="3" fill="#D94E3A" />
        <circle cx="184" cy="40" r="3.5" fill="#FFE082" />

        {/* Traktör büyük arka & küçük ön tekerlek */}
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="126" cy="57" r="17" fill="#3D3A35" />
          <circle cx="126" cy="57" r="8.5" fill="#F4C96B" />
          <circle cx="126" cy="57" r="3" fill="#5D564E" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="177" cy="64" r="11.5" fill="#3D3A35" />
          <circle cx="177" cy="64" r="5.5" fill="#F4C96B" />
          <circle cx="177" cy="64" r="2" fill="#5D564E" />
        </g>
      </svg>
    </div>
  );
}
