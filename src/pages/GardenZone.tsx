import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { BigButton } from '../components/BigButton';
import { OrchardGame } from '../components/orchard/OrchardGame';
import { SoundToggle } from '../components/SoundToggle';
import { WordArt } from '../components/WordArt';
import { CATEGORY_BY_ID, type CategoryId } from '../data/categories';
import { getGrowthStage, learnedInCategory, stageEmoji } from '../lib/progress';
import { speak } from '../lib/speech';
import { selectActiveProfile, useAppStore } from '../store/useAppStore';

type OrchardTab = 'game1' | 'game2';

/** Çiftlik dışındaki bahçe bölgeleri: Meyve Bahçesi (2 oyunlu) ve diğer kelime bahçeleri. */
export function GardenZone() {
  const navigate = useNavigate();
  const { category } = useParams();
  const profile = useAppStore(selectActiveProfile);
  const words = useAppStore((s) => s.words);
  const wordStats = useAppStore((s) => s.wordStats);
  const settings = useAppStore((s) => s.settings);
  const [orchardTab, setOrchardTab] = useState<OrchardTab>('game1');

  const cat = CATEGORY_BY_ID[category as CategoryId];
  if (!cat) return <Navigate to="/garden" replace />;
  if (cat.id === 'hayvanlar') return <Navigate to="/garden/farm" replace />;

  if (!profile) {
    return (
      <div className="screen">
        <p>Önce bir profil seç.</p>
        <BigButton onClick={() => navigate('/')}>Profil seç</BigButton>
      </div>
    );
  }

  if (cat.id === 'yiyecekler') {
    return (
      <div className="screen garden-screen orchard-screen">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn"
            onClick={() => navigate('/garden')}
            aria-label="Bahçeye dön"
          >
            ←
          </button>
          <h1 className="topbar__title">{cat.gardenZone}</h1>
          <SoundToggle />
        </header>

        <div className="orchard-games-nav" role="tablist" aria-label="Meyve Bahçesi oyunları">
          <button
            type="button"
            role="tab"
            aria-selected={orchardTab === 'game1'}
            className={`orchard-game-tab ${orchardTab === 'game1' ? 'is-active' : ''}`}
            onClick={() => setOrchardTab('game1')}
          >
            <span aria-hidden="true">🌱</span> 1. Oyun: Tarla
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={orchardTab === 'game2'}
            className={`orchard-game-tab ${orchardTab === 'game2' ? 'is-active' : ''}`}
            onClick={() => setOrchardTab('game2')}
          >
            <span aria-hidden="true">🎮</span> 2. Oyun
          </button>
        </div>

        {orchardTab === 'game1' ? (
          <OrchardGame />
        ) : (
          <section className="orchard-coming-soon" aria-label="İkinci Meyve Bahçesi oyunu">
            <span className="orchard-coming-soon__icon" aria-hidden="true">
              🍓🧺
            </span>
            <h2>2. Oyun Çok Yakında!</h2>
            <p className="ink-soft">
              Meyve Bahçesi&apos;nin ikinci oyunu hazırlandığında burada oynayabileceksin.
            </p>
            <BigButton size="md" icon="🌱" onClick={() => setOrchardTab('game1')}>
              1. Oyuna dön
            </BigButton>
          </section>
        )}
      </div>
    );
  }

  const prog = learnedInCategory(words, wordStats, profile.id, cat.id);
  const pct = prog.total === 0 ? 0 : Math.round((prog.learned / prog.total) * 100);
  const zoneWords = words.filter((w) => w.category === cat.id && !w.hidden);

  const onPlantClick = (text: string) => {
    speak(text, { volume: settings.volume, enabled: settings.soundEnabled });
  };

  return (
    <div className="screen garden-screen">
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/garden')}
          aria-label="Bahçeye dön"
        >
          ←
        </button>
        <h1 className="topbar__title">{cat.gardenZone}</h1>
        <SoundToggle />
      </header>

      <p className="garden-progress" aria-live="polite">
        {prog.learned} / {prog.total} kelime
      </p>

      <section
        className={`garden-zone garden-zone--large garden-zone--${cat.id}`}
        style={{ backgroundColor: cat.colors.ground }}
        aria-label={`${cat.gardenZone}: ${prog.learned} / ${prog.total}`}
      >
        <div className="garden-zone__head">
          <span className="garden-zone__emoji" aria-hidden="true">
            {cat.emoji}
          </span>
          <h2>{cat.gardenZone}</h2>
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

        <div className="garden-plants garden-plants--large">
          {zoneWords.map((w) => {
            const st = wordStats.find(
              (s) => s.profileId === profile.id && s.wordId === w.id,
            );
            const stage = getGrowthStage(st);
            const label =
              stage === 0
                ? `${w.text} — boş toprak`
                : stage === 1
                  ? `${w.text} — tohum`
                  : stage === 2
                    ? `${w.text} — filiz`
                    : `${w.text} — öğrenildi`;

            return (
              <motion.button
                key={w.id}
                type="button"
                className={`garden-plant stage-${stage}`}
                aria-label={label}
                onClick={() => {
                  if (stage === 0) return;
                  onPlantClick(w.text);
                }}
                whileTap={settings.simpleMode || stage === 0 ? undefined : { scale: 1.2, y: -6 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {stage === 3 ? (
                  <WordArt wordId={w.id} emoji={w.emoji} />
                ) : (
                  <span aria-hidden="true">{stageEmoji(stage)}</span>
                )}
              </motion.button>
            );
          })}
        </div>

        <p className="garden-zone__note">
          Oyna'da kelime öğrendikçe buradaki bitkiler büyür. 🌱
        </p>
      </section>
    </div>
  );
}
