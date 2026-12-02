import { useEffect, useMemo, useRef, useState } from 'react';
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
import { playApplause, playSoftTone, prefetchSpeech, speak } from '../../lib/speech';
import { selectActiveProfile, useAppStore } from '../../store/useAppStore';
import { BigButton } from '../BigButton';
import { ConfettiBurst } from '../ConfettiBurst';
import { WordArt } from '../WordArt';
import {
  BostanBedArt,
  OrchardBird,
  OrchardCat,
  OrchardDog,
  OrchardFarmer,
  OrchardScarecrow,
  OrchardTerrain,
  OrchardTractor,
  TractorToolSvg,
  WateringCanSvg,
  type FarmerAction,
} from './OrchardArt';

const EMPTY_ORCHARD: OrchardState = emptyOrchard();

type SeedFilter = 'all' | 'meyveler' | 'sebzeler';
type ToolId = 'water' | 'tractor';
type TractorPhase = 'idle' | 'entering' | 'loading' | 'departing';

interface MotionWaypoint {
  left: string;
  top: string;
  facing: 1 | -1;
  moveMs: number;
  pauseMs: number;
}

interface BirdInstance {
  slot: number;
  key: number;
  left: string;
  top: string;
  facing: 1 | -1;
  moveMs: number;
  perched: boolean;
  scale: number;
}

/** Sürüklenen aracı (Sulama Kabı / Traktör) imleç veya parmak merkezine tam kilitler. */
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

// Gökyüzünde ve arka ağaçlar arasında birbirinden bağımsız dağılarak uçan kuş rotaları
const BIRD_LANE_ROUTES: MotionWaypoint[][] = [
  [
    { left: '-10%', top: '7%', facing: 1, moveMs: 0, pauseMs: 40 },
    { left: '22%', top: '12%', facing: 1, moveMs: 4400, pauseMs: 2600 },
    { left: '54%', top: '8%', facing: 1, moveMs: 4200, pauseMs: 0 },
    { left: '110%', top: '11%', facing: 1, moveMs: 5200, pauseMs: 0 },
  ],
  [
    { left: '110%', top: '14%', facing: -1, moveMs: 0, pauseMs: 40 },
    { left: '72%', top: '13%', facing: -1, moveMs: 4600, pauseMs: 2800 },
    { left: '34%', top: '6%', facing: -1, moveMs: 4400, pauseMs: 0 },
    { left: '-10%', top: '10%', facing: -1, moveMs: 4800, pauseMs: 0 },
  ],
  [
    { left: '-10%', top: '16%', facing: 1, moveMs: 0, pauseMs: 40 },
    { left: '48%', top: '12%', facing: 1, moveMs: 5200, pauseMs: 2500 },
    { left: '84%', top: '7%', facing: 1, moveMs: 4200, pauseMs: 1400 },
    { left: '110%', top: '15%', facing: 1, moveMs: 3600, pauseMs: 0 },
  ],
  [
    { left: '110%', top: '8%', facing: -1, moveMs: 0, pauseMs: 40 },
    { left: '62%', top: '16%', facing: -1, moveMs: 4600, pauseMs: 0 },
    { left: '21%', top: '13%', facing: -1, moveMs: 4400, pauseMs: 2400 },
    { left: '-10%', top: '17%', facing: -1, moveMs: 4000, pauseMs: 0 },
  ],
];

// Bostanlara girmeden kenarlardaki toprak yollar boyunca sabit hızla yürüyen köpek ve kedi rotaları
const CRITTER_ROUTES: MotionWaypoint[][] = [
  [
    { left: '-10%', top: '57.5%', facing: 1, moveMs: 0, pauseMs: 60 },
    { left: '19%', top: '57.5%', facing: 1, moveMs: 4800, pauseMs: 2600 },
    { left: '49%', top: '57.5%', facing: 1, moveMs: 5000, pauseMs: 2400 },
    { left: '78%', top: '57.5%', facing: 1, moveMs: 4800, pauseMs: 2200 },
    { left: '112%', top: '57.5%', facing: 1, moveMs: 5400, pauseMs: 0 },
  ],
  [
    { left: '112%', top: '91.5%', facing: -1, moveMs: 0, pauseMs: 60 },
    { left: '72%', top: '91.5%', facing: -1, moveMs: 5600, pauseMs: 2600 },
    { left: '30%', top: '91.5%', facing: -1, moveMs: 6200, pauseMs: 2400 },
    { left: '4.5%', top: '91.5%', facing: -1, moveMs: 4400, pauseMs: 700 },
    { left: '4.5%', top: '57.5%', facing: 1, moveMs: 4600, pauseMs: 1400 },
    { left: '-10%', top: '57.5%', facing: -1, moveMs: 2800, pauseMs: 0 },
  ],
  [
    { left: '-10%', top: '26%', facing: 1, moveMs: 0, pauseMs: 60 },
    { left: '28%', top: '26%', facing: 1, moveMs: 5600, pauseMs: 2600 },
    { left: '66%', top: '26%', facing: 1, moveMs: 5800, pauseMs: 2400 },
    { left: '95%', top: '26%', facing: 1, moveMs: 4800, pauseMs: 700 },
    { left: '95%', top: '57.5%', facing: -1, moveMs: 4600, pauseMs: 1400 },
    { left: '112%', top: '57.5%', facing: 1, moveMs: 2800, pauseMs: 0 },
  ],
];

const FARMER_HOME = { x: 4.5, y: 57.5 };

interface FarmerSegment {
  x: number;
  y: number;
  facing: 1 | -1;
  moveMs: number;
  walking: boolean;
}

interface FarmerMotionState {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  startAt: number;
  durationMs: number;
}

