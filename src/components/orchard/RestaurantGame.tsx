import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type Modifier,
} from '@dnd-kit/core';
import { getEventCoordinates } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import {
  RESTAURANT_CHARACTERS,
  buildOrderReminderText,
  buildRemainingSpeechText,
  generateRestaurantOrder,
  type RestaurantCharacter,
  type RestaurantOrder,
} from '../../data/restaurant';
import { getWordSubCategory, type Word } from '../../data/words';
import {
  playAngrySound,
  playRestaurantMealAudio,
  playSoftTone,
  prefetchSpeech,
  preloadRestaurantSounds,
  speak,
  stopMealAudio,
  stopSpeaking,
} from '../../lib/speech';
import { useAppStore } from '../../store/useAppStore';
import { ConfettiBurst } from '../ConfettiBurst';
import { WordArt } from '../WordArt';
import {
  RestaurantCharacterArt,
  type CharacterMood,
} from './RestaurantCharacterArt';

const HAPPY_PRAISES = [
  'Çok lezzetli! Ellerinize sağlık!',
  'Harika! Tam istediğim gibi, çok teşekkürler!',
  'Nefis olmuş! Bayıldım, teşekkür ederim!',
];

const CRUMB_PARTICLES = [
  { id: 0, dx: -36, dy: -28, rot: -25, glyph: '✨' },
  { id: 1, dx: 34, dy: -32, rot: 20, glyph: '💛' },
  { id: 2, dx: -20, dy: -44, rot: 15, glyph: '🍪' },
  { id: 3, dx: 22, dy: -42, rot: -18, glyph: '✨' },
  { id: 4, dx: 0, dy: -50, rot: 8, glyph: '😋' },
];

const snapCenterToCursor: Modifier = ({
  activatorEvent,
  draggingNodeRect,
  overlayNodeRect,
  transform,
}) => {
  const overlayRect = overlayNodeRect ?? draggingNodeRect;
  if (!activatorEvent || !draggingNodeRect || !overlayRect) return transform;
  const coords = getEventCoordinates(activatorEvent);
  if (!coords) return transform;
  const offsetX = coords.x - draggingNodeRect.left;
  const offsetY = coords.y - draggingNodeRect.top;
  return {
    ...transform,
    x: transform.x + offsetX - overlayRect.width / 2,
    y: transform.y + offsetY - overlayRect.height / 2,
  };
};

