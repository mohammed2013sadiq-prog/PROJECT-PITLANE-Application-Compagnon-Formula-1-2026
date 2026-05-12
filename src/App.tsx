import { useCallback, useMemo, useState } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import type { WatchedEntry } from './types';
import { Layout } from './components/Layout';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { CalendarPage } from './pages/CalendarPage';
import { RaceDetailsPage } from './pages/RaceDetailsPage';
import { GaragePage } from './pages/GaragePage';
import { SeasonPage } from './pages/SeasonPage';
import { useI18n } from './i18n/useI18n';

function useStoredIdList(key: string) {
  const [list, setList] = useState<string[]>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  });

  const toggle = useCallback((id: string) => {
    setList((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  return [list, toggle] as const;
}

function useWatchedLog(key: string) {
  const [log, setLog] = useState<WatchedEntry[]>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as WatchedEntry[]) : [];
  });

  const toggle = useCallback((id: string) => {
    setLog((current) => {
      const exists = current.some((entry) => entry.id === id);
      const next = exists
        ? current.filter((entry) => entry.id !== id)
        : [...current, { id, watchedAt: new Date().toISOString() }];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  return [log, toggle] as const;
}

function AppRoutes() {
  const { t } = useI18n();
  const [favoriteIds, toggleFavorite] = useStoredIdList('pitlane-favorites');
  const [watchedLog, toggleWatched] = useWatchedLog('pitlane-watched-log');
  const [toastMessage, setToastMessage] = useState('');
  const watchedIds = watchedLog.map((entry) => entry.id);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(''), 1700);
  }, []);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const isActive = favoriteIds.includes(id);
      toggleFavorite(id);
      notify(isActive ? t('toast.removedGarage') : t('toast.addedGarage'));
    },
    [favoriteIds, toggleFavorite, notify, t]
  );

  const handleToggleWatched = useCallback(
    (id: string) => {
      const isActive = watchedIds.includes(id);
      toggleWatched(id);
      notify(isActive ? t('toast.removedSeason') : t('toast.addedSeason'));
    },
    [watchedIds, toggleWatched, notify, t]
  );

  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: '/',
          element: <Layout />,
          children: [
            { index: true, element: <HomePage favoriteCount={favoriteIds.length} /> },
            {
              path: 'calendrier',
              element: (
                <CalendarPage
                  favoriteIds={favoriteIds}
                  watchedIds={watchedIds}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleWatched={handleToggleWatched}
                />
              )
            },
            {
              path: 'calendrier/:raceId',
              element: (
                <RaceDetailsPage
                  favoriteIds={favoriteIds}
                  watchedIds={watchedIds}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleWatched={handleToggleWatched}
                />
              )
            },
            {
              path: 'mongarage',
              element: (
                <GaragePage
                  favoriteIds={favoriteIds}
                  watchedIds={watchedIds}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleWatched={handleToggleWatched}
                />
              )
            },
            {
              path: 'masaison',
              element: (
                <SeasonPage watchedLog={watchedLog} onToggleWatched={handleToggleWatched} />
              )
            },
            { path: '*', element: <Navigate to="/" replace /> }
          ]
        }
      ]),
    [
      favoriteIds,
      watchedIds,
      watchedLog,
      handleToggleFavorite,
      handleToggleWatched
    ]
  );

  return (
    <>
      <RouterProvider router={router} />
      {toastMessage ? <Toast message={toastMessage} /> : null}
    </>
  );
}

export default function App() {
  return <AppRoutes />;
}
