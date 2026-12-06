import type { RestaurantCharacter } from '../../data/restaurant';

export type CharacterMood = 'idle' | 'speaking' | 'happy' | 'eating' | 'angry';

interface Props {
  character: RestaurantCharacter;
  mood?: CharacterMood;
  className?: string;
}

function HairBack({ character }: { character: RestaurantCharacter }) {
  const { hairStyle, hairColor, headwearColor } = character;
  switch (hairStyle) {
    case 'pigtails':
      return (
        <g fill={hairColor}>
          <circle cx="29" cy="60" r="14" />
          <circle cx="25" cy="73" r="10" />
          <circle cx="111" cy="60" r="14" />
          <circle cx="115" cy="73" r="10" />
          <circle cx="38" cy="54" r="4.5" fill={headwearColor ?? '#F472B6'} />
          <circle cx="102" cy="54" r="4.5" fill={headwearColor ?? '#F472B6'} />
        </g>
      );
    case 'curly-bob':
      return (
        <g fill={hairColor}>
          <circle cx="36" cy="52" r="13" />
          <circle cx="33" cy="68" r="13" />
          <circle cx="39" cy="82" r="10" />
          <circle cx="104" cy="52" r="13" />
          <circle cx="107" cy="68" r="13" />
          <circle cx="101" cy="82" r="10" />
          <circle cx="70" cy="34" r="24" />
        </g>
      );
    case 'headband-bob':
      return (
        <g fill={hairColor}>
          <path d="M36 52 C33 78, 37 92, 48 92 L92 92 C103 92, 107 78, 104 52 C100 30, 40 30, 36 52 Z" />
        </g>
      );
    case 'afro':
      return (
        <g fill={hairColor}>
          <circle cx="70" cy="48" r="35" />
          <circle cx="40" cy="48" r="16" />
          <circle cx="100" cy="48" r="16" />
          <circle cx="52" cy="24" r="16" />
          <circle cx="88" cy="24" r="16" />
        </g>
      );
    case 'long-wave':
      return (
        <g fill={hairColor}>
          <path d="M35 48 C28 74, 30 98, 40 112 L100 112 C110 98, 112 74, 105 48 C98 22, 42 22, 35 48 Z" />
        </g>
      );
    case 'sleek-mid':
      return (
        <g fill={hairColor}>
          <path d="M36 48 C33 74, 36 96, 44 104 L96 104 C104 96, 107 74, 104 48 C99 24, 41 24, 36 48 Z" />
        </g>
      );
    case 'high-bun':
      return (
        <g fill={hairColor}>
          <circle cx="70" cy="18" r="15" />
          <path d="M57 25 Q70 29 83 25" fill="none" stroke={headwearColor ?? '#F59E0B'} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="70" cy="46" rx="31" ry="24" />
        </g>
      );
    case 'silver-curl':
      return (
        <g fill={hairColor}>
          <circle cx="38" cy="54" r="12" />
          <circle cx="37" cy="69" r="11" />
          <circle cx="102" cy="54" r="12" />
          <circle cx="103" cy="69" r="11" />
          <circle cx="70" cy="38" r="28" />
        </g>
      );
    case 'granny-bun':
      return (
        <g>
          <circle cx="70" cy="20" r="13" fill={hairColor} />
          <path
            d="M34 54 C32 30, 50 20, 70 20 C90 20, 108 30, 106 54 L106 96 C94 102, 46 102, 34 96 Z"
            fill={headwearColor ?? '#F8FAFC'}
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
        </g>
      );
    case 'hijab':
      return (
        <g>
          <path
            d="M31 56 C30 26, 48 16, 70 16 C92 16, 110 26, 109 56 L109 102 C95 112, 45 112, 31 102 Z"
            fill={headwearColor ?? '#34A87F'}
          />
          <path
            d="M35 86 Q70 108 105 86 L102 106 Q70 118 38 106 Z"
            fill={headwearColor ?? '#34A87F'}
            opacity="0.92"
          />
        </g>
      );
    case 'braids':
      return (
        <g fill={hairColor}>
          <circle cx="43" cy="30" r="11" />
          <circle cx="97" cy="30" r="11" />
          <circle cx="35" cy="70" r="6.5" />
          <circle cx="33" cy="82" r="6" />
          <circle cx="34" cy="93" r="5" />
          <circle cx="105" cy="70" r="6.5" />
          <circle cx="107" cy="82" r="6" />
          <circle cx="106" cy="93" r="5" />
          <rect x="35" y="34" width="12" height="5" rx="2.5" fill={headwearColor ?? '#FACC15'} />
          <rect x="93" y="34" width="12" height="5" rx="2.5" fill={headwearColor ?? '#FACC15'} />
        </g>
      );
    default:
      return <ellipse cx="70" cy="45" rx="30" ry="23" fill={hairColor} />;
  }
}

