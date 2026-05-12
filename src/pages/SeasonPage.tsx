import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { races2026 } from '../data/races';
import { getRaceImage } from '../data/raceImages';
import type { Continent, WatchedEntry, WeekendType } from '../types';
import { continentLabel, formatRaceRange, weekendLabel } from '../utils/format';
import { useI18n } from '../i18n/useI18n';

type RegionTab = 'all' | 'europe' | 'americas' | 'asiaOceania';

interface SeasonPageProps {
  watchedLog: WatchedEntry[];
  onToggleWatched: (id: string) => void;
}

function matchesRegionTab(raceContinent: Continent, tab: RegionTab): boolean {
  if (tab === 'all') return true;
  if (tab === 'europe') return raceContinent === 'Europe';
  if (tab === 'americas')
    return raceContinent === 'North America' || raceContinent === 'South America';
  return raceContinent === 'Asia' || raceContinent === 'Oceania' || raceContinent === 'Middle East';
}

export function SeasonPage({ watchedLog, onToggleWatched }: SeasonPageProps) {
  const { t, locale } = useI18n();
  const [regionTab, setRegionTab] = useState<RegionTab>('all');
  const [weekendFilter, setWeekendFilter] = useState<'All' | WeekendType>('All');

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const watchedAtById = useMemo(() => {
    const m = new Map<string, string>();
    for (const e of watchedLog) m.set(e.id, e.watchedAt);
    return m;
  }, [watchedLog]);

  const filteredRaces = useMemo(() => {
    return races2026
      .filter((race) => matchesRegionTab(race.continent, regionTab))
      .filter((race) => (weekendFilter === 'All' ? true : race.weekendType === weekendFilter))
      .sort((a, b) => a.round - b.round);
  }, [regionTab, weekendFilter]);

  const watchedCount = watchedLog.length;
  const completionPct = Math.min(100, Math.round((watchedCount / races2026.length) * 100));

  const captureFlip = () => {
    const root = timelineRef.current;
    if (!root) return;
    const cards = root.querySelectorAll('[data-season-card]');
    if (!cards.length) return;
    flipStateRef.current = Flip.getState(cards, { props: 'transform,opacity', simple: true });
  };

  const changeRegion = (id: RegionTab) => {
    if (id === regionTab) return;
    captureFlip();
    setRegionTab(id);
  };

  const changeWeekend = (value: 'All' | WeekendType) => {
    if (value === weekendFilter) return;
    captureFlip();
    setWeekendFilter(value);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.48,
      ease: 'power2.out',
      absolute: true,
      stagger: 0.02,
      simple: true
    });
  }, [filteredRaces]);

  useGSAP(
    () => {
      if (!lineRef.current || !timelineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: '0% 0%' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 30%',
            scrub: 0.4
          }
        }
      );
    },
    { scope: timelineRef, dependencies: [filteredRaces.length], revertOnUpdate: true }
  );

  const regionTabs: Array<{ id: RegionTab; labelKey: string }> = [
    { id: 'all', labelKey: 'season.tabAll' },
    { id: 'europe', labelKey: 'season.tabEurope' },
    { id: 'americas', labelKey: 'season.tabAmericas' },
    { id: 'asiaOceania', labelKey: 'season.tabAsiaOceania' }
  ];

  return (
    <section className="page">
      <div className="season-head">
        <div>
          <p className="eyebrow mono-sub">{t('season.subtitle')}</p>
          <h2 className="season-title">{t('season.title')}</h2>
        </div>
        <div className="season-stats">
          <div className="stat-pill">
            <span className="stat-pill__label">{t('season.watchedBox', { watched: watchedCount, total: races2026.length })}</span>
          </div>
          <div className="stat-pill stat-pill--muted stat-pill--progress">
            <span className="stat-pill__label">{t('season.completionBox', { pct: completionPct })}</span>
            <div className="stat-pill__bar" role="presentation">
              <span style={{ width: `${completionPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="season-tabs">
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

      <div className="season-toolbar">
        <label>
          {t('season.filterWeekend')}
          <select value={weekendFilter} onChange={(e) => changeWeekend(e.target.value as 'All' | WeekendType)}>
            <option value="All">{t('calendar.all')}</option>
            <option value="Standard">{t('calendar.standard')}</option>
            <option value="Sprint">{t('calendar.sprint')}</option>
          </select>
        </label>
        <label>
          {t('season.filterChrono')}
          <select disabled>
            <option>2026</option>
          </select>
        </label>
      </div>

      <p className="season-intro">{t('season.logIntro')}</p>

      {filteredRaces.length === 0 ? (
        <p className="empty-state">{t('season.emptyFiltered')}</p>
      ) : (
        <>
          <div ref={timelineRef} className="season-timeline-outer">
            <div ref={lineRef} className="season-timeline-line" aria-hidden />
            <div className="season-timeline">
              {filteredRaces.map((race) => {
                const watchedAt = watchedAtById.get(race.id);
                const isWatched = Boolean(watchedAt);

                if (isWatched) {
                  return (
                    <article key={race.id} className="season-card" data-season-card>
                      <div className="season-card__head">
                        <span>
                          R{String(race.round).padStart(2, '0')} // 2026
                        </span>
                        <span className="badge-watched">{t('race.watched')}</span>
                      </div>
                      <div className="season-card__body season-card__body--watched">
                        <img
                          className="season-thumb"
                          src={getRaceImage(race.id)}
                          alt=""
                          loading="lazy"
                        />
                        <div className="season-card__center">
                          <p className="season-kicker">{t('season.winner')}</p>
                          <p className="season-winner">{t('season.winnerTbc')}</p>
                          <p className="season-kicker season-kicker--muted">
                            {t('season.weekendTypeLabel')}: {weekendLabel(race.weekendType, locale).toUpperCase()}
                          </p>
                        </div>
                        <div className="season-notes">
                          <p className="season-notes__label">{t('season.personalNotes')}</p>
                          <blockquote className="season-notes__quote">“{race.description}”</blockquote>
                        </div>
                      </div>
                      <div className="season-card__foot">
                        <span className="season-gp-name">{race.grandPrix.toUpperCase()}</span>
                        <div className="season-card__actions">
                          <Link to={`/calendrier/${race.id}`} className="btn ghost btn--compact">
                            {t('season.viewReplay')}
                          </Link>
                          <Link to={`/calendrier/${race.id}`} className="season-log-link">
                            {t('season.logData')} ↗
                          </Link>
                        </div>
                      </div>
                      <small className="season-logged-date">
                        {t('season.watchedOn')}{' '}
                        {new Date(watchedAt!).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB')}
                      </small>
                    </article>
                  );
                }

                return (
                  <article
                    key={race.id}
                    className="season-card season-card--unwatched"
                    data-season-card
                  >
                    <div className="season-card__head season-card__head--muted">
                      <span>
                        R{String(race.round).padStart(2, '0')} // 2026 · {continentLabel(race.continent, locale)}
                      </span>
                    </div>
                    <div className="season-card__body season-card__body--pending">
                      <div className="season-thumb season-thumb--placeholder" aria-hidden>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M4 16l4.5-6 3.5 4.5 2.5-3L20 16M5 20h14a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14a1 1 0 001 1z"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            opacity="0.35"
                          />
                        </svg>
                      </div>
                      <div className="season-pending-cta">
                        <button type="button" className="btn season-watch-btn" onClick={() => onToggleWatched(race.id)}>
                          {t('season.iWatched')}
                        </button>
                        <p className="season-empty-log">{t('season.dataLogEmpty')}</p>
                        <p className="season-pending-meta">
                          {race.grandPrix} · {formatRaceRange(race.dateStart, race.dateEnd, locale)}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button type="button" className="load-archives">
            {t('season.loadArchives')} ▾
          </button>
        </>
      )}
    </section>
  );
}
