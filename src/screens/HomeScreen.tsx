import React, { useEffect, useState } from 'react';
import {
  Bell,
  BellRing,
  ChevronRight,
  Cpu,
  DownloadCloud,
  Info,
  LayoutGrid,
  Palette,
  Play,
  SlidersHorizontal,
  Wifi,
} from 'lucide-react';
import { AppTile } from '../components/AppTile';
import { MediaPosterCard } from '../components/MediaPosterCard';
import {
  FootballMatch,
  HeroSlide,
  LauncherApp,
  MediaItem,
  NavSectionId,
  SettingsTabId,
} from '../types/launcher';

interface HomeScreenProps {
  heroSlides: HeroSlide[];
  heroAutoRotate: boolean;
  favoriteApps: LauncherApp[];
  recentApps: LauncherApp[];
  featuredMedia: MediaItem[];
  matches: FootballMatch[];
  matchReminderIds: string[];
  onWatchHero: (slide: HeroSlide) => void;
  onMoreInfoHero: (slide: HeroSlide) => void;
  onLaunchApp: (app: LauncherApp) => void;
  onSelectMedia: (item: MediaItem) => void;
  onToggleMatchReminder: (match: FootballMatch) => void;
  onWatchMatch: (match: FootballMatch) => void;
  onNavigate: (section: NavSectionId, settingsTab?: SettingsTabId) => void;
  onOpenNotifications: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  heroSlides,
  heroAutoRotate,
  favoriteApps,
  recentApps,
  featuredMedia,
  matches,
  matchReminderIds,
  onWatchHero,
  onMoreInfoHero,
  onLaunchApp,
  onSelectMedia,
  onToggleMatchReminder,
  onWatchMatch,
  onNavigate,
  onOpenNotifications,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlide = heroSlides[slideIndex] || heroSlides[0];

