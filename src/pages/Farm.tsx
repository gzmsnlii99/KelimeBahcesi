import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BigButton } from '../components/BigButton';
import { SoundToggle } from '../components/SoundToggle';
import { FARM_ANIMAL_ART } from '../components/farm/animalArt';
import {
  Barn,
  Burrow,
  Bush,
  Coop,
  Fence,
  GoatShed,
  HayBale,
  Hive,
  Kennel,
  Pen,
  Pond,
  Stable,
  Terrain,
  Tree,
} from '../components/farm/FarmDecor';
import {
  FARM_ANIMALS,
  FARM_ANIMAL_COUNT,
  FARM_HOMES,
  FARM_HOME_BY_ID,
  homeSentence,
  type FarmHomeArt,
} from '../data/farm';
import {
  fullnessColor,
  getAnimalStatuses,
  getFarmStage,
  isHungry,
  type FarmAnimalStatus,
} from '../lib/farm';
import { countCorrectAnswers } from '../lib/progress';
import { speak } from '../lib/speech';
import {
  emptyFarm,
  selectActiveProfile,
  useAppStore,
  type FarmState,
} from '../store/useAppStore';

const EMPTY: FarmState = emptyFarm();

/** Yuvanın çizimi: referanstaki evlerin karşılıkları. */
const HOME_ART: Record<FarmHomeArt, () => ReactElement> = {
  barn: Barn,
  stable: Stable,
  coop: Coop,
  pen: Pen,
  goatshed: GoatShed,
  kennel: Kennel,
  burrow: Burrow,
  pond: Pond,
  hive: Hive,
};