function DraggableMenuCard({
  word,
  served,
  selected,
  disabled,
  onSelect,
}: {
  word: Word;
  served: boolean;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: word.id,
    data: { word },
    disabled: served || disabled,
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`rest-menu-card ${served ? 'is-served' : ''} ${selected ? 'is-selected' : ''} ${isDragging ? 'is-dragging' : ''}`}
      disabled={served || disabled}
      onClick={onSelect}
      aria-label={`${word.text}${served ? ' — servis edildi' : ' — sürükleyip masaya bırak'}`}
      data-selected={selected || undefined}
      {...listeners}
      {...attributes}
    >
      <span className="rest-menu-card__art" aria-hidden="true">
        <WordArt wordId={word.id} emoji={word.emoji} />
      </span>
      <span className="rest-menu-card__name">{word.text}</span>
      {served && (
        <span className="rest-menu-card__badge" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  );
}

function ForkSvg() {
  return (
    <svg viewBox="0 0 28 112" className="rest-cutlery-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rest-silver-fork" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="45%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path
        d="M6 6 C6 4, 8 4, 8 6 L8 31 L10.5 31 L10.5 6 C10.5 4, 12.5 4, 12.5 6 L12.5 31 L15.5 31 L15.5 6 C15.5 4, 17.5 4, 17.5 6 L17.5 31 L20 31 L20 6 C20 4, 22 4, 22 6 L22 33 C22 42, 16.5 46, 16 53 L17.2 101 C17.4 106, 15.8 109, 14 109 C12.2 109, 10.6 106, 10.8 101 L12 53 C11.5 46, 6 42, 6 33 Z"
        fill="url(#rest-silver-fork)"
        stroke="#64748b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line x1="14" y1="58" x2="14" y2="102" stroke="#ffffff" strokeWidth="1.2" opacity="0.65" strokeLinecap="round" />
    </svg>
  );
}

function KnifeSvg() {
  return (
    <svg viewBox="0 0 24 112" className="rest-cutlery-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rest-silver-knife" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      {/* Kesici kenarı tabağa (sola) bakan yuvarlak uçlu yemek bıçağı */}
      <path
        d="M15 5 C9.5 6, 6.5 16, 6.5 34 C6.5 47, 9 54, 11 58 L10 101 C9.8 106, 11.4 109, 13.4 109 C15.4 109, 16.8 106, 16.5 101 L15.5 55 L16 8 C16 6, 15.6 5, 15 5 Z"
        fill="url(#rest-silver-knife)"
        stroke="#64748b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M9.5 14 Q8 32 10.5 50" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" strokeLinecap="round" />
    </svg>
  );
}

function SpoonSvg() {
  return (
    <svg viewBox="0 0 30 112" className="rest-cutlery-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rest-silver-spoon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="45%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path
        d="M15 5 C21 5, 25 13, 25 24 C25 35, 20.2 42, 17 45 L18.2 101 C18.4 106, 16.8 109, 15 109 C13.2 109, 11.6 106, 11.8 101 L13 45 C9.8 42, 5 35, 5 24 C5 13, 9 5, 15 5 Z"
        fill="url(#rest-silver-spoon)"
        stroke="#64748b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse cx="15" cy="23.5" rx="6.2" ry="12.5" fill="#94a3b8" opacity="0.22" />
      <path d="M11.5 13 Q9.5 22 11.5 32" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.7" strokeLinecap="round" />
    </svg>
  );
}

function PlateDropZone({
  foods,
  expectedCount,
  eating,
  zoneFlash,
  highlighted,
  onTapServe,
}: {
  foods: Word[];
  expectedCount: number;
  eating: boolean;
  zoneFlash: 'idle' | 'correct' | 'wrong';
  highlighted: boolean;
  onTapServe: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'plate-drop' });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`rest-plate-zone ${isOver ? 'is-over' : ''} ${highlighted ? 'is-tap-ready' : ''} is-${zoneFlash} ${eating ? 'is-eating' : ''}`}
      onClick={onTapServe}
      aria-label={`Tabak (${foods.length} / ${expectedCount} yemek)`}
    >
      <span className="rest-utensil rest-utensil--fork" aria-hidden="true">
        <ForkSvg />
      </span>
      <span className="rest-plate">
        <span className="rest-plate__rim" aria-hidden="true" />
        <span className={`rest-plate__items rest-plate__items--n${Math.min(3, foods.length)}`}>
          {foods.length === 0 ? (
            <span className="rest-plate__placeholder">
              <span>Tabak</span>
              <span className="rest-plate__dots" aria-hidden="true">
                {Array.from({ length: expectedCount }, (_, idx) => (
                  <i key={idx} className="rest-plate__dot" />
                ))}
              </span>
            </span>
          ) : (
            foods.map((w) => (
              <span
                key={w.id}
                className={`rest-served-food ${eating ? 'is-chomping' : ''}`}
                title={w.text}
              >
                <WordArt wordId={w.id} emoji={w.emoji} />
              </span>
            ))
          )}
        </span>
      </span>
      <span className="rest-utensil-pair" aria-hidden="true">
        <span className="rest-utensil rest-utensil--knife">
          <KnifeSvg />
        </span>
        <span className="rest-utensil rest-utensil--spoon">
          <SpoonSvg />
        </span>
      </span>
      {eating && (
        <span className="rest-crumbs" aria-hidden="true">
          {CRUMB_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="rest-crumb"
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.7 }}
              animate={{
                opacity: [1, 1, 0],
                x: p.dx,
                y: p.dy,
                rotate: p.rot,
                scale: [0.8, 1.25, 0.75],
              }}
              transition={{ duration: 1.05, delay: p.id * 0.12, ease: 'easeOut' }}
            >
              {p.glyph}
            </motion.span>
          ))}
        </span>
      )}
    </button>
  );
}

