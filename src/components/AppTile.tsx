import React from 'react';
import {
  Activity,
  Cloud,
  Film,
  Gamepad2,
  Globe,
  Music,
  Play,
  Radio,
  Smile,
  Sparkles,
  Trophy,
  Tv,
} from 'lucide-react';
import { LauncherApp } from '../types/launcher';

interface AppTileProps {
  app: LauncherApp;
  onLaunch: (app: LauncherApp) => void;
  tvId?: string;
  compact?: boolean;
  subtitleOverride?: string;
}

export const AppBrandGlyph: React.FC<{ symbol: LauncherApp['iconSymbol']; className?: string }> = ({
  symbol,
  className = 'w-6 h-6 text-white',
}) => {
  switch (symbol) {
    case 'play':
      return <Play className={`${className} fill-white`} />;
    case 'film':
      return <Film className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'radio':
      return <Radio className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'gamepad':
      return <Gamepad2 className={className} />;
    case 'smile':
      return <Smile className={className} />;
    case 'cloud':
      return <Cloud className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'tv':
    default:
      return <Tv className={className} />;
  }
};

export const AppTile: React.FC<AppTileProps> = ({
  app,
  onLaunch,
  tvId,
  compact = false,
  subtitleOverride,
}) => {
  const [fromColor, toColor] = app.brandColors;

  return (
    <button
      type="button"
      data-tv-focusable="true"
      data-tv-id={tvId || `app-${app.id}`}
      onClick={() => onLaunch(app)}
      className={`tv-focusable tv-focusable-tile shrink-0 text-left rounded-[20px] xp-glass overflow-hidden flex items-center gap-3.5 hover:bg-[var(--xp-glass-hover)] ${
        compact ? 'w-[220px] px-3.5 py-3' : 'w-[244px] px-4 py-3.5'
      }`}
    >
      {/* visionOS layered glossy squircle/orb icon */}
      <div
        className={`rounded-[14px] flex items-center justify-center shrink-0 relative overflow-hidden border border-white/25 ${
          compact ? 'w-11 h-11' : 'w-12 h-12'
        }`}
        style={{
          background: `linear-gradient(145deg, ${fromColor} 0%, ${toColor} 100%)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.42), 0 8px 18px -6px ${fromColor}99`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent pointer-events-none"
        />
        <AppBrandGlyph
          symbol={app.iconSymbol}
          className={compact ? 'w-5 h-5 text-white relative z-10' : 'w-6 h-6 text-white relative z-10'}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display font-semibold text-[15px] text-white truncate">
          {app.name}
        </p>
        <p className="text-[12px] text-[var(--xp-text-secondary)] truncate mt-0.5">
          {subtitleOverride || app.category}
        </p>
      </div>
    </button>
  );
};
