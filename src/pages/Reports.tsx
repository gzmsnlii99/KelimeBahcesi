import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BigButton } from '../components/BigButton';
import { SoundToggle } from '../components/SoundToggle';
import { WordArt } from '../components/WordArt';
import {
  CATEGORIES,
  FOOD_SUBCATEGORIES,
  formatCategoryKeyLabel,
} from '../data/categories';
import {
  selectActiveProfile,
  useAppStore,
  type ActivityType,
} from '../store/useAppStore';

const ACTIVITY_LABELS: Record<ActivityType, string> = {
  match: 'Eşleştir',
  categorize: 'Kategorilere Ayır',
  say: 'Söyle',
};

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function Reports() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const sessions = useAppStore((s) => s.sessions);
  const words = useAppStore((s) => s.words);

  const [activityFilter, setActivityFilter] = useState<'all' | ActivityType>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const wordById = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);

  const profileSessions = useMemo(() => {
    if (!profile) return [];
    return sessions
      .filter((s) => s.profileId === profile.id)
      .filter((s) => (activityFilter === 'all' ? true : s.activity === activityFilter))
      .filter((s) =>
        categoryFilter === 'all'
          ? true
          : (s.categoryKey ?? 'all') === categoryFilter ||
            (s.categoryKey ?? '').startsWith(`${categoryFilter}:`),
      )
      .slice()
      .reverse();
  }, [activityFilter, categoryFilter, profile, sessions]);

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  const totalSessions = profileSessions.length;
  const totalCorrect = profileSessions.reduce(
    (sum, s) => sum + (s.correctWords ? s.correctWords.length : s.correct),
    0,
  );
  const totalWrong = profileSessions.reduce(
    (sum, s) =>
      sum +
      (s.wrongWords
        ? s.wrongWords.length
        : Math.max(0, s.attempts - s.correct)),
    0,
  );

  return (
    <div className="screen reports-screen">
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/menu')}
          aria-label="Ana menüye dön"
        >
          ←
        </button>
        <h1 className="topbar__title">{profile.name} · Raporlar</h1>
        <SoundToggle />
      </header>

      <section className="reports-summary" aria-label="Genel özet">
        <div className="reports-stat">
          <span className="reports-stat__num">{totalSessions}</span>
          <span className="reports-stat__label">Etkinlik</span>
        </div>
        <div className="reports-stat reports-stat--ok">
          <span className="reports-stat__num">{totalCorrect}</span>
          <span className="reports-stat__label">Doğru bilinen</span>
        </div>
        <div className="reports-stat reports-stat--warn">
          <span className="reports-stat__num">{totalWrong}</span>
          <span className="reports-stat__label">Yanlış yapılan</span>
        </div>
      </section>

      <div className="reports-filters" aria-label="Rapor filtreleri">
        <select
          value={activityFilter}
          onChange={(e) => setActivityFilter(e.target.value as 'all' | ActivityType)}
          aria-label="Etkinlik filtresi"
        >
          <option value="all">Tüm etkinlikler</option>
          <option value="match">Eşleştir</option>
          <option value="categorize">Kategorilere Ayır</option>
          <option value="say">Söyle</option>
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Kategori filtresi"
        >
          <option value="all">Tüm kategoriler</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.emoji} {c.name}
            </option>
          ))}
          {FOOD_SUBCATEGORIES.map((sub) => (
            <option key={sub.id} value={`yiyecekler:${sub.id}`}>
              {sub.emoji} Yiyecekler · {sub.name}
            </option>
          ))}
        </select>
      </div>

      {profileSessions.length === 0 ? (
        <div className="placeholder-panel">
          <p>Henüz tamamlanmış etkinlik raporu yok.</p>
          <BigButton icon="🎮" onClick={() => navigate('/play')}>
            Oyuna başla
          </BigButton>
        </div>
      ) : (
        <ul className="reports-list" aria-label="Tarihli etkinlik raporları">
          {profileSessions.map((sess) => {
            const catLabel = formatCategoryKeyLabel(sess.categoryKey);
            const correctList = (sess.correctWords ?? [])
              .map((id) => wordById.get(id))
              .filter((w): w is NonNullable<typeof w> => Boolean(w));
            const wrongList = (sess.wrongWords ?? [])
              .map((item) => {
                const w = wordById.get(item.wordId);
                return w ? { word: w, mistakes: item.mistakes } : null;
              })
              .filter((x): x is NonNullable<typeof x> => Boolean(x));

            return (
              <li key={sess.id} className="report-entry">
                <div className="report-entry__head">
                  <div>
                    <h2 className="report-entry__title">
                      {ACTIVITY_LABELS[sess.activity]} · {catLabel}
                    </h2>
                    <p className="report-entry__date">
                      🕒 {formatDateTime(sess.finishedAt ?? sess.startedAt)}
                    </p>
                  </div>
                  <span className="report-entry__score">
                    {sess.correct} / {sess.attempts} deneme
                  </span>
                </div>

                {sess.correctWords || sess.wrongWords ? (
                  <div className="report-entry__cols">
                    <div className="report-entry__group">
                      <h3>✅ Doğru Bildikleri ({correctList.length})</h3>
                      {correctList.length > 0 ? (
                        <ul className="grown-list">
                          {correctList.map((w) => (
                            <li
                              key={w.id}
                              className="grown-list__item report-chip report-chip--ok"
                            >
                              <WordArt wordId={w.id} emoji={w.emoji} />
                              <span>{w.text}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="ink-soft">Yok</p>
                      )}
                    </div>

                    <div className="report-entry__group">
                      <h3>❌ Yanlış Bildikleri ({wrongList.length})</h3>
                      {wrongList.length > 0 ? (
                        <ul className="grown-list">
                          {wrongList.map(({ word, mistakes }) => (
                            <li
                              key={word.id}
                              className="grown-list__item report-chip report-chip--warn"
                            >
                              <WordArt wordId={word.id} emoji={word.emoji} />
                              <span>{word.text}</span>
                              <span className="report-chip__count">{mistakes}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="ink-soft">Yanlış yok 🎉</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="ink-soft">
                    Önceki sürüm kaydı ({sess.correct} doğru · {sess.attempts} deneme).
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
