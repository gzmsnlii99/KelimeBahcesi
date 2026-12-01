import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ORCHARD_STAGE_LABELS,
  emptyOrchard,
  getOrchardSeedWords,
  getUnlockedSeedIds,
  normalizeOrchardPlots,
  type OrchardPlot,
  type OrchardState,
} from '../../data/orchard';
import type { Word } from '../../data/words';
import { playApplause, playSoftTone, speak } from '../../lib/speech';
import { selectActiveProfile, useAppStore } from '../../store/useAppStore';
import { BigButton } from '../BigButton';
import { ConfettiBurst } from '../ConfettiBurst';
import { WordArt } from '../WordArt';
import {
  OrchardCropArt,
  OrchardFarmer,
  OrchardTruck,
  type FarmerAction,
} from './OrchardArt';

const EMPTY_ORCHARD: OrchardState = emptyOrchard();

type SeedFilter = 'all' | 'meyveler' | 'sebzeler';
type HarvestPhase = 'idle' | 'harvesting' | 'loading' | 'departing';

/** Çiftçi konumunu hedef tarla parseline (4×2 ızgara) göre yüzde koordinata çevirir. */
function getFarmerPosition(
  plotIndex: number | null,
  harvestPhase: HarvestPhase,
): { left: string; top: string } {
  if (harvestPhase === 'loading' || harvestPhase === 'departing') {
    return { left: '78%', top: '76%' };
  }
  if (plotIndex === null) {
    return { left: '6%', top: '52%' };
  }
  const col = plotIndex % 4;
  const row = Math.floor(plotIndex / 4);
  return {
    left: `${14 + col * 22}%`,
    top: row === 0 ? '33%' : '68%',
  };
}

