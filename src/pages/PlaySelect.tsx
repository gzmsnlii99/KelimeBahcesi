import { Fragment, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CATEGORIES,
  FOOD_SUBCATEGORIES,
  type CategoryId,
  type FoodSubcategoryId,
} from '../data/categories';
import { BigButton } from '../components/BigButton';
import { SoundToggle } from '../components/SoundToggle';
import type { ActivityType } from '../store/useAppStore';
import { selectActiveProfile, useAppStore } from '../store/useAppStore';

const ACTIVITIES: Array<{
  id: ActivityType;
  title: string;
  emoji: string;
  hint: string;
  tone: string;
}> = [
  { id: 'match', title: 'Eşleştir', emoji: '👂', hint: 'Duy ve resmi bul', tone: '#CDE7F7' },
  { id: 'categorize', title: 'Kategorilere Ayır', emoji: '🧺', hint: 'Sepete yerleştir', tone: '#FFE4C8' },
  { id: 'say', title: 'Söyle', emoji: '🗣️', hint: 'Sesini kullan', tone: '#D9F2E2' },
];

export function PlaySelect() {
  const navigate = useNavigate();
  const profile = useAppStore(selectActiveProfile);
  const simpleMode = useAppStore((s) => s.settings.simpleMode);
  const [activity, setActivity] = useState<ActivityType | null>(null);
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [foodSubcategory, setFoodSubcategory] = useState<FoodSubcategoryId | 'all'>('all');

  useEffect(() => {
    if (!profile) navigate('/');
  }, [profile, navigate]);

  if (!profile) return null;

  const selectCategory = (next: CategoryId | 'all') => {
    setCategory(next);
    if (next !== 'yiyecekler') {
      setFoodSubcategory('all');
    }
  };

  const start = () => {
    if (!activity) return;
    const cat = category === 'all' ? 'all' : category;
    const subQuery =
      category === 'yiyecekler' && foodSubcategory !== 'all' ? `&sub=${foodSubcategory}` : '';
    navigate(`/play/${activity}?category=${cat}${subQuery}`);
  };

  return (
    <div className="screen play-select">
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/menu')}
          aria-label="Ana menüye dön"
        >
          ←
        </button>
        <h1 className="topbar__title">Ne oynayalım?</h1>
        <SoundToggle />
      </header>

      <section aria-labelledby="activity-heading">
        <h2 id="activity-heading" className="section-title">
          Etkinlik
        </h2>
        <ul className="choice-grid">
          {ACTIVITIES.map((a, i) => (
            <li key={a.id}>
              <motion.button
                type="button"
                className={`choice-card ${activity === a.id ? 'is-selected' : ''}`}
                style={{ backgroundColor: a.tone }}
                onClick={() => setActivity(a.id)}
                aria-pressed={activity === a.id}
                aria-label={`${a.title}: ${a.hint}`}
                initial={simpleMode ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3, ease: 'easeOut' }}
                whileTap={simpleMode ? undefined : { scale: 0.96 }}
              >
                <span className="choice-card__emoji" aria-hidden="true">
                  {a.emoji}
                </span>
                <span className="choice-card__title">{a.title}</span>
                <span className="choice-card__hint">{a.hint}</span>
              </motion.button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="category-heading">
        <h2 id="category-heading" className="section-title">
          Kategorilere Ayır
        </h2>
        <ul className="category-grid">
          <li>
            <button
              type="button"
              className={`category-card ${category === 'all' ? 'is-selected' : ''}`}
              style={{ backgroundColor: '#E8F5EE' }}
              onClick={() => selectCategory('all')}
              aria-pressed={category === 'all'}
            >
              <span aria-hidden="true">🌈</span>
              <span>Hepsi</span>
            </button>
          </li>
          {CATEGORIES.filter((c) => profile.targetCategories.includes(c.id)).map((c) => (
            <Fragment key={c.id}>
              <li>
                <button
                  type="button"
                  className={`category-card ${category === c.id ? 'is-selected' : ''}`}
                  style={{ backgroundColor: c.colors.ground }}
                  onClick={() => selectCategory(c.id)}
                  aria-pressed={category === c.id}
                  aria-label={c.name}
                >
                  <span aria-hidden="true">{c.emoji}</span>
                  <span>{c.name}</span>
                  {c.id === 'yiyecekler' ? (
                    <span className="category-card__sub">3 alt başlık</span>
                  ) : null}
                </button>
              </li>

              {c.id === 'yiyecekler' && category === 'yiyecekler' ? (
                <li className="category-sub-row">
                  <div className="subcategory-panel" aria-labelledby="food-sub-heading">
                    <h3 id="food-sub-heading" className="subcategory-panel__title">
                      Yiyecekler ve İçecekler — Alt Başlıklar
                    </h3>
                    <ul className="subcategory-grid">
                      <li>
                        <button
                          type="button"
                          className={`subcategory-card ${foodSubcategory === 'all' ? 'is-selected' : ''}`}
                          style={{ backgroundColor: '#FFF0F0' }}
                          onClick={() => setFoodSubcategory('all')}
                          aria-pressed={foodSubcategory === 'all'}
                        >
                          <span aria-hidden="true">🍽️</span>
                          <span>Tümü</span>
                        </button>
                      </li>
                      {FOOD_SUBCATEGORIES.map((sub) => (
                        <li key={sub.id}>
                          <button
                            type="button"
                            className={`subcategory-card ${foodSubcategory === sub.id ? 'is-selected' : ''}`}
                            style={{ backgroundColor: sub.ground }}
                            onClick={() => setFoodSubcategory(sub.id)}
                            aria-pressed={foodSubcategory === sub.id}
                            aria-label={sub.name}
                          >
                            <span aria-hidden="true">{sub.emoji}</span>
                            <span>{sub.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : null}
            </Fragment>
          ))}
        </ul>
      </section>

      <div className="bottom-actions">
        <BigButton
          icon="📊"
          variant="surface"
          onClick={() => navigate('/reports')}
          aria-label="Aile raporlarını aç"
        >
          Aile Raporları
        </BigButton>
        <BigButton
          icon="▶️"
          disabled={!activity}
          onClick={start}
          aria-label="Etkinliği başlat"
        >
          Başla
        </BigButton>
      </div>
    </div>
  );
}
