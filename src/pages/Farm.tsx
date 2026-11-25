import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
  type CSSProperties,
  type ReactElement,
} from 'react';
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
} from '@dnd-kit/core';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BigButton } from '../components/BigButton';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SoundToggle } from '../components/SoundToggle';
import { WrongAnswerPop } from '../components/WrongAnswerPop';
import { FARM_ANIMAL_ART } from '../components/farm/animalArt';
import { FARM_FOOD_ART } from '../components/farm/foodArt';
import {
  Burrow,
  Bush,
  Coop,
  CoopFence,
  CowField,
  CowFieldFence,
  GoatShed,
  Hive,
  HorseBarn,
  Kennel,
  Pen,
  PenFence,
  Pond,
  Terrain,
} from '../components/farm/FarmDecor';
import {
  FARM_ANIMALS,
  FARM_ANIMAL_COUNT,
  FARM_FOOD_BY_ID,
  FARM_HOMES,
  FARM_HOME_BY_ID,
  homeSentence,
  type FarmFoodId,
  type FarmHome,
  type FarmHomeArt,
} from '../data/farm';
import {
  fullnessColor,
  getAnimalStatuses,
  getFarmStage,
  isHungry,
  type FarmAnimalStatus,
  type FarmStage,
} from '../lib/farm';
import {
  countCorrectAnswers,
  learnedWildAnimals,
} from '../lib/progress';
import { playApplause, playSoftTone, speak } from '../lib/speech';
import {
  emptyFarm,
  selectActiveProfile,
  useAppStore,
  type FarmState,
} from '../store/useAppStore';

const EMPTY: FarmState = emptyFarm();

/** Yuvanın çizimi: referanstaki evlerin karşılıkları. */
const HOME_ART: Record<FarmHomeArt, () => ReactElement> = {
  cowfield: CowField,
  horsebarn: HorseBarn,
  coop: Coop,
  pen: Pen,
  goatshed: GoatShed,
  kennel: Kennel,
  burrow: Burrow,
  pond: Pond,
  hive: Hive,
};

/** Bir yuvanın kutunun sahne yüzdeleri. */
function homeVars(home: FarmHome): CSSProperties {
  return {
    '--x': `${home.x}%`,
    '--y': `${home.y}%`,
    '--w': `${home.w}%`,
    '--mx': `${home.mx}%`,
    '--my': `${home.my}%`,
    '--mw': `${home.mw}%`,
  } as CSSProperties;
}

/** Hayvanı kendi yuvasının güvenli sınırları içinde doğal adımlarla gezdirir. */
function useAnimalRoam(
  animal: FarmAnimalStatus,
  simpleMode: boolean,
  paused: boolean,
) {
  const [roam, setRoam] = useState<{
    dx: number;
    dy: number;
    facing: 1 | -1;
    moving: boolean;
    durationMs: number;
  }>({
    dx: 0,
    dy: 0,
    facing: 1,
    moving: false,
    durationMs: 1800,
  });

  const posRef = useRef<{ dx: number; dy: number; facing: 1 | -1 }>({
    dx: 0,
    dy: 0,
    facing: 1,
  });

  useEffect(() => {
    if (simpleMode || paused) return;
    let alive = true;
    let stepTimer: number | null = null;
    let restTimer: number | null = null;

    // Her hayvan farklı anda harekete geçsin.
    let hash = 0;
    for (let i = 0; i < animal.id.length; i += 1) {
      hash = (hash * 31 + animal.id.charCodeAt(i)) % 997;
    }

    const scheduleNext = (delayMs: number) => {
      restTimer = window.setTimeout(() => {
        if (!alive) return;
        const cur = posRef.current;
        let nx = cur.dx;
        let ny = cur.dy;
        for (let attempt = 0; attempt < 6; attempt += 1) {
          const cx = (Math.random() * 2 - 1) * animal.rx;
          const cy = (Math.random() * 2 - 1) * animal.ry;
          if (Math.hypot(cx - cur.dx, cy - cur.dy) >= 0.65 || attempt === 5) {
            nx = Number(cx.toFixed(2));
            ny = Number(cy.toFixed(2));
            break;
          }
        }
        const dist = Math.hypot(nx - cur.dx, ny - cur.dy);
        const maxSpan = Math.max(1, animal.rx + animal.ry);
        const baseSpeed =
          animal.id === 'civciv' || animal.id === 'tavsan' || animal.id === 'ari'
            ? 1250
            : 1750;
        const durationMs = Math.round(baseSpeed + (dist / maxSpan) * 1650);
        const facing: 1 | -1 =
          Math.abs(nx - cur.dx) < 0.2
            ? cur.facing
            : nx > cur.dx
              ? 1
              : -1;

        posRef.current = { dx: nx, dy: ny, facing };
        setRoam({ dx: nx, dy: ny, facing, moving: true, durationMs });

        stepTimer = window.setTimeout(() => {
          if (!alive) return;
          setRoam((prev) => ({ ...prev, moving: false }));
          const pauseMs = 750 + Math.round(Math.random() * 1450);
          scheduleNext(pauseMs);
        }, durationMs);
      }, delayMs);
    };

    scheduleNext(250 + (hash % 1200));

    return () => {
      alive = false;
      if (stepTimer) window.clearTimeout(stepTimer);
      if (restTimer) window.clearTimeout(restTimer);
    };
  }, [animal.id, animal.rx, animal.ry, paused, simpleMode]);

  return roam;
}

