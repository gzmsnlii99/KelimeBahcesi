import { useEffect, useMemo, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ActivityChrome } from '../components/ActivityChrome';
import { Basket } from '../components/Basket';
import { BigButton } from '../components/BigButton';
import { GrowthPop } from '../components/GrowthPop';
import { PlayScene } from '../components/PlayScene';
import { SoftPetals } from '../components/SoftPetals';
import { WordArt } from '../components/WordArt';
import { WrongAnswerPop } from '../components/WrongAnswerPop';
import { CATEGORY_BY_ID, type CategoryId } from '../data/categories';
import {
  buildCategorizePhrase,
  getDistractorCount,
  pickOpponentCategories,
  shuffle,
} from '../lib/activity';
import { prefetchSpeech } from '../lib/speech';
import { useActivitySession } from '../hooks/useActivitySession';
import { useAppStore } from '../store/useAppStore';

function DraggableCard({
  id,
  emoji,
  wilted,
  selected,
  onSelect,
}: {
  id: string;
  emoji: string;
  wilted: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'word-card',
  });
  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.9 : wilted ? 0.55 : 1,
    zIndex: isDragging ? 20 : 1,
  };

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`word-card categorize-card ${selected ? 'is-selected' : ''} ${wilted ? 'is-wilted' : ''} ${isDragging ? 'is-dragging' : ''}`}
      style={style}
      onClick={onSelect}
      aria-label="Kelime kartı — sürükle veya dokunarak seç"
      {...listeners}
      {...attributes}
      aria-pressed={selected}
    >
      <span className="word-card__plate" aria-hidden="true" />
      <span className="word-card__emoji" aria-hidden="true">
        <WordArt wordId={id} emoji={emoji} />
      </span>
      <span className="categorize-card__hint">👆 Sürükle</span>
    </button>
  );
}

function DropBasket({
  id,
  title,
  emoji,
  color,
  wrong,
  onSelect,
}: {
  id: CategoryId;
  title: string;
  emoji: string;
  color: string;
  wrong: boolean;
  onSelect: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={`drop-wrap ${isOver ? 'is-over' : ''}`}>
      <Basket
        title={title}
        emoji={emoji}
        color={color}
        selected={isOver}
        wrong={wrong}
        onSelect={onSelect}
        droppable
      />
    </div>
  );
}

export function Categorize() {
  const navigate = useNavigate();
  const session = useActivitySession('categorize');
  const perfectActivityRuns = useAppStore((s) => s.perfectActivityRuns);
  const {
    current,
    profile,
    categories,
    categoryKey,
    feedback,
    locked,
    hint,
    markCorrect,
    markGentle,
    settings,
  } = session;

  const [cardSelected, setCardSelected] = useState(false);
  const [wilted, setWilted] = useState(false);
  const [wrongBasket, setWrongBasket] = useState<CategoryId | null>(null);
  const [showGrowth, setShowGrowth] = useState(false);

  const perfectRuns = profile
    ? (perfectActivityRuns[profile.id]?.[`categorize:${categoryKey}`] ?? 0)
    : 0;
  const distractorCount = getDistractorCount(perfectRuns, 1);

  const baskets = useMemo(() => {
    if (!current) return [] as CategoryId[];
    const others = pickOpponentCategories(
      current.category,
      distractorCount,
      categories,
    );
    return shuffle([current.category, ...others]);
  }, [current, categories, distractorCount]);

  useEffect(() => {
    setCardSelected(false);
    setWilted(false);
    setWrongBasket(null);
    setShowGrowth(false);
  }, [current?.id]);

  useEffect(() => {
    if (!current || baskets.length === 0) return;
    prefetchSpeech(
      baskets.map((catId) => buildCategorizePhrase(current, catId)),
      { enabled: settings.soundEnabled },
    );
  }, [current, baskets, settings.soundEnabled]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } }),
  );

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="screen">
        <ActivityChrome title="Kategorilere Ayır" index={0} total={0} />
        <div className="placeholder-panel">
          <p>Bu seçim için henüz yeterli kelime yok.</p>
          <BigButton onClick={() => navigate('/play')}>Geri dön</BigButton>
        </div>
      </div>
    );
  }

  const tryBasket = (cat: CategoryId) => {
    if (locked) return;
    const feedbackText = buildCategorizePhrase(current, cat);
    if (cat === current.category) {
      setShowGrowth(true);
      markCorrect(current, {
        spokenText: feedbackText,
        hintText: feedbackText,
        advanceDelayMs: settings.simpleMode ? 1100 : 1900,
      });
    } else {
      const resetDelay = settings.simpleMode ? 1200 : 2100;
      setWrongBasket(cat);
      setWilted(true);
      markGentle({
        spokenText: feedbackText,
        hintText: feedbackText,
        resetDelayMs: resetDelay,
      });
      window.setTimeout(
        () => {
          setWilted(false);
          setWrongBasket(null);
        },
        resetDelay,
      );
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    const over = event.over?.id;
    if (!over || locked) return;
    tryBasket(String(over) as CategoryId);
  };

  return (
    <div className="screen activity-screen activity-screen--immersive">
      <ActivityChrome
        title="Kategorilere Ayır"
        index={session.index}
        total={session.total}
        hint={hint || 'Kartı doğru sepete bırak'}
        simple={settings.simpleMode}
      />

      <PlayScene categoryId={current.category}>
        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="categorize-stage">
            <div className="categorize-stage__card">
              <motion.div
                key={current.id}
                initial={settings.simpleMode ? false : { y: -20, opacity: 0 }}
                animate={
                  wilted && !settings.simpleMode
                    ? { opacity: [1, 0.45, 1], y: 0, filter: ['saturate(1)', 'saturate(0.4)', 'saturate(1)'] }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: wilted ? 2 : 0.35, ease: 'easeOut' }}
              >
                <DraggableCard
                  id={current.id}
                  emoji={current.emoji}
                  wilted={wilted}
                  selected={cardSelected}
                  onSelect={() => setCardSelected(true)}
                />
              </motion.div>
              {feedback === 'correct' && !settings.simpleMode ? <SoftPetals active /> : null}
            </div>

            <div className="categorize-arrow" aria-hidden="true">
              ↓
            </div>

            <div
              className={`categorize-baskets ${
                baskets.length === 3
                  ? 'categorize-baskets--three'
                  : baskets.length === 4
                    ? 'categorize-baskets--four'
                    : baskets.length >= 5
                      ? 'categorize-baskets--five'
                      : ''
              }`}
              role="group"
              aria-label="Sepetler"
            >
              {baskets.map((id) => {
                const cat = CATEGORY_BY_ID[id];
                return (
                  <DropBasket
                    key={`${current.id}-${id}`}
                    id={id}
                    title={cat.name}
                    emoji={cat.emoji}
                    color={cat.colors.ground}
                    wrong={wrongBasket === id}
                    onSelect={() => tryBasket(id)}
                  />
                );
              })}
            </div>
          </div>
        </DndContext>
        <GrowthPop
          active={showGrowth && feedback === 'correct'}
          wordId={current.id}
          emoji={current.emoji}
          simple={settings.simpleMode}
          text={hint || 'Harika!'}
        />
        <WrongAnswerPop
          active={feedback === 'gentle'}
          simple={settings.simpleMode}
          hint={hint || 'Tekrar dene 💛'}
        />
      </PlayScene>
    </div>
  );
}
