import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Play, X } from 'lucide-react';
import { EpisodeItem, MediaItem } from '../types/launcher';

interface MediaDetailModalProps {
  item: MediaItem;
  inWatchlist: boolean;
  onToggleWatchlist: (mediaId: string) => void;
  onPlay: (title: string, subtitle: string, backdropUrl?: string) => void;
  onClose: () => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  item,
  inWatchlist,
  onToggleWatchlist,
  onPlay,
  onClose,
}) => {
  const seasons = useMemo(() => {
    if (!item.episodes || item.episodes.length === 0) return [];
    return Array.from(new Set(item.episodes.map((e) => e.season))).sort((a, b) => a - b);
  }, [item.episodes]);

  const [selectedSeason, setSelectedSeason] = useState<number>(seasons[0] || 1);

  const visibleEpisodes: EpisodeItem[] = useMemo(() => {
    if (!item.episodes) return [];
    return item.episodes.filter((ep) => ep.season === selectedSeason);
  }, [item.episodes, selectedSeason]);

  const [c1, c2] = item.artPalette;

  return (
    <div
      data-tv-scope="modal"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-md flex items-center justify-center p-6 xl:p-10"
    >
      <div className="w-full max-w-5xl max-h-[88vh] rounded-[30px] xp-glass-strong overflow-hidden flex flex-col">
        {/* Hero header */}
        <div
          className="relative h-[260px] xl:h-[300px] shrink-0 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
          }}
        >
          {(item.backdropUrl || item.posterUrl) && (
            <img
              src={item.backdropUrl || item.posterUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#070B14]/65 to-black/25" />

          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="detail-close"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="tv-focusable tv-focusable-btn xp-glass-floating absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-7 xl:p-9 flex flex-col gap-2">
            <p className="text-[13px] font-medium text-[var(--xp-accent-bright)]">
              {item.subtitle}
            </p>
            <h2 className="font-display text-3xl xl:text-4xl font-bold text-white leading-tight text-balance">
              {item.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-slate-200">
              <span>{item.year}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{item.genre}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{item.durationOrSeasons}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>{item.quality}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="font-mono">{item.rating}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-7 xl:p-9 overflow-y-auto tv-scroll-hidden space-y-6">
          <div data-tv-row="detail-actions" className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              data-tv-focusable="true"
              data-tv-autofocus="true"
              data-tv-id="detail-play"
              onClick={() =>
                onPlay(
                  item.title,
                  item.type === 'series' && visibleEpisodes[0]
                    ? `T${visibleEpisodes[0].season} · Ep. ${visibleEpisodes[0].number} — ${visibleEpisodes[0].title}`
                    : `${item.genre} · ${item.durationOrSeasons}`,
                  item.backdropUrl || item.posterUrl
                )
              }
              className="tv-focusable tv-focusable-btn xp-btn-primary px-7 py-3 rounded-full font-semibold text-[15px] text-white flex items-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{item.progress ? 'Continuar assistindo' : 'Assistir agora'}</span>
            </button>

            <button
              type="button"
              data-tv-focusable="true"
              data-tv-id="detail-watchlist"
              onClick={() => onToggleWatchlist(item.id)}
              className="tv-focusable tv-focusable-btn xp-glass-floating px-6 py-3 rounded-full font-medium text-[14px] text-white hover:bg-white/15 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              {inWatchlist ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                  <span>Na minha lista</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Adicionar à lista</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <p className="md:col-span-2 text-[15px] leading-relaxed text-slate-200">
              {item.synopsis}
            </p>
            <div className="space-y-2.5 text-[13px] border-t md:border-t-0 md:border-l border-white/12 pt-4 md:pt-0 md:pl-6">
              <div>
                <span className="text-[var(--xp-text-muted)]">Direção: </span>
                <span className="text-white">{item.director}</span>
              </div>
              <div>
                <span className="text-[var(--xp-text-muted)]">Elenco: </span>
                <span className="text-slate-200">{item.cast.join(', ')}</span>
              </div>
              <div>
                <span className="text-[var(--xp-text-muted)]">Áudio: </span>
                <span className="text-slate-200">Português (BR) · Original 5.1</span>
              </div>
            </div>
          </div>

          {/* Series Episodes */}
          {item.type === 'series' && seasons.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-white/12">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-white">Episódios</h3>
                <div
                  data-tv-row="detail-seasons"
                  className="xp-glass rounded-full p-1 flex items-center gap-1"
                >
                  {seasons.map((season) => (
                    <button
                      key={season}
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`detail-season-${season}`}
                      onClick={() => setSelectedSeason(season)}
                      className={`tv-focusable px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 ${
                        selectedSeason === season
                          ? 'xp-btn-primary text-white font-semibold'
                          : 'text-[var(--xp-text-secondary)] hover:text-white'
                      }`}
                    >
                      Temporada {season}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {visibleEpisodes.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    data-tv-focusable="true"
                    data-tv-id={`detail-ep-${ep.id}`}
                    onClick={() =>
                      onPlay(
                        item.title,
                        `T${ep.season} · Ep. ${ep.number} — ${ep.title}`,
                        item.backdropUrl || item.posterUrl
                      )
                    }
                    className="tv-focusable w-full text-left rounded-[18px] xp-glass p-4 flex items-center justify-between gap-4 hover:bg-[var(--xp-glass-hover)]"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center font-mono tabular-nums text-sm font-semibold text-[var(--xp-accent-bright)] shrink-0">
                        {String(ep.number).padStart(2, '0')}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-[15px] text-white truncate">
                          {ep.title}
                        </p>
                        <p className="text-[13px] text-[var(--xp-text-secondary)] truncate mt-0.5">
                          {ep.synopsis}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono tabular-nums text-[12px] text-[var(--xp-text-muted)]">
                        {ep.duration}
                      </span>
                      <Play className="w-4 h-4 text-[var(--xp-accent-bright)] fill-current" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
