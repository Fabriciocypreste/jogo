import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { MediaItem } from '../types/launcher';

interface MediaPosterCardProps {
  item: MediaItem;
  onSelect: (item: MediaItem) => void;
  tvId?: string;
  size?: 'carousel' | 'grid';
}

const EditorialPosterArt: React.FC<{ item: MediaItem }> = ({ item }) => {
  const [c1, c2, c3] = item.artPalette;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4"
      style={{
        background: `radial-gradient(circle at 75% 20%, ${c2} 0%, ${c1} 62%, #05070C 100%)`,
      }}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        viewBox="0 0 240 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {item.artMotif === 'ring' && (
          <>
            <circle cx="150" cy="110" r="68" stroke={c3} strokeWidth="1.5" fill="none" />
            <circle cx="150" cy="110" r="46" stroke={c3} strokeWidth="0.8" fill="none" opacity="0.6" />
            <line x1="0" y1="220" x2="240" y2="220" stroke={c3} strokeWidth="0.7" opacity="0.4" />
          </>
        )}
        {item.artMotif === 'monolith' && (
          <>
            <rect x="86" y="44" width="68" height="175" stroke={c3} strokeWidth="1.4" fill="none" />
            <line x1="120" y1="20" x2="120" y2="240" stroke={c3} strokeWidth="0.7" opacity="0.5" />
          </>
        )}
        {item.artMotif === 'wave' && (
          <>
            <path d="M-10 155 Q60 110 120 155 T250 155" stroke={c3} strokeWidth="1.5" fill="none" />
            <path d="M-10 185 Q60 140 120 185 T250 185" stroke={c3} strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M-10 215 Q60 170 120 215 T250 215" stroke={c3} strokeWidth="0.7" fill="none" opacity="0.4" />
          </>
        )}
        {item.artMotif === 'grid' && (
          <>
            <line x1="60" y1="0" x2="60" y2="320" stroke={c3} strokeWidth="0.6" opacity="0.35" />
            <line x1="120" y1="0" x2="120" y2="320" stroke={c3} strokeWidth="0.6" opacity="0.35" />
            <line x1="180" y1="0" x2="180" y2="320" stroke={c3} strokeWidth="0.6" opacity="0.35" />
            <line x1="0" y1="120" x2="240" y2="120" stroke={c3} strokeWidth="0.6" opacity="0.35" />
            <circle cx="120" cy="120" r="32" stroke={c3} strokeWidth="1.4" fill="none" />
          </>
        )}
        {item.artMotif === 'horizon' && (
          <>
            <circle cx="120" cy="138" r="52" stroke={c3} strokeWidth="1.4" fill="none" />
            <line x1="16" y1="158" x2="224" y2="158" stroke={c3} strokeWidth="1.2" />
            <line x1="42" y1="176" x2="198" y2="176" stroke={c3} strokeWidth="0.7" opacity="0.5" />
          </>
        )}
        {item.artMotif === 'prism' && (
          <>
            <polygon points="120,42 192,188 48,188" stroke={c3} strokeWidth="1.5" fill="none" />
            <polygon points="120,76 168,174 72,174" stroke={c3} strokeWidth="0.8" fill="none" opacity="0.55" />
          </>
        )}
      </svg>

      <div className="relative z-10 text-[11px] font-medium tracking-wide text-white/80">
        {item.subtitle}
      </div>

      <div className="relative z-10 mt-auto">
        <div className="h-[2px] w-8 mb-2.5 rounded-full" style={{ backgroundColor: c3 }} />
        <p className="font-display text-lg font-bold leading-tight text-white text-balance">
          {item.title}
        </p>
        <p className="mt-1.5 text-[11px] text-white/75">
          {item.genre} · {item.year}
        </p>
      </div>
    </div>
  );
};

export const MediaPosterCard: React.FC<MediaPosterCardProps> = ({
  item,
  onSelect,
  tvId,
  size = 'carousel',
}) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = item.posterUrl || item.backdropUrl;
  const hasPhoto = Boolean(imageSrc) && !imgError;

  return (
    <button
      type="button"
      data-tv-focusable="true"
      data-tv-id={tvId || `media-${item.id}`}
      onClick={() => onSelect(item)}
      className={`tv-focusable tv-focusable-card group text-left rounded-[22px] overflow-hidden shrink-0 xp-glass flex flex-col ${
        size === 'carousel' ? 'w-[190px] xl:w-[210px]' : 'w-full'
      }`}
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#080D16]">
        {hasPhoto ? (
          <>
            <img
              src={imageSrc}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/18 to-transparent" />
            {/* Subtle top glass sheen */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/15 to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="font-display text-[15px] font-bold leading-snug text-white truncate">
                {item.title}
              </p>
              <p className="mt-0.5 text-[11.5px] text-slate-300 truncate">
                {item.genre} · {item.year}
              </p>
            </div>
          </>
        ) : (
          <EditorialPosterArt item={item} />
        )}

        {/* Glass Play Orb on focus/hover */}
        <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full xp-glass-floating flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
          <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
        </div>

        {/* Watch progress bar */}
        {typeof item.progress === 'number' && item.progress > 0 && (
          <div className="absolute inset-x-3 bottom-0 h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${item.progress}%`,
                backgroundColor: 'var(--xp-accent-bright)',
              }}
            />
          </div>
        )}
      </div>

      <div className="px-4 py-2.5 flex items-center justify-between text-[11.5px] text-[var(--xp-text-secondary)] border-t border-white/10">
        <span className="truncate">{item.durationOrSeasons}</span>
        <span className="font-mono tabular-nums text-[var(--xp-text-muted)] shrink-0 ml-2">
          {item.rating}
        </span>
      </div>
    </button>
  );
};