function createStaticFarmerMotion(x: number, y: number): FarmerMotionState {
  return { fromX: x, fromY: y, toX: x, toY: y, startAt: 0, durationMs: 0 };
}

function readFarmerCoord(motion: FarmerMotionState): { x: number; y: number } {
  if (motion.durationMs <= 0) return { x: motion.toX, y: motion.toY };
  const ratio = Math.max(0, Math.min(1, (Date.now() - motion.startAt) / motion.durationMs));
  return {
    x: motion.fromX + (motion.toX - motion.fromX) * ratio,
    y: motion.fromY + (motion.toY - motion.fromY) * ratio,
  };
}

function advanceFarmerMotion(
  prev: FarmerMotionState,
  seg: FarmerSegment,
): FarmerMotionState {
  return {
    fromX: prev.toX,
    fromY: prev.toY,
    toX: seg.x,
    toY: seg.y,
    startAt: Date.now(),
    durationMs: seg.moveMs,
  };
}

/**
 * Çiftçiyi çimenlere basmadan yalnızca orta, sol ve alt toprak toprak yolları üzerinden
 * mevcut konumundan (`fromPos`) hedef bostanın ön kenarına götürüp eve döndüren adım rotası.
 */
function buildFarmerRoadRoute(
  fromPos: { x: number; y: number },
  plotIndex: number,
  simpleMode: boolean,
): { outbound: FarmerSegment[]; inbound: FarmerSegment[] } {
  const col = plotIndex % 4;
  const row = Math.floor(plotIndex / 4);
  const targetX = 18.5 + col * 21;
  const targetRoadY = row === 0 ? 57.5 : 91.5;
  const bedEdgeY = row === 0 ? 55.2 : 89.2;
  const msPerUnit = simpleMode ? 9 : 50;
  const dur = (dx: number, dy: number) =>
    Math.max(simpleMode ? 80 : 320, Math.round((Math.abs(dx) + Math.abs(dy)) * msPerUnit));

  const outbound: FarmerSegment[] = [];
  let curX = fromPos.x;
  let curY = fromPos.y;

  const pushStep = (nx: number, ny: number, forcedFacing?: 1 | -1, fixedMs?: number) => {
    const dx = nx - curX;
    const dy = ny - curY;
    if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) return;
    const facing: 1 | -1 = forcedFacing ?? (dx < -0.05 ? -1 : 1);
    outbound.push({
      x: nx,
      y: ny,
      facing,
      moveMs: fixedMs ?? dur(dx, dy),
      walking: true,
    });
    curX = nx;
    curY = ny;
  };

  // Bostan kenarındaysa önce düz toprak yola in/çık.
  if (Math.abs(curY - 55.2) < 1.5 && curX > FARMER_HOME.x + 1) {
    pushStep(curX, 57.5, curX > targetX ? -1 : 1, simpleMode ? 80 : 240);
  } else if (Math.abs(curY - 89.2) < 1.5 && curX > FARMER_HOME.x + 1) {
    pushStep(curX, 91.5, curX > targetX ? -1 : 1, simpleMode ? 80 : 240);
  }

  const onVerticalConnector =
    Math.abs(curX - FARMER_HOME.x) < 0.8 && curY > 58 && curY < 91;

  if (onVerticalConnector) {
    pushStep(FARMER_HOME.x, targetRoadY, 1);
  } else if (curY < 74 && targetRoadY > 74) {
    // Orta yoldan alt yola geçiş: yalnızca sol bağlantı yolunu kullan.
    pushStep(FARMER_HOME.x, 57.5, -1);
    pushStep(FARMER_HOME.x, 91.5, 1);
  } else if (curY >= 74 && targetRoadY < 74) {
    // Alt yoldan orta yola geçiş: yalnızca sol bağlantı yolunu kullan.
    pushStep(FARMER_HOME.x, 91.5, -1);
    pushStep(FARMER_HOME.x, 57.5, 1);
  } else {
    // Aynı yatay yol eksenine oturt.
    pushStep(curX, targetRoadY);
  }

  pushStep(targetX, targetRoadY);
  pushStep(targetX, bedEdgeY, 1, simpleMode ? 90 : 280);

  const inbound: FarmerSegment[] =
    row === 0
      ? [
          { x: targetX, y: 57.5, facing: -1, moveMs: simpleMode ? 90 : 280, walking: true },
          {
            x: FARMER_HOME.x,
            y: FARMER_HOME.y,
            facing: -1,
            moveMs: dur(targetX - FARMER_HOME.x, 0),
            walking: true,
          },
        ]
      : [
          { x: targetX, y: 91.5, facing: -1, moveMs: simpleMode ? 90 : 280, walking: true },
          {
            x: FARMER_HOME.x,
            y: 91.5,
            facing: -1,
            moveMs: dur(targetX - FARMER_HOME.x, 0),
            walking: true,
          },
          {
            x: FARMER_HOME.x,
            y: FARMER_HOME.y,
            facing: 1,
            moveMs: dur(0, 91.5 - FARMER_HOME.y),
            walking: true,
          },
        ];

  return { outbound, inbound };
}

