import type { Word } from '../../data/words';
import type { PlotStage } from '../../data/orchard';
import { WordArt } from '../WordArt';

export type FarmerAction = 'idle' | 'plant' | 'water' | 'harvest';

/** Çiftçi karakteri: ekim, sulama ve hasat sırasında farklı araçlar taşır. */
export function OrchardFarmer({ action }: { action: FarmerAction }) {
  return (
    <svg viewBox="0 0 96 112" className="orchard-farmer__svg" aria-hidden="true">
      {/* Zemin gölgesi */}
      <ellipse cx="48" cy="105" rx="24" ry="5" fill="#4A7A3A" opacity="0.25" />

      {/* Çizmeler */}
      <rect x="33" y="88" width="11" height="14" rx="4" fill="#6D4C41" />
      <rect x="52" y="88" width="11" height="14" rx="4" fill="#6D4C41" />
      <rect x="31" y="97" width="14" height="6" rx="3" fill="#4E342E" />
      <rect x="52" y="97" width="14" height="6" rx="3" fill="#4E342E" />

      {/* Tulum ve gömlek */}
      <rect x="30" y="56" width="36" height="22" rx="10" fill="#E57357" />
      <path d="M33 62h30v28c0 3-2 5-5 5H38c-3 0-5-2-5-5V62z" fill="#4A89C8" />
      <rect x="36" y="57" width="6" height="12" rx="2" fill="#4A89C8" />
      <rect x="54" y="57" width="6" height="12" rx="2" fill="#4A89C8" />
      <circle cx="39" cy="67" r="2" fill="#F4D06F" />
      <circle cx="57" cy="67" r="2" fill="#F4D06F" />
      <rect x="40" y="73" width="16" height="10" rx="3" fill="#3B74AE" />

      {/* Kollar */}
      <path
        d="M31 61c-8 4-11 10-8 16"
        stroke="#E57357"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="23" cy="77" r="4.5" fill="#F9CBA7" />
      <path
        d="M65 61c9 3 13 8 11 15"
        stroke="#E57357"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="76" cy="76" r="4.5" fill="#F9CBA7" />

      {/* İş aleti: ekim küreği / sulama kabı / hasat sepeti */}
      {action === 'water' ? (
        <g transform="translate(66 64)">
          <rect x="4" y="6" width="18" height="14" rx="4" fill="#5DA9E9" stroke="#367BB5" strokeWidth="1.5" />
          <path d="M22 10l8-5v6l-8 3z" fill="#5DA9E9" stroke="#367BB5" strokeWidth="1.3" />
          <path d="M8 6c0-5 10-5 10 0" stroke="#367BB5" strokeWidth="2.4" fill="none" />
        </g>
      ) : action === 'harvest' ? (
        <g transform="translate(62 66)">
          <path d="M2 8h22l-3 12H5z" fill="#D99B52" stroke="#8C5B28" strokeWidth="1.5" />
          <path d="M5 8c3-7 13-7 16 0" stroke="#8C5B28" strokeWidth="2" fill="none" />
          <circle cx="10" cy="7" r="3.5" fill="#EF5350" />
          <circle cx="16" cy="7" r="3.5" fill="#FFA726" />
        </g>
      ) : (
        <g transform="translate(70 62)">
          <rect x="4" y="10" width="3.5" height="10" rx="1.5" fill="#8D6E63" />
          <path d="M2 10l4-8 4 8z" fill="#90A4AE" stroke="#546E7A" strokeWidth="1.2" />
        </g>
      )}

      {/* Baş */}
      <circle cx="48" cy="40" r="16" fill="#F9CBA7" />
      {/* Yanaklar */}
      <ellipse cx="38" cy="44" rx="3.2" ry="2" fill="#F29999" opacity="0.65" />
      <ellipse cx="58" cy="44" rx="3.2" ry="2" fill="#F29999" opacity="0.65" />
      {/* Gözler & gülümseme */}
      <circle cx="42" cy="39" r="2.2" fill="#3D3A35" />
      <circle cx="54" cy="39" r="2.2" fill="#3D3A35" />
      <path d="M43 46c2.5 3 7.5 3 10 0" stroke="#3D3A35" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Hasır şapka */}
      <path d="M31 28c2-11 32-11 34 0z" fill="#F4C96B" stroke="#C89332" strokeWidth="1.5" />
      <rect x="32" y="25" width="32" height="4" rx="2" fill="#D96B43" />
      <ellipse cx="48" cy="29" rx="26" ry="5.5" fill="#F7D57E" stroke="#C89332" strokeWidth="1.5" />
    </svg>
  );
}

