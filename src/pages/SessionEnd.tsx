import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { BigButton } from '../components/BigButton';
import { SoundToggle } from '../components/SoundToggle';
import { WordArt } from '../components/WordArt';
import { formatCategoryKeyLabel } from '../data/categories';
import {
  BADGE_LABELS,
  useAppStore,
  type ActivityType,
  type SessionWordMistake,
} from '../store/useAppStore';

interface SessionEndState {
  activity: ActivityType;
  categoryKey?: string;
  finishedAt?: string;
  correct: number;
  attempts: number;
  correctWords?: string[];
  wrongWords?: SessionWordMistake[];
  newlyLearned: string[];
  newBadges: string[];
  perfect?: boolean;
  replayPath: string;
}

const ACTIVITY_LABELS: Record<ActivityType, string> = {
  match: 'Eşleştir',
  categorize: 'Kategorilere Ayır',
  say: 'Söyle',
};

function formatDateTime(iso: string | undefined): string {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function SessionEnd() {
  const navigate = useNavigate();
  const location = useLocation();
  const words = useAppStore((s) => s.words);
  const simpleMode = useAppStore((s) => s.settings.simpleMode);
  const state = (location.state ?? null) as SessionEndState | null;

  if (!state) {
    return (
      <div className="screen">
        <p>Seans bulunamadı.</p>
        <BigButton onClick={() => navigate('/menu')}>Ana menü</BigButton>
      </div>
    );
  }

  const wordById = new Map(words.map((w) => [w.id, w]));
  const correctList = (state.correctWords ?? [])
    .map((id) => wordById.get(id))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const wrongList = (state.wrongWords ?? [])
    .map((item) => {
      const w = wordById.get(item.wordId);
      return w ? { word: w, mistakes: item.mistakes } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const categoryLabel = formatCategoryKeyLabel(state.categoryKey);
  const timestampText = formatDateTime(state.finishedAt);

  return (
    <div className="screen session-end">
      <header className="topbar">
        <span className="topbar__spacer" />
        <h1 className="topbar__title">Etkinlik Raporu</h1>
        <SoundToggle />
      </header>

      <div className="session-end__hero">
        <motion.p
          className="session-end__emoji"
          aria-hidden="true"
          animate={simpleMode ? {} : { y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          {wrongList.length === 0 ? '🏆' : '🌟'}
        </motion.p>
        <p className="session-end__score">
          {ACTIVITY_LABELS[state.activity]} · {categoryLabel}
        </p>
        <p className="session-end__cheer">
          {correctList.length} ilk denemede doğru · {wrongList.length} yanlışlı ·{' '}
          {state.attempts} toplam deneme
        </p>
        {timestampText ? (
          <p className="session-end__time" aria-label="Etkinlik tarih ve saati">
            🕒 {timestampText}
          </p>
        ) : null}
        {state.perfect && state.activity !== 'say' ? (
          <p className="badge-chip" style={{ marginTop: '0.5rem' }}>
            ⭐ Harika! Bir sonraki turda daha fazla seçenek seni bekliyor.
          </p>
        ) : null}
      </div>

      <section className="session-report-card session-report-card--ok" aria-label="Başarılı olduğu kelimeler">
        <h2>✅ Doğru Bildikleri ({correctList.length})</h2>
        {correctList.length > 0 ? (
          <ul className="grown-list">
            {correctList.map((w, i) => (
              <motion.li
                key={w.id}
                className="grown-list__item report-chip report-chip--ok"
                initial={simpleMode ? false : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.03, duration: 0.25, ease: 'easeOut' }}
              >
                <WordArt wordId={w.id} emoji={w.emoji} />
                <span>{w.text}</span>
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="ink-soft">Bu etkinlikte ilk denemede doğru bilinen yok.</p>
        )}
      </section>

      <section className="session-report-card session-report-card--warn" aria-label="Yanlış yaptığı kelimeler">
        <h2>❌ Yanlış Bildikleri ({wrongList.length})</h2>
        {wrongList.length > 0 ? (
          <ul className="grown-list">
            {wrongList.map(({ word, mistakes }, i) => (
              <motion.li
                key={word.id}
                className="grown-list__item report-chip report-chip--warn"
                initial={simpleMode ? false : { scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.03, duration: 0.25, ease: 'easeOut' }}
              >
                <WordArt wordId={word.id} emoji={word.emoji} />
                <span>{word.text}</span>
                <span className="report-chip__count">{mistakes} yanlış</span>
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="ink-soft">Harika! Bu etkinlikte hiç yanlış yapılmadı. 🎉</p>
        )}
      </section>

      {state.newBadges.length > 0 ? (
        <ul className="badge-list" aria-label="Yeni rozetler">
          {state.newBadges.map((b) => (
            <li key={b} className="badge-chip">
              🏅 {BADGE_LABELS[b] ?? b}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="bottom-actions session-end__actions">
        <BigButton icon="▶️" onClick={() => navigate(state.replayPath)}>
          Tekrar oyna
        </BigButton>
        <BigButton icon="🎮" variant="surface" onClick={() => navigate('/play')}>
          Oyuna git
        </BigButton>
        <BigButton icon="📊" variant="accent" onClick={() => navigate('/reports')}>
          Tüm Raporlar
        </BigButton>
        <BigButton variant="ghost" size="md" onClick={() => navigate('/menu')}>
          Ana menü
        </BigButton>
      </div>
    </div>
  );
}