function HairFront({ character }: { character: RestaurantCharacter }) {
  const { hairStyle, hairColor, headwearColor } = character;
  switch (hairStyle) {
    case 'pigtails':
      return (
        <path
          d="M40 54 C42 29, 98 29, 100 54 C90 42, 76 42, 70 46 C64 42, 50 42, 40 54 Z"
          fill={hairColor}
        />
      );
    case 'messy':
      return (
        <path
          d="M38 56 C38 30, 56 22, 72 24 C88 22, 103 33, 101 56 C96 44, 89 41, 83 47 C78 39, 71 42, 66 49 C60 40, 48 43, 38 56 Z"
          fill={hairColor}
        />
      );
    case 'curly-bob':
      return (
        <g fill={hairColor}>
          <circle cx="48" cy="39" r="9" />
          <circle cx="62" cy="35" r="9.5" />
          <circle cx="78" cy="35" r="9.5" />
          <circle cx="92" cy="39" r="9" />
        </g>
      );
    case 'cap-short':
      return (
        <g>
          <path d="M40 52 C42 36, 98 36, 100 52 C88 44, 52 44, 40 52 Z" fill={hairColor} />
          {/* Şapka */}
          <path
            d="M39 46 C40 24, 98 24, 100 46 Z"
            fill={headwearColor ?? '#3B82F6'}
          />
          <path
            d="M84 44 L112 48 C114 52, 104 54, 84 50 Z"
            fill={headwearColor ?? '#2563EB'}
            opacity="0.9"
          />
          <path d="M39 45 Q70 41 100 45" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.45" />
        </g>
      );
    case 'headband-bob':
      return (
        <g>
          <path
            d="M40 54 C42 30, 98 30, 100 54 C89 45, 75 43, 70 46 C65 43, 51 45, 40 54 Z"
            fill={hairColor}
          />
          <path
            d="M41 44 Q70 32 99 44"
            fill="none"
            stroke={headwearColor ?? '#EF4444'}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      );
    case 'afro':
      return (
        <g fill={hairColor}>
          <circle cx="52" cy="38" r="9" />
          <circle cx="70" cy="35" r="10" />
          <circle cx="88" cy="38" r="9" />
        </g>
      );
    case 'long-wave':
    case 'sleek-mid':
      return (
        <path
          d="M40 56 C41 30, 99 30, 100 56 C90 42, 78 38, 70 42 C62 38, 50 42, 40 56 Z"
          fill={hairColor}
        />
      );
    case 'quiff':
      return (
        <path
          d="M40 56 C38 35, 50 20, 74 20 C92 20, 103 33, 100 56 C93 43, 82 37, 66 39 C54 41, 45 45, 40 56 Z"
          fill={hairColor}
        />
      );
    case 'hijab':
      return (
        <path
          d="M40 56 C40 31, 100 31, 100 56 C93 38, 47 38, 40 56 Z"
          fill={headwearColor ?? '#34A87F'}
        />
      );
    case 'fade':
      return (
        <path
          d="M42 54 C42 32, 54 25, 70 25 C86 25, 98 32, 98 54 C92 41, 82 38, 70 38 C58 38, 48 41, 42 54 Z"
          fill={hairColor}
        />
      );
    case 'high-bun':
    case 'braids':
      return (
        <path
          d="M41 54 C43 32, 97 32, 99 54 C88 41, 76 39, 70 42 C64 39, 52 41, 41 54 Z"
          fill={hairColor}
        />
      );
    case 'side-part':
    case 'swept-back':
      return (
        <path
          d="M40 55 C41 30, 62 24, 78 26 C93 27, 100 36, 100 55 C92 41, 80 39, 64 40 C51 42, 44 46, 40 55 Z"
          fill={hairColor}
        />
      );
    case 'silver-curl':
      return (
        <g fill={hairColor}>
          <circle cx="51" cy="39" r="8.5" />
          <circle cx="69" cy="36" r="9" />
          <circle cx="88" cy="39" r="8.5" />
        </g>
      );
    case 'receding':
      return (
        <g fill={hairColor}>
          <path d="M40 57 C40 42, 44 34, 52 33 C47 41, 45 47, 42 57 Z" />
          <path d="M100 57 C100 42, 96 34, 88 33 C93 41, 95 47, 98 57 Z" />
          <path d="M55 31 Q70 28 85 31" fill="none" stroke={hairColor} strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        </g>
      );
    case 'granny-bun':
      return (
        <path
          d="M42 53 C46 37, 64 35, 70 41 C76 35, 94 37, 98 53 C88 43, 76 42, 70 46 C64 42, 52 43, 42 53 Z"
          fill={hairColor}
        />
      );
    case 'flat-cap':
      return (
        <g>
          <path d="M41 53 C43 44, 47 42, 46 53 Z" fill={hairColor} />
          <path d="M99 53 C97 44, 93 42, 94 53 Z" fill={hairColor} />
          <path
            d="M36 44 C38 23, 98 22, 102 42 L109 46 C100 48, 48 47, 36 44 Z"
            fill={headwearColor ?? '#57534E'}
          />
          <path d="M41 44 L108 46" stroke="#292524" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'bangs':
    default:
      return (
        <path
          d="M40 54 C42 30, 98 30, 100 54 C93 47, 86 45, 80 51 C73 44, 65 45, 59 51 C52 45, 46 47, 40 54 Z"
          fill={hairColor}
        />
      );
  }
}

function Torso({ character }: { character: RestaurantCharacter }) {
  const { outfitStyle, outfitColor, outfitAccent, skinShadow, headphones } = character;
  return (
    <g>
      {/* Boyun */}
      <rect x="61" y="84" width="18" height="19" rx="7" fill={skinShadow} />
      {/* Üst gövde (yalnızca omuzlar ve göğüs üstü — masanın arkasında oturan görünüm) */}
      <path
        d="M23 132 C24 106, 42 97, 61 97 L79 97 C98 97, 116 106, 117 132 Z"
        fill={outfitColor}
      />

      {outfitStyle === 'tee' && (
        <path d="M57 97 Q70 108 83 97" fill="none" stroke={outfitAccent} strokeWidth="4" strokeLinecap="round" />
      )}

      {outfitStyle === 'hoodie' && (
        <g>
          <path d="M51 98 Q70 112 89 98" fill="none" stroke={outfitAccent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="63" y1="106" x2="63" y2="122" stroke={outfitAccent} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="77" y1="106" x2="77" y2="122" stroke={outfitAccent} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {outfitStyle === 'sweater' && (
        <path d="M54 96 Q70 107 86 96 L83 103 Q70 113 57 103 Z" fill={outfitAccent} />
      )}

      {(outfitStyle === 'polo' || outfitStyle === 'shirt') && (
        <g>
          <polygon points="56,96 70,108 62,110" fill={outfitAccent} />
          <polygon points="84,96 70,108 78,110" fill={outfitAccent} />
          <line x1="70" y1="108" x2="70" y2="131" stroke={outfitAccent} strokeWidth="2" opacity="0.7" />
        </g>
      )}

      {outfitStyle === 'cardigan' && (
        <g>
          <path d="M58 97 L66 132 L74 132 L82 97 Z" fill={outfitAccent} />
          <circle cx="56" cy="112" r="2.2" fill={outfitAccent} opacity="0.8" />
          <circle cx="55" cy="123" r="2.2" fill={outfitAccent} opacity="0.8" />
        </g>
      )}

      {outfitStyle === 'overalls' && (
        <g>
          <path d="M35 104 C44 98, 96 98, 105 104 L105 132 L35 132 Z" fill={outfitAccent} opacity="0.28" />
          <rect x="48" y="99" width="8" height="33" rx="2" fill={outfitColor} stroke={outfitAccent} strokeWidth="1.5" />
          <rect x="84" y="99" width="8" height="33" rx="2" fill={outfitColor} stroke={outfitAccent} strokeWidth="1.5" />
          <rect x="48" y="114" width="44" height="18" rx="3" fill={outfitColor} />
          <circle cx="52" cy="117" r="2" fill="#FFFFFF" />
          <circle cx="88" cy="117" r="2" fill="#FFFFFF" />
        </g>
      )}

      {outfitStyle === 'blouse' && (
        <path
          d="M54 97 Q63 107 70 102 Q77 107 86 97"
          fill="none"
          stroke={outfitAccent}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {headphones && (
        <g>
          <path d="M46 102 Q70 116 94 102" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <rect x="42" y="98" width="9" height="13" rx="4" fill="#334155" />
          <rect x="89" y="98" width="9" height="13" rx="4" fill="#334155" />
        </g>
      )}
    </g>
  );
}

function FacialFeatures({
  character,
  mood,
}: {
  character: RestaurantCharacter;
  mood: CharacterMood;
}) {
  const isAngry = mood === 'angry';
  const isEating = mood === 'eating';
  const isHappy = mood === 'happy' || isEating;
  const isSpeaking = mood === 'speaking';
  const { hairColor, facialHair, freckles, glasses } = character;

  return (
    <g>
      {/* Çiller */}
      {freckles && (
        <g fill="#C67B59" opacity="0.55">
          <circle cx="51" cy="69" r="1.2" />
          <circle cx="55" cy="71" r="1.1" />
          <circle cx="48" cy="72" r="1" />
          <circle cx="89" cy="69" r="1.2" />
          <circle cx="85" cy="71" r="1.1" />
          <circle cx="92" cy="72" r="1" />
        </g>
      )}

      {/* Yanaklar */}
      <ellipse
        cx="49"
        cy="70"
        rx="6"
        ry="3.6"
        fill={isAngry ? '#EF4444' : character.cheek}
        opacity={isAngry ? 0.65 : isHappy ? 0.55 : 0.36}
      />
      <ellipse
        cx="91"
        cy="70"
        rx="6"
        ry="3.6"
        fill={isAngry ? '#EF4444' : character.cheek}
        opacity={isAngry ? 0.65 : isHappy ? 0.55 : 0.36}
      />

      {/* Kaşlar */}
      {isAngry ? (
        <g stroke={hairColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
          <line x1="50" y1="50" x2="62" y2="55" />
          <line x1="90" y1="50" x2="78" y2="55" />
        </g>
      ) : isSpeaking || isHappy ? (
        <g stroke={hairColor} strokeWidth="2.3" strokeLinecap="round" fill="none">
          <path d="M51 52 Q57 48 63 51" />
          <path d="M77 51 Q83 48 89 52" />
        </g>
      ) : (
        <g stroke={hairColor} strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M51 53 Q57 50.5 63 52.5" />
          <path d="M77 52.5 Q83 50.5 89 53" />
        </g>
      )}

      {/* Gözler */}
      {isEating ? (
        <g stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M52 62 Q57 56 62 62" />
          <path d="M78 62 Q83 56 88 62" />
        </g>
      ) : (
        <g>
          <circle cx="57" cy="61" r="4" fill="#1E293B" />
          <circle cx="83" cy="61" r="4" fill="#1E293B" />
          <circle cx="55.6" cy="59.4" r="1.4" fill="#FFFFFF" />
          <circle cx="81.6" cy="59.4" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Burun */}
      <path d="M70 62 L68 69 Q70 71 72 69" fill="none" stroke={character.skinShadow} strokeWidth="2" strokeLinecap="round" />

      {/* Sakal / Bıyık */}
      {facialHair === 'stubble' && (
        <path
          d="M46 72 C46 88, 57 93, 70 93 C83 93, 94 88, 94 72 C92 84, 82 89, 70 89 C58 89, 48 84, 46 72 Z"
          fill={hairColor}
          opacity="0.22"
        />
      )}
      {facialHair === 'beard' && (
        <path
          d="M45 70 C45 89, 57 95, 70 95 C83 95, 95 89, 95 70 L92 73 C88 81, 80 83, 70 83 C60 83, 52 81, 48 73 Z"
          fill={hairColor}
        />
      )}
      {(facialHair === 'mustache' || facialHair === 'elder-mustache') && (
        <path
          d="M55 75 Q63 70 70 74 Q77 70 85 75 Q78 79 70 77 Q62 79 55 75 Z"
          fill={hairColor}
        />
      )}

      {/* Ağız */}
      {isAngry ? (
        <g>
          <path
            d="M61 81 Q70 74 79 81"
            fill="none"
            stroke="#7F1D1D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx="70" cy="80" rx="5.5" ry="3.2" fill="#991B1B" />
        </g>
      ) : isEating ? (
        <ellipse cx="70" cy="79" rx="7" ry="5" fill="#991B1B" className="rest-mouth-chew" />
      ) : isSpeaking ? (
        <ellipse cx="70" cy="79" rx="6" ry="4.5" fill="#9F1239" className="rest-mouth-talk" />
      ) : isHappy ? (
        <path
          d="M60 76 Q70 86 80 76 Z"
          fill="#FFFFFF"
          stroke="#B91C1C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M62 77 Q70 83 78 77"
          fill="none"
          stroke="#9A4D3E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}

      {/* Gözlük */}
      {glasses === 'round' && (
        <g fill="none" stroke="#DC2626" strokeWidth="2.2">
          <circle cx="57" cy="61" r="8.5" fill="#FFFFFF" fillOpacity="0.14" />
          <circle cx="83" cy="61" r="8.5" fill="#FFFFFF" fillOpacity="0.14" />
          <line x1="65.5" y1="61" x2="74.5" y2="61" />
        </g>
      )}
      {glasses === 'square' && (
        <g fill="none" stroke="#1E293B" strokeWidth="2.2">
          <rect x="47" y="53.5" width="19" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
          <rect x="74" y="53.5" width="19" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
          <line x1="66" y1="60" x2="74" y2="60" />
        </g>
      )}
    </g>
  );
}

/**
 * Restoran oyunu için kafa ve üst gövde (bel üstü/masa arkası) insan karakter portresi.
 */
export function RestaurantCharacterArt({
  character,
  mood = 'idle',
  className = '',
}: Props) {
  const showEars = character.hairStyle !== 'hijab' && character.hairStyle !== 'granny-bun';

  return (
    <svg
      viewBox="0 0 140 132"
      className={`rest-char-svg is-${mood} ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Arka saç katmanı */}
      <HairBack character={character} />

      {/* Üst gövde & omuzlar */}
      <Torso character={character} />

      {/* Kulaklar (başörtüsüz karakterler için) */}
      {showEars && (
        <g>
          <circle cx="42" cy="64" r="6" fill={character.skinShadow} />
          <circle cx="98" cy="64" r="6" fill={character.skinShadow} />
          {character.earrings && (
            <g fill="#FBBF24">
              <circle cx="42" cy="70" r="2.2" />
              <circle cx="98" cy="70" r="2.2" />
            </g>
          )}
        </g>
      )}

      {/* Kafa */}
      <rect
        x="43"
        y="34"
        width="54"
        height="57"
        rx="26"
        fill={character.skin}
      />

      {/* Yüz hatları ve duygu ifadesi */}
      <FacialFeatures character={character} mood={mood} />

      {/* Ön saç / şapka katmanı */}
      <HairFront character={character} />

      {/* Sinirli modda çizgi film öfke buharı */}
      {mood === 'angry' && (
        <g className="rest-anger-marks" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M107 32 Q112 29 109 24" />
          <path d="M113 36 Q118 33 116 27" />
          <path d="M26 30 L32 34 M32 30 L26 34" />
        </g>
      )}

      {/* Mutlu / yeme modunda neşe parıltıları */}
      {(mood === 'happy' || mood === 'eating') && (
        <g className="rest-happy-marks" fill="#F59E0B">
          <path d="M24 38 L26 32 L28 38 L34 40 L28 42 L26 48 L24 42 L18 40 Z" />
          <path d="M114 34 L115.5 29 L117 34 L122 35.5 L117 37 L115.5 42 L114 37 L109 35.5 Z" fill="#EC4899" />
        </g>
      )}
    </svg>
  );
}
