import React from 'react';
import { ArrowLeft, Play, Star } from 'lucide-react';
import { LauncherApp } from '../types/launcher';
import { AppBrandGlyph } from './AppTile';

interface AppLaunchOverlayProps {
  app: LauncherApp;
  isFavorite: boolean;
  onToggleFavorite: (appId: string) => void;
  onStartDemoStream: (app: LauncherApp) => void;
  onClose: () => void;
}

export const AppLaunchOverlay: React.FC<AppLaunchOverlayProps> = ({
  app,
  isFavorite,
  onToggleFavorite,
  onStartDemoStream,
  onClose,
}) => {
  const [fromColor, toColor] = app.brandColors;

  return (
    <div
      data-tv-scope="modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Aplicativo ${app.name}`}
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-md flex items-center justify-center p-8"
    >
      <div className="w-full max-w-2xl rounded-[30px] xp-glass-strong p-8 xl:p-10 space-y-7">
        <div className="flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-[20px] flex items-center justify-center border border-white/25 shrink-0 relative overflow-hidden"
            style={{
              background: `linear-gradient(145deg, ${fromColor} 0%, ${toColor} 100%)`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.42), 0 12px 26px -8px ${fromColor}AA`,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
            />
            <AppBrandGlyph symbol={app.iconSymbol} className="w-8 h-8 text-white relative z-10" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-bold text-white leading-tight">
              {app.name}
            </h2>
            <p className="text-[14px] text-[var(--xp-text-secondary)] mt-1">
              {app.developer} · Versão {app.version} · {app.sizeMb} MB
            </p>
          </div>
        </div>

        <p className="text-[15px] leading-relaxed text-slate-200">
          {app.tagline}. Aplicativo pronto para execução em tela cheia na interface espacial do X PLUS.
        </p>

        <div data-tv-row="app-launch-actions" className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            data-tv-focusable="true"
            data-tv-autofocus="true"
            data-tv-id="app-launch-demo"
            onClick={() => onStartDemoStream(app)}
            className="tv-focusable tv-focusable-btn xp-btn-primary px-6 py-3 rounded-full font-semibold text-[15px] text-white flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Abrir transmissão demonstrativa</span>
          </button>

          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="app-launch-fav"
            onClick={() => onToggleFavorite(app.id)}
            className="tv-focusable tv-focusable-btn xp-glass-floating px-5 py-3 rounded-full font-medium text-[14px] text-white hover:bg-white/15 flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Star
              className={`w-4 h-4 ${
                isFavorite ? 'text-[var(--xp-accent-bright)] fill-current' : ''
              }`}
            />
            <span>{isFavorite ? 'Nos favoritos' : 'Fixar nos favoritos'}</span>
          </button>

          <button
            type="button"
            data-tv-focusable="true"
            data-tv-id="app-launch-close"
            onClick={onClose}
            className="tv-focusable tv-focusable-btn xp-glass px-5 py-3 rounded-full font-medium text-[14px] text-[var(--xp-text-secondary)] hover:text-white flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
