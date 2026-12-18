import React, { useMemo, useState } from 'react';
import { Bookmark, Play } from 'lucide-react';
import { MediaPosterCard } from '../components/MediaPosterCard';
import { MediaItem } from '../types/launcher';

interface CatalogScreenProps {
  mode: 'movie' | 'series';
  items: MediaItem[];
  watchlistIds: string[];
  onSelectMedia: (item: MediaItem) => void;
  onPlayMedia: (item: MediaItem) => void;
}

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  mode,
  items,
  watchlistIds,
  onSelectMedia,
  onPlayMedia,
}) => {
  const modeItems = useMemo(() => items.filter((item) => item.type === mode), [items, mode]);

  const genres = useMemo(() => {
    const unique = Array.from(new Set(modeItems.map((i) => i.genre)));
    return ['Todos', 'Minha Lista', ...unique];
  }, [modeItems]);

  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');

  const filteredItems = useMemo(() => {
    if (selectedGenre === 'Todos') return modeItems;
    if (selectedGenre === 'Minha Lista') {
      return modeItems.filter((item) => watchlistIds.includes(item.id));
    }
    return modeItems.filter((item) => item.genre === selectedGenre);
  }, [modeItems, selectedGenre, watchlistIds]);

  const spotlight = filteredItems[0] || modeItems[0];

  return (
    <div className="px-7 xl:px-11 pt-3 pb-16 space-y-8">
      {/* Header + Floating Genre Capsule */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight">
            {mode === 'movie' ? 'Catálogo de filmes' : 'Catálogo de séries'}
          </h1>
          <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
            {filteredItems.length}{' '}
            {mode === 'movie'
              ? filteredItems.length === 1
                ? 'filme disponível'
                : 'filmes disponíveis'
              : filteredItems.length === 1
                ? 'série disponível'
                : 'séries disponíveis'}
          </p>
        </div>

        <div
          data-tv-row={`catalog-${mode}-genres`}
          className="xp-glass-floating rounded-full p-1.5 flex items-center gap-1 overflow-x-auto tv-scroll-hidden"
        >
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                data-tv-focusable="true"
                data-tv-id={`cat-${mode}-${genre}`}
                onClick={() => setSelectedGenre(genre)}
                className={`tv-focusable px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'xp-btn-primary text-white font-semibold'
                    : 'text-[var(--xp-text-secondary)] hover:text-white hover:bg-white/8'
                }`}
              >
                {genre === 'Minha Lista' && <Bookmark className="w-3.5 h-3.5" />}
                <span>{genre}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spatial Spotlight Window */}
      {spotlight && (
        <section
          className="relative rounded-[28px] overflow-hidden border border-white/22 bg-[#060A12] min-h-[230px] xl:min-h-[260px] flex items-center"
          style={{
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.3), 0 28px 66px -22px rgba(0,0,0,0.82)',
          }}
        >
          {(spotlight.backdropUrl || spotlight.posterUrl) && (
            <img
              src={spotlight.backdropUrl || spotlight.posterUrl}
              alt={spotlight.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060B]/95 via-[#04060B]/80 to-transparent" />

          <div className="relative z-10 p-8 xl:p-9 max-w-2xl space-y-3">
            <p className="text-[12.5px] font-medium text-[var(--xp-accent-bright)]">
              Destaque em {mode === 'movie' ? 'Filmes' : 'Séries'} · {spotlight.genre} ·{' '}
              {spotlight.year}
            </p>
            <h2 className="font-display text-2xl xl:text-4xl font-bold text-white leading-tight text-balance">
              {spotlight.title}
            </h2>
            <p className="text-[14.5px] text-slate-200/90 line-clamp-2">{spotlight.synopsis}</p>
            <div data-tv-row={`catalog-${mode}-spotlight`} className="flex items-center gap-3 pt-1.5">
              <button
                type="button"
                data-tv-focusable="true"
                data-tv-autofocus="true"
                data-tv-id={`catalog-${mode}-play`}
                onClick={() => onPlayMedia(spotlight)}
                className="tv-focusable tv-focusable-btn xp-btn-primary px-6 py-2.5 rounded-full font-semibold text-[14px] text-white flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Assistir agora</span>
              </button>
              <button
                type="button"
                data-tv-focusable="true"
                data-tv-id={`catalog-${mode}-details`}
                onClick={() => onSelectMedia(spotlight)}
                className="tv-focusable tv-focusable-btn xp-glass-floating px-6 py-2.5 rounded-full font-medium text-[14px] text-white hover:bg-white/15 whitespace-nowrap shrink-0"
              >
                Detalhes e {mode === 'series' ? 'episódios' : 'elenco'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Poster Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-[24px] xp-glass p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">
            Nenhum título nesta seleção
          </p>
          <p className="text-[13px] text-[var(--xp-text-secondary)] mt-1">
            Adicione títulos à sua lista nos detalhes ou escolha outro gênero acima.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5">
          {filteredItems.map((item) => (
            <MediaPosterCard
              key={item.id}
              item={item}
              size="grid"
              tvId={`grid-${mode}-${item.id}`}
              onSelect={onSelectMedia}
            />
          ))}
        </div>
      )}
    </div>
  );
};
