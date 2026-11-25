import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { FARM_ANIMAL_COUNT, FARM_ANIMALS } from '../data/farm';
import { DEFAULT_WORD_COUNT } from '../data/words';
import { countCorrectAnswers, countLearned, learnedInCategory } from '../lib/progress';
import { selectActiveProfile, useAppStore } from '../store/useAppStore';
import { BigButton } from './BigButton';
import { SoundToggle } from './SoundToggle';

/** Zustand seçicisi her çağrıda yeni dizi döndürmemeli (sonsuz render). */
const EMPTY_BADGES: string[] = [];

export function Garden() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const words = useAppStore((s) => s.words);
  const wordStats = useAppStore((s) => s.wordStats);
  const settings = useAppStore((s) => s.settings);
  const farm = useAppStore((s) => (s.activeProfileId ? s.farms[s.activeProfileId] : undefined));
  const storedBadges = useAppStore((s) => (profile ? s.badges[profile.id] : undefined));
  const badges = storedBadges ?? EMPTY_BADGES;

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  const learned = countLearned(wordStats, profile.id);
  const total = words.filter((w) => !w.hidden).length || DEFAULT_WORD_COUNT;
  const farmProgress = countCorrectAnswers(wordStats, profile.id);
  const unlockedAnimals = FARM_ANIMALS.filter((a) => farmProgress >= a.need).length;
  const placedAnimals = farm?.placed.length ?? 0;

  const openZone = (id: string) => {
    navigate(id === 'hayvanlar' ? '/garden/farm' : `/garden/zone/${id}`);
  };

  return (
    <div className="screen garden-screen">
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/menu')}
          aria-label="Ana menüye dön"
        >
          ←
        </button>
        <h1 className="topbar__title">Bahçem</h1>
        <SoundToggle />
      </header>

      <p className="garden-progress" aria-live="polite">
        {learned} / {total} kelime
      </p>

      {badges.length > 0 ? (
        <p className="garden-badges ink-soft" aria-label="Rozetler">
          🏅 {badges.length} rozet
        </p>
      ) : null}

      <div className="garden-zones" role="list">
        {CATEGORIES.map((cat, i) => {
          const prog = learnedInCategory(words, wordStats, profile.id, cat.id);
          const isFarm = cat.id === 'hayvanlar';
          const pct = isFarm
            ? Math.round((unlockedAnimals / FARM_ANIMAL_COUNT) * 100)
            : prog.total === 0
              ? 0
              : Math.round((prog.learned / prog.total) * 100);

          const subtitle = isFarm
            ? `${unlockedAnimals} / ${FARM_ANIMAL_COUNT} hayvan · ${placedAnimals}\u00A0yerleşti`
            : `${prog.learned} / ${prog.total} kelime`;

          return (
            <motion.button
              key={cat.id}
              type="button"
              role="listitem"
              className={`garden-zone garden-zone--${cat.id}`}
              style={{ backgroundColor: cat.colors.ground }}
              onClick={() => openZone(cat.id)}
              aria-label={`${cat.gardenZone}: ${subtitle}`}
              initial={settings.simpleMode ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3, ease: 'easeOut' }}
              whileTap={settings.simpleMode ? undefined : { scale: 0.98 }}
            >
              <div className="garden-zone__head">
                <span className="garden-zone__emoji" aria-hidden="true">
                  {cat.emoji}
                </span>
                <div className="garden-zone__text">
                  <h2>{cat.gardenZone}</h2>
                  <span>{subtitle}</span>
                </div>
                <div
                  className="progress-ring"
                  style={{
                    background: `conic-gradient(${cat.colors.accent} ${pct}%, rgba(255,255,255,0.5) 0)`,
                  }}
                  aria-hidden="true"
                >
                  <span>{pct}%</span>
                </div>
              </div>
              <span className="garden-zone__cta" aria-hidden="true">
                {isFarm ? 'Çiftliğe git →' : 'Bahçeye git →'}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="bottom-actions">
        <BigButton
          icon="📊"
          variant="surface"
          onClick={() => navigate('/reports')}
          aria-label="Aile raporlarını aç"
        >
          Aile Raporları
        </BigButton>
      </div>
    </div>
  );
}
