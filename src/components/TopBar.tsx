import React, { useEffect, useState } from 'react';
import { Bell, Wifi } from 'lucide-react';
import { NavSectionId } from '../types/launcher';
import { BrandLogo } from './BrandLogo';

interface TopBarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  unreadNotificationsCount: number;
  connectedWifiSsid: string;
  onOpenNotifications: () => void;
  onOpenWifiSettings: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Início' },
  { id: 'tv', label: 'TV' },
  { id: 'movies', label: 'Filmes' },
  { id: 'series', label: 'Séries' },
  { id: 'sports', label: 'Esportes' },
  { id: 'apps', label: 'Apps' },
  { id: 'settings', label: 'Ajustes' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onSelectSection,
  unreadNotificationsCount,
  connectedWifiSsid,
  onOpenNotifications,
  onOpenWifiSettings,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  const timeStr = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  return (
    <header
      data-tv-row="top-bar"
      className="w-full px-7 xl:px-11 pt-4 pb-2 flex items-center justify-between gap-4 shrink-0 z-30"
    >
      {/* Zone 1: Floating Spatial Brand Emblem */}
      <button
        type="button"
        data-tv-focusable="true"
        data-tv-id="brand-home"
        onClick={() => onSelectSection('home')}
        className="tv-focusable tv-focusable-nav xp-glass-floating rounded-full pl-2.5 pr-4 py-1.5"
        aria-label="X PLUS Início"
      >
        <BrandLogo compact />
      </button>

      {/* Zone 2: visionOS Floating Spatial Navigation Glass Capsule */}
      <nav
        aria-label="Menu principal"
        className="xp-glass-floating rounded-full p-1.5 flex items-center gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-tv-focusable="true"
              data-tv-id={`nav-${item.id}`}
              onClick={() => onSelectSection(item.id)}
              className={`tv-focusable tv-focusable-nav relative px-4 xl:px-5 py-2 rounded-full text-[13.5px] xl:text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'text-white font-semibold bg-white/16 shadow-[inset_0_1px_0_rgba(255,255,255,0.38)]'
                  : 'text-[var(--xp-text-secondary)] hover:text-white hover:bg-white/8'
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 bottom-1 w-5 h-[2px] rounded-full"
                  style={{ backgroundColor: 'var(--xp-accent-bright)' }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Floating Spatial System Utilities Capsule */}
      <div className="xp-glass-floating rounded-full px-2 py-1.5 flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          data-tv-focusable="true"
          data-tv-id="topbar-wifi"
          onClick={onOpenWifiSettings}
          title={`Conectado: ${connectedWifiSsid}`}
          aria-label={`Rede Wi-Fi conectada: ${connectedWifiSsid}`}
          className="tv-focusable tv-focusable-nav h-9 px-3 rounded-full flex items-center gap-2 text-[var(--xp-text-secondary)] hover:text-white whitespace-nowrap shrink-0"
        >
          <Wifi className="w-4 h-4 text-[var(--xp-accent-bright)]" />
          <span className="hidden xl:inline text-[12px] font-medium max-w-[105px] truncate">
            {connectedWifiSsid}
          </span>
        </button>

        <button
          type="button"
          data-tv-focusable="true"
          data-tv-id="topbar-notifications"
          onClick={onOpenNotifications}
          aria-label={`Central de notificações (${unreadNotificationsCount} não lidas)`}
          className="tv-focusable tv-focusable-nav relative h-9 px-3 rounded-full flex items-center gap-1.5 text-[var(--xp-text-secondary)] hover:text-white whitespace-nowrap shrink-0"
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationsCount > 0 && (
            <span className="font-mono tabular-nums text-[11px] font-semibold text-[var(--xp-accent-bright)] leading-none">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        <div className="h-5 w-px bg-white/15 mx-0.5" aria-hidden="true" />

        <div className="pr-3 pl-1 text-right select-none whitespace-nowrap shrink-0 leading-tight">
          <div className="font-mono tabular-nums text-[15px] xl:text-[16px] font-semibold text-white">
            {timeStr}
          </div>
          <div className="text-[10.5px] text-[var(--xp-text-secondary)] capitalize">
            {dateStr.replace(/\./g, '')}
          </div>
        </div>
      </div>
    </header>
  );
};
