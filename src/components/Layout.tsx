import { useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useI18n } from '../i18n/useI18n';
import { LanguageSwitcher } from './LanguageSwitcher';

const navItems = [
  { to: '/', labelKey: 'nav.paddock' as const, end: true },
  { to: '/calendrier', labelKey: 'nav.calendar' as const },
  { to: '/mongarage', labelKey: 'nav.garage' as const },
  { to: '/masaison', labelKey: 'nav.season' as const }
];

export function Layout() {
  const { t } = useI18n();
  const location = useLocation();
  const contentRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!contentRef.current) return;
      gsap.fromTo(
        contentRef.current,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }
      );
    },
    { dependencies: [location.pathname], scope: contentRef }
  );

  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="brand-lockup">
          <span className="brand-lockup__main">PITLANE</span>
          <span className="brand-lockup__year">26</span>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-user__avatar" aria-hidden />
          <div className="sidebar-user__meta">
            <div className="sidebar-user__name">MAX_VERSTAPPEN_01</div>
            <div className="sidebar-user__status">
              <span className="sidebar-user__dot" />
              {t('sidebar.status')}
            </div>
          </div>
        </div>

        <button type="button" className="btn-go-live">
          {t('sidebar.goLive')}
        </button>

        <p className="sidebar-caption">{t('sidebar.navigation')}</p>
        <nav className="main-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className="nav-link__glyph" aria-hidden />
              {t(item.labelKey)}
            </NavLink>
          ))}
          <span className="nav-link nav-link--static">
            <span className="nav-link__glyph nav-link__glyph--telemetry" aria-hidden />
            {t('nav.telemetry')}
          </span>
        </nav>
      </aside>

      <div className="main-column">
        <header className="topnav">
          <div className="topnav__brand-mobile">PITLANE 26</div>
          <nav className="topnav__links" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={`top-${item.to}`}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `topnav-link ${isActive ? 'active' : ''}`}
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>
          <div className="topnav__actions">
            <button type="button" className="icon-btn" aria-label={t('top.search')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15zm7.05 2.05l-4.2-4.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <LanguageSwitcher />
            <button type="button" className="icon-btn" aria-label={t('top.notifications')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 22a2 2 0 002-2H10a2 2 0 002 2zm6-6V11a6 6 0 10-12 0v5l-2 2h16l-2-2z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button type="button" className="icon-btn" aria-label={t('top.settings')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 15a3 3 0 100-6 3 3 0 000 6z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.09a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h.09a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.09a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className="topbar-ribbon">
          <div>
            <p className="eyebrow">{t('top.championship')}</p>
            <p className="topbar-ribbon__title">PITLANE 26</p>
          </div>
          <div className="status-strip">
            <span>24 GP</span>
            <span>11 teams</span>
            <span>100% sustainable fuels</span>
          </div>
        </div>

        <main ref={contentRef} className="main-scroll">
          <Outlet />
        </main>

        <footer className="site-footer">
          <span className="site-footer__brand">PITLANE 26</span>
          <div className="site-footer__links">
            <a href="#">{t('footer.telemetryApi')}</a>
            <a href="#">{t('footer.privacy')}</a>
            <a href="#">{t('footer.regulations')}</a>
          </div>
          <span className="site-footer__copy">{t('footer.copy')}</span>
        </footer>
      </div>
    </div>
  );
}
