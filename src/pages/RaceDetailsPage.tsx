import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { races2026 } from '../data/races';
import { getRaceImage } from '../data/raceImages';
import { formatRaceRange, getFlagEmoji, weekendLabel } from '../utils/format';
import { useI18n } from '../i18n/useI18n';

interface RaceDetailsPageProps {
  favoriteIds: string[];
  watchedIds: string[];
  onToggleFavorite: (id: string) => void;
  onToggleWatched: (id: string) => void;
}

function padTime(n: number) {
  return String(n).padStart(2, '0');
}

export function RaceDetailsPage({
  favoriteIds,
  watchedIds,
  onToggleFavorite,
  onToggleWatched
}: RaceDetailsPageProps) {
  const { t, locale } = useI18n();
  const { raceId } = useParams();
  const race = races2026.find((item) => item.id === raceId);
  const pageRef = useRef<HTMLElement | null>(null);

  const [clock, setClock] = useState(() => {
    const n = new Date();
    return `${padTime(n.getHours())}:${padTime(n.getMinutes())}:${padTime(n.getSeconds())}`;
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      const n = new Date();
      setClock(`${padTime(n.getHours())}:${padTime(n.getMinutes())}:${padTime(n.getSeconds())}`);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (!race || !pageRef.current) return;
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      tl.from('.details-hero', { y: 18, autoAlpha: 0, duration: 0.45 })
        .from('.detail-image-wrap', { scale: 0.98, autoAlpha: 0, duration: 0.4 }, '-=0.2')
        .from('.details-grid > *', { y: 10, autoAlpha: 0, stagger: 0.04, duration: 0.28 }, '-=0.15')
        .from('.detail-panels .panel', { y: 14, autoAlpha: 0, stagger: 0.07, duration: 0.35 }, '-=0.1');

      gsap.utils.toArray<HTMLElement>('.detail-panels .meter-bar > span').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0, transformOrigin: '0% 50%' },
          { scaleX: 1, duration: 0.85, ease: 'power2.inOut', delay: 0.22 }
        );
      });

      gsap.from('.elevation-bar', {
        scaleY: 0,
        transformOrigin: '50% 100%',
        stagger: 0.04,
        duration: 0.55,
        ease: 'power2.out',
        delay: 0.15
      });
    },
    { scope: pageRef, dependencies: [race?.id], revertOnUpdate: true }
  );

  if (!race) {
    return (
      <section className="page">
        <h2>{t('details.notFound')}</h2>
        <Link className="btn" to="/calendrier">
          {t('details.back')}
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(race.id);
  const isWatched = watchedIds.includes(race.id);
  const estTop = Math.round(310 + race.circuitLengthKm * 2.8);

  return (
    <section ref={pageRef} className="page">
      <div className="details-hero">
        <div>
          <p className="eyebrow">
            ROUND {String(race.round).padStart(2, '0')} | 2026 WORLD CHAMPIONSHIP
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 8 }}>{race.grandPrix}</h2>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            {race.country.toUpperCase()} · {formatRaceRange(race.dateStart, race.dateEnd, locale)} ·{' '}
            {weekendLabel(race.weekendType, locale)}
          </p>
        </div>
        <div className="details-clock">
          <div className="clock">{clock}</div>
          <div className="temp">
            {t('details.trackTemp')}: 32°C
          </div>
        </div>
      </div>

      <div className="detail-image-wrap" style={{ position: 'relative', marginBottom: 16 }}>
        <img
          className="race-image detail-image"
          src={getRaceImage(race.id)}
          alt={`${race.grandPrix} — ${race.circuit}`}
          style={{ marginBottom: 0 }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: 14,
            right: 14,
            padding: '6px 10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            border: '1px solid rgba(255,107,107,0.5)',
            background: 'rgba(10,10,12,0.85)',
            color: 'var(--accent-hot)'
          }}
        >
          {t('details.trackStatus')}: {t('details.green')}
        </span>
      </div>

      <div className="details-grid">
        <p>
          <strong>{t('details.circuit')}:</strong> {race.circuit}
        </p>
        <p>
          <strong>{t('details.country')}:</strong> {race.country} ({getFlagEmoji(race.countryFlag)})
        </p>
        <p>
          <strong>{t('details.dates')}:</strong> {formatRaceRange(race.dateStart, race.dateEnd, locale)}
        </p>
        <p>
          <strong>{t('details.laps')}:</strong> {race.laps}
        </p>
        <p>
          <strong>{t('details.length')}:</strong> {race.circuitLengthKm} km
        </p>
        <p>
          <strong>{t('details.weekend')}:</strong> {weekendLabel(race.weekendType, locale)}
        </p>
        <p>
          <strong>{t('details.newTrack')}:</strong> {race.isNewCircuit ? t('details.yes') : t('details.no')}
        </p>
        <p>
          <strong>{t('details.maxSpeed')}:</strong> <span style={{ color: 'var(--green)' }}>{estTop} km/h</span>
        </p>
        <p>
          <strong>{t('details.corners')}:</strong> {Math.round(14 + race.circuitLengthKm * 1.6)}
        </p>
      </div>

      <p>{race.description}</p>

      <div className="detail-panels">
        <div className="panel">
          <h4>{t('details.telemetry')}</h4>
          <div className="track-svg-wrap">
            <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden>
              <path
                d="M35 130 C 55 45, 155 35, 172 105 S 115 175, 55 155 S 25 145, 35 130"
                stroke="#ff6b6b"
                strokeWidth="2.5"
                fill="none"
              />
              <text x="120" y="60" fill="#00ff41" fontSize="9" fontFamily="JetBrains Mono">
                DRS 1
              </text>
              <text x="60" y="150" fill="#00ff41" fontSize="9" fontFamily="JetBrains Mono">
                DRS 2
              </text>
            </svg>
          </div>
        </div>
        <div className="panel">
          <h4>{t('details.tireStress')}</h4>
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 4 }}>
                {t('details.lateralLoad')}
              </div>
              <div className="meter-bar meter-bar--pink">
                <span style={{ width: '88%' }} />
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 4 }}>
                {t('details.abrasion')}
              </div>
              <div className="meter-bar">
                <span style={{ width: '55%', display: 'block', height: '100%', background: '#888', borderRadius: 999 }} />
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 4 }}>
                {t('details.braking')}
              </div>
              <div className="meter-bar meter-bar--green">
                <span style={{ width: '76%' }} />
              </div>
            </div>
          </div>
        </div>
        <div className="panel">
          <h4>{t('details.elevation')}</h4>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 100 }}>
            {[40, 65, 35, 80, 50, 72, 45].map((h, i) => (
              <div
                key={i}
                className="elevation-bar"
                style={{
                  flex: 1,
                  height: `${h}%`,
                  borderRadius: 4,
                  background: `linear-gradient(180deg, ${i % 2 ? '#ff6b6b' : '#ff91a4'}, #442028)`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="details-actions">
        <button type="button" className="btn" onClick={() => onToggleFavorite(race.id)}>
          {isFavorite ? t('details.removeGarage') : t('details.addGarage')}
        </button>
        <button type="button" className="btn" onClick={() => onToggleWatched(race.id)}>
          {isWatched ? t('details.unmarkWatched') : t('details.markWatched')}
        </button>
      </div>
    </section>
  );
}
