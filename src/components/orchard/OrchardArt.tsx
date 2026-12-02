import type { Word } from '../../data/words';
import type { PlotStage } from '../../data/orchard';
import { WordArt } from '../WordArt';

export type FarmerAction = 'idle' | 'plant' | 'water' | 'harvest';

/** Tarla sahnesinin bütüncül arka planı: gökyüzü, uzak tepeler, çit, çayır ve traktör yolları. */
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
          <stop offset="0" stopColor="#e7c694" />
          <stop offset="0.5" stopColor="#d9b27a" />
          <stop offset="1" stopColor="#c99c62" />
        </linearGradient>
      </defs>

      {/* Gökyüzü (yalnızca üst %22) */}
      <rect width="1600" height="1000" fill="url(#orchard-sky)" />

      {/* Güneş ve bulutlar */}
      <circle cx="1470" cy="86" r="46" fill="#ffd864" opacity="0.95" />
      <circle cx="1470" cy="86" r="64" fill="#ffe899" opacity="0.35" />
      <g fill="#ffffff" opacity="0.88">
        <ellipse cx="260" cy="88" rx="70" ry="22" />
        <ellipse cx="305" cy="78" rx="44" ry="20" />
        <ellipse cx="890" cy="108" rx="58" ry="18" />
        <ellipse cx="928" cy="98" rx="34" ry="16" />
      </g>

      {/* Uzak tepeler */}
      <path
        d="M0 168 Q 260 120 560 156 T 1120 144 Q 1380 122 1600 158 V 1000 H 0 Z"
        fill="#cdeeb8"
      />

      {/* Ana yeşil tarla zemini (y=215'ten en alta kadar) */}
      <path
        d="M0 222 Q 400 198 820 218 T 1600 212 V 1000 H 0 Z"
        fill="url(#orchard-meadow)"
      />

      {/* Çayır ton geçişleri */}
      <g fill="#84cb6c" opacity="0.45">
        <ellipse cx="320" cy="390" rx="260" ry="60" />
        <ellipse cx="1220" cy="390" rx="280" ry="65" />
        <ellipse cx="480" cy="740" rx="320" ry="70" />
        <ellipse cx="1180" cy="740" rx="290" ry="65" />
      </g>

      {/* Arka plan ağaçları & küçük kulübe (ufukta, bostanların üstünde) */}
      <g transform="translate(86 112)">
        <rect x="26" y="64" width="14" height="44" rx="4" fill="#9a6944" />
        <circle cx="33" cy="52" r="34" fill="#68b658" />
        <circle cx="16" cy="58" r="22" fill="#78c766" />
        <circle cx="50" cy="58" r="22" fill="#5aa84c" />
      </g>
      <g transform="translate(1335 120)">
        <rect x="16" y="42" width="76" height="54" rx="5" fill="#e9d2b0" stroke="#b38458" strokeWidth="4" />
        <path d="M6 46 L54 14 L102 46 Z" fill="#c95b42" stroke="#8f3b28" strokeWidth="4" strokeLinejoin="round" />
        <rect x="42" y="60" width="24" height="36" rx="3" fill="#9c6b45" />
      </g>

      {/* Ufuk boyunca ahşap tarla çiti (y=198..236 — bostanların üstünde kalır) */}
      <g fill="#c99a63" stroke="#9e6d42" strokeWidth="3">
        <rect x="0" y="206" width="1600" height="8" />
        <rect x="0" y="224" width="1600" height="8" />
        {[40, 180, 320, 460, 600, 740, 880, 1020, 1160, 1300, 1440, 1560].map((x) => (
          <rect key={x} x={x} y="192" width="14" height="50" rx="4" />
        ))}
      </g>

      {/* Bağlantılı toprak traktör yolları: sol giriş + bostan sıraları arası ana yol + alt yol */}
      {/* Sol bağlantı dikey traktör yolu */}
      <path
        d="M52 542 C52 518 96 518 118 540 L118 920 C118 946 52 946 52 920 Z"
        fill="url(#orchard-road)"
      />
      {/* 1. ve 2. bostan sırası arasındaki yatay ana traktör yolu */}
      <path
        d="M0 532 Q 400 524 800 530 T 1600 526 V 604 Q 1200 610 800 606 T 0 608 Z"
        fill="url(#orchard-road)"
      />
      {/* En alttaki yatay traktör yolu */}
      <path
        d="M0 868 Q 420 860 820 866 T 1600 862 V 964 H 0 Z"
        fill="url(#orchard-road)"
      />

      {/* Yol kenarı yumuşak toprak-çimen geçişi ve traktör tekerlek izleri */}
      <g stroke="#b68750" strokeWidth="4" opacity="0.45" fill="none" strokeDasharray="24 16">
        <path d="M0 554 Q 400 548 800 554 T 1600 550" />
        <path d="M0 584 Q 400 578 800 584 T 1600 580" />
        <path d="M0 900 Q 420 894 820 900 T 1600 896" />
        <path d="M0 932 Q 420 926 820 932 T 1600 928" />
      </g>

      {/* Çim tutamları ve minik papatyalar (yol ve çayır kenarlarında) */}
      <g stroke="#59a64d" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M180 284v-14M188 284v-18M196 284v-11" />
        <path d="M1420 296v-14M1428 296v-18M1436 296v-11" />
        <path d="M210 854v-14M218 854v-18M1360 854v-14M1368 854v-17" />
      </g>
      <g>
        <circle cx="164" cy="288" r="5" fill="#fff7d6" />
        <circle cx="164" cy="288" r="2.2" fill="#f4b942" />
        <circle cx="1454" cy="300" r="5" fill="#fff7d6" />
        <circle cx="1454" cy="300" r="2.2" fill="#f4b942" />
        <circle cx="1390" cy="848" r="5" fill="#ffd8e4" />
        <circle cx="1390" cy="848" r="2.2" fill="#f4b942" />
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
 * Zeminle birleşik 2.5D perspektifli ahşap çerçeveli toprak bostan yatağı ve üzerindeki bitki.
 * Taban çimeni ve öndeki ot tutamları ile zemine gömülü görünür.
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

  return (
    <div className="orchard-bed-wrap">
      <svg viewBox="0 0 180 112" className="orchard-bed__svg" aria-hidden="true">
        {/* Çim zemine oturma gölgesi */}
        <ellipse cx="90" cy="96" rx="82" ry="12" fill="#4B883A" opacity="0.32" />

        {/* Hafif dış toprak/çim kaynaşma çerçevesi (2.5D trapez perspektif) */}
        <path
          d="M24 52 L156 52 L170 88 L10 88 Z"
          fill="#BA8754"
          stroke={frameStroke}
          strokeWidth={highlight === 'none' ? '3' : '4.5'}
          strokeLinejoin="round"
        />
        {/* Ön ahşap tahta yüzeyi */}
        <path
          d="M10 88 L170 88 L168 100 Q 90 105 12 100 Z"
          fill="#9E6C40"
          stroke="#734926"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="56" y1="90" x2="55" y2="101" stroke="#734926" strokeWidth="2" opacity="0.6" />
        <line x1="124" y1="90" x2="125" y2="101" stroke="#734926" strokeWidth="2" opacity="0.6" />

        {/* Köşe ahşap kazıkları */}
        <rect x="20" y="45" width="9" height="13" rx="2.5" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="151" y="45" width="9" height="13" rx="2.5" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="8" y="81" width="11" height="20" rx="3" fill="#B5804D" stroke="#734926" strokeWidth="2" />
        <rect x="161" y="81" width="11" height="20" rx="3" fill="#B5804D" stroke="#734926" strokeWidth="2" />

        {/* İç toprak yatağı + sürülmüş tarla karıkları */}
        <path
          d="M29 56 L151 56 L161 84 L19 84 Z"
          fill={soilTop}
        />
        <path
          d="M22 72 L158 72 L161 84 L19 84 Z"
          fill={soilMid}
          opacity="0.7"
        />
        {/* Doğal karık çizgileri & toprak kesekleri */}
        <path d="M32 63 Q 90 60 148 63" stroke={ridgeColor} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M27 71 Q 90 68 153 71" stroke={ridgeColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d="M23 79 Q 90 76 157 79" stroke={ridgeColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.8" />
        <circle cx="44" cy="67" r="2" fill={ridgeColor} opacity="0.55" />
        <circle cx="136" cy="75" r="2.2" fill={ridgeColor} opacity="0.55" />

        {/* Sulamaya hazır damla ışıltısı (toprağın kenarında küçük mavi damla) */}
        {highlight === 'needsWater' ? (
          <path
            d="M150 61c-3.5 5-5 8-5 10.5a5 5 0 0010 0c0-2.5-1.5-5.5-5-10.5z"
            fill="#72C5F8"
            stroke="#2B7EC0"
            strokeWidth="1.5"
          />
        ) : null}

        {/* Bostanın önüne doğru çıkan çimen tutamları: zeminle birleşme noktası */}
        <g stroke="#59A64D" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M22 103l-3-9M27 104l1-11M32 103l4-8" />
          <path d="M84 105l-2-8M90 105v-10M96 105l3-8" />
          <path d="M146 103l-3-8M152 104l1-11M157 103l3-9" />
        </g>

        {/* Aşama 1: Toprağa gömülü tohumlar */}
        {stage === 1 ? (
          <g>
            <ellipse cx="70" cy="68" rx="6" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" transform="rotate(-16 70 68)" />
            <ellipse cx="90" cy="64" rx="6.2" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" />
            <ellipse cx="110" cy="68" rx="6" ry="3.8" fill="#F2D184" stroke="#9C6E2E" strokeWidth="1.4" transform="rotate(16 110 68)" />
          </g>
        ) : null}

        {/* Aşama 2: İki sıra taze yeşil filiz */}
        {stage === 2 ? (
          <g>
            {[64, 114].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy="70" rx="11" ry="4" fill={ridgeColor} opacity="0.6" />
                <path d={`M${cx} 69V46`} stroke="#4BA04E" strokeWidth="4" strokeLinecap="round" />
                <path
                  d={`M${cx} 51c-10-11-21-7-18 3 4 5 12 4 18-3z`}
                  fill="#7AD268"
                  stroke="#3A863D"
                  strokeWidth="1.5"
                />
                <path
                  d={`M${cx} 49c10-11 21-7 18 3-4 5-12 4-18-3z`}
                  fill="#66C255"
                  stroke="#3A863D"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </g>
        ) : null}

        {/* Aşama 3: Çiçekli yapraklı gür fide */}
        {stage === 3 ? (
          <g>
            <ellipse cx="90" cy="72" rx="28" ry="6" fill={ridgeColor} opacity="0.6" />
            <path d="M90 70V34" stroke="#3D8A40" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M90 60c-14-11-29-5-24 7 6 7 16 4 24-7z" fill="#63BE52" stroke="#357A38" strokeWidth="1.6" />
            <path d="M90 60c14-11 29-5 24 7-6 7-16 4-24-7z" fill="#77CE65" stroke="#357A38" strokeWidth="1.6" />
            <path d="M90 43c-12-12-24-7-20 4 4 6 13 4 20-4z" fill="#83D970" stroke="#357A38" strokeWidth="1.6" />
            <path d="M90 43c12-12 24-7 20 4-4 6-13 4-20-4z" fill="#74CC62" stroke="#357A38" strokeWidth="1.6" />
            <circle cx="72" cy="34" r="5" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.8" />
            <circle cx="108" cy="32" r="5" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.8" />
            <circle cx="90" cy="24" r="5.8" fill="#FFF8DC" stroke="#F4C542" strokeWidth="1.8" />
            <circle cx="90" cy="24" r="2.2" fill="#F4A259" />
          </g>
        ) : null}

        {/* Aşama 4 alt yaprak yatağı */}
        {stage === 4 ? (
          <g>
            <ellipse cx="90" cy="73" rx="34" ry="7" fill={ridgeColor} opacity="0.55" />
            <path d="M88 71c-18-10-35-3-30 9 7 7 20 4 30-9z" fill="#52B547" stroke="#2D7827" strokeWidth="1.8" />
            <path d="M92 71c18-10 35-3 30 9-7 7-20 4-30-9z" fill="#65C958" stroke="#2D7827" strokeWidth="1.8" />
          </g>
        ) : null}
      </svg>

      {/* Aşama 4 olgun meyve/sebze görseli doğrudan bostan yapraklarının üstüne oturur */}
      {stage === 4 ? (
        <div className="orchard-bed__produce">
          {word ? <WordArt wordId={word.id} emoji={word.emoji} /> : '🍎'}
        </div>
      ) : null}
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
      <div className="orchard-tractor__cargo">
        {loadedWords.slice(0, 4).map((w, idx) => (
          <span key={`${w.id}-${idx}`} className="orchard-tractor__item">
            <WordArt wordId={w.id} emoji={w.emoji} />
          </span>
        ))}
      </div>

      <svg viewBox="0 0 210 82" className="orchard-tractor__svg">
        <rect x="6" y="26" width="84" height="32" rx="4" fill="#D99B52" stroke="#8C5B28" strokeWidth="2.4" />
        <line x1="6" y1="37" x2="90" y2="37" stroke="#8C5B28" strokeWidth="2" />
        <line x1="6" y1="48" x2="90" y2="48" stroke="#8C5B28" strokeWidth="2" />
        <line x1="34" y1="26" x2="34" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <line x1="62" y1="26" x2="62" y2="58" stroke="#8C5B28" strokeWidth="2" />
        <rect x="4" y="57" width="88" height="6" rx="2.5" fill="#5D564E" />
        <line x1="90" y1="56" x2="112" y2="56" stroke="#4D463F" strokeWidth="4" strokeLinecap="round" />

        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="28" cy="65" r="11" fill="#3D3A35" />
          <circle cx="28" cy="65" r="5" fill="#D9D3C7" />
        </g>
        <g className={rolling ? 'orchard-wheel is-spinning' : 'orchard-wheel'}>
          <circle cx="68" cy="65" r="11" fill="#3D3A35" />
          <circle cx="68" cy="65" r="5" fill="#D9D3C7" />
        </g>

        <rect x="164" y="14" width="5" height="16" rx="2" fill="#5D564E" />
        <path d="M116 14h30c3 0 5 2 5 5v18h-38V19c0-3 1-5 3-5z" fill="#E65C47" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="121" y="19" width="22" height="14" rx="2.5" fill="#D5F0FF" stroke="#6FA6C9" strokeWidth="1.5" />
        <rect x="148" y="30" width="38" height="22" rx="5" fill="#F06D58" stroke="#9C3424" strokeWidth="2.3" />
        <rect x="112" y="42" width="74" height="12" rx="3" fill="#D94E3A" />
        <circle cx="184" cy="40" r="3.5" fill="#FFE082" />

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
