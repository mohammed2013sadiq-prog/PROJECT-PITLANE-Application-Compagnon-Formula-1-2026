import { Link } from 'react-router-dom';
import type { Race } from '../types';
import { getRaceImage } from '../data/raceImages';
import { continentLabel, formatRaceRange, getFlagEmoji, weekendLabel } from '../utils/format';
import { useI18n } from '../i18n/useI18n';

interface RaceCardProps {
  race: Race;
  isFavorite: boolean;
  isWatched: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleWatched: (id: string) => void;
}

export function RaceCard({
  race,
  isFavorite,
  isWatched,
  onToggleFavorite,
  onToggleWatched
}: RaceCardProps) {
  const { t, locale } = useI18n();

  return (
    <article className="race-card" data-race-card data-race-id={race.id}>
      <img
        className="race-image"
        src={getRaceImage(race.id)}
        alt={`${race.grandPrix} — ${race.circuit}`}
        loading="lazy"
      />
      <p className="card-meta">
        {t('race.round', { r: race.round })} · {continentLabel(race.continent, locale)} ·{' '}
        {weekendLabel(race.weekendType, locale)}
      </p>
      <h3>{race.grandPrix}</h3>
      <p className="card-subtitle">
        {race.circuit} ({getFlagEmoji(race.countryFlag)})
      </p>
      <p className="card-dates">{formatRaceRange(race.dateStart, race.dateEnd, locale)}</p>
      <div className="card-actions">
        <Link to={`/calendrier/${race.id}`} className="btn ghost">
          {t('race.viewDetails')}
        </Link>
        <button type="button" className="btn" onClick={() => onToggleFavorite(race.id)}>
          {isFavorite ? t('race.removeGarage') : t('race.addGarage')}
        </button>
        <button type="button" className="btn" onClick={() => onToggleWatched(race.id)}>
          {isWatched ? t('race.watched') : t('race.markWatched')}
        </button>
      </div>
      {race.isNewCircuit ? <span className="badge">{t('race.newCircuit')}</span> : null}
    </article>
  );
}