  useEffect(() => {
    if (!heroAutoRotate || paused || heroSlides.length <= 1) return;
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, [heroAutoRotate, paused, heroSlides.length]);

  const quickShortcuts: {
    id: string;
    label: string;
    description: string;
    icon: React.ReactNode;
    onClick: () => void;
  }[] = [
    {
      id: 'quick-themes',
      label: 'Temas e Papéis',
      description: 'Obsidian, Aurora e Titanium',
      icon: <Palette className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: () => onNavigate('settings', 'personalization'),
    },
    {
      id: 'quick-apps-order',
      label: 'Organizar Apps',
      description: 'Favoritos e ordem na tela',
      icon: <LayoutGrid className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: () => onNavigate('settings', 'apps-order'),
    },
    {
      id: 'quick-wifi',
      label: 'Rede Wi-Fi',
      description: 'Conexão e velocidade',
      icon: <Wifi className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: () => onNavigate('settings', 'network'),
    },
    {
      id: 'quick-device',
      label: 'Dispositivo',
      description: 'RK3229 · Mali-400 · 2 GB',
      icon: <Cpu className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: () => onNavigate('settings', 'device'),
    },
    {
      id: 'quick-update',
      label: 'Atualização',
      description: 'X PLUS OS e ROM Android',
      icon: <DownloadCloud className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: () => onNavigate('settings', 'update'),
    },
    {
      id: 'quick-notifs',
      label: 'Notificações',
      description: 'Alertas e lembretes',
      icon: <Bell className="w-5 h-5 text-[var(--xp-accent-bright)]" />,
      onClick: onOpenNotifications,
    },
  ];

  return (
    <div className="px-7 xl:px-11 pt-3 pb-16 space-y-9 xl:space-y-10">
      {/* 1. visionOS Spatial Cinema Hero Window */}
      <section
        aria-label="Destaque cinematográfico"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full h-[380px] xl:h-[465px] rounded-[30px] overflow-hidden border border-white/22 bg-[#060910]"
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.34), 0 34px 80px -24px rgba(0,0,0,0.86)',
        }}
      >
        <img
          key={activeSlide.id}
          src={activeSlide.backdropUrl}
          alt={activeSlide.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
        />

        {/* Cinema contrast scrims + subtle optical top sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04060B]/94 via-[#04060B]/62 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#04060B]/92 via-transparent to-[#04060B]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"
        />

        <div className="relative z-10 h-full flex flex-col justify-between p-8 xl:p-11">
          <div className="text-[13px] font-medium tracking-wide text-[var(--xp-accent-bright)]">
            {activeSlide.kicker}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            {/* Left Cinema Typography & Actions */}
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl xl:text-[48px] font-bold leading-[1.06] tracking-tight text-white text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
                {activeSlide.title}
              </h1>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] xl:text-[14.5px] text-slate-200 font-medium">
                {activeSlide.meta.map((part, idx) => (
                  <React.Fragment key={part}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                    )}
                    <span
                      className={
                        idx === 0 && activeSlide.type === 'live-sport'
                          ? 'text-[var(--xp-accent-bright)] font-semibold'
                          : ''
                      }
                    >
                      {part}
                    </span>
                  </React.Fragment>
                ))}
              </div>

              <p className="mt-3.5 text-[14.5px] xl:text-[15.5px] leading-relaxed text-slate-200/92 line-clamp-3 max-w-xl">
                {activeSlide.description}
              </p>

              <div data-tv-row="hero-actions" className="mt-6 flex items-center gap-3.5">
                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-autofocus="true"
                  data-tv-id="hero-watch-btn"
                  onClick={() => onWatchHero(activeSlide)}
                  className="tv-focusable tv-focusable-btn xp-btn-primary px-7 py-3.5 rounded-full font-semibold text-[15px] text-white flex items-center gap-2.5 whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{activeSlide.primaryCta}</span>
                </button>

                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id="hero-info-btn"
                  onClick={() => onMoreInfoHero(activeSlide)}
                  className="tv-focusable tv-focusable-btn xp-glass-floating px-6 py-3.5 rounded-full font-medium text-[15px] text-white hover:bg-white/15 flex items-center gap-2.5 whitespace-nowrap shrink-0"
                >
                  <Info className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                  <span>Mais informações</span>
                </button>
              </div>
            </div>

            {/* Right visionOS Glass Scene Switcher */}
            <div
              data-tv-row="hero-slides"
              className="xp-glass-floating rounded-[22px] p-2 flex items-center gap-2 self-start lg:self-end shrink-0"
            >
              {heroSlides.map((slide, idx) => {
                const isCurrent = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    data-tv-focusable="true"
                    data-tv-id={`hero-dot-${idx}`}
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Destaque ${idx + 1}: ${slide.title}`}
                    className={`tv-focusable relative w-[86px] xl:w-[104px] h-[52px] xl:h-[60px] rounded-[14px] overflow-hidden border transition-all shrink-0 ${
                      isCurrent
                        ? 'border-[var(--xp-focus-ring)] opacity-100'
                        : 'border-white/15 opacity-60 hover:opacity-95'
                    }`}
                  >
                    <img
                      src={slide.backdropUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-1 left-2 right-2 text-[10px] font-medium text-white truncate text-left">
                      {slide.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Favorite Apps Row */}
      <section aria-label="Aplicativos favoritos">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-lg xl:text-[21px] font-semibold text-white tracking-tight">
            Aplicativos favoritos
          </h2>
          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="home-manage-apps"
            onClick={() => onNavigate('apps')}
            className="tv-focusable tv-focusable-nav px-3.5 py-1.5 rounded-full xp-glass text-[13px] font-medium text-[var(--xp-text-secondary)] hover:text-white flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Ver biblioteca</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          data-tv-row="home-favorite-apps"
          className="flex items-center gap-4 overflow-x-auto tv-scroll-hidden py-2.5 px-1.5 -mx-1.5"
        >
          {favoriteApps.map((app) => (
            <AppTile
              key={app.id}
              app={app}
              tvId={`home-fav-${app.id}`}
              onLaunch={onLaunchApp}
            />
          ))}
        </div>
      </section>

      {/* 3. Recently Used Apps Row */}
      <section aria-label="Utilizados recentemente">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-lg xl:text-[21px] font-semibold text-white tracking-tight">
            Utilizados recentemente
          </h2>
          <span className="text-[12.5px] text-[var(--xp-text-muted)]">
            Acesso imediato aos últimos aplicativos abertos
          </span>
        </div>

        <div
          data-tv-row="home-recent-apps"
          className="flex items-center gap-4 overflow-x-auto tv-scroll-hidden py-2.5 px-1.5 -mx-1.5"
        >
          {recentApps.map((app, index) => (
            <AppTile
              key={app.id}
              app={app}
              compact
              tvId={`home-recent-${app.id}`}
              subtitleOverride={index === 0 ? 'Aberto por último' : 'Recente'}
              onLaunch={onLaunchApp}
            />
          ))}
        </div>
      </section>

      {/* 4. Featured Movies & Series Row */}
      <section aria-label="Filmes e séries em destaque">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-lg xl:text-[21px] font-semibold text-white tracking-tight">
            Filmes e séries em destaque
          </h2>
          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="home-see-catalog"
            onClick={() => onNavigate('movies')}
            className="tv-focusable tv-focusable-nav px-3.5 py-1.5 rounded-full xp-glass text-[13px] font-medium text-[var(--xp-text-secondary)] hover:text-white flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Explorar catálogo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          data-tv-row="home-featured-media"
          className="flex items-stretch gap-4 overflow-x-auto tv-scroll-hidden py-2.5 px-1.5 -mx-1.5"
        >
          {featuredMedia.map((item) => (
            <MediaPosterCard
              key={item.id}
              item={item}
              tvId={`home-media-${item.id}`}
              onSelect={onSelectMedia}
            />
          ))}
        </div>
      </section>

      {/* 5. Upcoming Football Matches Row */}
      <section aria-label="Próximos jogos de futebol">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-lg xl:text-[21px] font-semibold text-white tracking-tight">
            Próximos jogos de futebol
          </h2>
          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="home-see-agenda"
            onClick={() => onNavigate('sports')}
            className="tv-focusable tv-focusable-nav px-3.5 py-1.5 rounded-full xp-glass text-[13px] font-medium text-[var(--xp-text-secondary)] hover:text-white flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Agenda completa</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          data-tv-row="home-football-matches"
          className="flex items-stretch gap-4 overflow-x-auto tv-scroll-hidden py-2.5 px-1.5 -mx-1.5"
        >
          {matches.slice(0, 4).map((match) => {
            const isReminded = matchReminderIds.includes(match.id);
            const isLive = match.status === 'live';

            return (
              <button
                key={match.id}
                type="button"
                data-tv-focusable="true"
                data-tv-id={`home-match-${match.id}`}
                onClick={() =>
                  isLive ? onWatchMatch(match) : onToggleMatchReminder(match)
                }
                className="tv-focusable tv-focusable-card w-[316px] xl:w-[340px] shrink-0 text-left rounded-[22px] xp-glass p-5 flex flex-col justify-between gap-4 hover:bg-[var(--xp-glass-hover)]"
              >
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="text-[var(--xp-text-secondary)] truncate font-medium">
                    {match.competition}
                  </span>
                  <span
                    className={`font-mono tabular-nums font-semibold shrink-0 ${
                      isLive ? 'text-[var(--xp-accent-bright)]' : 'text-[var(--xp-text-muted)]'
                    }`}
                  >
                    {isLive
                      ? `AO VIVO · ${match.liveMinute}`
                      : `${match.dateLabel} · ${match.kickoffTime}`}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold text-white shrink-0 border border-white/20"
                        style={{ backgroundColor: match.homeColor }}
                      >
                        {match.homeShort}
                      </span>
                      <span className="font-medium text-[15px] text-white truncate">
                        {match.homeTeam}
                      </span>
                    </div>
                    {isLive && (
                      <span className="font-mono tabular-nums text-lg font-bold text-white">
                        {match.homeScore}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold text-white shrink-0 border border-white/20"
                        style={{ backgroundColor: match.awayColor }}
                      >
                        {match.awayShort}
                      </span>
                      <span className="font-medium text-[15px] text-white truncate">
                        {match.awayTeam}
                      </span>
                    </div>
                    {isLive && (
                      <span className="font-mono tabular-nums text-lg font-bold text-white">
                        {match.awayScore}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[12px]">
                  <span className="text-[var(--xp-text-secondary)] truncate">
                    {match.channel}
                  </span>
                  <span
                    className={`flex items-center gap-1.5 font-semibold shrink-0 ${
                      isLive || isReminded
                        ? 'text-[var(--xp-accent-bright)]'
                        : 'text-slate-300'
                    }`}
                  >
                    {isLive ? (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Assistir</span>
                      </>
                    ) : isReminded ? (
                      <>
                        <BellRing className="w-3.5 h-3.5" />
                        <span>Lembrete ativo</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5" />
                        <span>Lembrar jogo</span>
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Quick Settings Shortcuts Row */}
      <section aria-label="Atalhos rápidos de configurações">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-lg xl:text-[21px] font-semibold text-white tracking-tight flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[var(--xp-accent-bright)]" />
            <span>Atalhos rápidos de configurações</span>
          </h2>
        </div>

        <div
          data-tv-row="home-quick-settings"
          className="grid grid-cols-3 xl:grid-cols-6 gap-4 py-1.5"
        >
          {quickShortcuts.map((shortcut) => (
            <button
              key={shortcut.id}
              type="button"
              data-tv-focusable="true"
              data-tv-id={shortcut.id}
              onClick={shortcut.onClick}
              className="tv-focusable tv-focusable-tile rounded-[20px] xp-glass p-4 text-left flex flex-col gap-3 hover:bg-[var(--xp-glass-hover)]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                {shortcut.icon}
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[14px] text-white truncate">
                  {shortcut.label}
                </p>
                <p className="text-[12px] text-[var(--xp-text-secondary)] truncate mt-0.5">
                  {shortcut.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
