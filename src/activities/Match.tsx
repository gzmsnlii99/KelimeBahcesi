import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ActivityChrome } from '../components/ActivityChrome';
import { BigButton } from '../components/BigButton';
import { GrowthPop } from '../components/GrowthPop';
import { ListenButton } from '../components/ListenButton';
import { PlayScene } from '../components/PlayScene';
import { SoftPetals } from '../components/SoftPetals';
import { WordCard } from '../components/WordCard';
import { WrongAnswerPop } from '../components/WrongAnswerPop';
import {
  getDistractorCount,
  pickDistractors,
  shuffle,
} from '../lib/activity';
import { prefetchSpeech } from '../lib/speech';
import { useActivitySession } from '../hooks/useActivitySession';
import { useAppStore } from '../store/useAppStore';
import { getWordSubCategory, type Word } from '../data/words';

export function Match() {
  const navigate = useNavigate();
  const session = useActivitySession('match');
  const perfectActivityRuns = useAppStore((s) => s.perfectActivityRuns);
  const {
    current,
    profile,
    words,
    hardMode,
    feedback,
    locked,
    hint,
    speakWord,
    markCorrect,
    markGentle,
    settings,
    categoryKey,
    wildUnlocked,
  } = session;

  const [shakeId, setShakeId] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [showGrowth, setShowGrowth] = useState(false);
  const [roundKey, setRoundKey] = useState(0);

  const perfectRuns = profile
    ? (perfectActivityRuns[profile.id]?.[`match:${categoryKey}`] ?? 0)
    : 0;

  const choices: Word[] = useMemo(() => {
    if (!current) return [];
    const currentSub = getWordSubCategory(current);
    const isProgressiveGroup =
      current.category === 'hayvanlar' ||
      currentSub === 'meyveler' ||
      currentSub === 'sebzeler';
    const baseDistractors = isProgressiveGroup ? 1 : 2;
    const distractorCount = getDistractorCount(perfectRuns, baseDistractors);
    const visiblePool = wildUnlocked ? words : words.filter((w) => !w.wild);

    // Hayvanlar, meyveler ve sebzelerde 2 seçenekle başlar; çeldiricileri kendi grubundan seçer.
    if (current.category === 'hayvanlar') {
      const animals = visiblePool.filter((w) => w.category === 'hayvanlar');
      const picked = pickDistractors(current, animals, distractorCount, true);
      const distractors =
        picked.length >= distractorCount
          ? picked
          : pickDistractors(current, visiblePool, distractorCount, false);
      return shuffle([current, ...distractors]);
    }
    if (currentSub === 'meyveler' || currentSub === 'sebzeler') {
      const sameSub = visiblePool.filter((w) => getWordSubCategory(w) === currentSub);
      const picked = pickDistractors(current, sameSub, distractorCount, true);
      const distractors =
        picked.length >= distractorCount
          ? picked
          : pickDistractors(current, visiblePool, distractorCount, false);
      return shuffle([current, ...distractors]);
    }
    const distractors = pickDistractors(
      current,
      visiblePool,
      distractorCount,
      hardMode,
    );
    return shuffle([current, ...distractors]);
  }, [current, hardMode, perfectRuns, wildUnlocked, words]);

  useEffect(() => {
    setShakeId(null);
    setShowGrowth(false);
    setRoundKey((k) => k + 1);
    if (current) {
      prefetchSpeech([current.text], { enabled: settings.soundEnabled });
      const t = window.setTimeout(() => {
        setSpeaking(true);
        speakWord(current.text);
        window.setTimeout(() => setSpeaking(false), 1400);
      }, 350);
      return () => window.clearTimeout(t);
    }
  }, [current, speakWord, settings.soundEnabled]);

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
        <ActivityChrome title="Eşleştir" index={0} total={0} />
        <div className="placeholder-panel">
          <p>Bu seçim için henüz yeterli kelime yok.</p>
          <BigButton onClick={() => navigate('/play')}>Geri dön</BigButton>
        </div>
      </div>
    );
  }

  const onPick = (word: Word) => {
    if (locked) return;
    if (word.id === current.id) {
      setShowGrowth(true);
      markCorrect(current);
    } else {
      setShakeId(word.id);
      markGentle();
      window.setTimeout(() => setShakeId(null), 500);
    }
  };

  const replay = () => {
    setSpeaking(true);
    speakWord(current.text);
    window.setTimeout(() => setSpeaking(false), 1400);
  };

  return (
    <div className="screen activity-screen activity-screen--immersive">
      <ActivityChrome
        title="Eşleştir"
        index={session.index}
        total={session.total}
        hint={hint || (speaking ? 'Dinle…' : 'Doğru resmi bul!')}
        simple={settings.simpleMode}
      />

      <PlayScene categoryId={current.category}>
        <div className="match-board">
          <div className="match-board__listen">
            <ListenButton
              onClick={replay}
              speaking={speaking || feedback === 'correct'}
              label={speaking ? 'Konuşuyor' : 'Tekrar dinle'}
              simple={settings.simpleMode}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={roundKey}
              className={`match-choices ${
                choices.length === 2
                  ? 'match-choices--pair'
                  : choices.length === 4
                    ? 'match-choices--four'
                    : choices.length >= 5
                      ? 'match-choices--five'
                      : ''
              }`}
              role="group"
              aria-label="Seçenekler"
              initial={settings.simpleMode ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {choices.map((w, i) => {
                const isTarget = w.id === current.id;
                const cardState =
                  feedback === 'correct' && isTarget
                    ? 'correct'
                    : feedback === 'gentle' && shakeId === w.id
                      ? 'gentle'
                      : 'idle';

                return (
                  <motion.div
                    key={w.id}
                    className="match-choices__item"
                    animate={
                      settings.simpleMode
                        ? {}
                        : shakeId === w.id
                          ? { x: [0, -10, 10, -6, 6, 0] }
                          : feedback === 'correct' && isTarget
                            ? { scale: [1, 1.1, 1], y: [0, -8, 0] }
                            : feedback === 'correct' && !isTarget
                              ? { opacity: 0.25, scale: 0.92 }
                              : {}
                    }
                    transition={{ duration: 0.38, ease: 'easeOut' }}
                  >
                    <WordCard
                      wordId={w.id}
                      emoji={w.emoji}
                      aria-label={`Seçenek ${w.text}`}
                      state={cardState}
                      index={i}
                      simple={settings.simpleMode}
                      disabled={locked}
                      onClick={() => onPick(w)}
                    />
                    {feedback === 'correct' && isTarget && !settings.simpleMode ? (
                      <SoftPetals active />
                    ) : null}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <GrowthPop
            active={showGrowth && feedback === 'correct'}
            wordId={current.id}
            emoji={current.emoji}
            simple={settings.simpleMode}
          />
          <WrongAnswerPop active={feedback === 'gentle'} simple={settings.simpleMode} />
        </div>
      </PlayScene>
    </div>
  );
}
