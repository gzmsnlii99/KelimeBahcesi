import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { parseCategoryParam } from '../lib/activity';
import { FOOD_SUBCATEGORY_BY_ID, type FoodSubcategoryId } from '../data/categories';
import { isFarmComplete } from '../lib/farm';
import {
  areNormalAnimalsCompleted,
  getGrowthStage,
  pickWeightedWords,
} from '../lib/progress';
import {
  selectActiveProfile,
  useAppStore,
  type ActivityType,
} from '../store/useAppStore';
import type { Word } from '../data/words';
import { playSoftTone, prefetchSpeech, speak, stopSpeaking } from '../lib/speech';

export type FeedbackKind = 'idle' | 'correct' | 'gentle';

export function useActivitySession(activity: ActivityType) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const profile = useAppStore(selectActiveProfile);
  const words = useAppStore((s) => s.words);
  const settings = useAppStore((s) => s.settings);
  const recordAttempt = useAppStore((s) => s.recordAttempt);
  const addSession = useAppStore((s) => s.addSession);
  const awardProgressRewards = useAppStore((s) => s.awardProgressRewards);
  const recordPerfectActivityRun = useAppStore((s) => s.recordPerfectActivityRun);

  const rawCategory = params.get('category') ?? 'all';
  const rawSub = params.get('sub');
  const foodSubcategory =
    rawCategory === 'yiyecekler' && rawSub && rawSub in FOOD_SUBCATEGORY_BY_ID
      ? (rawSub as FoodSubcategoryId)
      : undefined;
  const categoryKey = foodSubcategory ? `${rawCategory}:${foodSubcategory}` : rawCategory;
  const categories = parseCategoryParam(rawCategory);
  const startedAt = useRef(new Date().toISOString());
  const sessionCorrect = useRef(0);
  const sessionAttempts = useRef(0);
  const questionMistakesRef = useRef<Record<string, number>>({});
  const newlyLearnedRef = useRef<string[]>([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopSpeaking();
    };
  }, []);

  const [{ questions, wildUnlocked }, setSessionData] = useState<{
    questions: Word[];
    wildUnlocked: boolean;
  }>(() => {
    if (!profile) return { questions: [] as Word[], wildUnlocked: false };
    const state = useAppStore.getState();
    const { wordStats, sessions } = state;
    // Vahşi hayvanlar: çiftlik tamamlanınca VEYA normal hayvanlar doğru yapılınca aralara eklenir.
    const unlockedWild =
      isFarmComplete(state.farms[profile.id]) ||
      areNormalAnimalsCompleted(words, wordStats, profile.id, profile.maxLevel);
    const pool = unlockedWild ? words : words.filter((w) => !w.wild);
    const questionCount =
      (settings.questionsPerSession as number) === 13 ? 10 : settings.questionsPerSession;
    return {
      questions: pickWeightedWords(pool, wordStats, profile.id, questionCount, {
        categories,
        subCategory: foodSubcategory,
        maxLevel: profile.maxLevel,
        recentSessions: sessions,
      }),
      wildUnlocked: unlockedWild,
    };
  });

  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackKind>('idle');
  const [locked, setLocked] = useState(false);
  const [hint, setHint] = useState('');

  const current = questions[index] ?? null;
  const total = questions.length;

  // Sıradaki kelimenin sesini şimdiden hazırla: doğru cevapta anında çalsın.
  useEffect(() => {
    if (!current) return;
    prefetchSpeech([current.text], { enabled: settings.soundEnabled });
  }, [current, settings.soundEnabled]);

  const speakWord = useCallback(
    (text: string) => {
      return speak(text, {
        volume: settings.volume,
        enabled: settings.soundEnabled,
      });
    },
    [settings.soundEnabled, settings.volume],
  );

  const finish = useCallback(() => {
    if (!profile) return;
    const finishedAt = new Date().toISOString();
    const durationSec = Math.max(
      1,
      Math.round((new Date(finishedAt).getTime() - new Date(startedAt.current).getTime()) / 1000),
    );
    const askedIds = Array.from(new Set(questions.map((q) => q.id)));
    const correctWords = askedIds.filter(
      (id) => (questionMistakesRef.current[id] ?? 0) === 0,
    );
    const wrongWords = askedIds
      .filter((id) => (questionMistakesRef.current[id] ?? 0) > 0)
      .map((id) => ({
        wordId: id,
        mistakes: questionMistakesRef.current[id] ?? 1,
      }));

    addSession({
      profileId: profile.id,
      activity,
      categoryKey,
      startedAt: startedAt.current,
      finishedAt,
      durationSec,
      correct: sessionCorrect.current,
      attempts: sessionAttempts.current,
      correctWords,
      wrongWords,
      note: '',
    });
    const newBadges = awardProgressRewards(profile.id);
    const mistakes = Math.max(0, sessionAttempts.current - sessionCorrect.current);
    const perfect = total > 0 && mistakes === 0;
    const currentTier =
      useAppStore.getState().perfectActivityRuns[profile.id]?.[
        `${activity}:${categoryKey}`
      ] ?? 0;
    // Doğru ve yanlış sayılarına göre kademeli zorluk:
    // İlk kademede ≤3 yanlışta sonraki girişte 2→3 seçeneğe çıkar; üst kademede 6+ yanlışta 1 kademe geri iner.
    const canAdvance =
      total > 0 &&
      (currentTier === 0 ? mistakes <= 3 : perfect || mistakes <= 2);
    const shouldStepDown = total > 0 && currentTier > 0 && mistakes >= 6;
    let leveledUp = false;
    if (canAdvance && currentTier < 3) {
      recordPerfectActivityRun(profile.id, activity, categoryKey, 1);
      leveledUp = true;
    } else if (shouldStepDown) {
      recordPerfectActivityRun(profile.id, activity, categoryKey, -1);
    }
    navigate('/session-end', {
      state: {
        activity,
        categoryKey,
        finishedAt,
        correct: sessionCorrect.current,
        attempts: sessionAttempts.current,
        correctWords,
        wrongWords,
        newlyLearned: newlyLearnedRef.current,
        newBadges,
        perfect: leveledUp || perfect,
        replayPath: foodSubcategory
          ? `/play/${activity}?category=${rawCategory}&sub=${foodSubcategory}`
          : `/play/${activity}?category=${rawCategory}`,
      },
      replace: true,
    });
  }, [
    activity,
    addSession,
    awardProgressRewards,
    categoryKey,
    foodSubcategory,
    navigate,
    profile,
    questions,
    rawCategory,
    recordPerfectActivityRun,
    total,
  ]);

  const markCorrect = useCallback(
    (
      word: Word,
      options?: { spokenText?: string; hintText?: string; advanceDelayMs?: number },
    ) => {
      if (!profile || locked) return;
      setLocked(true);
      setFeedback('correct');
      setHint(options?.hintText ?? 'Harika!');
      if (settings.soundEnabled) playSoftTone('success', settings.volume);

      const before = getGrowthStage(
        useAppStore
          .getState()
          .wordStats.find((s) => s.profileId === profile.id && s.wordId === word.id),
      );
      recordAttempt(profile.id, word.id, true);
      sessionCorrect.current += 1;
      sessionAttempts.current += 1;

      if (before < 3 && before + 1 >= 3) {
        newlyLearnedRef.current = [...newlyLearnedRef.current, word.id];
      }

      speakWord(options?.spokenText ?? word.text);

      window.setTimeout(() => {
        setFeedback('idle');
        setHint('');
        setLocked(false);
        if (index + 1 >= total) finish();
        else setIndex((i) => i + 1);
      }, options?.advanceDelayMs ?? (settings.simpleMode ? 500 : 1100));
    },
    [
      finish,
      index,
      locked,
      profile,
      recordAttempt,
      settings.simpleMode,
      settings.soundEnabled,
      settings.volume,
      speakWord,
      total,
    ],
  );

  const markGentle = useCallback(
    (options?: { spokenText?: string; hintText?: string; resetDelayMs?: number }) => {
      if (locked) return;
      setLocked(true);
      setFeedback('gentle');
      setHint(options?.hintText ?? 'Bir daha deneyelim!');
      sessionAttempts.current += 1;
      if (current) {
        questionMistakesRef.current[current.id] =
          (questionMistakesRef.current[current.id] ?? 0) + 1;

        // Yanlış yapılan kelime etkinlik içinde kalan sorularda tekrar pekiştirilsin (en fazla +2 ek tekrar).
        setSessionData((prev) => {
          const remaining = prev.questions.slice(index + 1);
          const upcomingCount = remaining.filter((w) => w.id === current.id).length;
          if (upcomingCount >= 2 || index + 3 >= prev.questions.length) {
            return prev;
          }
          // Sona yakın, henüz yanlış yapılmamış bir yedeğin yerine 2–3 soru sonraya ekle.
          let replaceIdx = -1;
          for (let i = prev.questions.length - 1; i >= index + 3; i -= 1) {
            const cand = prev.questions[i];
            if (
              cand.id !== current.id &&
              (questionMistakesRef.current[cand.id] ?? 0) === 0
            ) {
              replaceIdx = i;
              break;
            }
          }
          if (replaceIdx < 0) return prev;
          const nextQuestions = [...prev.questions];
          nextQuestions.splice(replaceIdx, 1);
          const insertAt = Math.min(nextQuestions.length, index + 2);
          nextQuestions.splice(insertAt, 0, current);
          return { ...prev, questions: nextQuestions };
        });
      }
      if (profile && current) {
        recordAttempt(profile.id, current.id, false);
      }
      if (settings.soundEnabled) playSoftTone('gentle', settings.volume);
      if (options?.spokenText) {
        speakWord(options.spokenText);
      }
      window.setTimeout(
        () => {
          setFeedback('idle');
          setHint('');
          setLocked(false);
        },
        options?.resetDelayMs ?? (settings.simpleMode ? 800 : 1600),
      );
    },
    [
      current,
      index,
      locked,
      profile,
      recordAttempt,
      settings.simpleMode,
      settings.soundEnabled,
      settings.volume,
      speakWord,
    ],
  );

  return {
    profile,
    settings,
    questions,
    current,
    index,
    total,
    feedback,
    locked,
    hint,
    setHint,
    speakWord,
    markCorrect,
    markGentle,
    finish,
    hardMode: settings.hardMode,
    words,
    categories,
    categoryKey,
    wildUnlocked,
  };
}