/** Toprak parseli içinde tohum → filiz → fide → olgun bitki görselleri. */
export function OrchardCropArt({
  stage,
  word,
}: {
  stage: PlotStage;
  word?: Word;
}) {
  if (stage === 0) {
    return (
      <svg viewBox="0 0 80 64" className="orchard-crop__svg" aria-hidden="true">
        <path d="M12 46c16-4 40-4 56 0" stroke="#8C5E3C" strokeWidth="3" strokeLinecap="round" opacity="0.45" fill="none" />
        <path d="M18 53c14-3 30-3 44 0" stroke="#8C5E3C" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" fill="none" />
      </svg>
    );
  }

  if (stage === 1) {
    return (
      <svg viewBox="0 0 80 64" className="orchard-crop__svg" aria-hidden="true">
        {/* Küçük toprak tümseği + 3 tohum */}
        <path d="M18 52c8-10 36-10 44 0z" fill="#8B5A38" />
        <ellipse cx="32" cy="44" rx="4" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" transform="rotate(-20 32 44)" />
        <ellipse cx="41" cy="41" rx="4.2" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" />
        <ellipse cx="49" cy="44" rx="4" ry="2.6" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.2" transform="rotate(20 49 44)" />
      </svg>
    );
  }

  if (stage === 2) {
    return (
      <svg viewBox="0 0 80 64" className="orchard-crop__svg" aria-hidden="true">
        <path d="M20 53c8-8 32-8 40 0z" fill="#8B5A38" />
        <path d="M40 49V31" stroke="#4FA052" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M40 34c-8-9-17-6-15 2 3 4 10 3 15-2z" fill="#7AD268" stroke="#3D8A40" strokeWidth="1.3" />
        <path d="M40 32c8-9 17-6 15 2-3 4-10 3-15-2z" fill="#68C456" stroke="#3D8A40" strokeWidth="1.3" />
      </svg>
    );
  }

  if (stage === 3) {
    return (
      <svg viewBox="0 0 80 64" className="orchard-crop__svg" aria-hidden="true">
        <path d="M18 54c9-8 35-8 44 0z" fill="#8B5A38" />
        {/* Yapraklı fide ve küçük çiçek tomurcukları */}
        <path d="M40 50V22" stroke="#3D8A40" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M40 41c-10-8-21-4-18 5 4 5 12 3 18-5z" fill="#63BE52" stroke="#357A38" strokeWidth="1.3" />
        <path d="M40 41c10-8 21-4 18 5-4 5-12 3-18-5z" fill="#77CE65" stroke="#357A38" strokeWidth="1.3" />
        <path d="M40 28c-9-9-18-5-15 3 3 4 10 3 15-3z" fill="#83D970" stroke="#357A38" strokeWidth="1.3" />
        <path d="M40 28c9-9 18-5 15 3-3 4-10 3-15-3z" fill="#74CC62" stroke="#357A38" strokeWidth="1.3" />
        {/* Küçük çiçekler */}
        <circle cx="30" cy="21" r="4" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.5" />
        <circle cx="50" cy="20" r="4" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.5" />
        <circle cx="40" cy="15" r="4.5" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.5" />
        <circle cx="40" cy="15" r="1.8" fill="#F4A259" />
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

/** Hasat edilen meyve/sebzelerin yüklendiği kasalı çiftlik kamyonu. */
export function OrchardTruck({
  loadedWords,
  rolling,
}: {
  loadedWords: Word[];
  rolling: boolean;
}) {
  return (
    <div className={`orchard-truck ${rolling ? 'is-rolling' : ''}`} aria-hidden="true">
      {/* Kasalar ve içindeki toplanmış ürünler */}
      <div className="orchard-truck__cargo">
        {loadedWords.slice(0, 6).map((w, idx) => (
          <span key={`${w.id}-${idx}`} className="orchard-truck__item">
            <WordArt wordId={w.id} emoji={w.emoji} />
          </span>
        ))}
      </div>

      <svg viewBox="0 0 180 86" className="orchard-truck__svg">
        {/* Ahşap kasa yan duvarı */}
        <rect x="8" y="22" width="96" height="36" rx="4" fill="#D99B52" stroke="#8C5B28" strokeWidth="2.5" />
        <line x1="8" y1="34" x2="104" y2="34" stroke="#8C5B28" strokeWidth="2" />
        <line x1="8" y1="46" x2="104" y2="46" stroke="#8C5B28" strokeWidth="2" />
        <line x1="40" y1="22" x2="40" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <line x1="72" y1="22" x2="72" y2="58" stroke="#8C5B28" strokeWidth="2" />

        {/* Kamyon kabini */}
        <path
          d="M104 20h34c7 0 13 5 16 14l14 6c4 2 6 6 6 11v13H104V20z"
          fill="#E86A58"
          stroke="#A63F30"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M112 26h23c4 0 8 4 10 11h-33V26z" fill="#D6F0FF" stroke="#7FB2CF" strokeWidth="1.5" />
        {/* Far */}
        <circle cx="170" cy="49" r="4" fill="#FFE082" />
        {/* Şasi */}
        <rect x="6" y="58" width="168" height="9" rx="4" fill="#5D564E" />

        {/* Tekerlekler */}
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="42" cy="68" r="14" fill="#3D3A35" />
          <circle cx="42" cy="68" r="7" fill="#D9D3C7" />
          <circle cx="42" cy="68" r="2.5" fill="#6E685F" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="140" cy="68" r="14" fill="#3D3A35" />
          <circle cx="140" cy="68" r="7" fill="#D9D3C7" />
          <circle cx="140" cy="68" r="2.5" fill="#6E685F" />
        </g>
      </svg>
    </div>
  );
}