/** Meyve Bahçesi — 1. Oyun: Tohum ekme, her girişte sulama ve kasalı kamyonla hasat. */
export function OrchardGame() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const words = useAppStore((s) => s.words);
  const wordStats = useAppStore((s) => s.wordStats);
  const settings = useAppStore((s) => s.settings);
  const storedOrchard = useAppStore((s) =>
    s.activeProfileId ? s.orchards[s.activeProfileId] : undefined,
  );
  const plantOrchardSeed = useAppStore((s) => s.plantOrchardSeed);
  const waterOrchardPlots = useAppStore((s) => s.waterOrchardPlots);
  const harvestOrchardPlots = useAppStore((s) => s.harvestOrchardPlots);

  const orchard = storedOrchard ?? EMPTY_ORCHARD;
  const plots = useMemo(() => normalizeOrchardPlots(orchard.plots), [orchard.plots]);

  const seedWords = useMemo(() => getOrchardSeedWords(words), [words]);
  const wordById = useMemo(
    () => new Map(seedWords.map((w) => [w.id, w])),
    [seedWords],
  );
  const unlockedSeedIds = useMemo(
    () =>
      profile ? getUnlockedSeedIds(seedWords, wordStats, profile.id) : new Set<string>(),
    [profile, seedWords, wordStats],
  );

  // Ekran her açıldığında bir kez sulama yapılabilsin.
  const [hasWateredThisVisit, setHasWateredThisVisit] = useState(false);
  const [wateringPlots, setWateringPlots] = useState<number[]>([]);
  const [selectedEmptyPlot, setSelectedEmptyPlot] = useState<number | null>(null);
  const [seedFilter, setSeedFilter] = useState<SeedFilter>('all');

  const [farmerAction, setFarmerAction] = useState<FarmerAction>('idle');
  const [farmerPlot, setFarmerPlot] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const [harvestPhase, setHarvestPhase] = useState<HarvestPhase>('idle');
  const [harvestingIndices, setHarvestingIndices] = useState<number[]>([]);
  const [cargoWords, setCargoWords] = useState<Word[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };
  }, []);

  if (!profile) return null;

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const say = (text: string) => {
    speak(text, { volume: settings.volume, enabled: settings.soundEnabled });
  };

  const busy = harvestPhase !== 'idle' || wateringPlots.length > 0;
  const emptyPlots = plots.filter((p) => p.stage === 0);
  const growingPlots = plots.filter((p) => p.stage >= 1 && p.stage <= 3);
  const ripePlots = plots.filter((p) => p.stage === 4);
  const canWater = !busy && !hasWateredThisVisit && growingPlots.length > 0;
  const canHarvest = !busy && ripePlots.length > 0;

  const filteredSeeds = seedWords
    .filter((w) => (seedFilter === 'all' ? true : w.subCategory === seedFilter))
    .sort((a, b) => {
      const aOpen = unlockedSeedIds.has(a.id) ? 0 : 1;
      const bOpen = unlockedSeedIds.has(b.id) ? 0 : 1;
      if (aOpen !== bOpen) return aOpen - bOpen;
      return a.level - b.level;
    });

  const handleSeedTap = (word: Word) => {
    if (busy) return;
    if (!unlockedSeedIds.has(word.id)) {
      const hintText = `${word.text} tohumu için Oyna'da bu kelimeyi öğren!`;
      setNote(`🔒 ${hintText}`);
      say(hintText);
      return;
    }
    const target =
      selectedEmptyPlot !== null && plots[selectedEmptyPlot]?.stage === 0
        ? plots[selectedEmptyPlot]
        : emptyPlots[0];

    if (!target) {
      const fullMsg = 'Tarla dolu! Önce büyüyen ürünleri hasat et.';
      setNote(fullMsg);
      say(fullMsg);
      return;
    }

    setSelectedEmptyPlot(null);
    setFarmerAction('plant');
    setFarmerPlot(target.index);
    plantOrchardSeed(profile.id, target.index, word.id);
    if (settings.soundEnabled) playSoftTone('click', settings.volume);
    const plantedMsg = `${word.text} tohumu tarlaya ekildi!`;
    setNote(`🌱 ${plantedMsg}`);
    say(plantedMsg);

    schedule(() => {
      setFarmerAction('idle');
      setFarmerPlot(null);
    }, settings.simpleMode ? 450 : 900);
  };

  const handleWater = () => {
    if (!canWater) return;
    const indices = growingPlots.map((p) => p.index);
    setWateringPlots(indices);
    setFarmerAction('water');
    setFarmerPlot(indices[0] ?? 0);
    setNote('💧 Çiftçi tarlayı suluyor...');

    const stepMs = settings.simpleMode ? 350 : 850;
    schedule(() => {
      waterOrchardPlots(profile.id, indices);
      setHasWateredThisVisit(true);
      setWateringPlots([]);
      setFarmerAction('idle');
      setFarmerPlot(null);
      if (settings.soundEnabled) playSoftTone('success', settings.volume);

      const becameRipe = growingPlots.some((p) => p.stage === 3);
      const msg = becameRipe
        ? 'Bitkiler sulandı ve büyüdü! Hasat zamanı geldi!'
        : 'Harika! Tohumlar sulandı ve bir aşama büyüdü!';
      setNote(becameRipe ? `🧺 ${msg}` : `💧 ${msg}`);
      say(msg);
    }, stepMs);
  };

  const handleHarvest = () => {
    if (!canHarvest) return;
    const indices = ripePlots.map((p) => p.index);
    const harvestedWords = ripePlots
      .map((p) => (p.wordId ? wordById.get(p.wordId) : undefined))
      .filter((w): w is Word => Boolean(w));

    setHarvestingIndices(indices);
    setCargoWords(harvestedWords);
    setHarvestPhase('harvesting');
    setFarmerAction('harvest');
    setFarmerPlot(indices[0] ?? 0);
    setConfettiKey((k) => k + 1);
    if (settings.soundEnabled) playApplause(settings.volume);
    setNote('🧺 Çiftçi olgunlaşan ürünleri topluyor!');
    say('Hasat zamanı! Ürünler toplanıp kasalara yükleniyor.');

    const t1 = settings.simpleMode ? 400 : 850;
    const t2 = settings.simpleMode ? 800 : 1850;
    const t3 = settings.simpleMode ? 1250 : 3000;

    // 2. aşama: Kasalara yükleme (kamyon kasası doluyor)
    schedule(() => {
      harvestOrchardPlots(profile.id, indices);
      setHarvestingIndices([]);
      setHarvestPhase('loading');
      setNote('📦 Meyve ve sebzeler kamyondaki kasalara yükleniyor!');
    }, t1);

    // 3. aşama: Kamyon tarla alanından uzaklaşır
    schedule(() => {
      setHarvestPhase('departing');
      setFarmerAction('idle');
      setFarmerPlot(null);
      setNote('🚚 Kasa dolu kamyon yola çıktı! Yeni tohumlar ekebilirsin.');
    }, t2);

    // 4. aşama: Tur tamamlanır, tarla yeni ekim için temizlenir
    schedule(() => {
      setHarvestPhase('idle');
      setCargoWords([]);
    }, t3);
  };

  const handlePlotTap = (plot: OrchardPlot) => {
    if (busy) return;
    if (plot.stage === 0) {
      setSelectedEmptyPlot((prev) => (prev === plot.index ? null : plot.index));
      setNote('🌱 Şimdi aşağıdaki tohumlardan birine dokun.');
      return;
    }
    if (plot.stage === 4) {
      handleHarvest();
      return;
    }
    const w = plot.wordId ? wordById.get(plot.wordId) : undefined;
    const statusText = w
      ? `${w.text} — ${ORCHARD_STAGE_LABELS[plot.stage]}.`
      : ORCHARD_STAGE_LABELS[plot.stage];
    setNote(statusText);
    if (w) say(`${w.text}. ${ORCHARD_STAGE_LABELS[plot.stage]}`);
  };

  const farmerPos = getFarmerPosition(farmerPlot, harvestPhase);
  const defaultHint =
    unlockedSeedIds.size === 0
      ? "Oyna'da meyve ve sebze öğrendikçe tohumlar açılır!"
      : ripePlots.length > 0
        ? 'Olgunlaşan ürünler var! Hasat Et düğmesine bas 🧺'
        : canWater
          ? 'Ekili bitkileri sulamak için Sula düğmesine bas 💧'
          : hasWateredThisVisit && growingPlots.length > 0
            ? 'Bu girişte sulama tamamlandı. Yeni gelişte tekrar sulayabilirsin 🌱'
            : 'Aşağıdan bir tohum seç; çiftçi tarlaya eksin 🌱';

  return (
    <div className="orchard-game">
      {/* Üst Durum Çubuğu */}
      <section className="orchard-banner" aria-live="polite">
        <div className="orchard-banner__stats">
          <span className="orchard-pill">
            🌱 {unlockedSeedIds.size} / {seedWords.length} tohum açık
          </span>
          <span className="orchard-pill orchard-pill--harvest">
            🧺 {orchard.harvestedTotal} hasat
          </span>
        </div>
        <p className="orchard-banner__hint">{note || defaultHint}</p>
      </section>

      {/* İnteraktif Tarla Sahnesi */}
      <div className="orchard-scene" role="region" aria-label="Meyve ve sebze tarlası">
        <div className="orchard-sky" aria-hidden="true">
          <span className="orchard-sun" />
          <span className="orchard-cloud orchard-cloud--a" />
          <span className="orchard-cloud orchard-cloud--b" />
        </div>

        <svg
          className="orchard-hills"
          viewBox="0 0 800 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 70 Q150 20 330 62 T660 45 T800 68 L800 110 L0 110 Z" fill="#B7E4A6" />
          <path d="M0 86 Q220 48 450 80 T800 72 L800 110 L0 110 Z" fill="#95D47D" />
        </svg>

        {/* Ahşap çit */}
        <div className="orchard-fence" aria-hidden="true" />

        {/* Çiftlik Toprak Parselleri (4×2) */}
        <div className="orchard-plots">
          {plots.map((plot) => {
            const word = plot.wordId ? wordById.get(plot.wordId) : undefined;
            const isWatering = wateringPlots.includes(plot.index);
            const isHarvesting = harvestingIndices.includes(plot.index);
            const isTargetEmpty = selectedEmptyPlot === plot.index && plot.stage === 0;
            const ariaLabel = word
              ? `${plot.index + 1}. parsel: ${word.text}, ${ORCHARD_STAGE_LABELS[plot.stage]}`
              : `${plot.index + 1}. parsel: ${ORCHARD_STAGE_LABELS[0]}`;

            return (
              <motion.button
                key={plot.index}
                type="button"
                className={[
                  'orchard-plot',
                  `stage-${plot.stage}`,
                  isTargetEmpty ? 'is-selected' : '',
                  isWatering ? 'is-watering' : '',
                  isHarvesting ? 'is-harvesting' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handlePlotTap(plot)}
                aria-label={ariaLabel}
                whileTap={settings.simpleMode ? undefined : { scale: 0.96 }}
              >
                <div className="orchard-plot__soil">
                  <OrchardCropArt stage={plot.stage} word={word} />
                </div>

                {plot.stage >= 1 && word ? (
                  <span className="orchard-plot__tag">
                    {word.text}
                    {plot.stage >= 1 && plot.stage <= 3 && !hasWateredThisVisit ? ' 💧' : ''}
                  </span>
                ) : (
                  <span className="orchard-plot__tag orchard-plot__tag--empty">Boş</span>
                )}

                {isWatering && !settings.simpleMode ? (
                  <motion.span
                    className="orchard-drops"
                    initial={{ opacity: 0, y: -18 }}
                    animate={{ opacity: [0, 1, 1, 0], y: [-18, 0, 10, 14] }}
                    transition={{ duration: 0.75 }}
                    aria-hidden="true"
                  >
                    💧💧💧
                  </motion.span>
                ) : null}
              </motion.button>
            );
          })}
        </div>

        {/* Yürüyen Çiftçi */}
        <motion.div
          className="orchard-farmer"
          animate={farmerPos}
          transition={{
            duration: settings.simpleMode ? 0.15 : 0.45,
            ease: 'easeOut',
          }}
        >
          <OrchardFarmer action={farmerAction} />
        </motion.div>

        {/* Hasat Kamyonu & Kasalar */}
        <div className="orchard-road" aria-hidden="true" />
        <AnimatePresence>
          {harvestPhase === 'loading' || harvestPhase === 'departing' ? (
            <motion.div
              className="orchard-truck-wrap"
              initial={settings.simpleMode ? { x: '0%' } : { x: '-35%', opacity: 0 }}
              animate={
                harvestPhase === 'departing'
                  ? { x: '145%', opacity: 1 }
                  : { x: '0%', opacity: 1 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: harvestPhase === 'departing' ? 1.05 : 0.45,
                ease: harvestPhase === 'departing' ? 'easeIn' : 'easeOut',
              }}
            >
              <OrchardTruck
                loadedWords={cargoWords}
                rolling={harvestPhase === 'departing'}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {!settings.simpleMode && confettiKey > 0 ? (
          <ConfettiBurst burstKey={confettiKey} x={50} y={48} />
        ) : null}
      </div>

      {/* Sulama ve Hasat Aksiyon Butonları */}
      <div className="orchard-actions">
        <BigButton
          icon="💧"
          size="md"
          variant={canWater ? 'primary' : 'surface'}
          disabled={!canWater}
          onClick={handleWater}
          aria-label="Ekili tohumları sula"
        >
          {hasWateredThisVisit ? 'Bugün Sulandı' : 'Sula'}
        </BigButton>

        <BigButton
          icon="🧺"
          size="md"
          variant={canHarvest ? 'accent' : 'surface'}
          disabled={!canHarvest}
          onClick={handleHarvest}
          aria-label="Olgunlaşan ürünleri hasat et"
        >
          {ripePlots.length > 0 ? `Hasat Et (${ripePlots.length})` : 'Hasat Et'}
        </BigButton>
      </div>

      {/* Meyve ve Sebze Tohumluğu */}
      <section className="orchard-tray" aria-label="Meyve ve sebze tohumları">
        <div className="orchard-tray__head">
          <h3 className="orchard-tray__title">🌱 Tohumlar</h3>
          <div className="orchard-tray__tabs" role="tablist" aria-label="Tohum türü">
            {(
              [
                ['all', 'Tümü'],
                ['meyveler', '🍎 Meyveler'],
                ['sebzeler', '🥕 Sebzeler'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={seedFilter === key}
                className={`orchard-filter ${seedFilter === key ? 'is-active' : ''}`}
                onClick={() => setSeedFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {unlockedSeedIds.size === 0 ? (
          <div className="orchard-empty-cta">
            <p>Oyna bölümünde meyve ve sebzeleri bildikçe tohumların açılacak!</p>
            <BigButton
              size="md"
              icon="🎮"
              onClick={() => navigate('/play?category=yiyecekler')}
            >
              Oyna&apos;ya git
            </BigButton>
          </div>
        ) : null}

        <div className="orchard-seeds">
          {filteredSeeds.map((w) => {
            const unlocked = unlockedSeedIds.has(w.id);
            return (
              <motion.button
                key={w.id}
                type="button"
                className={`orchard-seed ${unlocked ? 'is-unlocked' : 'is-locked'}`}
                onClick={() => handleSeedTap(w)}
                aria-label={
                  unlocked
                    ? `${w.text} tohumu ek`
                    : `${w.text} kilitli — Oyna'da öğrenince açılır`
                }
                whileTap={unlocked && !settings.simpleMode ? { scale: 0.94 } : undefined}
              >
                <span className="orchard-seed__art" aria-hidden="true">
                  <WordArt wordId={w.id} emoji={w.emoji} />
                </span>
                <span className="orchard-seed__name">{w.text}</span>
                {!unlocked ? (
                  <span className="orchard-seed__lock" aria-hidden="true">
                    🔒
                  </span>
                ) : null}
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