/** Sürüklenebilir (veya dokunularak seçilebilir) tarla aracı kartı. */
function DraggableTool({
  id,
  label,
  hint,
  enabled,
  selected,
  badgeCount,
  onSelect,
  children,
}: {
  id: ToolId;
  label: string;
  hint: string;
  enabled: boolean;
  selected: boolean;
  badgeCount?: number;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `tool:${id}`,
    data: { toolId: id },
    disabled: !enabled,
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={[
        'orchard-tool',
        `orchard-tool--${id}`,
        enabled ? 'is-enabled' : 'is-disabled',
        selected ? 'is-selected' : '',
        isDragging ? 'is-dragging' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onSelect}
      aria-label={`${label}: ${hint}`}
      {...listeners}
      {...attributes}
      aria-disabled={!enabled}
      aria-pressed={selected}
    >
      <span className="orchard-tool__art" aria-hidden="true">
        {children}
      </span>
      <span className="orchard-tool__text">
        <span className="orchard-tool__label">{label}</span>
        <span className="orchard-tool__hint">{hint}</span>
      </span>
      {badgeCount && badgeCount > 0 ? (
        <span className="orchard-tool__badge">{badgeCount}</span>
      ) : null}
    </button>
  );
}

/** Zeminle bütünleşik tekil bostan parseli (sulama ve traktör bırakma hedefi). */
function BostanCell({
  plot,
  word,
  waterable,
  wateredInVisit,
  isWatering,
  isHarvesting,
  harvestQueueOrder,
  isSelectedEmpty,
  dragTool,
  simpleMode,
  onTap,
}: {
  plot: OrchardPlot;
  word?: Word;
  waterable: boolean;
  wateredInVisit: boolean;
  isWatering: boolean;
  isHarvesting: boolean;
  harvestQueueOrder: number | null;
  isSelectedEmpty: boolean;
  dragTool: ToolId | null;
  simpleMode: boolean;
  onTap: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `plot:${plot.index}` });
  const isWaterTarget = isOver && dragTool === 'water' && waterable;
  const isHarvestTarget =
    isOver &&
    dragTool === 'tractor' &&
    plot.stage === 4 &&
    !isHarvesting &&
    harvestQueueOrder === null;

  const ariaLabel = word
    ? `${plot.index + 1}. bostan: ${word.text}, ${ORCHARD_STAGE_LABELS[plot.stage]}`
    : `${plot.index + 1}. bostan: ${ORCHARD_STAGE_LABELS[0]}`;

  const damp = wateredInVisit && plot.stage >= 1 && plot.stage <= 3;
  const highlight = isWaterTarget
    ? 'water'
    : isHarvestTarget
      ? 'harvest'
      : plot.stage === 4
        ? 'ripe'
        : isSelectedEmpty
          ? 'selected'
          : waterable
            ? 'needsWater'
            : 'none';

  return (
    <motion.button
      ref={setNodeRef}
      type="button"
      className={[
        'orchard-bostan',
        `stage-${plot.stage}`,
        waterable ? 'needs-water' : '',
        damp ? 'is-damp' : '',
        isSelectedEmpty ? 'is-selected' : '',
        isWatering ? 'is-watering' : '',
        isHarvesting ? 'is-harvesting' : '',
        harvestQueueOrder !== null ? 'is-harvest-queued' : '',
        isWaterTarget ? 'is-water-target' : '',
        isHarvestTarget ? 'is-harvest-target' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onTap}
      aria-label={ariaLabel}
      whileTap={simpleMode ? undefined : { scale: 0.96 }}
    >
      <BostanBedArt
        stage={plot.stage}
        word={word}
        damp={damp}
        highlight={highlight}
      />

      {plot.stage >= 1 && word ? (
        <span className="orchard-bostan__tag">
          {word.text}
          {harvestQueueOrder !== null ? ` ⏳#${harvestQueueOrder}` : waterable ? ' 💧' : ''}
        </span>
      ) : null}

      {isWatering && !simpleMode ? (
        <motion.span
          className="orchard-drops"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: [0, 1, 1, 0], y: [-18, 0, 10, 14] }}
          transition={{ duration: 0.7 }}
          aria-hidden="true"
        >
          💧💧💧
        </motion.span>
      ) : null}
    </motion.button>
  );
}

