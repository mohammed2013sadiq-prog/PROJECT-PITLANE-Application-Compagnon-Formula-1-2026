import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Flip } from 'gsap/Flip';
import { RaceCard } from '../components/RaceCard';
import { races2026 } from '../data/races';
import type { WeekendType } from '../types';
import { useCountdown } from '../hooks/useCountdown';
import { useI18n } from '../i18n/useI18n';

type RegionTab = 'all' | 'europe' | 'americas' | 'asia' | 'middleEast' | 'oceania';

interface CalendarPageProps {
  favoriteIds: string[];
  watchedIds: string[];
  onToggleFavorite: (id: string) => void;
  onToggleWatched: (id: string) => void;
}

const APP_NOW = Date.now();

export function CalendarPage({
  favoriteIds,
  watchedIds,
  onToggleFavorite,
  onToggleWatched
}: CalendarPageProps) {
  const { t } = useI18n();
  const [regionTab, setRegionTab] = useState<RegionTab>('all');
  const [weekendFilter, setWeekendFilter] = useState<'All' | WeekendType>('All');
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const nextRace = useMemo(
    () =>
      races2026.find((r) => new Date(r.startDateTime).getTime() > APP_NOW) ??
      races2026[races2026.length - 1],
    []
  );
  const countdown = useCountdown(nextRace.startDateTime);

  const completedPct = useMemo(() => {
    const done = races2026.filter((r) => new Date(r.startDateTime).getTime() < APP_NOW).length;
    return Math.round((done / races2026.length) * 100);
  }, []);

  const filteredRaces = useMemo(() => {
    return races2026.filter((race) => {
      let okRegion = true;
      if (regionTab === 'europe') okRegion = race.continent === 'Europe';
      else if (regionTab === 'americas')
        okRegion = race.continent === 'North America' || race.continent === 'South America';
      else if (regionTab === 'asia') okRegion = race.continent === 'Asia';
      else if (regionTab === 'middleEast') okRegion = race.continent === 'Middle East';
      else if (regionTab === 'oceania') okRegion = race.continent === 'Oceania';

      const matchesWeekend = weekendFilter === 'All' || race.weekendType === weekendFilter;
      return okRegion && matchesWeekend;
    });
  }, [regionTab, weekendFilter]);

  const captureFlip = () => {
    const root = gridRef.current;
    if (!root) return;
    const cards = root.querySelectorAll('[data-race-card]');
    if (!cards.length) return;
    flipStateRef.current = Flip.getState(cards, { props: 'transform,opacity', simple: true });
  };

  const changeRegion = (id: RegionTab) => {
    if (id === regionTab) return;
    captureFlip();
    setRegionTab(id);
  };

  const changeWeekend = (next: 'All' | WeekendType) => {
    if (next === weekendFilter) return;
    captureFlip();
    setWeekendFilter(next);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.45,
      ease: 'power2.out',
      absolute: true,
      stagger: 0.015,
      simple: true
    });
  }, [filteredRaces]);

  const regionTabs: Array<{ id: RegionTab; labelKey: string }> = [
    { id: 'all', labelKey: 'calendar.allLocations' },
    { id: 'europe', labelKey: 'calendar.europe' },
    { id: 'americas', labelKey: 'calendar.americas' },
    { id: 'asia', labelKey: 'calendar.asia' },
    { id: 'middleEast', labelKey: 'calendar.middleEast' },
    { id: 'oceania', labelKey: 'calendar.oceania' }
  ];

  const timerDisplay = `${String(countdown.days).padStart(2, '0')}:${String(countdown.hours).padStart(2, '0')}:${String(countdown.minutes).padStart(2, '0')}:${String(countdown.seconds).padStart(2, '0')}`;

  return (
    <section className="page">
      <h2>{t('calendar.title')}</h2>
      <p>{t('calendar.subtitle')}</p>

      <div className="filter-tabs">
        {regionTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`filter-chip ${regionTab === tab.id ? 'active' : ''}`}
            onClick={() => changeRegion(tab.id)}
          >
            {t(tab.labelKey)}
          </button>
        ))}
      </div>
      <div className="filter-tabs filter-tabs--dense">
        <button
          type="button"
          className={`filter-chip ${weekendFilter === 'All' ? 'active' : ''}`}
          onClick={() => changeWeekend('All')}
        >
          {t('calendar.all')} · {t('calendar.standard')} / {t('calendar.sprint')}
        </button>
        <button
          type="button"
          className={`filter-chip ${weekendFilter === 'Standard' ? 'active' : ''}`}
          onClick={() => changeWeekend('Standard')}
        >
          {t('calendar.standard')}
        </button>
        <button
          type="button"
          className={`filter-chip ${weekendFilter === 'Sprint' ? 'active' : ''}`}
          onClick={() => changeWeekend('Sprint')}
        >
          {t('calendar.sprint')}
        </button>
      </div>

      <div ref={gridRef} className="cards-grid">
        {filteredRaces.map((race) => (
          <RaceCard
            key={race.id}
            race={race}
            isFavorite={favoriteIds.includes(race.id)}
            isWatched={watchedIds.includes(race.id)}
            onToggleFavorite={onToggleFavorite}
            onToggleWatched={onToggleWatched}
          />
        ))}
      </div>

      <div className="calendar-footer-bar">
        <div className="calendar-footer-stat">
          <label>{t('calendar.footerSeason')}</label>
          <div className="meter-bar">
            <span style={{ width: `${completedPct}%` }} />
          </div>
          <strong style={{ color: 'var(--accent-hot)', marginTop: 6, display: 'inline-block' }}>
            {completedPct}%
          </strong>
        </div>
        <div className="calendar-footer-stat">
          <label>{t('calendar.footerCountdown')}</label>
          <div className="timer-mono">{timerDisplay}</div>
        </div>
        <div className="calendar-footer-stat">
          <label>{t('calendar.footerFlight')}</label>
          <p
            style={{
              margin: '6px 0 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--muted)'
            }}
          >
            {t('calendar.flightRoute', {
              from: 'SHW',
              to: nextRace.country.slice(0, 3).toUpperCase(),
              km: '8,852'
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
