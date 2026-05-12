import { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { races2026 } from '../data/races';
import { getRaceImage, homeIntelF1Image } from '../data/raceImages';
import { useCountdown } from '../hooks/useCountdown';
import { formatRaceRange, getFlagEmoji } from '../utils/format';
import { heroCityForRace } from '../utils/heroCity';
import { useI18n } from '../i18n/useI18n';
interface HomePageProps {
  favoriteCount: number;
}

const APP_BOOT_TIME = Date.now();

function pseudoSpeedKmh(lengthKm: number, laps: number) {
  const base = 320 + lengthKm * 1.2 - laps * 0.08;
  return Math.min(360, Math.max(300, Math.round(base)));
}

export function HomePage({ favoriteCount }: HomePageProps) {
  const { t, locale } = useI18n();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const nextRace = useMemo(
    () =>
      races2026.find((race) => new Date(race.startDateTime).getTime() > APP_BOOT_TIME) ??
      races2026[races2026.length - 1],
    []
  );
  const countdown = useCountdown(nextRace.startDateTime);
  const city = heroCityForRace(nextRace.id);
  const topSpeed = pseudoSpeedKmh(nextRace.circuitLengthKm, nextRace.laps);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      const tl = gsap.timeline();
      tl.from('[data-home-title]', { y: 20, autoAlpha: 0, duration: 0.55, ease: 'power2.out' })
        .from('[data-home-sub]', { y: 12, autoAlpha: 0, duration: 0.4 }, '-=0.2')
        .from('[data-countdown-item]', { y: 10, autoAlpha: 0, stagger: 0.05, duration: 0.28 });
      gsap.from('.feature-race', {
        y: 16,
        autoAlpha: 0,
        duration: 0.5,
        scrollTrigger: { trigger: '.feature-race', start: 'top 88%' }
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="hero-section">
        <div
          className="hero-section__bg"
          style={{ backgroundImage: `url(${getRaceImage(nextRace.id)})` }}
        />
        <div className="hero-section__scan" />
        <div className="hero-section__grid">
          <div>
            <p className="hero-eyebrow">
              {t('home.heroEyebrow', { round: String(nextRace.round).padStart(2, '0'), city })}
            </p>
            <h2 className="hero-title" data-home-title>
              <span className="hero-title__w">{t('home.heroTitle1')} </span>
              <span className="hero-title__p">{t('home.heroTitle2')}</span>
            </h2>
            <p className="hero-sub" data-home-sub>
              {t('home.heroSub')}
            </p>
            <div className="countdown-grid">
              {(
                [
                  [t('home.days'), countdown.days],
                  [t('home.hours'), countdown.hours],
                  [t('home.mins'), countdown.minutes],
                  [t('home.secs'), countdown.seconds]
                ] as const
              ).map(([label, value]) => (
                <article key={label} className="counter-tile" data-countdown-item>
                  <span>{String(value).padStart(2, '0')}</span>
                  <small>{label}</small>
                </article>
              ))}
            </div>
            <Link to="/calendrier" className="btn">
              {t('home.accessTelemetry')} <span aria-hidden>→</span>
            </Link>
          </div>
          <aside className="telemetry-card">
            <p className="telemetry-card__label">{t('home.featuredRace')}</p>
            <h3>{nextRace.grandPrix}</h3>
            <div className="telemetry-stats">
              <div>
                <span>{t('home.circuitLength')}</span>
                <strong>{nextRace.circuitLengthKm} km</strong>
              </div>
              <div>
                <span>{t('home.topSpeed')}</span>
                <strong>{topSpeed} km/h</strong>
              </div>
            </div>
            <div className="track-preview" aria-label={t('home.trackMap')}>
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M30 120 C 50 40, 150 30, 170 100 S 120 180, 60 150 S 20 150, 30 120"
                  stroke="#ff6b6b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
                <defs>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </aside>
        </div>
      </section>

      <section className="live-band">
        <p className="live-band__title">{t('home.liveStatus')}</p>
        <div className="live-grid">
          <div className="live-chart-panel">
            <div className="live-chart-panel__head">
              <h4>{t('home.liveTrackData')}</h4>
              <span className="live-dot">{t('home.streaming')}</span>
            </div>
            <div className="live-bars" aria-hidden>
              <div className="live-bars__a" />
              <div className="live-bars__b" />
            </div>
          </div>
          <div className="live-widgets">
            <div className="widget-meter">
              <label>{t('home.ersCharge')}</label>
              <div className="meter-bar meter-bar--green">
                <span />
              </div>
              <small>{t('home.ersPct', { pct: 43 })}</small>
            </div>
            <div className="widget-meter widget-meter--fuel">
              <label>{t('home.fuelMargin')}</label>
              <div className="meter-bar meter-bar--pink">
                <span />
              </div>
              <small>{t('home.fuelVal', { val: '-1.2' })}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="intel-row">
        <div
          className="intel-row__visual"
          style={{ backgroundImage: `url(${homeIntelF1Image})` }}
        />
        <div className="intel-row__body">
          <p className="eyebrow">{t('home.intelLabel')}</p>
          <h3>{t('home.intelTitle')}</h3>
          <div className="intel-actions">
            <Link to="/calendrier" className="btn">
              {t('home.intelBtn')}
            </Link>
          </div>
        </div>
      </section>

      <article className="page feature-race" style={{ marginTop: 22 }}>
        <p className="eyebrow">{t('home.featuredRace')}</p>
        <h2 style={{ fontSize: '1.2rem' }}>{nextRace.grandPrix}</h2>
        <img
          className="race-image feature-image"
          src={getRaceImage(nextRace.id)}
          alt={`${nextRace.grandPrix} — ${nextRace.circuit}`}
        />
        <p className="card-subtitle">
          {nextRace.circuit} ({getFlagEmoji(nextRace.countryFlag)})
        </p>
        <p className="card-dates">{formatRaceRange(nextRace.dateStart, nextRace.dateEnd, locale)}</p>
        <p>
          {countdown.hasStarted
            ? t('home.departure')
            : t('home.departureIn', {
                d: countdown.days,
                h: countdown.hours,
                m: countdown.minutes,
                s: countdown.seconds
              })}
        </p>
        <p>{t('home.favoritesLine', { count: favoriteCount })}</p>
      </article>
    </div>
  );
}