function DrinkDropZone({
  drink,
  eating,
  zoneFlash,
  highlighted,
  onTapServe,
}: {
  drink: Word | null;
  eating: boolean;
  zoneFlash: 'idle' | 'correct' | 'wrong';
  highlighted: boolean;
  onTapServe: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'drink-drop' });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`rest-drink-zone ${isOver ? 'is-over' : ''} ${highlighted ? 'is-tap-ready' : ''} is-${zoneFlash} ${eating ? 'is-eating' : ''}`}
      onClick={onTapServe}
      aria-label={drink ? `İçecek yeri: ${drink.text}` : 'İçecek yeri (boş)'}
    >
      <span className="rest-coaster">
        {drink ? (
          <span className={`rest-served-drink ${eating ? 'is-sipping' : ''}`} title={drink.text}>
            <WordArt wordId={drink.id} emoji={drink.emoji} />
          </span>
        ) : (
          <span className="rest-coaster__placeholder">
            <span className="rest-coaster__icon" aria-hidden="true">
              🥤
            </span>
            <span>İçecek Yeri</span>
          </span>
        )}
      </span>
      {eating && (
        <span className="rest-crumbs rest-crumbs--drink" aria-hidden="true">
          {[
            { id: 0, dx: -16, dy: -32, glyph: '💧' },
            { id: 1, dx: 18, dy: -36, glyph: '✨' },
          ].map((d) => (
            <motion.span
              key={d.id}
              className="rest-crumb"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
              animate={{
                opacity: [0, 1, 0],
                x: d.dx,
                y: d.dy,
                scale: [0.7, 1.15, 0.75],
              }}
              transition={{ duration: 1.0, delay: 2.25 + d.id * 0.18, ease: 'easeOut' }}
            >
              {d.glyph}
            </motion.span>
          ))}
        </span>
      )}
    </button>
  );
}

/**
 * Meyve Bahçesi 2. Oyun: Restoran
 * 1) 20 farklı insan karakterinden birini seçme
 * 2) Restoranda kolaydan zora doğru giden sesli siparişlere alt menüden sürükleyerek servis yapma
 */
