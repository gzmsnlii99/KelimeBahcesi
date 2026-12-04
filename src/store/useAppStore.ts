import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CategoryId } from '../data/categories';
import {
  emptyOrchard,
  normalizeOrchardPlots,
  type OrchardState,
  type PlotStage,
} from '../data/orchard';
import { DEFAULT_WORDS, type Word, type WordLevel } from '../data/words';
import { FARM_ANIMALS } from '../data/farm';
import { theme } from '../data/theme';

export type ActivityType = 'match' | 'categorize' | 'say';

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  targetCategories: CategoryId[];
  maxLevel: WordLevel;
  createdAt: string;
}

export interface WordStat {
  profileId: string;
  wordId: string;
  correct: number;
  attempts: number;
  learned: boolean;
  lastSeen: string | null;
}

export interface SessionWordMistake {
  wordId: string;
  mistakes: number;
}

export interface Session {
  id: string;
  profileId: string;
  activity: ActivityType;
  categoryKey?: string;
  startedAt: string;
  finishedAt?: string;
  durationSec: number;
  correct: number;
  attempts: number;
  correctWords?: string[];
  wrongWords?: SessionWordMistake[];
  note: string;
}

/** Çiftlik ilerlemesi (profil başına). */
export interface FarmState {
  /** Çiftliğe yerleştirilmiş hayvanlar. */
  placed: string[];
  /** Bu turda beslenmiş hayvanlar. */
  fed: string[];
  /** Tokluk: 0 (aç) – 100 (tok). */
  hunger: Record<string, number>;
  /** Oyunlardan kazanılan yem. */
  yem: number;
  /** Açlık göstergesi aşamasına geçildi mi (bir kez açılır). */
  hungerStage: boolean;
}

export function emptyFarm(): FarmState {
  return { placed: [], fed: [], hunger: {}, yem: 0, hungerStage: false };
}

export interface Settings {
  volume: number;
  soundEnabled: boolean;
  simpleMode: boolean;
  hardMode: boolean;
  questionsPerSession: 5 | 8 | 10 | 12;
  pin: string;
  /** İfade edici dil: kendi sesini geri dinle (MediaRecorder). */
  playbackOwnVoice: boolean;
}

export interface AppState {
  version: number;
  profiles: Profile[];
  activeProfileId: string | null;
  words: Word[];
  wordStats: WordStat[];
  sessions: Session[];
  settings: Settings;
  badges: Record<string, string[]>;
  playStreak: Record<string, { lastPlayDate: string; days: number }>;
  farms: Record<string, FarmState>;
  orchards: Record<string, OrchardState>;
  /** Profil + "activity:category" anahtarına göre %100 doğru bitirilen oturum sayısı. */
  perfectActivityRuns: Record<string, Record<string, number>>;
  therapistUnlocked: boolean;

  // Profil
  addProfile: (input: Omit<Profile, 'id' | 'createdAt'>) => string;
  updateProfile: (id: string, patch: Partial<Omit<Profile, 'id' | 'createdAt'>>) => void;
  deleteProfile: (id: string) => void;
  setActiveProfile: (id: string | null) => void;

  // Kelimeler
  addCustomWord: (word: Omit<Word, 'id' | 'isCustom' | 'hidden'>) => string;
  updateWord: (id: string, patch: Partial<Omit<Word, 'id' | 'isCustom'>>) => void;
  setWordHidden: (id: string, hidden: boolean) => void;

  // İlerleme
  recordAttempt: (profileId: string, wordId: string, correct: boolean) => void;
  getWordStat: (profileId: string, wordId: string) => WordStat | undefined;

  // Seans
  addSession: (session: Omit<Session, 'id'>) => string;
  updateSessionNote: (sessionId: string, note: string) => void;
  recordPerfectActivityRun: (
    profileId: string,
    activity: ActivityType,
    categoryKey: string,
    step?: number,
  ) => void;

  // Ayarlar
  updateSettings: (patch: Partial<Settings>) => void;
  setTherapistUnlocked: (unlocked: boolean) => void;
  verifyPin: (pin: string) => boolean;

  /** Rozet + üst üste gün; yeni kazanılan rozet id'lerini döner. */
  awardProgressRewards: (profileId: string) => string[];

