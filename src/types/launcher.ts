export type NavSectionId =
  | 'home'
  | 'tv'
  | 'movies'
  | 'series'
  | 'sports'
  | 'apps'
  | 'settings';

export type SettingsTabId =
  | 'personalization'
  | 'apps-order'
  | 'network'
  | 'display'
  | 'device'
  | 'update';

export type ThemeId = 'obsidian-blue' | 'emerald-aurora' | 'titanium-purple';

export type WallpaperId =
  | 'obsidian-horizon'
  | 'kinetic-beam'
  | 'orbital-night'
  | 'pure-graphite'
  | 'aurora-sweep'
  | 'cinema-stage';

export type ResolutionMode = '1080p' | '720p';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
}

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  description: string;
  className: string;
}

export interface HeroSlide {
  id: string;
  mediaId: string;
  type: 'movie' | 'series' | 'live-sport';
  kicker: string;
  title: string;
  description: string;
  meta: string[];
  backdropUrl: string;
  primaryCta: string;
}

export interface EpisodeItem {
  id: string;
  season: number;
  number: number;
  title: string;
  duration: string;
  synopsis: string;
  progress?: number;
}

export interface MediaItem {
  id: string;
  type: 'movie' | 'series';
  title: string;
  subtitle: string;
  synopsis: string;
  year: number;
  genre: string;
  rating: string;
  durationOrSeasons: string;
  quality: string;
  director: string;
  cast: string[];
  posterUrl?: string;
  backdropUrl?: string;
  artPalette: [string, string, string];
  artMotif: 'ring' | 'monolith' | 'wave' | 'grid' | 'horizon' | 'prism';
  featured?: boolean;
  progress?: number;
  episodes?: EpisodeItem[];
}

export interface TvChannel {
  id: string;
  number: string;
  name: string;
  shortCode: string;
  category: 'Abertos' | 'Esportes' | 'Cinema' | 'Notícias' | 'Documentários' | 'Infantil';
  currentProgram: string;
  nextProgram: string;
  startTime: string;
  endTime: string;
  progressPercent: number;
  resolution: string;
  accentColor: string;
  previewImageUrl?: string;
}

export interface FootballMatch {
  id: string;
  competition: string;
  stage: string;
  homeTeam: string;
  homeShort: string;
  homeColor: string;
  awayTeam: string;
  awayShort: string;
  awayColor: string;
  dateLabel: 'Hoje' | 'Amanhã' | 'Esta Semana';
  kickoffTime: string;
  stadium: string;
  channel: string;
  status: 'live' | 'upcoming';
  liveMinute?: string;
  homeScore?: number;
  awayScore?: number;
}

export interface LauncherApp {
  id: string;
  name: string;
  tagline: string;
  category: 'Streaming' | 'Esportes' | 'Música' | 'TV & Notícias' | 'Família' | 'Utilitários';
  sizeMb: number;
  version: string;
  developer: string;
  brandColors: [string, string];
  iconSymbol:
    | 'play'
    | 'film'
    | 'trophy'
    | 'sparkles'
    | 'music'
    | 'radio'
    | 'globe'
    | 'gamepad'
    | 'smile'
    | 'cloud'
    | 'activity'
    | 'tv';
  installed: boolean;
  systemApp?: boolean;
}

export interface LauncherNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'Sistema' | 'Esportes' | 'Aplicativos' | 'Rede';
  read: boolean;
  actionLabel?: string;
  actionTarget?: {
    section: NavSectionId;
    settingsTab?: SettingsTabId;
  };
}

export interface WifiNetwork {
  ssid: string;
  band: '5 GHz' | '2.4 GHz';
  signal: 1 | 2 | 3 | 4;
  secured: boolean;
  speedMbps: number;
  ipAddress: string;
}

export interface LauncherPreferences {
  theme: ThemeId;
  wallpaper: WallpaperId;
  favoriteAppIds: string[];
  appOrderIds: string[];
  recentAppIds: string[];
  installedAppIds: string[];
  watchlistIds: string[];
  matchReminderIds: string[];
  heroAutoRotate: boolean;
  performanceMode: boolean;
  resolution: ResolutionMode;
  hdmiCec: boolean;
  hdrToneMapping: boolean;
  connectedWifiSsid: string;
  systemVersion: string;
  cacheMb: number;
}