export function RestaurantGame() {
  const words = useAppStore((s) => s.words);
  const settings = useAppStore((s) => s.settings);

  const [selectedCharacter, setSelectedCharacter] =
    useState<RestaurantCharacter | null>(null);
  const [completedOrders, setCompletedOrders] = useState(0);
  const [order, setOrder] = useState<RestaurantOrder | null>(null);
  const [servedFoodIds, setServedFoodIds] = useState<string[]>([]);
  const [servedDrinkId, setServedDrinkId] = useState<string | null>(null);
  const [mood, setMood] = useState<CharacterMood>('idle');
  const [bubbleText, setBubbleText] = useState('');
  const [draggingWord, setDraggingWord] = useState<Word | null>(null);
  const [selectedTrayId, setSelectedTrayId] = useState<string | null>(null);
  const [plateFlash, setPlateFlash] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [drinkFlash, setDrinkFlash] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [confettiKey, setConfettiKey] = useState(0);

  const recentOrderIdsRef = useRef<string[]>([]);
  const recentTrayIdsRef = useRef<string[]>([]);
  const timersRef = useRef<number[]>([]);
  const moodRef = useRef<CharacterMood>('idle');

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    preloadRestaurantSounds();
  }, []);

  useEffect(
    () => () => {
      clearTimers();
      stopSpeaking();
      stopMealAudio();
    },
    [clearTimers],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { distance: 5 } }),
  );

  const speakLine = useCallback(
    (
      text: string,
      genderOverride?: RestaurantCharacter['gender'],
      ageOverride?: RestaurantCharacter['ageGroup'],
    ) => {
      return speak(text, {
        volume: settings.volume,
        enabled: settings.soundEnabled,
        voiceGender: genderOverride ?? selectedCharacter?.gender ?? 'female',
        voiceAge: ageOverride ?? selectedCharacter?.ageGroup,
      });
    },
    [
      selectedCharacter?.ageGroup,
      selectedCharacter?.gender,
      settings.soundEnabled,
      settings.volume,
    ],
  );

  const startNextOrder = useCallback(
    (
      nextOrderNumber: number,
      nextCompleted: number,
      genderOverride?: RestaurantCharacter['gender'],
      ageOverride?: RestaurantCharacter['ageGroup'],
    ) => {
      clearTimers();
      stopSpeaking();

      const next = generateRestaurantOrder(
        words,
        nextOrderNumber,
        nextCompleted,
        recentOrderIdsRef.current,
        recentTrayIdsRef.current,
      );
      if (!next) return;

      recentOrderIdsRef.current = [
        ...recentOrderIdsRef.current,
        ...next.foods.map((f) => f.id),
        next.drink.id,
      ].slice(-18);
      recentTrayIdsRef.current = [
        ...recentTrayIdsRef.current,
        ...next.trayItems.map((i) => i.id),
      ].slice(-36);

      const voiceGender = genderOverride ?? selectedCharacter?.gender ?? 'female';
      const voiceAge = ageOverride ?? selectedCharacter?.ageGroup;
      setOrder(next);
      setServedFoodIds([]);
      setServedDrinkId(null);
      setSelectedTrayId(null);
      setPlateFlash('idle');
      setDrinkFlash('idle');
      setBubbleText(next.speechText);
      setMood('speaking');

      prefetchSpeech([next.speechText, ...HAPPY_PRAISES], {
        enabled: settings.soundEnabled,
        voiceGender,
        voiceAge,
      });

      scheduleTimer(() => {
        void speakLine(next.speechText, voiceGender, voiceAge);
      }, 180);

      scheduleTimer(() => {
        if (moodRef.current === 'speaking') {
          setMood('idle');
        }
      }, 2400);
    },
    [
      clearTimers,
      scheduleTimer,
      selectedCharacter?.ageGroup,
      selectedCharacter?.gender,
      settings.soundEnabled,
      speakLine,
      words,
    ],
  );

  const handleSelectCharacter = (char: RestaurantCharacter) => {
    setSelectedCharacter(char);
    setCompletedOrders(0);
    recentOrderIdsRef.current = [];
    recentTrayIdsRef.current = [];
    startNextOrder(1, 0, char.gender, char.ageGroup);
  };

  const handleBackToCharacters = () => {
    clearTimers();
    stopSpeaking();
    stopMealAudio();
    setSelectedCharacter(null);
    setOrder(null);
    setMood('idle');
  };

  const servedFoods = useMemo(() => {
    if (!order) return [] as Word[];
    return servedFoodIds
      .map((id) => order.foods.find((f) => f.id === id))
      .filter((w): w is Word => Boolean(w));
  }, [order, servedFoodIds]);

  const servedDrink = useMemo(() => {
    if (!order || !servedDrinkId) return null;
    return order.drink.id === servedDrinkId ? order.drink : null;
  }, [order, servedDrinkId]);

  const remainingFoods = useMemo(() => {
    if (!order) return [] as Word[];
    return order.foods.filter((f) => !servedFoodIds.includes(f.id));
  }, [order, servedFoodIds]);

  const remainingDrink = useMemo(() => {
    if (!order) return null;
    return servedDrinkId === order.drink.id ? null : order.drink;
  }, [order, servedDrinkId]);

  const replayOrderSpeech = () => {
    if (!order || mood === 'eating') return;
    const text =
      servedFoodIds.length || servedDrinkId
        ? buildOrderReminderText(remainingFoods, remainingDrink)
        : order.speechText;
    setMood('speaking');
    setBubbleText(text);
    void speakLine(text);
    scheduleTimer(() => {
      if (moodRef.current === 'speaking') setMood('idle');
    }, 2200);
  };

  const handleServeWord = (word: Word, targetZone: 'plate-drop' | 'drink-drop') => {
    if (!order || mood === 'eating') return;

    const isDrink = getWordSubCategory(word) === 'icecekler';
    const isWantedFood = !isDrink && remainingFoods.some((f) => f.id === word.id);
    const isWantedDrink = isDrink && remainingDrink?.id === word.id;

    setSelectedTrayId(null);

    if (!isWantedFood && !isWantedDrink) {
      // Yanlış sipariş -> karakter sinirlenir ve istediği siparişi söyler.
      clearTimers();
      const missingText = buildRemainingSpeechText(remainingFoods, remainingDrink);
      const reminderText = buildOrderReminderText(remainingFoods, remainingDrink);
      const angryLine = `Hayır, bu istediğim sipariş değil! Ben ${missingText} istiyorum!`;

      setMood('angry');
      setBubbleText(angryLine);
      if (targetZone === 'drink-drop') {
        setDrinkFlash('wrong');
      } else {
        setPlateFlash('wrong');
      }

      if (settings.soundEnabled) {
        playAngrySound(settings.volume);
      }
      scheduleTimer(() => {
        void speakLine(angryLine);
      }, 260);

      scheduleTimer(() => {
        setPlateFlash('idle');
        setDrinkFlash('idle');
      }, 900);

      scheduleTimer(() => {
        if (moodRef.current === 'angry') {
          setMood('idle');
          setBubbleText(
            servedFoodIds.length || servedDrinkId
              ? reminderText
              : order.speechText,
          );
        }
      }, 2800);
      return;
    }

    // Doğru ürün! Tabak/içecek alanı uyumlu yerleşir.
    const nextServedFoods = isWantedFood ? [...servedFoodIds, word.id] : servedFoodIds;
    const nextServedDrink = isWantedDrink ? word.id : servedDrinkId;

    if (isWantedFood) {
      setServedFoodIds(nextServedFoods);
      setPlateFlash('correct');
    } else {
      setServedDrinkId(nextServedDrink);
      setDrinkFlash('correct');
    }

    scheduleTimer(() => {
      setPlateFlash('idle');
      setDrinkFlash('idle');
    }, 650);

    const allDone =
      nextServedFoods.length === order.foods.length && nextServedDrink === order.drink.id;

    if (!allDone) {
      // Kısmi teslimat: mutlu gülümse + kalan ürünleri hatırlat
      const leftFoods = order.foods.filter((f) => !nextServedFoods.includes(f.id));
      const leftDrink = nextServedDrink === order.drink.id ? null : order.drink;
      const leftText = buildRemainingSpeechText(leftFoods, leftDrink);

      if (settings.soundEnabled) playSoftTone('success', settings.volume);
      setMood('happy');
      const partialLine = `Teşekkürler, ${word.text} geldi! Şimdi ${leftText} bekliyorum.`;
      setBubbleText(partialLine);

      scheduleTimer(() => {
        if (moodRef.current === 'happy') setMood('idle');
      }, 1400);
      return;
    }

    // Tüm sipariş tamamlandı: önce gerçek yemek yeme (eat.mp3) + içecek içme (drink.mp3), ardından övgü!
    clearTimers();
    const praise =
      HAPPY_PRAISES[(order.orderNumber - 1) % HAPPY_PRAISES.length];
    setMood('eating');
    setBubbleText(`😋 ${praise}`);
    setConfettiKey((k) => k + 1);

    const voiceGender = selectedCharacter?.gender ?? 'female';
    const voiceAge = selectedCharacter?.ageGroup;
    const mealMs = settings.soundEnabled
      ? playRestaurantMealAudio(settings.volume, voiceGender, voiceAge)
      : 1800;
    const praiseDelay = settings.soundEnabled ? mealMs : 600;
    const advanceDelay = settings.simpleMode ? praiseDelay + 1100 : praiseDelay + 1750;

    scheduleTimer(() => {
      void speakLine(praise, voiceGender, voiceAge);
    }, praiseDelay);

    const nextCompleted = completedOrders + 1;
    const nextOrderNumber = order.orderNumber + 1;
    scheduleTimer(() => {
      setCompletedOrders(nextCompleted);
      startNextOrder(nextOrderNumber, nextCompleted);
    }, advanceDelay);
  };

  const onDragStart = (event: DragStartEvent) => {
    const word = event.active.data.current?.word as Word | undefined;
    if (word) {
      setDraggingWord(word);
      setSelectedTrayId(word.id);
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    const word = event.active.data.current?.word as Word | undefined;
    setDraggingWord(null);
    if (!word || !event.over) return;
    const overId = String(event.over.id);
    if (overId === 'plate-drop' || overId === 'drink-drop') {
      handleServeWord(word, overId);
    }
  };

  const handleTapZone = (targetZone: 'plate-drop' | 'drink-drop') => {
    if (!selectedTrayId || !order || mood === 'eating') return;
    const word = order.trayItems.find((w) => w.id === selectedTrayId);
    if (!word) return;
    handleServeWord(word, targetZone);
  };

  // AŞAMA 1: 20 İNSAN KARAKTERİNDEN BİRİNİ SEÇME EKRANI
  if (!selectedCharacter || !order) {
    return (
      <section className="rest-select" aria-label="Restoran karakter seçimi">
        <div className="rest-select__head">
          <h2>🍽️ 2. Oyun: Restoran</h2>
          <p className="ink-soft">
            Kime yemek servisi yapalım? 20 misafirden birini seç!
          </p>
        </div>

        <div className="rest-char-grid">
          {RESTAURANT_CHARACTERS.map((char) => (
            <motion.button
              key={char.id}
              type="button"
              className="rest-char-card"
              onClick={() => handleSelectCharacter(char)}
              whileTap={settings.simpleMode ? undefined : { scale: 0.96 }}
            >
              <span className="rest-char-card__portrait">
                <RestaurantCharacterArt character={char} mood="idle" />
              </span>
              <strong className="rest-char-card__name">{char.name}</strong>
              <span className="rest-char-card__meta">{char.ageLabel}</span>
            </motion.button>
          ))}
        </div>
      </section>
    );
  }

  const servedSet = new Set([
    ...servedFoodIds,
    ...(servedDrinkId ? [servedDrinkId] : []),
  ]);
  const totalWanted = order.foods.length + 1;
  const totalServed = servedSet.size;

  // AŞAMA 2: RESTORAN MASASI & SÜRÜKLEYEREK SERVİS
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={onDragStart}
      onDragCancel={() => setDraggingWord(null)}
      onDragEnd={onDragEnd}
    >
      <div className="rest-game">
        <div className="rest-banner">
          <div className="rest-banner__stats">
            <span className="orchard-pill">
              🍽️ Sipariş #{order.orderNumber} · {order.difficulty.label}
            </span>
            <span className="orchard-pill orchard-pill--harvest">
              ✅ Tamamlanan: {completedOrders}
            </span>
            <span className="rest-order-counter">
              Servis: {totalServed} / {totalWanted}
            </span>
          </div>
          <button
            type="button"
            className="rest-switch-btn"
            onClick={handleBackToCharacters}
          >
            <span aria-hidden="true">👤</span> Karakter Değiştir
          </button>
        </div>

        <section
          className={`rest-scene is-${mood}`}
          aria-label={`${selectedCharacter.name} restoran masası`}
        >
          {!settings.simpleMode && confettiKey > 0 ? (
            <ConfettiBurst burstKey={confettiKey} x={50} y={48} simple={settings.simpleMode} />
          ) : null}

          {/* Restoran arka plan dekoru (duvar, pencere, lambalar) */}
          <div className="rest-backdrop" aria-hidden="true">
            <div className="rest-lamp rest-lamp--left">
              <span className="rest-lamp__cord" />
              <span className="rest-lamp__shade" />
              <span className="rest-lamp__glow" />
            </div>
            <div className="rest-window">
              <span className="rest-window__curtain rest-window__curtain--l" />
              <span className="rest-window__curtain rest-window__curtain--r" />
            </div>
            <div className="rest-lamp rest-lamp--right">
              <span className="rest-lamp__cord" />
              <span className="rest-lamp__shade" />
              <span className="rest-lamp__glow" />
            </div>
            <div className="rest-wainscot" />
          </div>

          {/* Oturan Müşteri (yalnızca kafa & üst gövde) + Sesli Sipariş Balonu */}
          <div className="rest-patron-row">
            <motion.div
              className="rest-patron"
              animate={
                mood === 'angry' && !settings.simpleMode
                  ? { x: [0, -7, 7, -6, 6, 0] }
                  : mood === 'eating' && !settings.simpleMode
                    ? { y: [0, -4, 0, -4, 0] }
                    : { x: 0, y: 0 }
              }
              transition={{ duration: mood === 'angry' ? 0.45 : 0.7, ease: 'easeInOut' }}
            >
              <RestaurantCharacterArt character={selectedCharacter} mood={mood} />
              <span className="rest-patron__tag">{selectedCharacter.name}</span>
            </motion.div>

            <div className={`rest-bubble is-${mood}`} role="status" aria-live="polite">
              <p className="rest-bubble__text">{bubbleText}</p>
              <div className="rest-bubble__actions">
                <button
                  type="button"
                  className="rest-listen-btn"
                  onClick={replayOrderSpeech}
                  disabled={mood === 'eating'}
                  aria-label="Siparişi sesli dinle"
                >
                  🔊 Tekrar Dinle
                </button>
                <div className="rest-checklist" aria-label="Sipariş durumu">
                  {order.foods.map((food) => {
                    const done = servedFoodIds.includes(food.id);
                    return (
                      <span
                        key={food.id}
                        className={`rest-check-chip ${done ? 'is-done' : ''}`}
                      >
                        {done ? `✓ ${food.text}` : '🍽️ ?'}
                      </span>
                    );
                  })}
                  <span
                    className={`rest-check-chip ${servedDrinkId === order.drink.id ? 'is-done' : ''}`}
                  >
                    {servedDrinkId === order.drink.id ? `✓ ${order.drink.text}` : '🥤 ?'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Kişinin Önündeki Büyük Tabak & İçecek Yeri */}
          <div className="rest-table">
            <div className="rest-table__cloth" aria-hidden="true" />
            <div className="rest-table__zones">
              <PlateDropZone
                foods={servedFoods}
                expectedCount={order.foods.length}
                eating={mood === 'eating'}
                zoneFlash={plateFlash}
                highlighted={Boolean(selectedTrayId) && mood !== 'eating'}
                onTapServe={() => handleTapZone('plate-drop')}
              />
              <DrinkDropZone
                drink={servedDrink}
                eating={mood === 'eating'}
                zoneFlash={drinkFlash}
                highlighted={Boolean(selectedTrayId) && mood !== 'eating'}
                onTapServe={() => handleTapZone('drink-drop')}
              />
            </div>
          </div>
        </section>

        {/* Alt Yiyecek ve İçecek Menü Paneli */}
        <section className="rest-tray" aria-label="Yiyecek ve içecek menüsü">
          <div className="rest-tray__head">
            <strong className="rest-tray__title">🍽️ Yiyecek ve İçecekler</strong>
            <span className="rest-tray__hint">
              İstediğini sürükleyip tabağa veya içecek yerine bırak!
            </span>
          </div>

          <div
            className={`rest-menu-grid rest-menu-grid--count-${Math.min(12, order.trayItems.length)}`}
          >
            {order.trayItems.map((word) => {
              const isServed = servedSet.has(word.id);
              return (
                <DraggableMenuCard
                  key={word.id}
                  word={word}
                  served={isServed}
                  selected={selectedTrayId === word.id}
                  disabled={mood === 'eating'}
                  onSelect={() => {
                    if (isServed || mood === 'eating') return;
                    setSelectedTrayId((prev) => (prev === word.id ? null : word.id));
                  }}
                />
              );
            })}
          </div>
        </section>
      </div>

      {createPortal(
        <DragOverlay dropAnimation={null} modifiers={[snapCenterToCursor]}>
          {draggingWord ? (
            <div className="rest-drag-ghost">
              <WordArt wordId={draggingWord.id} emoji={draggingWord.emoji} />
            </div>
          ) : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
}