/** Meyve Bahçesi — 1. Oyun: Koşarak eken çiftçi, sürüklenen sulama kabı ve traktörle hasat. */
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

  // Ekran her açıldığında her bostan bir kez ayrıca sulanabilir.
  const [wateredInVisit, setWateredInVisit] = useState<number[]>([]);
  const [wateringPlot, setWateringPlot] = useState<number | null>(null);
  const [selectedEmptyPlot, setSelectedEmptyPlot] = useState<number | null>(null);
  const [seedFilter, setSeedFilter] = useState<SeedFilter>('all');

  const [draggingTool, setDraggingTool] = useState<ToolId | null>(null);
  const [selectedTool, setSelectedTool] = useState<ToolId | null>(null);

  const [farmerAction, setFarmerAction] = useState<FarmerAction>('idle');
  const [farmerPlanting, setFarmerPlanting] = useState(false);
  const [farmerPos, setFarmerPos] = useState<{ left: string; top: string }>({
    left: `${FARMER_HOME.x}%`,
    top: `${FARMER_HOME.y}%`,
  });
  const [farmerMoveMs, setFarmerMoveMs] = useState(500);
  const [farmerRunning, setFarmerRunning] = useState(false);
  const [farmerFacing, setFarmerFacing] = useState<1 | -1>(1);
  const [note, setNote] = useState('');

  const [tractorPhase, setTractorPhase] = useState<TractorPhase>('idle');
  const [tractorPlot, setTractorPlot] = useState<number | null>(null);
  const [tractorJobId, setTractorJobId] = useState(0);
  const [harvestQueue, setHarvestQueue] = useState<number[]>([]);
  const [cargoWords, setCargoWords] = useState<Word[]>([]);
  const [confettiPos, setConfettiPos] = useState<{ key: number; x: number; y: number } | null>(
    null,
  );
  const [birds, setBirds] = useState<BirdInstance[]>([]);
  const [critter, setCritter] = useState<{
    key: number;
    kind: 'dog' | 'cat';
    left: string;
    top: string;
    facing: 1 | -1;
    moveMs: number;
    resting: boolean;
  } | null>(null);

  const farmerTimersRef = useRef<number[]>([]);
  const actionTimersRef = useRef<number[]>([]);
  const farmerMotionRef = useRef<FarmerMotionState>(
    createStaticFarmerMotion(FARMER_HOME.x, FARMER_HOME.y),
  );
  const harvestQueueRef = useRef<number[]>([]);
  const tractorBusyRef = useRef(false);
  const tractorPlotRef = useRef<number | null>(null);
  const plotsRef = useRef(plots);
  const wordByIdRef = useRef(wordById);

  useEffect(() => {
    plotsRef.current = plots;
    wordByIdRef.current = wordById;
  }, [plots, wordById]);

  useEffect(() => {
    const farmerTimers = farmerTimersRef.current;
    const actionTimers = actionTimersRef.current;
    return () => {
      for (const id of farmerTimers) window.clearTimeout(id);
      for (const id of actionTimers) window.clearTimeout(id);
    };
  }, []);

  // Gökyüzünde ve arka ağaçlar çevresinde birbirinden bağımsız süzülen kuşlar.
  useEffect(() => {
    if (settings.simpleMode) return;
    let active = true;
    const timers: number[] = [];
    const birdScales = [1, 0.84, 0.92];

    const runSlotRoute = (slot: number, routeOffset: number) => {
      if (!active) return;
      const route =
        BIRD_LANE_ROUTES[(routeOffset + Math.floor(Math.random() * 2)) % BIRD_LANE_ROUTES.length];
      const key = Date.now() + slot * 1000;
      const scale = birdScales[slot % birdScales.length];
      let elapsed = 0;

      const upsertBird = (patch: Partial<BirdInstance> & Pick<BirdInstance, 'left' | 'top' | 'facing' | 'moveMs' | 'perched'>) => {
        setBirds((prev) => {
          const rest = prev.filter((b) => b.slot !== slot);
          return [...rest, { slot, key, scale, ...patch }];
        });
      };

      const startPt = route[0];
      upsertBird({
        left: startPt.left,
        top: startPt.top,
        facing: startPt.facing,
        moveMs: 0,
        perched: false,
      });

      for (let i = 1; i < route.length; i += 1) {
        const pt = route[i];
        elapsed += route[i - 1].pauseMs;
        timers.push(
          window.setTimeout(() => {
            if (!active) return;
            upsertBird({
              left: pt.left,
              top: pt.top,
              facing: pt.facing,
              moveMs: pt.moveMs,
              perched: false,
            });
          }, elapsed),
        );
        elapsed += pt.moveMs;
        if (pt.pauseMs > 0) {
          timers.push(
            window.setTimeout(() => {
              if (!active) return;
              setBirds((prev) =>
                prev.map((b) => (b.slot === slot && b.key === key ? { ...b, perched: true } : b)),
              );
            }, elapsed),
          );
        }
      }

      timers.push(
        window.setTimeout(() => {
          if (active) setBirds((prev) => prev.filter((b) => b.slot !== slot));
        }, elapsed + 220),
      );
      timers.push(
        window.setTimeout(
          () => runSlotRoute(slot, routeOffset + 1),
          elapsed + 6500 + Math.round(Math.random() * 6500),
        ),
      );
    };

    timers.push(window.setTimeout(() => runSlotRoute(0, 0), 900));
    timers.push(window.setTimeout(() => runSlotRoute(1, 1), 3200));
    timers.push(window.setTimeout(() => runSlotRoute(2, 2), 5800));
    return () => {
      active = false;
      for (const t of timers) window.clearTimeout(t);
    };
  }, [settings.simpleMode]);

  // Bostanların arasında ve yollarda yavaşça gezip bostan başında bekleyen köpek ve kedi.
  useEffect(() => {
    if (settings.simpleMode) return;
    let active = true;
    const timers: number[] = [];
    let nextKind: 'dog' | 'cat' = 'dog';

    const runRoam = () => {
      if (!active) return;
      const kind = nextKind;
      nextKind = nextKind === 'dog' ? 'cat' : 'dog';
      const route = CRITTER_ROUTES[Math.floor(Math.random() * CRITTER_ROUTES.length)];
      const key = Date.now();
      let elapsed = 0;

      const startPt = route[0];
      setCritter({
        key,
        kind,
        left: startPt.left,
        top: startPt.top,
        facing: startPt.facing,
        moveMs: 0,
        resting: false,
      });

      for (let i = 1; i < route.length; i += 1) {
        const pt = route[i];
        elapsed += route[i - 1].pauseMs;
        timers.push(
          window.setTimeout(() => {
            if (!active) return;
            setCritter({
              key,
              kind,
              left: pt.left,
              top: pt.top,
              facing: pt.facing,
              moveMs: pt.moveMs,
              resting: false,
            });
          }, elapsed),
        );
        elapsed += pt.moveMs;
        if (pt.pauseMs > 0) {
          timers.push(
            window.setTimeout(() => {
              if (!active) return;
              setCritter((prev) => (prev && prev.key === key ? { ...prev, resting: true } : prev));
            }, elapsed),
          );
        }
      }

      timers.push(
        window.setTimeout(() => {
          if (active) setCritter(null);
        }, elapsed + 200),
      );
      timers.push(
        window.setTimeout(runRoam, elapsed + 9000 + Math.round(Math.random() * 6000)),
      );
    };

    timers.push(window.setTimeout(runRoam, 1800));
    return () => {
      active = false;
      for (const t of timers) window.clearTimeout(t);
    };
  }, [settings.simpleMode]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { distance: 5 } }),
  );

  if (!profile) return null;

  const clearFarmerTimers = () => {
    for (const id of farmerTimersRef.current) window.clearTimeout(id);
    farmerTimersRef.current = [];
  };

  const scheduleFarmer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    farmerTimersRef.current.push(id);
  };

  const scheduleAction = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    actionTimersRef.current.push(id);
  };

  const say = (text: string, rate?: number) => {
    speak(text, { volume: settings.volume, enabled: settings.soundEnabled, rate });
  };

  const isPlotWaterable = (plot: OrchardPlot) =>
    plot.stage >= 1 && plot.stage <= 3 && !wateredInVisit.includes(plot.index);

  const emptyPlots = plots.filter((p) => p.stage === 0);
  const waterablePlots = plots.filter(isPlotWaterable);
  const ripePlots = plots.filter((p) => p.stage === 4);
  const unqueuedRipePlots = ripePlots.filter(
    (p) => p.index !== tractorPlot && !harvestQueue.includes(p.index),
  );

  const filteredSeeds = seedWords
    .filter((w) => (seedFilter === 'all' ? true : w.subCategory === seedFilter))
    .sort((a, b) => {
      const aOpen = unlockedSeedIds.has(a.id) ? 0 : 1;
      const bOpen = unlockedSeedIds.has(b.id) ? 0 : 1;
      if (aOpen !== bOpen) return aOpen - bOpen;
      return a.level - b.level;
    });

  /** Çiftçi yalnızca toprak yollardan hedef bostana yürüyüp eker; ekim biter bitmez tohumlar tekrar açılır. */
  const handleSeedTap = (word: Word) => {
    if (farmerPlanting) return;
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
      const fullMsg = 'Tüm bostanlar dolu! Önce olgunlaşanları traktörle hasat et.';
      setNote(fullMsg);
      say(fullMsg);
      return;
    }

    setSelectedEmptyPlot(null);
    setSelectedTool(null);
    clearFarmerTimers();

    const startCoord = readFarmerCoord(farmerMotionRef.current);
    const { outbound, inbound } = buildFarmerRoadRoute(
      startCoord,
      target.index,
      settings.simpleMode,
    );
    const plantPauseMs = settings.simpleMode ? 110 : 280;

    setFarmerPlanting(true);
    setFarmerAction('plant');
    farmerMotionRef.current = createStaticFarmerMotion(startCoord.x, startCoord.y);
    setFarmerPos({ left: `${startCoord.x}%`, top: `${startCoord.y}%` });
    setNote(`🚶 Çiftçi yoldan ${word.text} bostanına yürüyor...`);

    const scheduleSegments = (segments: FarmerSegment[], initialElapsed: number) => {
      let t = initialElapsed;
      for (const seg of segments) {
        const at = t;
        scheduleFarmer(() => {
          farmerMotionRef.current = advanceFarmerMotion(farmerMotionRef.current, seg);
          setFarmerFacing(seg.facing);
          setFarmerRunning(seg.walking);
          setFarmerMoveMs(seg.moveMs);
          setFarmerPos({ left: `${seg.x}%`, top: `${seg.y}%` });
        }, at);
        t += seg.moveMs;
      }
      return t;
    };

    let elapsed = scheduleSegments(outbound, 20);

    scheduleFarmer(() => {
      setFarmerRunning(false);
      plantOrchardSeed(profile.id, target.index, word.id);
      if (settings.soundEnabled) playSoftTone('click', settings.volume);
      const plantedMsg = `${word.text} bostana ekildi!`;
      setNote(`🌱 ${plantedMsg}`);
      say(plantedMsg);
    }, elapsed);

    elapsed += plantPauseMs;
    scheduleFarmer(() => {
      // Ekim biter bitmez diğer meyve ve sebze tuşlarını tekrar aktifleştir.
      setFarmerPlanting(false);
    }, elapsed);

    elapsed = scheduleSegments(inbound, elapsed);

    scheduleFarmer(() => {
      setFarmerRunning(false);
      setFarmerFacing(1);
      setFarmerAction('idle');
    }, elapsed);
  };

  /** Seçilen tek bostanı sulama kabı ile sular ve bir sonraki aşamaya büyütür. */
  const waterSinglePlot = (plot: OrchardPlot) => {
    if (plot.stage === 0) {
      setNote('🌱 Önce bu bostana bir tohum ek!');
      return;
    }
    if (plot.stage === 4) {
      setNote('🚜 Bu ürün olgunlaştı! Traktörü üzerine sürükleyip hasat et.');
      return;
    }
    if (wateredInVisit.includes(plot.index)) {
      setNote('💧 Bu bostan bu girişte zaten sulandı! Bir sonraki gelişte tekrar sula.');
      return;
    }
    if (wateringPlot !== null) return;

    const w = plot.wordId ? wordById.get(plot.wordId) : undefined;
    setWateringPlot(plot.index);
    setSelectedTool(null);
    setNote(`💧 ${w ? w.text : 'Bostan'} sulanıyor...`);

    const stepMs = settings.simpleMode ? 220 : 620;
    scheduleAction(() => {
      waterOrchardPlots(profile.id, [plot.index]);
      setWateredInVisit((prev) =>
        prev.includes(plot.index) ? prev : [...prev, plot.index],
      );
      setWateringPlot(null);
      if (settings.soundEnabled) playSoftTone('success', settings.volume);

      const becameRipe = plot.stage === 3;
      const msg = becameRipe
        ? `${w ? w.text : 'Ürün'} büyüdü! Hasat zamanı geldi!`
        : `${w ? w.text : 'Bostan'} sulandı ve büyüdü!`;
      setNote(becameRipe ? `🚜 ${msg}` : `💧 ${msg}`);
      scheduleAction(() => {
        say(msg);
      }, settings.simpleMode ? 90 : 240);
    }, stepMs);
  };

  /** Verilen olgun bostan için traktörü sırayla yoldan getirir, kasaya yükler ve uzaklaştırır. */
  const runHarvestPlot = (plotIndex: number) => {
    const plot = plotsRef.current.find((p) => p.index === plotIndex);
    const word = plot?.wordId ? wordByIdRef.current.get(plot.wordId) : undefined;
    if (!plot || plot.stage !== 4 || !word) {
      const nextIndex = harvestQueueRef.current.shift();
      setHarvestQueue([...harvestQueueRef.current]);
      if (nextIndex !== undefined) {
        runHarvestPlot(nextIndex);
      } else {
        tractorBusyRef.current = false;
        tractorPlotRef.current = null;
        setTractorPhase('idle');
        setTractorPlot(null);
        setCargoWords([]);
      }
      return;
    }

    tractorBusyRef.current = true;
    tractorPlotRef.current = plot.index;
    setTractorPlot(plot.index);
    setTractorJobId((k) => k + 1);
    setCargoWords([]);
    setTractorPhase('entering');
    setNote(`🚜 Traktör ${word.text} hasadı için bostana geliyor!`);

    const col = plot.index % 4;
    const row = Math.floor(plot.index / 4);
    const enterMs = settings.simpleMode ? 320 : 1800;
    const voiceDelayAfterApplauseMs = settings.simpleMode ? 160 : 420;
    const loadMs = settings.simpleMode ? 760 : 3200;
    const departMs = settings.simpleMode ? 1200 : 5000;
    const harvestTtsRate = 1.04;
    // Nokta veya ünlem olmadan tek akışta okunsun ki "toplandı" ile "kasaya yüklendi" arasında duraksama olmasın.
    const harvestPhrase = `${word.text} toplandı kasaya yüklendi`;

    prefetchSpeech([harvestPhrase], {
      rate: harvestTtsRate,
      enabled: settings.soundEnabled,
    });

    scheduleAction(() => {
      setCargoWords([word]);
      setTractorPhase('loading');
      setConfettiPos({
        key: Date.now(),
        x: 18.5 + col * 21,
        y: row === 0 ? 41 : 73,
      });
      if (settings.soundEnabled) playApplause(settings.volume);
      harvestOrchardPlots(profile.id, [plot.index]);
      setWateredInVisit((prev) => prev.filter((i) => i !== plot.index));
      setNote(`📦 ${word.text} toplandı, kasaya yüklendi!`);

      scheduleAction(() => {
        say(harvestPhrase, harvestTtsRate);
      }, voiceDelayAfterApplauseMs);
    }, enterMs);

    scheduleAction(() => {
      setTractorPhase('departing');
      const remaining = harvestQueueRef.current.length;
      setNote(
        remaining > 0
          ? `🚜 Traktör yola çıktı! Sırada ${remaining} hasat bekliyor.`
          : `🚜 Traktör dolu kasayla yola çıktı!`,
      );
    }, loadMs);

    scheduleAction(() => {
      const nextIndex = harvestQueueRef.current.shift();
      setHarvestQueue([...harvestQueueRef.current]);
      if (nextIndex !== undefined) {
        runHarvestPlot(nextIndex);
      } else {
        tractorBusyRef.current = false;
        tractorPlotRef.current = null;
        setTractorPhase('idle');
        setTractorPlot(null);
        setCargoWords([]);
      }
    }, departMs);
  };

  /** Traktörü seçilen olgun bostana yönlendirir; hasat sürüyorsa sürükleme sırasına ekler. */
  const harvestSinglePlot = (plot: OrchardPlot) => {
    if (plot.stage !== 4 || !plot.wordId) {
      setNote('🌱 Henüz hasat edilecek olgun ürün yok.');
      return;
    }
    const word = wordById.get(plot.wordId);
    if (!word) return;

    if (tractorBusyRef.current) {
      if (tractorPlotRef.current === plot.index || harvestQueueRef.current.includes(plot.index)) {
        setNote(`🚜 ${word.text} zaten hasat sırasında!`);
        return;
      }
      harvestQueueRef.current = [...harvestQueueRef.current, plot.index];
      setHarvestQueue(harvestQueueRef.current);
      prefetchSpeech([`${word.text} toplandı kasaya yüklendi`], {
        rate: 1.04,
        enabled: settings.soundEnabled,
      });
      if (settings.soundEnabled) playSoftTone('click', settings.volume);
      setNote(
        `🚜 ${word.text} hasat sırasına alındı (#${harvestQueueRef.current.length})! Başka olgun bostan da sürükleyebilirsin.`,
      );
      return;
    }

    setSelectedTool(null);
    if (settings.soundEnabled) playSoftTone('click', settings.volume);
    runHarvestPlot(plot.index);
  };

  const applyToolToPlot = (tool: ToolId, plot: OrchardPlot) => {
    if (tool === 'water') {
      waterSinglePlot(plot);
    } else {
      harvestSinglePlot(plot);
    }
  };

  const onDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as { toolId?: ToolId } | undefined;
    if (!data?.toolId) return;
    setSelectedTool(null);
    setDraggingTool(data.toolId);
  };

  const onDragEnd = (event: DragEndEvent) => {
    const tool = draggingTool;
    setDraggingTool(null);
    const overId = event.over?.id;
    if (!tool || !overId) return;
    const idx = Number(String(overId).replace(/^plot:/, ''));
    const targetPlot = plots.find((p) => p.index === idx);
    if (!targetPlot) return;
    applyToolToPlot(tool, targetPlot);
  };

  const handlePlotTap = (plot: OrchardPlot) => {
    if (selectedTool) {
      applyToolToPlot(selectedTool, plot);
      return;
    }
    if (plot.stage === 0) {
      setSelectedEmptyPlot((prev) => (prev === plot.index ? null : plot.index));
      setNote('🌱 Şimdi aşağıdaki tohumlardan birine dokun.');
      return;
    }
    const w = plot.wordId ? wordById.get(plot.wordId) : undefined;
    if (plot.stage === 4) {
      setNote(`🚜 ${w ? w.text : 'Ürün'} hazır! Hasat için traktörü üzerine sürükle.`);
      if (w) say(`${w.text} hasata hazır. Traktörü sürükle.`);
      return;
    }
    const waterNote = isPlotWaterable(plot)
      ? 'Sulama kabını üzerine sürükle!'
      : 'Bu girişte sulandı.';
    setNote(`💧 ${w ? w.text : 'Bostan'} (${ORCHARD_STAGE_LABELS[plot.stage]}) — ${waterNote}`);
    if (w) say(`${w.text}. ${ORCHARD_STAGE_LABELS[plot.stage]}`);
  };

  const topRow = plots.slice(0, 4);
  const bottomRow = plots.slice(4, 8);
  const tractorTargetCol = tractorPlot !== null ? tractorPlot % 4 : 1;
  const tractorInMiddleLane = tractorPlot !== null && tractorPlot < 4;
  const tractorStopLeft = `${18 + tractorTargetCol * 21}%`;

  const defaultHint =
    unlockedSeedIds.size === 0
      ? "Oyna'da meyve ve sebze öğrendikçe tohumlar açılır!"
      : ripePlots.length > 0
        ? 'Olgun bostanlar hazır! Traktörü bostanın üzerine sürükle 🚜'
        : waterablePlots.length > 0
          ? 'Sulama kabını istediğin bostanın üzerine sürükle 💧'
          : 'Aşağıdan tohum seç; çiftçi bostana koşup eksin 🌱';

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setDraggingTool(null)}
    >
      <div className="orchard-game">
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

        {/* Zeminle Bütünleşik Bostanlar ve Traktör Yolları Sahnesi */}
        <div className="orchard-scene" role="region" aria-label="Bostan tarlası">
          <OrchardTerrain />

          {/* Gökyüzünde yavaşça süzülen bulutlar */}
          <div
            className={`orchard-clouds ${settings.simpleMode ? 'is-paused' : ''}`}
            aria-hidden="true"
          >
            <span className="orchard-cloud orchard-cloud--1" />
            <span className="orchard-cloud orchard-cloud--2" />
            <span className="orchard-cloud orchard-cloud--3" />
          </div>

          {/* Gökyüzünde ve arka ağaçlar arasında dağınık uçan bağımsız kuşlar */}
          <AnimatePresence>
            {birds.map((bird) => (
              <motion.div
                key={bird.key}
                className={`orchard-bird ${bird.perched ? 'is-perched' : ''}`}
                initial={{ left: bird.left, top: bird.top }}
                animate={{ left: bird.left, top: bird.top }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: Math.max(0.1, bird.moveMs / 1000),
                  ease: 'linear',
                }}
                aria-hidden="true"
              >
                <div
                  className="orchard-bird__inner"
                  style={{
                    transform: `${bird.facing === 1 ? '' : 'scaleX(-1) '}scale(${bird.scale})`,
                  }}
                >
                  <OrchardBird />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Bostanların yanındaki neşeli korkuluk */}
          <div className={`orchard-scarecrow ${settings.simpleMode ? '' : 'is-swaying'}`}>
            <OrchardScarecrow />
          </div>

          {/* Bostan Alanı: zemin üzerindeki çayırda 2 sıra, arada ve altta traktör yolları */}
          <div className="orchard-field-grid">
            <div className="orchard-bostan-row orchard-bostan-row--top">
              {topRow.map((plot) => {
                const queueIdx = harvestQueue.indexOf(plot.index);
                return (
                  <BostanCell
                    key={plot.index}
                    plot={plot}
                    word={plot.wordId ? wordById.get(plot.wordId) : undefined}
                    waterable={isPlotWaterable(plot)}
                    wateredInVisit={wateredInVisit.includes(plot.index)}
                    isWatering={wateringPlot === plot.index}
                    isHarvesting={tractorPhase !== 'idle' && tractorPlot === plot.index}
                    harvestQueueOrder={queueIdx >= 0 ? queueIdx + 1 : null}
                    isSelectedEmpty={selectedEmptyPlot === plot.index && plot.stage === 0}
                    dragTool={draggingTool ?? selectedTool}
                    simpleMode={settings.simpleMode}
                    onTap={() => handlePlotTap(plot)}
                  />
                );
              })}
            </div>

            <div className="orchard-bostan-row orchard-bostan-row--bottom">
              {bottomRow.map((plot) => {
                const queueIdx = harvestQueue.indexOf(plot.index);
                return (
                  <BostanCell
                    key={plot.index}
                    plot={plot}
                    word={plot.wordId ? wordById.get(plot.wordId) : undefined}
                    waterable={isPlotWaterable(plot)}
                    wateredInVisit={wateredInVisit.includes(plot.index)}
                    isWatering={wateringPlot === plot.index}
                    isHarvesting={tractorPhase !== 'idle' && tractorPlot === plot.index}
                    harvestQueueOrder={queueIdx >= 0 ? queueIdx + 1 : null}
                    isSelectedEmpty={selectedEmptyPlot === plot.index && plot.stage === 0}
                    dragTool={draggingTool ?? selectedTool}
                    simpleMode={settings.simpleMode}
                    onTap={() => handlePlotTap(plot)}
                  />
                );
              })}
            </div>
          </div>

          {/* Yalnızca toprak yoldan yürüyüp bostana tohum eken çiftçi */}
          <motion.div
            className={`orchard-farmer ${farmerRunning ? 'is-running' : ''}`}
            animate={farmerPos}
            transition={{
              duration: farmerMoveMs / 1000,
              ease: 'linear',
            }}
          >
            <OrchardFarmer
              action={farmerAction}
              running={farmerRunning}
              facing={farmerFacing}
            />
          </motion.div>

          {/* Aralarda bazen dolaşıp bostan başında bekleyen köpek ve kedi */}
          <AnimatePresence>
            {critter ? (
              <motion.div
                key={critter.key}
                className={`orchard-critter ${critter.resting ? 'is-resting' : ''}`}
                initial={{ left: critter.left, top: critter.top }}
                animate={{ left: critter.left, top: critter.top }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: Math.max(0.1, critter.moveMs / 1000),
                  ease: 'linear',
                }}
                aria-hidden="true"
              >
                <div
                  className="orchard-critter__body"
                  style={{ transform: critter.facing === 1 ? undefined : 'scaleX(-1)' }}
                >
                  {critter.kind === 'dog' ? (
                    <OrchardDog />
                  ) : (
                    <OrchardCat />
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Bostan yolundan gelip hasat yükleyip uzaklaşan traktör */}
          <AnimatePresence>
            {tractorPhase !== 'idle' ? (
              <motion.div
                key={`tractor-job-${tractorJobId}`}
                className={`orchard-tractor-wrap ${
                  tractorInMiddleLane ? 'is-middle-lane' : 'is-bottom-lane'
                }`}
                initial={{ left: '-28%', opacity: 0.95 }}
                animate={{
                  left:
                    tractorPhase === 'departing'
                      ? '122%'
                      : tractorStopLeft,
                  opacity: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: settings.simpleMode ? 0.36 : 1.8,
                  ease: tractorPhase === 'departing' ? 'easeInOut' : 'easeOut',
                }}
              >
                <OrchardTractor
                  loadedWords={cargoWords}
                  rolling={tractorPhase === 'entering' || tractorPhase === 'departing'}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {!settings.simpleMode && confettiPos ? (
            <ConfettiBurst
              burstKey={confettiPos.key}
              x={confettiPos.x}
              y={confettiPos.y}
            />
          ) : null}
        </div>

        {/* Sürüklenebilir Tarla Araçları (Sulama Kabı & Hasat Traktörü) */}
        <div className="orchard-tools" role="group" aria-label="Tarla araçları">
          <DraggableTool
            id="water"
            label="Sula"
            hint={
              waterablePlots.length > 0
                ? 'Bostana sürükle'
                : 'Sulamalık bostan yok'
            }
            enabled={waterablePlots.length > 0 && wateringPlot === null}
            selected={selectedTool === 'water'}
            badgeCount={waterablePlots.length}
            onSelect={() => {
              if (waterablePlots.length === 0) return;
              setSelectedTool((prev) => (prev === 'water' ? null : 'water'));
              setNote('💧 Şimdi sulamak istediğin bostana dokun!');
            }}
          >
            <WateringCanSvg />
          </DraggableTool>

          <DraggableTool
            id="tractor"
            label="Hasat Traktörü"
            hint={
              unqueuedRipePlots.length > 0
                ? harvestQueue.length > 0 || tractorPhase !== 'idle'
                  ? 'Başka bostan sıraya ekle'
                  : 'Olgun bostana sürükle'
                : harvestQueue.length > 0 || tractorPhase !== 'idle'
                  ? 'Hasat sırası işleniyor'
                  : 'Olgun ürün bekleniyor'
            }
            enabled={unqueuedRipePlots.length > 0}
            selected={selectedTool === 'tractor'}
            badgeCount={unqueuedRipePlots.length}
            onSelect={() => {
              if (unqueuedRipePlots.length === 0) return;
              setSelectedTool((prev) => (prev === 'tractor' ? null : 'tractor'));
              setNote('🚜 Şimdi hasat etmek istediğin olgun bostana dokun veya sürükle!');
            }}
          >
            <TractorToolSvg />
          </DraggableTool>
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
              const seedDisabled = farmerPlanting;
              return (
                <motion.button
                  key={w.id}
                  type="button"
                  disabled={seedDisabled}
                  className={[
                    'orchard-seed',
                    unlocked ? 'is-unlocked' : 'is-locked',
                    seedDisabled ? 'is-busy-disabled' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleSeedTap(w)}
                  aria-disabled={seedDisabled || !unlocked}
                  aria-label={
                    unlocked
                      ? `${w.text} tohumu ek`
                      : `${w.text} kilitli — Oyna'da öğrenince açılır`
                  }
                  whileTap={
                    unlocked && !seedDisabled && !settings.simpleMode
                      ? { scale: 0.94 }
                      : undefined
                  }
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

      {typeof document !== 'undefined'
        ? createPortal(
            <DragOverlay modifiers={[snapCenterToCursor]} dropAnimation={null}>
              {draggingTool === 'water' ? (
                <div className="orchard-tool-drag">
                  <WateringCanSvg pouring />
                </div>
              ) : draggingTool === 'tractor' ? (
                <div className="orchard-tool-drag">
                  <TractorToolSvg />
                </div>
              ) : null}
            </DragOverlay>,
            document.body,
          )
        : null}
    </DndContext>
  );
}