function SceneAnimal({
  animal,
  stage,
  feeding,
  eating,
  simpleMode,
  isDragActive,
  canDropHighlight,
  onRoamChange,
  onSelect,
}: {
  animal: FarmAnimalStatus;
  stage: FarmStage;
  feeding: boolean;
  eating: boolean;
  simpleMode: boolean;
  isDragActive: boolean;
  canDropHighlight: boolean;
  onRoamChange: (id: string, dx: number, dy: number) => void;
  onSelect: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `animal:${animal.id}`,
    data: { animalId: animal.id },
    disabled: !feeding,
  });

  const hungry = stage === 'hunger' && isHungry(animal.fullness);
  const roam = useAnimalRoam(animal, simpleMode, isDragActive || isOver || hungry);

  useEffect(() => {
    onRoamChange(animal.id, roam.dx, roam.dy);
  }, [animal.id, onRoamChange, roam.dx, roam.dy]);

  const AnimalArt = FARM_ANIMAL_ART[animal.id];
  const FoodArt = FARM_FOOD_ART[animal.food];
  const home = FARM_HOME_BY_ID[animal.home];

  return (
    <button
      ref={setNodeRef}
      type="button"
      data-animal={animal.id}
      className={`farm-animal ${hungry ? 'is-hungry' : ''} ${
        roam.moving && !isDragActive && !isOver && !hungry ? 'is-moving' : ''
      } ${isOver ? 'is-over' : ''} ${canDropHighlight ? 'is-drop-ready' : ''}`}
      style={
        {
          '--x': `${home.ax + animal.ox}%`,
          '--y': `${home.ay + animal.oy}%`,
          '--mx': `${home.max + animal.mox}%`,
          '--my': `${home.may + animal.moy}%`,
          '--roam-x': `${hungry ? 0 : roam.dx}%`,
          '--roam-y': `${hungry ? 0 : roam.dy}%`,
          '--roam-dur': `${roam.durationMs}ms`,
          '--size': animal.size,
        } as CSSProperties
      }
      onClick={onSelect}
      aria-label={`${animal.name}, ${home.name}${
        stage === 'hunger' ? `, tokluk ${animal.fullness}` : ''
      }`}
    >
      <span className="farm-animal__body">
        {stage === 'hunger' ? (
          <span
            className={`farm-needs ${hungry ? 'is-hungry' : ''}`}
            aria-hidden="true"
          >
            <span className="farm-needs__bar">
              <span
                className="farm-needs__fill"
                style={{
                  width: `${hungry ? Math.max(24, animal.fullness) : animal.fullness}%`,
                  background: fullnessColor(animal.fullness),
                }}
              />
            </span>
          </span>
        ) : null}

        {hungry ? (
          <span className="farm-animal__faint" aria-hidden="true">
            💫
          </span>
        ) : null}

        {stage === 'feed' && !animal.fed ? (
          <span className="farm-animal__want" aria-hidden="true">
            <FoodArt />
          </span>
        ) : null}

        <span
          className="farm-animal__facing"
          style={{ transform: `scaleX(${roam.facing})` }}
        >
          <AnimalArt className="farm-animal__art" />
        </span>

        <AnimatePresence>
          {eating ? (
            <motion.span
              className="farm-animal__food"
              aria-hidden="true"
              initial={{ opacity: 0, y: 6, scale: 0.6 }}
              animate={{ opacity: 1, y: -14, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.8 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <FoodArt />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </button>
  );
}

function DraggableFood({
  animal,
  done,
  selected,
  onSelect,
}: {
  animal: FarmAnimalStatus;
  done: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const food = FARM_FOOD_BY_ID[animal.food];
  const FoodArt = FARM_FOOD_ART[animal.food];
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `food:${animal.id}`,
    data: { foodId: animal.food, animalId: animal.id },
    disabled: done,
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      data-animal={animal.id}
      className={`farm-food ${done ? 'is-done' : ''} ${selected ? 'is-selected' : ''} ${
        isDragging ? 'is-dragging' : ''
      }`}
      onClick={onSelect}
      aria-label={`${food.name}, ${animal.name} yiyeceği — sürükle veya dokunup hayvana götür`}
      {...listeners}
      {...attributes}
      aria-pressed={selected || attributes['aria-pressed']}
    >
      <span className="farm-food__art">
        <FoodArt />
      </span>
      <span className="farm-food__text">
        <span className="farm-food__name">{food.name}</span>
        <span className="farm-food__animal">{animal.name}</span>
      </span>
      {done ? (
        <span className="farm-food__check" aria-hidden="true">
          ✓
        </span>
      ) : null}
    </button>
  );
}

export function Farm() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const wordStats = useAppStore((s) => s.wordStats);
  const words = useAppStore((s) => s.words);
  const settings = useAppStore((s) => s.settings);
  const storedFarm = useAppStore((s) =>
    s.activeProfileId ? s.farms[s.activeProfileId] : undefined,
  );
  const placeFarmAnimal = useAppStore((s) => s.placeFarmAnimal);
  const feedFarmAnimal = useAppStore((s) => s.feedFarmAnimal);
  const resetFarmHunger = useAppStore((s) => s.resetFarmHunger);

  const [note, setNote] = useState('');
  const [eating, setEating] = useState<string | null>(null);
  const [activeHome, setActiveHome] = useState<string | null>(null);
  const [selectedFood, setSelectedFood] = useState<{
    foodId: FarmFoodId;
    animalId: string;
  } | null>(null);
  const [draggingFood, setDraggingFood] = useState<{
    foodId: FarmFoodId;
    animalId: string;
  } | null>(null);
  const [wrongFeed, setWrongFeed] = useState<{
    key: number;
    text: string;
    hint: string;
  } | null>(null);
  const [confetti, setConfetti] = useState<{
    key: number;
    x: number;
    y: number;
  }>({ key: 0, x: 50, y: 45 });
  const eatTimer = useRef<number | null>(null);
  const homeTimer = useRef<number | null>(null);
  const wrongTimer = useRef<number | null>(null);
  const roamOffsetsRef = useRef<Record<string, { dx: number; dy: number }>>({});
  const visitProfileRef = useRef<string | null>(null);
  const seqRef = useRef(0);
  const fitInner = useRef<HTMLDivElement | null>(null);
  const [fit, setFit] = useState({ active: false, scale: 1, height: 0 });

  const onRoamChange = useCallback((id: string, dx: number, dy: number) => {
    roamOffsetsRef.current[id] = { dx, dy };
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 110, tolerance: 8 } }),
  );

  const farm = storedFarm ?? EMPTY;
  // Çiftlik ilerlemesi = Oyna'da yapılan doğru cevap sayısı.
  const progress = profile ? countCorrectAnswers(wordStats, profile.id) : 0;
  const animals = useMemo(() => getAnimalStatuses(farm, progress), [farm, progress]);

  const unlocked = animals.filter((a) => a.unlocked);
  const allUnlocked = unlocked.length === FARM_ANIMAL_COUNT;
  const allPlaced = animals.every((a) => a.placed);
  const wildWords = useMemo(() => words.filter((w) => w.wild && !w.hidden), [words]);
  const wild = profile
    ? learnedWildAnimals(words, wordStats, profile.id)
    : { learned: 0, total: wildWords.length };
  const wildReady = wild.total === 0 || wild.learned >= wild.total;
  const stage = getFarmStage(farm, allUnlocked, allPlaced, wildReady);
  const feeding = stage === 'feed' || stage === 'hunger';
  const placedAnimals = animals.filter((a) => a.placed);
  const hungryCount = placedAnimals.filter((a) => isHungry(a.fullness)).length;
  const nextAnimal = animals.find((a) => !a.unlocked);

  // Açlık aşamasına geçildiyse çiftliğe her girişte hayvanlar acıkır.
  useEffect(() => {
    if (!profile) return;
    if (visitProfileRef.current !== profile.id) {
      visitProfileRef.current = profile.id;
      if (farm.hungerStage) {
        resetFarmHunger(
          profile.id,
          FARM_ANIMALS.map((a) => a.id),
        );
      }
    }
  }, [farm.hungerStage, profile, resetFarmHunger]);

  useEffect(
    () => () => {
      if (eatTimer.current) window.clearTimeout(eatTimer.current);
      if (homeTimer.current) window.clearTimeout(homeTimer.current);
      if (wrongTimer.current) window.clearTimeout(wrongTimer.current);
    },
    [],
  );

  // Çiftlik tek ekrana sığsın: masaüstünde tüm sayfayı görünür yüksekliğe ölçekle.
  useLayoutEffect(() => {
    const el = fitInner.current;
    if (!el) return;

    const update = () => {
      if (window.innerWidth < 821) {
        setFit((prev) => (prev.active ? { active: false, scale: 1, height: 0 } : prev));
        return;
      }
      const natural = el.offsetHeight;
      if (!natural) return;
      const available = window.innerHeight - 2;
      const scale = Math.min(1, available / natural);
      const height = Math.min(available, Math.floor(natural * scale));
      setFit((prev) =>
        prev.active && Math.abs(prev.scale - scale) < 0.002 && prev.height === height
          ? prev
          : { active: true, scale, height },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  const say = (text: string) => {
    speak(text, { volume: settings.volume, enabled: settings.soundEnabled });
  };

  const flashEat = (id: string) => {
    setEating(id);
    if (eatTimer.current) window.clearTimeout(eatTimer.current);
    eatTimer.current = window.setTimeout(() => setEating(null), 1300);
  };

  /** Yuvanın tabelasını kısa süre parlat: "bak, buraya yerleşti". */
  const flashHome = (id: string) => {
    setActiveHome(id);
    if (homeTimer.current) window.clearTimeout(homeTimer.current);
    homeTimer.current = window.setTimeout(() => setActiveHome(null), 1400);
  };

  /** Yanlış yiyecek verildiğinde ekranda çarpı göster, uyarı sesi çal ve ekranı salla. */
  const triggerWrongFood = (foodId: FarmFoodId, targetAnimal: FarmAnimalStatus) => {
    const givenFood = FARM_FOOD_BY_ID[foodId];
    if (wrongTimer.current) window.clearTimeout(wrongTimer.current);
    if (settings.soundEnabled) {
      playSoftTone('gentle', settings.volume);
    }
    seqRef.current += 1;
    setWrongFeed({
      key: seqRef.current,
      text: 'Yanlış yiyecek!',
      hint: `${targetAnimal.name} ${givenFood.name.toLocaleLowerCase('tr')} yemez 💛`,
    });
    setNote(`${givenFood.name}, ${targetAnimal.name} için değil! Tekrar dene.`);
    wrongTimer.current = window.setTimeout(
      () => setWrongFeed(null),
      settings.simpleMode ? 900 : 1500,
    );
  };

  /** Doğru yiyecek verildiğinde alkış çal ve hayvanın üzerinde konfeti patlat. */
  const triggerCelebrate = (animal: FarmAnimalStatus) => {
    const home = FARM_HOME_BY_ID[animal.home];
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 700;
    const offset = roamOffsetsRef.current[animal.id] ?? { dx: 0, dy: 0 };
    const x = (isMobile ? home.max + animal.mox : home.ax + animal.ox) + offset.dx;
    const y = (isMobile ? home.may + animal.moy : home.ay + animal.oy) + offset.dy;
    if (settings.soundEnabled) {
      playApplause(settings.volume);
    }
    seqRef.current += 1;
    setConfetti({ key: seqRef.current, x, y });
  };

  /** Kullanıcının sürükleyerek veya seçerek götürdüğü yiyeceği hayvana ver. */
  const giveFoodToAnimal = (foodId: FarmFoodId, animal: FarmAnimalStatus) => {
    setSelectedFood(null);

    if (foodId !== animal.food) {
      triggerWrongFood(foodId, animal);
      return;
    }

    const food = FARM_FOOD_BY_ID[animal.food];

    if (stage === 'feed') {
      if (animal.fed) {
        setNote(`${animal.name} çoktan tok! 😊`);
        say(`${food.name}. ${animal.name} tok.`);
        return;
      }
      if (!feedFarmAnimal(profile.id, animal.id)) {
        setNote('Yem bitti! Oyna bölümünde oyun oynayıp yem kazan. 🌾');
        say(`${food.name}. Yem bitti. Oyun oynayıp yem kazan.`);
        return;
      }
      flashEat(animal.id);
      flashHome(animal.home);
      triggerCelebrate(animal);
      const remaining = animals.filter((a) => !a.fed && a.id !== animal.id).length;
      if (remaining === 0) {
        setNote('Tebrikler! Tüm hayvanlar tok. Açlık göstergesi açıldı! 💚');
      } else {
        setNote(`${animal.name} ${food.name.toLocaleLowerCase('tr')} yedi! Harika! 🎉`);
      }
      return;
    }

    if (animal.fullness >= 90) {
      setNote(`${animal.name} tok ve mutlu 😊 Karnı daha sonra acıkacak.`);
      say(`${food.name}. ${animal.name} tok ve mutlu.`);
      return;
    }
    feedFarmAnimal(profile.id, animal.id, true);
    flashEat(animal.id);
    flashHome(animal.home);
    triggerCelebrate(animal);
    setNote(`${animal.name} ${food.name.toLocaleLowerCase('tr')} yedi! Artık mutlu 🎉`);
  };

  const onSceneAnimal = (animal: FarmAnimalStatus) => {
    if (feeding) {
      if (selectedFood) {
        giveFoodToAnimal(selectedFood.foodId, animal);
        return;
      }
      flashHome(animal.home);
      const isAnimalFull =
        stage === 'feed' ? animal.fed : animal.fullness >= 90;
      if (isAnimalFull) {
        setNote(`${animal.name} tok ve mutlu! 😊`);
        say(`${animal.name} tok ve mutlu.`);
      } else {
        setNote(`${animal.name} çok acıktı! 🥺 Yiyecek panelinden uygun yiyeceği sürükleyip ver.`);
        say(`${animal.name} çok acıktı! Yiyecek panelinden uygun yiyeceği götür.`);
      }
      return;
    }

    const home = FARM_HOME_BY_ID[animal.home];
    flashHome(animal.home);
    setNote(`${animal.name} — ${home.name} (${home.destination})`);
    say(animal.name);
  };

  /** Yiyecek paneline dokununca: adını söyle ve hayvana götürmek için seç. */
  const onFood = (animal: FarmAnimalStatus) => {
    const food = FARM_FOOD_BY_ID[animal.food];
    const done = stage === 'feed' ? animal.fed : animal.fullness >= 90;
    if (done) {
      setNote(`${animal.name} çoktan tok! 😊`);
      say(`${food.name}. ${animal.name} tok.`);
      return;
    }
    setSelectedFood((prev) =>
      prev?.animalId === animal.id ? null : { foodId: animal.food, animalId: animal.id },
    );
    setNote(`${food.name} seçildi! Şimdi uygun hayvana götür.`);
    say(food.name);
  };

  const onDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as
      | { foodId?: FarmFoodId; animalId?: string }
      | undefined;
    if (!data?.foodId || !data.animalId) return;
    setSelectedFood(null);
    setDraggingFood({ foodId: data.foodId, animalId: data.animalId });
  };

  const onDragEnd = (event: DragEndEvent) => {
    const dragged = draggingFood;
    setDraggingFood(null);
    const overId = event.over?.id;
    if (!dragged || !overId) return;
    const targetId = String(overId).replace(/^animal:/, '');
    const targetAnimal = placedAnimals.find((a) => a.id === targetId);
    if (!targetAnimal) return;
    giveFoodToAnimal(dragged.foodId, targetAnimal);
  };

  const onDragCancel = () => {
    setDraggingFood(null);
  };

  const onPortrait = (animal: FarmAnimalStatus) => {
    const home = FARM_HOME_BY_ID[animal.home];
    if (!animal.unlocked) {
      setNote(`🔒 ${animal.name} için ${animal.need} doğru cevap yap. Şu an ${progress}.`);
      say(`${animal.name} için ${animal.need} doğru cevap yap.`);
      return;
    }
    if (!animal.placed) {
      placeFarmAnimal(profile.id, animal.id);
      const line = homeSentence(animal);
      flashHome(animal.home);
      setNote(`${line} ${home.name} tarafına bak. 👀`);
      say(line);
      return;
    }
    flashHome(animal.home);
    setNote(`${animal.name} ${home.destination} yaşıyor.`);
    say(animal.name);
  };

  const bannerTitle =
    stage === 'collect'
      ? allUnlocked && allPlaced
        ? `Vahşi hayvanlar ${wild.learned} / ${wild.total}`
        : `${unlocked.length} / ${FARM_ANIMAL_COUNT} hayvan`
      : stage === 'feed'
        ? 'Besleme zamanı! 🍎'
        : hungryCount > 0
          ? `${hungryCount} hayvan acıktı! 🥺`
          : 'Tüm hayvanlar tok ve mutlu 💚';

  const bannerHint =
    stage === 'collect'
      ? allUnlocked && allPlaced
        ? wild.total > 0
          ? `Beslemeyi açmak için Oyna'da tüm vahşi hayvanları öğren. ${wild.learned} / ${wild.total} öğrenildi.`
          : 'Tüm hayvanlar kazanıldı! Profillerine dokun; her biri kendi yuvasına yerleşsin.'
        : nextAnimal
          ? `Oyna'da doğru cevap yap. Sıradaki: ${nextAnimal.name} (${nextAnimal.need} doğru cevap).`
          : 'Tüm hayvanlar kazanıldı! Profillerine dokun; her biri kendi yuvasına yerleşsin.'
      : stage === 'feed'
        ? 'Yiyeceği sürükleyip doğru hayvana götür! Her besleme 1 yem.'
        : 'Her ziyarette acıkırlar. Yiyecek panelinden doğru yiyeceği hayvana götür.';

  const DragFoodArt = draggingFood ? FARM_FOOD_ART[draggingFood.foodId] : null;

  return (
    <div
      className={`farm-fit ${fit.active ? 'is-fit' : ''}`}
      style={fit.active ? { height: `${fit.height}px` } : undefined}
    >
      <div
        className="farm-fit__inner"
        ref={fitInner}
        style={fit.active ? { transform: `scale(${fit.scale})` } : undefined}
      >
        <div className={`screen farm-screen ${wrongFeed ? 'is-wrong' : ''}`}>
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/garden')}
          aria-label="Bahçeye dön"
        >
          ←
        </button>
        <h1 className="topbar__title">Çiftlik</h1>
        <SoundToggle />
      </header>

      <section className={`farm-banner farm-banner--${stage}`} aria-live="polite">
        <div className="farm-banner__row">
          <h2>{bannerTitle}</h2>
          {stage === 'feed' ? (
            <span className="farm-yem" aria-label={`${farm.yem} yem`}>
              🌾 {farm.yem} yem
            </span>
          ) : stage === 'collect' ? (
            <span className="farm-yem" aria-label={`Oyna'da ${progress} doğru cevap`}>
              ⭐ {progress} doğru
            </span>
          ) : null}
        </div>
        <p className="farm-banner__hint">{note || bannerHint}</p>
      </section>

      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={onDragCancel}
      >
      <div className={`farm-main ${feeding ? 'farm-main--feeding' : ''}`}>
        <div className="farm-scene" role="region" aria-label="Çiftlik">
          <Terrain />

          <div className="farm-sky" aria-hidden="true">
            <span className="farm-cloud farm-cloud--a" />
            <span className="farm-cloud farm-cloud--b" />
            <span className="farm-cloud farm-cloud--c" />
          </div>

          <div className="farm-decor" aria-hidden="true">
            <Bush className="farm-bush--a" />

            {FARM_HOMES.map((home) => {
              const Art = HOME_ART[home.art];
              return (
                <div
                  key={home.id}
                  className={`farm-home farm-home--${home.id}`}
                  style={homeVars(home)}
                >
                  <Art />
                  {home.sign ? (
                    <span
                      className={`farm-sign ${activeHome === home.id ? 'is-active' : ''}`}
                      style={
                        {
                          background: home.tone,
                          '--sign-top': `${home.signTop}`,
                          '--sign-x': `${home.signX ?? 50}`,
                        } as CSSProperties
                      }
                      aria-hidden="true"
                    >
                      {home.sign}
                    </span>
                  ) : null}
                </div>
              );
            })}

            <span className="farm-flower farm-flower--a">🌼</span>
            <span className="farm-flower farm-flower--b">🌷</span>
            <span className="farm-flower farm-flower--c">🌼</span>
            <span className="farm-flower farm-flower--d">🌻</span>
            <span className="farm-flower farm-flower--e">🌸</span>
          </div>

          {placedAnimals.map((animal) => (
            <SceneAnimal
              key={animal.id}
              animal={animal}
              stage={stage}
              feeding={feeding}
              eating={eating === animal.id}
              simpleMode={settings.simpleMode}
              isDragActive={Boolean(draggingFood)}
              canDropHighlight={Boolean(draggingFood || selectedFood)}
              onRoamChange={onRoamChange}
              onSelect={() => onSceneAnimal(animal)}
            />
          ))}

          {/* Çitler hayvanların önünde: inek, koyun ve hindi çitin içinde görünür. */}
          <div className="farm-foreground" aria-hidden="true">
            <div className="farm-front" style={homeVars(FARM_HOME_BY_ID.ahir)}>
              <CowFieldFence />
            </div>
            <div className="farm-front" style={homeVars(FARM_HOME_BY_ID.agil)}>
              <PenFence />
            </div>
            <div className="farm-front" style={homeVars(FARM_HOME_BY_ID.kumes)}>
              <CoopFence />
            </div>
          </div>

          <ConfettiBurst
            burstKey={confetti.key}
            x={confetti.x}
            y={confetti.y}
            simple={settings.simpleMode}
          />
          <WrongAnswerPop
            active={Boolean(wrongFeed)}
            simple={settings.simpleMode}
            text={wrongFeed?.text}
            hint={wrongFeed?.hint}
          />
        </div>

        {feeding ? (
          <aside className="farm-food-panel" aria-label="Yiyecekler">
            <div className="farm-food-panel__head">
              <h2>Yiyecekler</h2>
              <span className="farm-food-panel__hint">Sürükle ve besle</span>
            </div>
            <div className="farm-food-panel__grid">
              {animals.map((animal) => {
                const done =
                  stage === 'feed' ? animal.fed : animal.fullness >= 90;
                return (
                  <DraggableFood
                    key={animal.id}
                    animal={animal}
                    done={done}
                    selected={selectedFood?.animalId === animal.id}
                    onSelect={() => onFood(animal)}
                  />
                );
              })}
            </div>
          </aside>
        ) : null}
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <DragOverlay dropAnimation={null}>
              {draggingFood && DragFoodArt ? (
                <div className="farm-food-drag" aria-hidden="true">
                  <span className="farm-food-drag__art">
                    <DragFoodArt />
                  </span>
                  <span className="farm-food-drag__name">
                    {FARM_FOOD_BY_ID[draggingFood.foodId].name}
                  </span>
                </div>
              ) : null}
            </DragOverlay>,
            document.body,
          )
        : null}
      </DndContext>

      <section className="farm-tray" aria-label="Hayvanlarım">
        <div className="farm-tray__head">
          <h2>Hayvanlarım</h2>
          <span className="farm-tray__count">
            {unlocked.length} / {FARM_ANIMAL_COUNT}
          </span>
        </div>
        <div className="farm-tray__grid">
          {animals.map((animal) => {
            const ready = animal.unlocked && !animal.placed;
            const AnimalArt = FARM_ANIMAL_ART[animal.id];
            const home = FARM_HOME_BY_ID[animal.home];
            return (
              <button
                key={animal.id}
                type="button"
                className={`farm-portrait ${!animal.unlocked ? 'is-locked' : ''} ${
                  animal.placed ? 'is-placed' : ''
                } ${ready ? 'is-ready' : ''}`}
                onClick={() => onPortrait(animal)}
                aria-label={
                  !animal.unlocked
                    ? `${animal.name} kilitli, ${animal.need} doğru cevap gerekiyor`
                    : ready
                      ? `${animal.name} hazır, ${home.name} yuvasına yerleştir`
                      : `${animal.name} ${home.name} yuvasında`
                }
              >
                {!animal.unlocked ? (
                  <span className="farm-portrait__badge farm-portrait__badge--lock" aria-hidden="true">
                    🔒
                  </span>
                ) : ready ? (
                  <span className="farm-portrait__badge farm-portrait__badge--plus" aria-hidden="true">
                    ＋
                  </span>
                ) : (
                  <span className="farm-portrait__badge farm-portrait__badge--check" aria-hidden="true">
                    ✓
                  </span>
                )}
                <AnimalArt className="farm-portrait__art" />
                <span className="farm-portrait__name">
                  {animal.unlocked ? animal.name : `${animal.need} doğru`}
                </span>
                <span className="farm-portrait__home">{home.sign || home.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {stage === 'collect' && allUnlocked && allPlaced && wildWords.length > 0 ? (
        <section className="farm-wild" aria-label="Vahşi hayvanlar">
          <div className="farm-wild__head">
            <h2>Vahşi Hayvanlar</h2>
            <span className="farm-wild__count">
              {wild.learned} / {wild.total} öğrenildi
            </span>
          </div>
          <p className="farm-wild__hint">
            Hepsini Oyna'da öğrenince çiftlikteki hayvanları besleyebilirsin. 🌾
          </p>
          <div className="farm-wild__grid">
            {wildWords.map((word) => {
              const learned = wordStats.some(
                (s) => s.profileId === profile.id && s.wordId === word.id && s.learned,
              );
              return (
                <div
                  key={word.id}
                  className={`farm-wild__item ${learned ? 'is-learned' : ''}`}
                >
                  <span className="farm-wild__emoji" aria-hidden="true">
                    {word.emoji}
                  </span>
                  <span className="farm-wild__name">{word.text}</span>
                  <span className="farm-wild__badge" aria-hidden="true">
                    {learned ? '✓' : '🌱'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
      </div>
      </div>
    </div>
  );
}