  // Çiftlik
  placeFarmAnimal: (profileId: string, animalId: string) => void;
  /** Yem harcayarak (veya ücretsiz) hayvanı doyurur. Yem yoksa false. */
  feedFarmAnimal: (profileId: string, animalId: string, free?: boolean) => boolean;
  /** Açlık aşamasında her ziyarette hayvanları acıktırır. */
  resetFarmHunger: (profileId: string, animalIds: string[]) => void;

  // Meyve Bahçesi (Tarla)
  plantOrchardSeed: (profileId: string, plotIndex: number, wordId: string) => void;
  waterOrchardPlots: (profileId: string, plotIndices: number[]) => void;
  harvestOrchardPlots: (profileId: string, plotIndices: number[]) => void;

  // Toplu veri
  replaceAllData: (data: PersistedSlice) => void;
  clearAllData: () => void;
}

export const BADGE_LABELS: Record<string, string> = {
  first_word: 'İlk kelime!',
  ten_words: '10 kelime öğrendin!',
  zone_complete: 'Bir bölgeyi tamamladın!',
  streak_3: '3 gün üst üste!',
};

export type PersistedSlice = Pick<
  AppState,
  | 'version'
  | 'profiles'
  | 'activeProfileId'
  | 'words'
  | 'wordStats'
  | 'sessions'
  | 'settings'
  | 'badges'
  | 'playStreak'
  | 'farms'
  | 'orchards'
  | 'perfectActivityRuns'
>;

const SCHEMA_VERSION = 18;
const RETIRED_WORD_IDS = new Set(['enginar', 'yumurta']);

const defaultSettings = (): Settings => ({
  volume: theme.defaultVolume,
  soundEnabled: true,
  simpleMode: false,
  hardMode: false,
  questionsPerSession: 10,
  pin: '1234',
  playbackOwnVoice: false,
});

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

function emptyPersisted(): PersistedSlice {
  return {
    version: SCHEMA_VERSION,
    profiles: [],
    activeProfileId: null,
    words: DEFAULT_WORDS.map((w) => ({ ...w })),
    wordStats: [],
    sessions: [],
    settings: defaultSettings(),
    badges: {},
    playStreak: {},
    farms: {},
    orchards: {},
    perfectActivityRuns: {},
  };
}

const DEFAULT_WORD_BY_ID = new Map(DEFAULT_WORDS.map((w) => [w.id, w]));

/**
 * Yeni sürümde eklenen varsayılan kelimeleri ve alt kategorileri eski kayda ekler.
 * Mevcut kelimelerin gizleme/özel düzenlemelerine dokunmaz.
 */
