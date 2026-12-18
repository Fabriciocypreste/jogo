import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';

export interface PlaybackSession {
  title: string;
  subtitle: string;
  backdropUrl?: string;
  isLive?: boolean;
}

interface PlaybackOverlayProps {
  session: PlaybackSession;
  onClose: () => void;
}

export const PlaybackOverlay: React.FC<PlaybackOverlayProps> = ({ session, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(session.isLive ? 3840 : 1245);
  const totalSec = session.isLive ? 5400 : 7680;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => (prev < totalSec ? prev + 1 : prev));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSec]);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  };

  const progressPct = Math.min(100, (elapsedSec / totalSec) * 100);

  return (
    <div
      data-tv-scope="modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Reproduzindo ${session.title}`}
      className="fixed inset-0 z-50 bg-[#020408] flex flex-col justify-between p-7 xl:p-10"
    >
      {/* Video Frame */}
      <div className="absolute inset-0 overflow-hidden">
        {session.backdropUrl ? (
          <img
            src={session.backdropUrl}
            alt={session.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
        ) : (
          <div className="w-full h-full xp-wallpaper-cinema-stage" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/72 via-transparent to-black/88" />
      </div>

      {/* Top Floating Spatial Header */}
      <div
        data-tv-row="player-top"
        className="relative z-10 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="player-back"
            onClick={onClose}
            className="tv-focusable tv-focusable-btn xp-glass-floating px-4 py-2.5 rounded-full text-white flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>
          <div>
            <h2 className="font-display text-2xl font-bold text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              {session.title}
            </h2>
            <p className="text-[13px] text-slate-200 mt-0.5">{session.subtitle}</p>
          </div>
        </div>

        <div className="xp-glass-floating rounded-full px-4 py-2 font-mono tabular-nums text-[12px] text-slate-200 whitespace-nowrap shrink-0">
          {session.isLive ? 'AO VIVO · 1080p 60fps' : '1080p HDR · 5.1'}
        </div>
      </div>

      {/* Subtitle Line */}
      {subtitlesOn && (
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center pointer-events-none">
          <p className="inline-block xp-glass-strong px-5 py-2 rounded-2xl text-[17px] text-white font-medium">
            {session.isLive
              ? '“Bola trabalhada no meio-campo com precisão sob forte marcação.”'
              : '“O sinal retornou na mesma frequência. Preparem a telemetria.”'}
          </p>
        </div>
      )}

      {/* visionOS Floating Cinema Transport Dock */}
      <div className="relative z-10 mx-auto w-full max-w-4xl xp-glass-floating rounded-[28px] p-5 xl:p-6 space-y-4">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="w-full h-1.5 rounded-full bg-white/18 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${progressPct}%`,
                backgroundColor: 'var(--xp-accent-bright)',
              }}
            />
          </div>
          <div className="flex items-center justify-between font-mono tabular-nums text-[12px] text-slate-200">
            <span>{session.isLive ? 'AO VIVO' : formatTime(elapsedSec)}</span>
            <span>{formatTime(totalSec)}</span>
          </div>
        </div>

        {/* Controls */}
        <div data-tv-row="player-controls" className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {!session.isLive && (
              <button
                type="button"
                data-tv-focusable="true"
                data-tv-id="player-rew"
                onClick={() => setElapsedSec((s) => Math.max(0, s - 15))}
                className="tv-focusable tv-focusable-btn xp-glass px-4 py-2.5 rounded-full text-white flex items-center gap-2 text-sm whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>-15s</span>
              </button>
            )}

            <button
              type="button"
              data-tv-focusable="true"
              data-tv-autofocus="true"
              data-tv-id="player-toggle"
              onClick={() => setIsPlaying((p) => !p)}
              className="tv-focusable tv-focusable-btn xp-btn-primary px-6 py-2.5 rounded-full font-semibold text-white flex items-center gap-2.5 text-sm whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isPlaying ? 'Pausar' : 'Continuar'}</span>
            </button>

            {!session.isLive && (
              <button
                type="button"
                data-tv-focusable="true"
                data-tv-id="player-fwd"
                onClick={() => setElapsedSec((s) => Math.min(totalSec, s + 15))}
                className="tv-focusable tv-focusable-btn xp-glass px-4 py-2.5 rounded-full text-white flex items-center gap-2 text-sm whitespace-nowrap shrink-0"
              >
                <RotateCw className="w-4 h-4" />
                <span>+15s</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              data-tv-focusable="true"
              data-tv-id="player-subtitles"
              onClick={() => setSubtitlesOn((v) => !v)}
              className="tv-focusable tv-focusable-btn xp-glass px-4 py-2.5 rounded-full text-white flex items-center gap-2 text-sm whitespace-nowrap shrink-0"
            >
              <Subtitles className="w-4 h-4 text-[var(--xp-accent-bright)]" />
              <span>Legendas: {subtitlesOn ? 'PT-BR' : 'Off'}</span>
            </button>

            <button
              type="button"
              data-tv-focusable="true"
              data-tv-id="player-mute"
              onClick={() => setMuted((m) => !m)}
              className="tv-focusable tv-focusable-btn xp-glass px-4 py-2.5 rounded-full text-white flex items-center gap-2 text-sm whitespace-nowrap shrink-0"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{muted ? 'Mudo' : 'Áudio 5.1'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
