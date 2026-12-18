import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  LayoutGrid,
  Play,
  SlidersHorizontal,
  Star,
  Store,
  Trash2,
} from 'lucide-react';
import { AppBrandGlyph } from '../components/AppTile';
import { LauncherApp } from '../types/launcher';

interface AppsScreenProps {
  allApps: LauncherApp[];
  installedAppIds: string[];
  favoriteAppIds: string[];
  appOrderIds: string[];
  onLaunchApp: (app: LauncherApp) => void;
  onInstallApp: (appId: string) => void;
  onUninstallApp: (appId: string) => void;
  onToggleFavorite: (appId: string) => void;
  onMoveAppOrder: (appId: string, direction: 'left' | 'right') => void;
}

type AppsSubTab = 'library' | 'store' | 'organize';

export const AppsScreen: React.FC<AppsScreenProps> = ({
  allApps,
  installedAppIds,
  favoriteAppIds,
  appOrderIds,
  onLaunchApp,
  onInstallApp,
  onUninstallApp,
  onToggleFavorite,
  onMoveAppOrder,
}) => {
  const [subTab, setSubTab] = useState<AppsSubTab>('library');
  const [installingId, setInstallingId] = useState<string | null>(null);
  const [storeCategory, setStoreCategory] = useState<string>('Todos');

  const installedApps = useMemo(() => {
    const installed = allApps.filter((a) => installedAppIds.includes(a.id));
    return installed.sort((a, b) => {
      const idxA = appOrderIds.indexOf(a.id);
      const idxB = appOrderIds.indexOf(b.id);
      const posA = idxA === -1 ? 999 : idxA;
      const posB = idxB === -1 ? 999 : idxB;
      return posA - posB;
    });
  }, [allApps, installedAppIds, appOrderIds]);

  const storeCategories = useMemo(() => {
    return ['Todos', ...Array.from(new Set(allApps.map((a) => a.category)))];
  }, [allApps]);

  const storeApps = useMemo(() => {
    if (storeCategory === 'Todos') return allApps;
    return allApps.filter((a) => a.category === storeCategory);
  }, [allApps, storeCategory]);

  const handleInstallClick = (appId: string) => {
    if (installingId) return;
    setInstallingId(appId);
    window.setTimeout(() => {
      onInstallApp(appId);
      setInstallingId(null);
    }, 900);
  };

  return (
    <div className="px-7 xl:px-11 pt-3 pb-16 space-y-8">
      {/* Header + Spatial Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight">
            {subTab === 'library'
              ? 'Biblioteca de aplicativos'
              : subTab === 'store'
                ? 'Loja de aplicativos X PLUS'
                : 'Organizar aplicativos e favoritos'}
          </h1>
          <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
            {installedApps.length} instalados · {favoriteAppIds.length} fixados nos favoritos da tela inicial
          </p>
        </div>

        <div data-tv-row="apps-tabs" className="xp-glass-floating rounded-full p-1.5 flex items-center gap-1">
          {(
            [
              { id: 'library', label: 'Meus Apps', icon: <LayoutGrid className="w-4 h-4" /> },
              { id: 'store', label: 'Loja X PLUS', icon: <Store className="w-4 h-4" /> },
              { id: 'organize', label: 'Organizar', icon: <SlidersHorizontal className="w-4 h-4" /> },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-tv-focusable="true"
              data-tv-id={`apps-tab-${tab.id}`}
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

      {/* TAB 1: Installed Library */}
      {subTab === 'library' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {installedApps.map((app, index) => {
            const [c1, c2] = app.brandColors;
            const isFav = favoriteAppIds.includes(app.id);

            return (
              <div
                key={app.id}
                className="rounded-[22px] xp-glass p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-[16px] flex items-center justify-center border border-white/25 shrink-0 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 20px -8px ${c1}88`,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
                    />
                    <AppBrandGlyph symbol={app.iconSymbol} className="w-7 h-7 text-white relative z-10" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-bold text-white truncate">
                        {app.name}
                      </h2>
                      <span className="font-mono tabular-nums text-[11px] text-[var(--xp-text-muted)] shrink-0">
                        {app.sizeMb} MB
                      </span>
                    </div>
                    <p className="text-[12px] text-[var(--xp-text-secondary)] mt-0.5">
                      {app.category} · v{app.version}
                    </p>
                    <p className="text-[13px] text-slate-300 mt-1.5 line-clamp-2">
                      {app.tagline}
                    </p>
                  </div>
                </div>

                <div
                  data-tv-row={`lib-app-${app.id}`}
                  className="flex items-center gap-2 pt-3 border-t border-white/10"
                >
                  <button
                    type="button"
                    data-tv-focusable="true"
                    data-tv-autofocus={index === 0 ? 'true' : undefined}
                    data-tv-id={`lib-open-${app.id}`}
                    onClick={() => onLaunchApp(app)}
                    className="tv-focusable tv-focusable-btn xp-btn-primary flex-1 py-2 px-3 rounded-full text-[13px] font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Abrir</span>
                  </button>

                  <button
                    type="button"
                    data-tv-focusable="true"
                    data-tv-id={`lib-fav-${app.id}`}
                    onClick={() => onToggleFavorite(app.id)}
                    aria-label={isFav ? `Remover ${app.name} dos favoritos` : `Favoritar ${app.name}`}
                    className={`tv-focusable tv-focusable-btn px-3.5 py-2 rounded-full text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      isFav
                        ? 'bg-[var(--xp-accent-soft)] text-[var(--xp-accent-bright)] border border-[var(--xp-border-strong)]'
                        : 'xp-glass text-[var(--xp-text-secondary)] hover:text-white'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    <span>{isFav ? 'Favorito' : 'Fixar'}</span>
                  </button>

                  {!app.systemApp && (
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`lib-del-${app.id}`}
                      onClick={() => onUninstallApp(app.id)}
                      aria-label={`Desinstalar ${app.name}`}
                      className="tv-focusable tv-focusable-btn p-2 rounded-full xp-glass text-[var(--xp-text-secondary)] hover:text-rose-400 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: App Store */}
      {subTab === 'store' && (
        <div className="space-y-5">
          <div
            data-tv-row="store-cats"
            className="xp-glass rounded-full p-1 inline-flex items-center gap-1 overflow-x-auto tv-scroll-hidden max-w-full"
          >
            {storeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                data-tv-focusable="true"
                data-tv-id={`store-cat-${cat}`}
                onClick={() => setStoreCategory(cat)}
                className={`tv-focusable px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 ${
                  storeCategory === cat
                    ? 'xp-btn-primary text-white font-semibold'
                    : 'text-[var(--xp-text-secondary)] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {storeApps.map((app) => {
              const [c1, c2] = app.brandColors;
              const isInstalled = installedAppIds.includes(app.id);
              const isInstalling = installingId === app.id;

              return (
                <div
                  key={app.id}
                  className="rounded-[22px] xp-glass p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-[16px] flex items-center justify-center border border-white/25 shrink-0 relative overflow-hidden"
                      style={{
                        background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"
                      />
                      <AppBrandGlyph symbol={app.iconSymbol} className="w-7 h-7 text-white relative z-10" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-lg font-bold text-white truncate">
                        {app.name}
                      </h2>
                      <p className="text-[12px] text-[var(--xp-text-secondary)] mt-0.5">
                        {app.developer} · {app.sizeMb} MB
                      </p>
                      <p className="text-[13px] text-slate-300 mt-1.5 line-clamp-2">
                        {app.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[12px] text-[var(--xp-text-muted)]">
                      Compatível · ARM 32-bit
                    </span>
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`store-action-${app.id}`}
                      onClick={() =>
                        isInstalled ? onLaunchApp(app) : handleInstallClick(app.id)
                      }
                      className={`tv-focusable tv-focusable-btn px-5 py-2 rounded-full text-[13px] font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 ${
                        isInstalled
                          ? 'xp-glass-floating text-white hover:bg-white/15'
                          : 'xp-btn-primary text-white'
                      }`}
                    >
                      {isInstalling ? (
                        <span>Instalando...</span>
                      ) : isInstalled ? (
                        <>
                          <Check className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                          <span>Abrir</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>Instalar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Organize Order & Favorites */}
      {subTab === 'organize' && (
        <div className="space-y-4">
          <p className="text-[14px] text-[var(--xp-text-secondary)]">
            Defina a ordem exata de exibição na tela inicial e quais aplicativos permanecem fixados nos favoritos.
          </p>

          <div className="space-y-2.5">
            {installedApps.map((app, index) => {
              const [c1, c2] = app.brandColors;
              const isFav = favoriteAppIds.includes(app.id);

              return (
                <div
                  key={app.id}
                  className="rounded-[20px] xp-glass px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono tabular-nums text-sm text-[var(--xp-text-muted)] w-6">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/20"
                      style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
                    >
                      <AppBrandGlyph symbol={app.iconSymbol} className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-[15px] text-white truncate">
                        {app.name}
                      </p>
                      <p className="text-[12px] text-[var(--xp-text-secondary)] truncate">
                        {app.category} · {isFav ? 'Exibido em Favoritos' : 'Somente na Biblioteca'}
                      </p>
                    </div>
                  </div>

                  <div data-tv-row={`org-app-${app.id}`} className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`org-up-${app.id}`}
                      disabled={index === 0}
                      onClick={() => onMoveAppOrder(app.id, 'left')}
                      className="tv-focusable tv-focusable-btn px-3.5 py-2 rounded-full xp-glass text-white disabled:opacity-35 flex items-center gap-1 text-[12px]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Subir</span>
                    </button>

                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`org-down-${app.id}`}
                      disabled={index === installedApps.length - 1}
                      onClick={() => onMoveAppOrder(app.id, 'right')}
                      className="tv-focusable tv-focusable-btn px-3.5 py-2 rounded-full xp-glass text-white disabled:opacity-35 flex items-center gap-1 text-[12px]"
                    >
                      <span>Descer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`org-fav-${app.id}`}
                      onClick={() => onToggleFavorite(app.id)}
                      className={`tv-focusable tv-focusable-btn px-4 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                        isFav
                          ? 'xp-btn-primary text-white'
                          : 'xp-glass text-[var(--xp-text-secondary)] hover:text-white'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                      <span>{isFav ? 'Favorito' : 'Fixar'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