function mergeDefaultWords(existing: Word[] | undefined): Word[] {
  const current = (existing?.length ? existing : [])
    .filter((w) => w.isCustom || DEFAULT_WORD_BY_ID.has(w.id))
    .map((w) => {
      if (w.isCustom) return w;
      const def = DEFAULT_WORD_BY_ID.get(w.id);
      if (!def) return w;
      const nextSub = def.subCategory ?? w.subCategory;
      const nextAccepted = def.acceptedAnswers?.length ? def.acceptedAnswers : w.acceptedAnswers;
      const acceptedChanged =
        (nextAccepted?.join('|') ?? '') !== (w.acceptedAnswers?.join('|') ?? '');
      if (nextSub !== w.subCategory || w.level !== def.level || acceptedChanged) {
        return {
          ...w,
          ...(nextSub ? { subCategory: nextSub } : {}),
          level: def.level,
          ...(nextAccepted?.length ? { acceptedAnswers: nextAccepted } : {}),
        };
      }
      return w;
    });
  const ids = new Set(current.map((w) => w.id));
  const missing = DEFAULT_WORDS.filter((w) => !ids.has(w.id)).map((w) => ({ ...w }));
  return [...current, ...missing];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...emptyPersisted(),
      therapistUnlocked: false,

      addProfile: (input) => {
        const id = uid('profile');
        const profile: Profile = {
          ...input,
          id,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          profiles: [...s.profiles, profile],
          activeProfileId: id,
          badges: { ...s.badges, [id]: [] },
          playStreak: { ...s.playStreak, [id]: { lastPlayDate: '', days: 0 } },
        }));
        return id;
      },

      updateProfile: (id, patch) => {
        set((s) => ({
          profiles: s.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        }));
      },

      deleteProfile: (id) => {
        set((s) => ({
          profiles: s.profiles.filter((p) => p.id !== id),
          activeProfileId: s.activeProfileId === id ? null : s.activeProfileId,
          wordStats: s.wordStats.filter((w) => w.profileId !== id),
          sessions: s.sessions.filter((sess) => sess.profileId !== id),
          badges: Object.fromEntries(Object.entries(s.badges).filter(([k]) => k !== id)),
          playStreak: Object.fromEntries(Object.entries(s.playStreak).filter(([k]) => k !== id)),
          farms: Object.fromEntries(Object.entries(s.farms).filter(([k]) => k !== id)),
          orchards: Object.fromEntries(Object.entries(s.orchards).filter(([k]) => k !== id)),
          perfectActivityRuns: Object.fromEntries(
            Object.entries(s.perfectActivityRuns).filter(([k]) => k !== id),
          ),
        }));
      },

      setActiveProfile: (id) => set({ activeProfileId: id }),

      addCustomWord: (word) => {
        const id = uid('word');
        const next: Word = { ...word, id, isCustom: true, hidden: false };
        set((s) => ({ words: [...s.words, next] }));
        return id;
      },

      updateWord: (id, patch) => {
        set((s) => ({
          words: s.words.map((w) => (w.id === id ? { ...w, ...patch } : w)),
        }));
      },

      setWordHidden: (id, hidden) => {
        set((s) => ({
          words: s.words.map((w) => (w.id === id ? { ...w, hidden } : w)),
        }));
      },

      recordAttempt: (profileId, wordId, correct) => {
        set((s) => {
          // Her doğru cevap çiftlik için 1 yem kazandırır.
          const farms = correct
            ? {
                ...s.farms,
                [profileId]: {
                  ...(s.farms[profileId] ?? emptyFarm()),
                  yem: (s.farms[profileId] ?? emptyFarm()).yem + 1,
                },
              }
            : s.farms;

          const existing = s.wordStats.find(
            (w) => w.profileId === profileId && w.wordId === wordId,
          );
          if (!existing) {
            const correctCount = correct ? 1 : 0;
            const created: WordStat = {
              profileId,
              wordId,
              correct: correctCount,
              attempts: 1,
              learned: correctCount >= 3,
              lastSeen: new Date().toISOString(),
            };
            return { wordStats: [...s.wordStats, created], farms };
          }
          const correctCount = existing.correct + (correct ? 1 : 0);
          const updated: WordStat = {
            ...existing,
            correct: correctCount,
            attempts: existing.attempts + 1,
            learned: correctCount >= 3,
            lastSeen: new Date().toISOString(),
          };
          return {
            wordStats: s.wordStats.map((w) =>
              w.profileId === profileId && w.wordId === wordId ? updated : w,
            ),
            farms,
          };
        });
      },

      getWordStat: (profileId, wordId) =>
        get().wordStats.find((w) => w.profileId === profileId && w.wordId === wordId),

      addSession: (session) => {
        const id = uid('session');
        set((s) => ({ sessions: [...s.sessions, { ...session, id }] }));
        return id;
      },

      updateSessionNote: (sessionId, note) => {
        set((s) => ({
          sessions: s.sessions.map((sess) =>
            sess.id === sessionId ? { ...sess, note } : sess,
          ),
        }));
      },

      recordPerfectActivityRun: (profileId, activity, categoryKey, step = 1) => {
        const key = `${activity}:${categoryKey}`;
        set((s) => {
          const prevProfile = s.perfectActivityRuns[profileId] ?? {};
          const nextTier = Math.max(0, Math.min(3, (prevProfile[key] ?? 0) + step));
          return {
            perfectActivityRuns: {
              ...s.perfectActivityRuns,
              [profileId]: {
                ...prevProfile,
                [key]: nextTier,
              },
            },
          };
        });
      },

      updateSettings: (patch) => {
        set((s) => ({ settings: { ...s.settings, ...patch } }));
      },

      setTherapistUnlocked: (unlocked) => set({ therapistUnlocked: unlocked }),

      verifyPin: (pin) => get().settings.pin === pin,

      awardProgressRewards: (profileId) => {
        const state = get();
        const owned = new Set(state.badges[profileId] ?? []);
        const earned: string[] = [];
        const learned = state.wordStats.filter(
          (s) => s.profileId === profileId && s.learned,
        ).length;

        if (learned >= 1 && !owned.has('first_word')) earned.push('first_word');
        if (learned >= 10 && !owned.has('ten_words')) earned.push('ten_words');

        const byCat = new Map<string, { learned: number; total: number }>();
        for (const w of state.words.filter((x) => !x.hidden)) {
          const cur = byCat.get(w.category) ?? { learned: 0, total: 0 };
          cur.total += 1;
          if (
            state.wordStats.some(
              (s) => s.profileId === profileId && s.wordId === w.id && s.learned,
            )
          ) {
            cur.learned += 1;
          }
          byCat.set(w.category, cur);
        }
        const anyZoneDone = [...byCat.values()].some(
          (c) => c.total > 0 && c.learned >= c.total,
        );
        if (anyZoneDone && !owned.has('zone_complete')) earned.push('zone_complete');

        const today = new Date().toISOString().slice(0, 10);
        const streak = state.playStreak[profileId] ?? { lastPlayDate: '', days: 0 };
        let days = streak.days;
        if (streak.lastPlayDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const y = yesterday.toISOString().slice(0, 10);
          days = streak.lastPlayDate === y ? streak.days + 1 : 1;
        }
        if (days >= 3 && !owned.has('streak_3')) earned.push('streak_3');

        if (earned.length || streak.lastPlayDate !== today) {
          set((s) => ({
            badges: {
              ...s.badges,
              [profileId]: [...(s.badges[profileId] ?? []), ...earned],
            },
            playStreak: {
              ...s.playStreak,
              [profileId]: { lastPlayDate: today, days },
            },
          }));
        }
        return earned;
      },

      placeFarmAnimal: (profileId, animalId) => {
        set((s) => {
          const farm = s.farms[profileId] ?? emptyFarm();
          if (farm.placed.includes(animalId)) return s;
          return {
            farms: {
              ...s.farms,
              [profileId]: { ...farm, placed: [...farm.placed, animalId] },
            },
          };
        });
      },

      feedFarmAnimal: (profileId, animalId, free = false) => {
        const current = get().farms[profileId] ?? emptyFarm();
        if (!free && current.yem <= 0) return false;
        set((s) => {
          const farm = s.farms[profileId] ?? emptyFarm();
          const fed = farm.fed.includes(animalId) ? farm.fed : [...farm.fed, animalId];
          const allFed = FARM_ANIMALS.every((a) => fed.includes(a.id));
          return {
            farms: {
              ...s.farms,
              [profileId]: {
                ...farm,
                yem: free ? farm.yem : Math.max(0, farm.yem - 1),
                fed,
                hunger: { ...farm.hunger, [animalId]: 100 },
                hungerStage: farm.hungerStage || allFed,
              },
            },
          };
        });
        return true;
      },

      resetFarmHunger: (profileId, animalIds) => {
        set((s) => {
          const farm = s.farms[profileId] ?? emptyFarm();
          if (!farm.hungerStage) return s;
          const hunger = { ...farm.hunger };
          for (const id of animalIds) {
            if (!farm.placed.includes(id)) continue;
            // Her ziyarette acıkır: kutucuk kırmızı başlar, besleyince yeşil olur.
            hunger[id] = 10 + Math.round(Math.random() * 14);
          }
          return {
            farms: {
              ...s.farms,
              [profileId]: { ...farm, fed: [], hunger },
            },
          };
        });
      },

      plantOrchardSeed: (profileId, plotIndex, wordId) => {
        set((s) => {
          const prev = s.orchards[profileId] ?? emptyOrchard();
          const plots = normalizeOrchardPlots(prev.plots);
          if (plotIndex < 0 || plotIndex >= plots.length) return s;
          if (plots[plotIndex].stage !== 0) return s;
          const nextPlots = plots.map((p, idx) =>
            idx === plotIndex ? { index: idx, wordId, stage: 1 as PlotStage } : p,
          );
          return {
            orchards: {
              ...s.orchards,
              [profileId]: { ...prev, plots: nextPlots },
            },
          };
        });
      },

      waterOrchardPlots: (profileId, plotIndices) => {
        if (!plotIndices.length) return;
        const targetSet = new Set(plotIndices);
        set((s) => {
          const prev = s.orchards[profileId] ?? emptyOrchard();
          const plots = normalizeOrchardPlots(prev.plots);
          let changed = false;
          const nextPlots = plots.map((p) => {
            if (!targetSet.has(p.index) || p.stage < 1 || p.stage >= 4) return p;
            changed = true;
            return { ...p, stage: Math.min(4, p.stage + 1) as PlotStage };
          });
          if (!changed) return s;
          return {
            orchards: {
              ...s.orchards,
              [profileId]: { ...prev, plots: nextPlots },
            },
          };
        });
      },

      harvestOrchardPlots: (profileId, plotIndices) => {
        if (!plotIndices.length) return;
        const targetSet = new Set(plotIndices);
        set((s) => {
          const prev = s.orchards[profileId] ?? emptyOrchard();
          const plots = normalizeOrchardPlots(prev.plots);
          let count = 0;
          const nextPlots = plots.map((p) => {
            if (!targetSet.has(p.index) || p.stage !== 4) return p;
            count += 1;
            return { index: p.index, wordId: null, stage: 0 as PlotStage };
          });
          if (count === 0) return s;
          return {
            orchards: {
              ...s.orchards,
              [profileId]: {
                plots: nextPlots,
                harvestedTotal: prev.harvestedTotal + count,
              },
            },
          };
        });
      },

      replaceAllData: (data) => {
        set({
          ...emptyPersisted(),
          ...data,
          words: mergeDefaultWords(data.words),
          wordStats: data.wordStats.filter((st) => !RETIRED_WORD_IDS.has(st.wordId)),
          orchards: data.orchards ?? {},
          therapistUnlocked: false,
        });
      },

      clearAllData: () => {
        set({ ...emptyPersisted(), therapistUnlocked: false });
      },
    }),
    {
      name: 'kelime-bahcesi',
      version: SCHEMA_VERSION,
      partialize: (state): PersistedSlice => ({
        version: state.version,
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
        words: state.words,
        wordStats: state.wordStats,
        sessions: state.sessions,
        settings: state.settings,
        badges: state.badges,
        playStreak: state.playStreak,
        farms: state.farms,
        orchards: state.orchards,
        perfectActivityRuns: state.perfectActivityRuns,
      }),
      migrate: (persisted, version) => {
        const data = (persisted ?? {}) as Partial<PersistedSlice>;
        const mergedSettings = { ...defaultSettings(), ...data.settings };
        // Tüm kategorilerde oturum soru sayısını 10'a çek.
        if (version < 10) {
          mergedSettings.questionsPerSession = 10;
        }
        return {
          ...emptyPersisted(),
          ...data,
          version: SCHEMA_VERSION,
          words: mergeDefaultWords(data.words),
          wordStats: (data.wordStats ?? []).filter((st) => !RETIRED_WORD_IDS.has(st.wordId)),
          settings: mergedSettings,
          orchards: data.orchards ?? {},
          perfectActivityRuns: data.perfectActivityRuns ?? {},
        };
      },
    },
  ),
);

// İlk yükleme ve HMR sırasında kaldırılmış varsayılan kelimelerin anında temizlenmesi için.
{
  const live = useAppStore.getState();
  const merged = mergeDefaultWords(live.words);
  const wordsChanged =
    merged.length !== live.words.length || merged.some((w, i) => w !== live.words[i]);
  const hasRemovedStat = live.wordStats.some((st) => RETIRED_WORD_IDS.has(st.wordId));
  if (wordsChanged || hasRemovedStat) {
    useAppStore.setState({
      words: merged,
      wordStats: live.wordStats.filter((st) => !RETIRED_WORD_IDS.has(st.wordId)),
    });
  }
}

export function selectActiveProfile(state: AppState): Profile | null {
  if (!state.activeProfileId) return null;
  return state.profiles.find((p) => p.id === state.activeProfileId) ?? null;
}

export function selectVisibleWords(state: AppState): Word[] {
  return state.words.filter((w) => !w.hidden);
}
