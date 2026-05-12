import { useLayoutEffect, useMemo, useRef } from 'react';
import { Flip } from 'gsap/Flip';
import { races2026 } from '../data/races';
import { getRaceImage } from '../data/raceImages';
import { continentLabel, formatRaceRange, getFlagEmoji } from '../utils/format';
import { useI18n } from '../i18n/useI18n';

interface GaragePageProps {
  favoriteIds: string[];
  watchedIds: string[];
  onToggleFavorite: (id: string) => void;
  onToggleWatched: (id: string) => void;
}

export function GaragePage({
  favoriteIds,
  watchedIds,
  onToggleFavorite,
  onToggleWatched
}: GaragePageProps) {
  const { t, locale } = useI18n();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const favoriteRaces = useMemo(
    () =>
      races2026
        .filter((race) => favoriteIds.includes(race.id))
        .sort((a, b) => a.round - b.round),
    [favoriteIds]
  );

  const dataPoints = favoriteRaces.length * 3 + watchedIds.length * 2;

  const removeFromGarage = (id: string) => {
    const root = gridRef.current;
    if (root && favoriteRaces.length > 0) {
      const cards = root.querySelectorAll('[data-garage-card]');
      if (cards.length) {
        flipStateRef.current = Flip.getState(cards, { props: 'transform,opacity', simple: true });
      }
    }
    onToggleFavorite(id);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;
    if (favoriteRaces.length === 0) return;
    Flip.from(state, {
      duration: 0.42,
      ease: 'power2.out',
      absolute: true,
      simple: true
    });
  }, [favoriteRaces]);

  if (favoriteRaces.length === 0) {
    return (
      <section className="page">
        <p className="eyebrow">{t('garage.archive')}</p>
        <h2>{t('garage.title')}</h2>
        <p className="empty-state">{t('garage.empty')}</p>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="garage-hero">
        <div>
          <p className="eyebrow">{t('garage.archive')}</p>
          <h2>{t('garage.title')}</h2>
          <p>{t('garage.subtitle')}</p>
        </div>
        <div className="garage-kpis">
          <div className="garage-kpi garage-kpi--pink">
            {String(favoriteRaces.length).padStart(2, '0')} {t('garage.savedRaces')}
          </div>
          <div className="garage-kpi garage-kpi--green">
            {String(dataPoints).padStart(2, '0')} {t('garage.dataPoints')}
          </div>
        </div>
      </div>
      <p>{t('garage.chrono')}</p>
      <div ref={gridRef} className="cards-grid">
        {favoriteRaces.map((race, index) => (
          <article key={race.id} className="race-card" data-garage-card>
            <img
              className="race-image"
              src={getRaceImage(race.id)}
              alt={`${race.grandPrix} — ${race.circuit}`}
              loading="lazy"
            />
            <p className="card-meta">
              R{race.round} · {continentLabel(race.continent, locale)}
            </p>
            <h3>{race.grandPrix}</h3>
            <p className="card-subtitle">
              {race.circuit} ({getFlagEmoji(race.countryFlag)})
            </p>
            <p className="card-dates">{formatRaceRange(race.dateStart, race.dateEnd, locale)}</p>
            <div className="garage-card-footer">
              <span>
                {t('garage.openData')} {400 + index * 120}MB
              </span>
              <span aria-hidden>🔖</span>
            </div>
            <div className="card-actions">
              <button type="button" className="btn" onClick={() => removeFromGarage(race.id)}>
                {t('race.removeGarage')}
              </button>
              <button type="button" className="btn" onClick={() => onToggleWatched(race.id)}>
                {watchedIds.includes(race.id) ? t('race.watched') : t('race.markWatched')}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
