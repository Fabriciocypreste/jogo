import React, { useMemo, useState } from 'react';
import { Bell, BellRing, Calendar, MapPin, Play, Trophy, Tv } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/mockCatalog';
import { FootballMatch, TvChannel } from '../types/launcher';

interface SportsScreenProps {
  matches: FootballMatch[];
  sportChannels: TvChannel[];
  matchReminderIds: string[];
  onToggleReminder: (match: FootballMatch) => void;
  onWatchMatch: (match: FootballMatch) => void;
  onWatchChannel: (channel: TvChannel) => void;
}

type SportsSubTab = 'highlights' | 'agenda' | 'channels';
type DayFilter = 'Todos' | 'Hoje' | 'Amanhã' | 'Esta Semana';

export const SportsScreen: React.FC<SportsScreenProps> = ({
  matches,
  sportChannels,
  matchReminderIds,
  onToggleReminder,
  onWatchMatch,
  onWatchChannel,
}) => {
  const [subTab, setSubTab] = useState<SportsSubTab>('highlights');
  const [dayFilter, setDayFilter] = useState<DayFilter>('Todos');

  const liveMatch = matches.find((m) => m.status === 'live') || matches[0];

  const filteredMatches = useMemo(() => {
    if (dayFilter === 'Todos') return matches;
    return matches.filter((m) => m.dateLabel === dayFilter);
  }, [matches, dayFilter]);

  return (
    <div className="px-7 xl:px-11 pt-3 pb-16 space-y-8">
      {/* Header + Floating Spatial Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight">
            Esportes e Agenda de Futebol
          </h1>
          <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
            Partidas ao vivo, programação semanal e canais esportivos em 60 fps
          </p>
        </div>

        <div data-tv-row="sports-tabs" className="xp-glass-floating rounded-full p-1.5 flex items-center gap-1">
          {(
            [
              { id: 'highlights', label: 'Destaques', icon: <Trophy className="w-4 h-4" /> },
              { id: 'agenda', label: 'Agenda de Futebol', icon: <Calendar className="w-4 h-4" /> },
              { id: 'channels', label: 'Canais Esportivos', icon: <Tv className="w-4 h-4" /> },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-tv-focusable="true"
              data-tv-id={`sports-tab-${tab.id}`}
              onClick={() => setSubTab(tab.id)}
              className={`tv-focusable px-4 py-2 rounded-full text-[13px] font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                subTab === tab.id
                  ? 'xp-btn-primary text-white font-semibold'
                  : 'text-[var(--xp-text-secondary)] hover:text-white hover:bg-white/8'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Match Spatial Stadium Window */}
      {subTab === 'highlights' && liveMatch && (
        <section
          className="relative rounded-[30px] overflow-hidden border border-white/22 min-h-[280px] xl:min-h-[320px] flex items-center bg-[#060B10]"
          style={{
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.32), 0 32px 72px -24px rgba(0,0,0,0.84)',
          }}
        >
          <img
            src={MEDIA_ASSETS.heroCopa}
            alt={`${liveMatch.homeTeam} contra ${liveMatch.awayTeam}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-72"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04070B]/95 via-[#04070B]/74 to-transparent" />

          <div className="relative z-10 p-8 xl:p-10 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="text-[13px] font-semibold text-[var(--xp-accent-bright)]">
                {liveMatch.competition} · {liveMatch.stage} · AO VIVO ({liveMatch.liveMinute})
              </div>

              <div className="flex flex-wrap items-center gap-4 xl:gap-5">
                <div className="flex items-center gap-3">
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center font-mono font-bold text-sm text-white border border-white/25"
                    style={{ backgroundColor: liveMatch.homeColor }}
                  >
                    {liveMatch.homeShort}
                  </span>
                  <span className="font-display text-xl xl:text-2xl font-bold text-white">
                    {liveMatch.homeTeam}
                  </span>
                </div>

                <div className="xp-glass-floating font-mono tabular-nums text-3xl xl:text-4xl font-bold text-white px-5 py-2 rounded-2xl">
                  {liveMatch.homeScore} × {liveMatch.awayScore}
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center font-mono font-bold text-sm text-white border border-white/25"
                    style={{ backgroundColor: liveMatch.awayColor }}
                  >
                    {liveMatch.awayShort}
                  </span>
                  <span className="font-display text-xl xl:text-2xl font-bold text-white">
                    {liveMatch.awayTeam}
                  </span>
                </div>
              </div>

              <p className="text-[13.5px] text-slate-200 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                <span>
                  {liveMatch.stadium} · Transmissão: {liveMatch.channel}
                </span>
              </p>

              <div data-tv-row="sports-hero-actions" className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-autofocus="true"
                  data-tv-id="sports-watch-live"
                  onClick={() => onWatchMatch(liveMatch)}
                  className="tv-focusable tv-focusable-btn xp-btn-primary px-7 py-3 rounded-full font-semibold text-[15px] text-white flex items-center gap-2.5 whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Assistir agora</span>
                </button>
                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id="sports-open-agenda"
                  onClick={() => setSubTab('agenda')}
                  className="tv-focusable tv-focusable-btn xp-glass-floating px-6 py-3 rounded-full font-medium text-[14px] text-white hover:bg-white/15 whitespace-nowrap shrink-0"
                >
                  Ver agenda completa
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Football Schedule */}
      {(subTab === 'highlights' || subTab === 'agenda') && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-lg xl:text-xl font-semibold text-white">
              {subTab === 'agenda' ? 'Agenda completa de futebol' : 'Próximas partidas'}
            </h2>

            <div data-tv-row="sports-day-filters" className="xp-glass rounded-full p-1 flex items-center gap-1">
              {(['Todos', 'Hoje', 'Amanhã', 'Esta Semana'] as DayFilter[]).map((day) => (
                <button
                  key={day}
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id={`sports-day-${day}`}
                  onClick={() => setDayFilter(day)}
                  className={`tv-focusable px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 ${
                    dayFilter === day
                      ? 'xp-btn-primary text-white font-semibold'
                      : 'text-[var(--xp-text-secondary)] hover:text-white'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMatches.map((match) => {
              const isLive = match.status === 'live';
              const isReminded = matchReminderIds.includes(match.id);

              return (
                <button
                  key={match.id}
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id={`sports-match-${match.id}`}
                  onClick={() => (isLive ? onWatchMatch(match) : onToggleReminder(match))}
                  className="tv-focusable tv-focusable-card text-left rounded-[22px] xp-glass p-5 flex flex-col justify-between gap-4 hover:bg-[var(--xp-glass-hover)]"
                >
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--xp-text-secondary)] font-medium">
                      {match.competition} · {match.stage}
                    </span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        isLive ? 'text-[var(--xp-accent-bright)]' : 'text-slate-300'
                      }`}
                    >
                      {isLive
                        ? `AO VIVO · ${match.liveMinute}`
                        : `${match.dateLabel} · ${match.kickoffTime}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-11 items-center gap-2 py-1">
                    <div className="col-span-5 flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold text-white shrink-0 border border-white/20"
                        style={{ backgroundColor: match.homeColor }}
                      >
                        {match.homeShort}
                      </span>
                      <span className="font-display font-semibold text-[15px] text-white truncate">
                        {match.homeTeam}
                      </span>
                    </div>

                    <div className="col-span-1 text-center font-mono tabular-nums font-bold text-base text-slate-300">
                      {isLive ? `${match.homeScore}-${match.awayScore}` : '×'}
                    </div>

                    <div className="col-span-5 flex items-center justify-end gap-2.5 min-w-0">
                      <span className="font-display font-semibold text-[15px] text-white truncate text-right">
                        {match.awayTeam}
                      </span>
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold text-white shrink-0 border border-white/20"
                        style={{ backgroundColor: match.awayColor }}
                      >
                        {match.awayShort}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[12px]">
                    <span className="text-[var(--xp-text-secondary)] truncate">
                      {match.stadium} · {match.channel}
                    </span>
                    <span
                      className={`flex items-center gap-1.5 font-semibold shrink-0 ml-3 ${
                        isLive || isReminded ? 'text-[var(--xp-accent-bright)]' : 'text-slate-300'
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
                          <span>Ativar lembrete</span>
                        </>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Sport Channels Sub-tab */}
      {subTab === 'channels' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sportChannels.map((ch) => (
            <button
              key={ch.id}
              type="button"
              data-tv-focusable="true"
              data-tv-id={`sport-ch-${ch.id}`}
              onClick={() => onWatchChannel(ch)}
              className="tv-focusable tv-focusable-card text-left rounded-[22px] xp-glass p-5 flex items-center justify-between gap-4 hover:bg-[var(--xp-glass-hover)]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-display text-lg font-bold text-white shrink-0 border border-white/20"
                  style={{ backgroundColor: ch.accentColor }}
                >
                  {ch.shortCode}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-white truncate">
                    CH {ch.number} · {ch.name}
                  </p>
                  <p className="text-[13px] text-[var(--xp-text-secondary)] truncate mt-0.5">
                    {ch.currentProgram}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--xp-accent-bright)] mt-1">
                    {ch.resolution} · {ch.startTime} – {ch.endTime}
                  </p>
                </div>
              </div>
              <Play className="w-5 h-5 text-[var(--xp-accent-bright)] fill-current shrink-0" />
            </button>
          ))}
        </section>
      )}
    </div>
  );
};
