import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppLaunchOverlay } from './components/AppLaunchOverlay';
import { MediaDetailModal } from './components/MediaDetailModal';
import { NotificationsOverlay } from './components/NotificationsOverlay';
import { PlaybackOverlay, PlaybackSession } from './components/PlaybackOverlay';
import { TopBar } from './components/TopBar';
import { MEDIA_ASSETS, WALLPAPERS } from './data/mockCatalog';
import { useTvNavigation } from './hooks/useTvNavigation';
import { AppsScreen } from './screens/AppsScreen';
import { CatalogScreen } from './screens/CatalogScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LiveTvScreen } from './screens/LiveTvScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SportsScreen } from './screens/SportsScreen';
import {
  demoLauncherProvider,
  loadNotifications,
  loadPreferences,
  saveNotifications,
  savePreferences,
} from './services/launcherRepository';
import {
  FootballMatch,
  HeroSlide,
  LauncherApp,
  LauncherNotification,
  LauncherPreferences,
  MediaItem,
  NavSectionId,
  SettingsTabId,
  TvChannel,
} from './types/launcher';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('personalization');

  const [prefs, setPrefs] = useState<LauncherPreferences>(() => loadPreferences());
  const [notifications, setNotifications] = useState<LauncherNotification[]>(() =>
    loadNotifications()
  );

  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [playbackSession, setPlaybackSession] = useState<PlaybackSession | null>(null);
  const [launchedApp, setLaunchedApp] = useState<LauncherApp | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const heroSlides = useMemo(() => demoLauncherProvider.getHeroSlides(), []);
  const mediaCatalog = useMemo(() => demoLauncherProvider.getMediaCatalog(), []);
  const tvChannels = useMemo(() => demoLauncherProvider.getTvChannels(), []);
  const footballMatches = useMemo(() => demoLauncherProvider.getFootballMatches(), []);
  const allApps = useMemo(() => demoLauncherProvider.getAppCatalog(), []);
  const wifiNetworks = useMemo(() => demoLauncherProvider.getWifiNetworks(), []);

  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', prefs.theme);
    document.documentElement.setAttribute(
      'data-perf-mode',
      prefs.performanceMode ? 'true' : 'false'
    );
  }, [prefs.theme, prefs.performanceMode]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeSection]);

  const updatePrefs = useCallback((patch: Partial<LauncherPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const pushNotification = useCallback(
    (notif: Omit<LauncherNotification, 'id' | 'timestamp' | 'read'>) => {
      const entry: LauncherNotification = {
        ...notif,
        id: `notif-${Date.now()}`,
        timestamp: 'Agora',
        read: false,
      };
      setNotifications((prev) => [entry, ...prev].slice(0, 12));
    },
    []
  );

  const installedApps = useMemo(() => {
    const installed = allApps.filter((app) => prefs.installedAppIds.includes(app.id));
    return installed.sort((a, b) => {
      const ia = prefs.appOrderIds.indexOf(a.id);
      const ib = prefs.appOrderIds.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [allApps, prefs.installedAppIds, prefs.appOrderIds]);

  const favoriteApps = useMemo(() => {
    const favs = installedApps.filter((app) => prefs.favoriteAppIds.includes(app.id));
    return favs.length > 0 ? favs : installedApps.slice(0, 4);
  }, [installedApps, prefs.favoriteAppIds]);

  const recentApps = useMemo(() => {
    const map = new Map(installedApps.map((a) => [a.id, a]));
    const ordered = prefs.recentAppIds
      .map((id) => map.get(id))
      .filter((a): a is LauncherApp => Boolean(a));
    return ordered.length > 0 ? ordered : installedApps.slice(0, 4);
  }, [installedApps, prefs.recentAppIds]);

  const featuredMedia = useMemo(
    () => mediaCatalog.filter((m) => m.featured),
    [mediaCatalog]
  );

  const sportChannels = useMemo(
    () => tvChannels.filter((ch) => ch.category === 'Esportes'),
    [tvChannels]
  );

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const activeWallpaperClass = useMemo(() => {
    const found = WALLPAPERS.find((w) => w.id === prefs.wallpaper);
    return found ? found.className : 'xp-wallpaper-obsidian-horizon';
  }, [prefs.wallpaper]);

  const handleNavigate = useCallback((section: NavSectionId, tab?: SettingsTabId) => {
    setActiveSection(section);
    if (tab) {
      setSettingsTab(tab);
    }
    setNotificationsOpen(false);
    setSelectedMedia(null);
    setLaunchedApp(null);
  }, []);

  const handleLaunchApp = useCallback((app: LauncherApp) => {
    setPrefs((prev) => ({
      ...prev,
      recentAppIds: [app.id, ...prev.recentAppIds.filter((id) => id !== app.id)].slice(0, 6),
    }));
    setLaunchedApp(app);
  }, []);

  const handleInstallApp = useCallback(
    (appId: string) => {
      const app = allApps.find((a) => a.id === appId);
      setPrefs((prev) => ({
        ...prev,
        installedAppIds: Array.from(new Set([...prev.installedAppIds, appId])),
        appOrderIds: Array.from(new Set([...prev.appOrderIds, appId])),
      }));
      if (app) {
        pushNotification({
          title: `${app.name} instalado`,
          message: `O aplicativo já está disponível na sua Biblioteca de Aplicativos.`,
          category: 'Aplicativos',
          actionLabel: 'Ver Apps',
          actionTarget: { section: 'apps' },
        });
      }
    },
    [allApps, pushNotification]
  );

  const handleUninstallApp = useCallback((appId: string) => {
    setPrefs((prev) => ({
      ...prev,
      installedAppIds: prev.installedAppIds.filter((id) => id !== appId),
      favoriteAppIds: prev.favoriteAppIds.filter((id) => id !== appId),
      recentAppIds: prev.recentAppIds.filter((id) => id !== appId),
      appOrderIds: prev.appOrderIds.filter((id) => id !== appId),
    }));
  }, []);

  const handleToggleFavoriteApp = useCallback((appId: string) => {
    setPrefs((prev) => {
      const exists = prev.favoriteAppIds.includes(appId);
      const nextFavs = exists
        ? prev.favoriteAppIds.filter((id) => id !== appId)
        : [...prev.favoriteAppIds, appId];
      return { ...prev, favoriteAppIds: nextFavs };
    });
  }, []);

  const handleMoveAppOrder = useCallback(
    (appId: string, direction: 'left' | 'right') => {
      setPrefs((prev) => {
        const currentInstalled = allApps
          .filter((a) => prev.installedAppIds.includes(a.id))
          .map((a) => a.id);
        const merged = [
          ...prev.appOrderIds.filter((id) => currentInstalled.includes(id)),
          ...currentInstalled.filter((id) => !prev.appOrderIds.includes(id)),
        ];
        const idx = merged.indexOf(appId);
        if (idx === -1) return prev;
        const targetIdx = direction === 'left' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= merged.length) return prev;
        const next = [...merged];
        [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
        return { ...prev, appOrderIds: next };
      });
    },
    [allApps]
  );

  const handleToggleWatchlist = useCallback((mediaId: string) => {
    setPrefs((prev) => {
      const exists = prev.watchlistIds.includes(mediaId);
      return {
        ...prev,
        watchlistIds: exists
          ? prev.watchlistIds.filter((id) => id !== mediaId)
          : [...prev.watchlistIds, mediaId],
      };
    });
  }, []);

  const handleToggleMatchReminder = useCallback(
    (match: FootballMatch) => {
      setPrefs((prev) => {
        const exists = prev.matchReminderIds.includes(match.id);
        if (!exists) {
          pushNotification({
            title: `Lembrete ativado: ${match.homeTeam} × ${match.awayTeam}`,
            message: `${match.competition} · ${match.dateLabel} às ${match.kickoffTime} no canal ${match.channel}.`,
            category: 'Esportes',
            actionLabel: 'Ver Agenda',
            actionTarget: { section: 'sports' },
          });
        }
        return {
          ...prev,
          matchReminderIds: exists
            ? prev.matchReminderIds.filter((id) => id !== match.id)
            : [...prev.matchReminderIds, match.id],
        };
      });
    },
    [pushNotification]
  );

  const handleWatchHero = useCallback((slide: HeroSlide) => {
    setPlaybackSession({
      title: slide.title,
      subtitle: slide.kicker,
      backdropUrl: slide.backdropUrl,
      isLive: slide.type === 'live-sport',
    });
  }, []);

  const handleMoreInfoHero = useCallback(
    (slide: HeroSlide) => {
      if (slide.type === 'live-sport') {
        setActiveSection('sports');
        return;
      }
      const match = mediaCatalog.find((m) => m.id === slide.mediaId);
      if (match) setSelectedMedia(match);
    },
    [mediaCatalog]
  );

  const handleWatchChannel = useCallback((ch: TvChannel) => {
    setPlaybackSession({
      title: `CH ${ch.number} · ${ch.name}`,
      subtitle: ch.currentProgram,
      backdropUrl: ch.previewImageUrl,
      isLive: true,
    });
  }, []);

  const handleWatchMatch = useCallback((match: FootballMatch) => {
    setPlaybackSession({
      title: `${match.homeTeam} × ${match.awayTeam}`,
      subtitle: `${match.competition} · ${match.channel}`,
      backdropUrl: MEDIA_ASSETS.heroCopa,
      isLive: match.status === 'live',
    });
  }, []);

  const handleSystemUpdated = useCallback(
    (newVersion: string) => {
      updatePrefs({ systemVersion: newVersion });
      pushNotification({
        title: `${newVersion} instalado com sucesso`,
        message: 'Sistema atualizado e preparado para futura migração de ROM Android 10.',
        category: 'Sistema',
        actionLabel: 'Dispositivo',
        actionTarget: { section: 'settings', settingsTab: 'device' },
      });
    },
    [updatePrefs, pushNotification]
  );

  const handleBack = useCallback(() => {
    if (playbackSession) {
      setPlaybackSession(null);
      return;
    }
    if (launchedApp) {
      setLaunchedApp(null);
      return;
    }
    if (selectedMedia) {
      setSelectedMedia(null);
      return;
    }
    if (notificationsOpen) {
      setNotificationsOpen(false);
      return;
    }
    if (activeSection !== 'home') {
      setActiveSection('home');
    }
  }, [playbackSession, launchedApp, selectedMedia, notificationsOpen, activeSection]);

  const scopeKey = `${activeSection}-${settingsTab}-${Boolean(selectedMedia)}-${Boolean(
    playbackSession
  )}-${Boolean(launchedApp)}-${notificationsOpen}`;

  useTvNavigation({
    onBack: handleBack,
    scopeKey,
  });

  const is720pMode = prefs.resolution === '720p';

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden flex flex-col ${activeWallpaperClass} text-[var(--xp-text)] select-none`}
    >
      {/* Floating Spatial Top Bar */}
      <TopBar
        activeSection={activeSection}
        onSelectSection={(sec) => handleNavigate(sec)}
        unreadNotificationsCount={unreadNotificationsCount}
        connectedWifiSsid={prefs.connectedWifiSsid}
        onOpenNotifications={() => setNotificationsOpen(true)}
        onOpenWifiSettings={() => handleNavigate('settings', 'network')}
      />

      {/* Main 16:9 Spatial Viewport Canvas */}
      <main
        ref={scrollContainerRef}
        className={`flex-1 overflow-y-auto tv-scroll-hidden ${
          is720pMode ? 'max-w-[1280px] w-full mx-auto' : 'w-full'
        }`}
      >
        {activeSection === 'home' && (
          <HomeScreen
            heroSlides={heroSlides}
            heroAutoRotate={prefs.heroAutoRotate}
            favoriteApps={favoriteApps}
            recentApps={recentApps}
            featuredMedia={featuredMedia}
            matches={footballMatches}
            matchReminderIds={prefs.matchReminderIds}
            onWatchHero={handleWatchHero}
            onMoreInfoHero={handleMoreInfoHero}
            onLaunchApp={handleLaunchApp}
            onSelectMedia={setSelectedMedia}
            onToggleMatchReminder={handleToggleMatchReminder}
            onWatchMatch={handleWatchMatch}
            onNavigate={handleNavigate}
            onOpenNotifications={() => setNotificationsOpen(true)}
          />
        )}

        {activeSection === 'tv' && (
          <LiveTvScreen
            channels={tvChannels}
            onWatchChannelFullscreen={handleWatchChannel}
          />
        )}

        {activeSection === 'movies' && (
          <CatalogScreen
            mode="movie"
            items={mediaCatalog}
            watchlistIds={prefs.watchlistIds}
            onSelectMedia={setSelectedMedia}
            onPlayMedia={(item) =>
              setPlaybackSession({
                title: item.title,
                subtitle: `${item.genre} · ${item.durationOrSeasons}`,
                backdropUrl: item.backdropUrl || item.posterUrl,
              })
            }
          />
        )}

        {activeSection === 'series' && (
          <CatalogScreen
            mode="series"
            items={mediaCatalog}
            watchlistIds={prefs.watchlistIds}
            onSelectMedia={setSelectedMedia}
            onPlayMedia={(item) =>
              setPlaybackSession({
                title: item.title,
                subtitle: item.episodes?.[0]
                  ? `T1 · Ep. 1 — ${item.episodes[0].title}`
                  : item.durationOrSeasons,
                backdropUrl: item.backdropUrl || item.posterUrl,
              })
            }
          />
        )}

        {activeSection === 'sports' && (
          <SportsScreen
            matches={footballMatches}
            sportChannels={sportChannels}
            matchReminderIds={prefs.matchReminderIds}
            onToggleReminder={handleToggleMatchReminder}
            onWatchMatch={handleWatchMatch}
            onWatchChannel={handleWatchChannel}
          />
        )}

        {activeSection === 'apps' && (
          <AppsScreen
            allApps={allApps}
            installedAppIds={prefs.installedAppIds}
            favoriteAppIds={prefs.favoriteAppIds}
            appOrderIds={prefs.appOrderIds}
            onLaunchApp={handleLaunchApp}
            onInstallApp={handleInstallApp}
            onUninstallApp={handleUninstallApp}
            onToggleFavorite={handleToggleFavoriteApp}
            onMoveAppOrder={handleMoveAppOrder}
          />
        )}

        {activeSection === 'settings' && (
          <SettingsScreen
            activeTab={settingsTab}
            onChangeTab={setSettingsTab}
            prefs={prefs}
            onUpdatePrefs={updatePrefs}
            installedApps={installedApps}
            onToggleFavorite={handleToggleFavoriteApp}
            onMoveAppOrder={handleMoveAppOrder}
            wifiNetworks={wifiNetworks}
            onSystemUpdated={handleSystemUpdated}
          />
        )}
      </main>

      {/* Subtle visionOS Floating Remote Control Hint Pill */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-3 left-1/2 -translate-x-1/2 z-20 xp-glass-floating rounded-full px-5 py-1.5 flex items-center gap-3.5 text-[11.5px] text-[var(--xp-text-secondary)]"
      >
        <span>Setas: Navegar</span>
        <span className="text-white/25">·</span>
        <span>Enter: Selecionar</span>
        <span className="text-white/25">·</span>
        <span>Esc: Voltar</span>
        <span className="text-white/25">·</span>
        <span className="font-mono tabular-nums text-[var(--xp-accent-bright)]">
          {prefs.resolution === '1080p' ? '1080p' : '720p'}
        </span>
      </div>

      {/* Spatial Overlays */}
      {selectedMedia && (
        <MediaDetailModal
          item={selectedMedia}
          inWatchlist={prefs.watchlistIds.includes(selectedMedia.id)}
          onToggleWatchlist={handleToggleWatchlist}
          onPlay={(title, subtitle, backdropUrl) => {
            setSelectedMedia(null);
            setPlaybackSession({ title, subtitle, backdropUrl });
          }}
          onClose={() => setSelectedMedia(null)}
        />
      )}

      {launchedApp && (
        <AppLaunchOverlay
          app={launchedApp}
          isFavorite={prefs.favoriteAppIds.includes(launchedApp.id)}
          onToggleFavorite={handleToggleFavoriteApp}
          onStartDemoStream={(app) => {
            setLaunchedApp(null);
            setPlaybackSession({
              title: app.name,
              subtitle: app.tagline,
              backdropUrl: MEDIA_ASSETS.heroHorizonte,
              isLive: app.category === 'Esportes' || app.category === 'TV & Notícias',
            });
          }}
          onClose={() => setLaunchedApp(null)}
        />
      )}

      {notificationsOpen && (
        <NotificationsOverlay
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onDismiss={(id) =>
            setNotifications((prev) => prev.filter((n) => n.id !== id))
          }
          onTriggerAction={(section, tab) => handleNavigate(section, tab)}
          onClose={() => setNotificationsOpen(false)}
        />
      )}

      {playbackSession && (
        <PlaybackOverlay
          session={playbackSession}
          onClose={() => setPlaybackSession(null)}
        />
      )}
    </div>
  );
}
