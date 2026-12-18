import {
  ALL_APPS,
  FOOTBALL_MATCHES,
  HERO_SLIDES,
  INITIAL_NOTIFICATIONS,
  MEDIA_CATALOG,
  TV_CHANNELS,
  WIFI_NETWORKS,
} from '../data/mockCatalog';
import {
  FootballMatch,
  HeroSlide,
  LauncherApp,
  LauncherNotification,
  LauncherPreferences,
  MediaItem,
  TvChannel,
  WifiNetwork,
} from '../types/launcher';

/**
 * Interface de provedor de dados para desacoplar o protótipo demonstrativo
 * da futura integração nativa com APIs REST, EPG XMLTV e Android PackageManager.
 */
export interface LauncherDataProvider {
  getHeroSlides(): HeroSlide[];
  getMediaCatalog(): MediaItem[];
  getTvChannels(): TvChannel[];
  getFootballMatches(): FootballMatch[];
  getAppCatalog(): LauncherApp[];
  getWifiNetworks(): WifiNetwork[];
  getInitialNotifications(): LauncherNotification[];
}

const PREFS_STORAGE_KEY = 'xplus_launcher_prefs_v1';
const NOTIFS_STORAGE_KEY = 'xplus_launcher_notifs_v1';

export const DEFAULT_PREFERENCES: LauncherPreferences = {
  theme: 'obsidian-blue',
  wallpaper: 'obsidian-horizon',
  favoriteAppIds: [
    'app-veloplay',
    'app-cinevault',
    'app-sportmax',
    'app-novastream',
    'app-pulsaudio',
    'app-orbitlive',
  ],
  appOrderIds: [
    'app-veloplay',
    'app-cinevault',
    'app-sportmax',
    'app-novastream',
    'app-pulsaudio',
    'app-orbitlive',
    'app-cloudtv',
  ],
  recentAppIds: ['app-cinevault', 'app-sportmax', 'app-veloplay', 'app-pulsaudio'],
  installedAppIds: ALL_APPS.filter((a) => a.installed).map((a) => a.id),
  watchlistIds: ['mov-horizonte-obsidiana', 'ser-protocolo-eclipse'],
  matchReminderIds: ['match-liga-sul'],
  heroAutoRotate: true,
  performanceMode: false,
  resolution: '1080p',
  hdmiCec: true,
  hdrToneMapping: true,
  connectedWifiSsid: 'Fibra_Casa_5G',
  systemVersion: 'X PLUS OS 2.4.1',
  cacheMb: 284,
};

export const demoLauncherProvider: LauncherDataProvider = {
  getHeroSlides: () => HERO_SLIDES,
  getMediaCatalog: () => MEDIA_CATALOG,
  getTvChannels: () => TV_CHANNELS,
  getFootballMatches: () => FOOTBALL_MATCHES,
  getAppCatalog: () => ALL_APPS,
  getWifiNetworks: () => WIFI_NETWORKS,
  getInitialNotifications: () => INITIAL_NOTIFICATIONS,
};

export function loadPreferences(): LauncherPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<LauncherPreferences>;
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: LauncherPreferences): void {
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function loadNotifications(): LauncherNotification[] {
  try {
    const raw = window.localStorage.getItem(NOTIFS_STORAGE_KEY);
    if (!raw) return INITIAL_NOTIFICATIONS;
    const parsed = JSON.parse(raw) as LauncherNotification[];
    return Array.isArray(parsed) ? parsed : INITIAL_NOTIFICATIONS;
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

export function saveNotifications(notifs: LauncherNotification[]): void {
  try {
    window.localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifs));
  } catch {
    // Ignore storage quota errors
  }
}
