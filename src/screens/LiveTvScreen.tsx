import React, { useMemo, useState } from 'react';
import { Maximize2, Play, Radio, Volume2 } from 'lucide-react';
import { TvChannel } from '../types/launcher';

interface LiveTvScreenProps {
  channels: TvChannel[];
  onWatchChannelFullscreen: (channel: TvChannel) => void;
}

const CATEGORIES: ('Todos' | TvChannel['category'])[] = [
  'Todos',
  'Abertos',
  'Esportes',
  'Cinema',
  'Notícias',
  'Documentários',
  'Infantil',
];

export const LiveTvScreen: React.FC<LiveTvScreenProps> = ({
  channels,
  onWatchChannelFullscreen,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | TvChannel['category']>('Todos');
  const [activeChannelId, setActiveChannelId] = useState<string>(channels[2]?.id || channels[0]?.id);

  const filteredChannels = useMemo(() => {
    if (selectedCategory === 'Todos') return channels;
    return channels.filter((ch) => ch.category === selectedCategory);
  }, [channels, selectedCategory]);

  const activeChannel =
    channels.find((c) => c.id === activeChannelId) || filteredChannels[0] || channels[0];

  return (
    <div className="px-7 xl:px-11 pt-3 pb-14 h-full flex flex-col gap-5">
      {/* Header + Spatial Category Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight">
            TV ao vivo
          </h1>
          <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
            Guia espacial de canais · Pressione Enter para sintonizar ou expandir
          </p>
        </div>

        <div
          data-tv-row="tv-categories"
          className="xp-glass-floating rounded-full p-1.5 flex items-center gap-1 overflow-x-auto tv-scroll-hidden"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                data-tv-focusable="true"
                data-tv-id={`tv-cat-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`tv-focusable px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'xp-btn-primary text-white font-semibold'
                    : 'text-[var(--xp-text-secondary)] hover:text-white hover:bg-white/8'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Left Broadcast Window + Right Glass Channel Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Live Preview Stage */}
        <div className="lg:col-span-7 flex flex-col">
          <div
            className="relative flex-1 min-h-[320px] rounded-[28px] overflow-hidden border border-white/22 bg-[#050810]"
            style={{
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.32), 0 30px 68px -22px rgba(0,0,0,0.82)',
            }}
          >
            {activeChannel.previewImageUrl ? (
              <img
                src={activeChannel.previewImageUrl}
                alt={activeChannel.currentProgram}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${activeChannel.accentColor}44, #070B12 72%)`,
                }}
              >
                <div className="text-center space-y-3 px-6">
                  <div
                    className="w-20 h-20 rounded-[22px] mx-auto flex items-center justify-center font-display text-3xl font-bold text-white border border-white/25"
                    style={{ backgroundColor: activeChannel.accentColor }}
                  >
                    {activeChannel.shortCode}
                  </div>
                  <p className="font-display text-xl font-semibold text-white">
                    {activeChannel.name}
                  </p>
                  <p className="text-sm text-slate-300">{activeChannel.currentProgram}</p>
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/28 to-black/30" />

            {/* Top Floating Channel HUD */}
            <div className="relative z-10 p-6 flex items-center justify-between gap-3">
              <div className="xp-glass-floating rounded-full pl-2 pr-4 py-1.5 flex items-center gap-2.5">
                <span
                  className="px-2.5 py-1 rounded-full font-mono tabular-nums text-xs font-bold text-white"
                  style={{ backgroundColor: activeChannel.accentColor }}
                >
                  CH {activeChannel.number}
                </span>
                <span className="font-display text-sm font-semibold text-white">
                  {activeChannel.name}
                </span>
              </div>
              <div className="xp-glass-floating rounded-full px-3.5 py-1.5 flex items-center gap-2 font-mono tabular-nums text-xs text-slate-100">
                <Radio className="w-3.5 h-3.5 text-[var(--xp-accent-bright)]" />
                <span>AO VIVO · {activeChannel.resolution}</span>
              </div>
            </div>

            {/* Bottom Floating Broadcast Info */}
            <div className="absolute inset-x-0 bottom-0 p-6 xl:p-7 space-y-4">
              <div>
                <p className="text-[12.5px] font-medium text-[var(--xp-accent-bright)]">
                  No ar agora · {activeChannel.startTime} – {activeChannel.endTime}
                </p>
                <h2 className="font-display text-2xl xl:text-3xl font-bold text-white mt-1 leading-tight">
                  {activeChannel.currentProgram}
                </h2>
                <p className="text-[13px] text-slate-300 mt-1.5">
                  A seguir: {activeChannel.nextProgram}
                </p>
              </div>

              <div className="w-full h-1.5 rounded-full bg-white/18 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${activeChannel.progressPercent}%`,
                    backgroundColor: 'var(--xp-accent-bright)',
                  }}
                />
              </div>

              <div data-tv-row="tv-preview-actions" className="flex items-center justify-between gap-4 pt-1">
                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-autofocus="true"
                  data-tv-id="tv-fullscreen-btn"
                  onClick={() => onWatchChannelFullscreen(activeChannel)}
                  className="tv-focusable tv-focusable-btn xp-btn-primary px-6 py-2.5 rounded-full font-semibold text-[14px] text-white flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Assistir em tela cheia</span>
                </button>

                <div className="flex items-center gap-2 text-[12px] text-slate-200">
                  <Volume2 className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                  <span>Estéreo · Português (BR)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Glass Channel Guide Window */}
        <div className="lg:col-span-5 flex flex-col min-h-0 rounded-[28px] xp-glass-floating overflow-hidden">
          <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between text-[12.5px] text-[var(--xp-text-secondary)]">
            <span className="font-display font-semibold text-white text-[15px]">Guia de canais</span>
            <span className="font-mono tabular-nums">{filteredChannels.length} canais</span>
          </div>

          <div className="flex-1 overflow-y-auto tv-scroll-hidden p-3.5 space-y-2.5">
            {filteredChannels.map((ch) => {
              const isSelected = ch.id === activeChannel.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id={`tv-ch-${ch.id}`}
                  onClick={() => {
                    if (isSelected) {
                      onWatchChannelFullscreen(ch);
                    } else {
                      setActiveChannelId(ch.id);
                    }
                  }}
                  className={`tv-focusable w-full text-left rounded-[18px] p-3.5 flex items-center gap-3.5 border transition-colors ${
                    isSelected
                      ? 'bg-white/14 border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                      : 'bg-white/[0.04] border-white/8 hover:bg-white/10'
                  }`}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0 border border-white/20"
                    style={{ backgroundColor: ch.accentColor }}
                  >
                    {ch.shortCode}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display font-semibold text-[14px] text-white truncate">
                        <span className="font-mono tabular-nums text-[var(--xp-accent-bright)] mr-2">
                          {ch.number}
                        </span>
                        {ch.name}
                      </p>
                      <span className="font-mono tabular-nums text-[11px] text-[var(--xp-text-muted)] shrink-0">
                        {ch.resolution}
                      </span>
                    </div>
                    <p className="text-[12px] text-[var(--xp-text-secondary)] truncate mt-0.5">
                      {ch.currentProgram}
                    </p>
                    <div className="mt-2 h-1 rounded-full bg-white/12 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${ch.progressPercent}%`,
                          backgroundColor: isSelected ? 'var(--xp-accent-bright)' : 'rgba(255,255,255,0.45)',
                        }}
                      />
                    </div>
                  </div>

                  {isSelected && (
                    <Play className="w-4 h-4 text-[var(--xp-accent-bright)] fill-current shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