export function Farm() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const wordStats = useAppStore((s) => s.wordStats);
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
  const eatTimer = useRef<number | null>(null);
  const homeTimer = useRef<number | null>(null);
  const visitRef = useRef(false);

  const farm = storedFarm ?? EMPTY;
  // Çiftlik ilerlemesi = Oyna'da yapılan doğru cevap sayısı.
  const progress = profile ? countCorrectAnswers(wordStats, profile.id) : 0;
  const animals = useMemo(() => getAnimalStatuses(farm, progress), [farm, progress]);

  const unlocked = animals.filter((a) => a.unlocked);
  const allUnlocked = unlocked.length === FARM_ANIMAL_COUNT;
  const allPlaced = animals.every((a) => a.placed);
  const stage = getFarmStage(farm, allUnlocked, allPlaced);
  const placedAnimals = animals.filter((a) => a.placed);
  const hungryCount = placedAnimals.filter((a) => isHungry(a.fullness)).length;
  const nextAnimal = animals.find((a) => !a.unlocked);

  // Açlık aşamasına geçildiyse her ziyarette hayvanlar acıkır.
  useEffect(() => {
    if (visitRef.current) return;
    visitRef.current = true;
    if (!profile || !farm.hungerStage) return;
    resetFarmHunger(
      profile.id,
      FARM_ANIMALS.map((a) => a.id),
    );
    setNote('Hayvanlar acıktı! Karnını doyurmak için üzerlerine dokun.');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id]);

  useEffect(
    () => () => {
      if (eatTimer.current) window.clearTimeout(eatTimer.current);
      if (homeTimer.current) window.clearTimeout(homeTimer.current);
    },
    [],
  );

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

  const onSceneAnimal = (animal: FarmAnimalStatus) => {
    const home = FARM_HOME_BY_ID[animal.home];

    if (stage === 'feed') {
      if (animal.fed) {
        setNote(`${animal.name} çoktan tok! 😊`);
        say(`${animal.name} tok.`);
        return;
      }
      if (!feedFarmAnimal(profile.id, animal.id)) {
        setNote('Yem bitti! Oyna bölümünde oyun oynayıp yem kazan. 🌾');
        say('Yem bitti. Oyun oynayıp yem kazan.');
        return;
      }
      flashEat(animal.id);
      const remaining = animals.filter((a) => !a.fed && a.id !== animal.id).length;
      if (remaining === 0) {
        setNote('Tebrikler! Tüm hayvanlar tok. Açlık göstergesi açıldı! 💚');
        say('Tebrikler! Tüm hayvanlar tok.');
      } else {
        setNote(`${animal.name} ${home.name.toLocaleLowerCase('tr')} önünde karnını doyurdu ${animal.food}`);
        say(`${animal.name} karnını doyurdu.`);
      }
      return;
    }

    if (stage === 'hunger') {
      if (animal.fullness >= 90) {
        setNote(`${animal.name} tok ve mutlu 😊 Karnı daha sonra acıkacak.`);
        say(`${animal.name} tok ve mutlu.`);
        return;
      }
      feedFarmAnimal(profile.id, animal.id, true);
      flashEat(animal.id);
      flashHome(animal.home);
      setNote(`${animal.name} karnını doyurdu! Artık mutlu 💚`);
      say(`${animal.name} karnını doyurdu.`);
      return;
    }

    flashHome(animal.home);
    setNote(`${animal.name} — ${home.name} (${home.destination})`);
    say(animal.name);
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
      setNote(`${line} ${home.sign} tarafına bak. 👀`);
      say(line);
      return;
    }
    flashHome(animal.home);
    setNote(`${animal.name} ${home.destination} yaşıyor.`);
    say(animal.name);
  };

  const bannerTitle =
    stage === 'collect'
      ? `${unlocked.length} / ${FARM_ANIMAL_COUNT} hayvan`
      : stage === 'feed'
        ? 'Besleme zamanı! 🍎'
        : hungryCount > 0
          ? `${hungryCount} hayvan acıktı! 🥺`
          : 'Tüm hayvanlar tok ve mutlu 💚';

  const bannerHint =
    stage === 'collect'
      ? nextAnimal
        ? `Oyna'da doğru cevap yap. Sıradaki: ${nextAnimal.name} (${nextAnimal.need} doğru cevap).`
        : 'Tüm hayvanlar kazanıldı! Profillerine dokun; her biri kendi yuvasına yerleşsin.'
      : stage === 'feed'
        ? `Oyna'da her doğru cevap 1 yem kazandırır. Aç hayvana dokunup besle.`
        : 'Her ziyarette acıkırlar. Üzerlerine dokunup karnını doyur.';

  return (
    <div className="screen farm-screen">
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

      <div className="farm-scene" role="region" aria-label="Çiftlik">
        <Terrain />

        <div className="farm-sky" aria-hidden="true">
          <span className="farm-sun" />
          <span className="farm-cloud farm-cloud--a" />
          <span className="farm-cloud farm-cloud--b" />
        </div>

        <div className="farm-decor" aria-hidden="true">
          <Tree className="farm-tree--a" />
          <Tree className="farm-tree--b" flip />
          <Bush className="farm-bush--a" />
          <Bush className="farm-bush--b" />
          <Fence />
          <HayBale />

          {FARM_HOMES.map((home) => {
            const Art = HOME_ART[home.art];
            return (
              <div
                key={home.id}
                className={`farm-home farm-home--${home.id}`}
                style={
                  {
                    '--x': `${home.x}%`,
                    '--y': `${home.y}%`,
                    '--w': `${home.w}%`,
                    '--mx': `${home.mx}%`,
                    '--my': `${home.my}%`,
                    '--mw': `${home.mw}%`,
                  } as CSSProperties
                }
              >
                <Art />
              </div>
            );
          })}

          <span className="farm-flower farm-flower--a">🌼</span>
          <span className="farm-flower farm-flower--b">🌷</span>
          <span className="farm-flower farm-flower--c">🌼</span>
          <span className="farm-flower farm-flower--d">🌻</span>
          <span className="farm-flower farm-flower--e">🌸</span>
        </div>

        {FARM_HOMES.map((home) => (
          <span
            key={home.id}
            className={`farm-sign ${activeHome === home.id ? 'is-active' : ''}`}
            style={
              {
                background: home.tone,
                '--sx': `${home.sx}%`,
                '--sy': `${home.sy}%`,
                '--msx': `${home.msx}%`,
                '--msy': `${home.msy}%`,
              } as CSSProperties
            }
            aria-hidden="true"
          >
            {home.sign}
          </span>
        ))}

        {placedAnimals.length === 0 ? (
          <p className="farm-empty-hint">
            Her hayvanın bir yuvası var. Oyna'da doğru cevap yap, ilk hayvanın gelsin! 🐣
          </p>
        ) : null}

        {placedAnimals.map((animal) => {
          const AnimalArt = FARM_ANIMAL_ART[animal.id];
          const home = FARM_HOME_BY_ID[animal.home];
          return (
            <button
              key={animal.id}
              type="button"
              className={`farm-animal ${
                stage === 'hunger' && isHungry(animal.fullness) ? 'is-hungry' : ''
              }`}
              style={
                {
                  '--x': `${home.ax + animal.ox}%`,
                  '--y': `${home.ay + animal.oy}%`,
                  '--mx': `${home.max + animal.mox}%`,
                  '--my': `${home.may + animal.moy}%`,
                  '--size': animal.size,
                } as CSSProperties
              }
              onClick={() => onSceneAnimal(animal)}
              aria-label={`${animal.name}, ${home.name}${
                stage === 'hunger' ? `, tokluk ${animal.fullness}` : ''
              }`}
            >
              {stage === 'hunger' ? (
                <span
                  className={`farm-needs ${isHungry(animal.fullness) ? 'is-hungry' : ''}`}
                  aria-hidden="true"
                >
                  <span className="farm-needs__bar">
                    <span
                      className="farm-needs__fill"
                      style={{
                        width: `${animal.fullness}%`,
                        background: fullnessColor(animal.fullness),
                      }}
                    />
                  </span>
                </span>
              ) : null}

              {stage === 'feed' && !animal.fed ? (
                <span className="farm-animal__want" aria-hidden="true">
                  {animal.food}
                </span>
              ) : null}

              <AnimalArt className="farm-animal__art" />

              <AnimatePresence>
                {eating === animal.id ? (
                  <motion.span
                    className="farm-animal__food"
                    aria-hidden="true"
                    initial={{ opacity: 0, y: 6, scale: 0.6 }}
                    animate={{ opacity: 1, y: -14, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    {animal.food}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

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
                <span className="farm-portrait__home">{home.sign}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
