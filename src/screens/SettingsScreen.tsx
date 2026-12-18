import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Cpu,
  DownloadCloud,
  HardDrive,
  LayoutGrid,
  Monitor,
  Palette,
  RefreshCw,
  ShieldCheck,
  Star,
  Wifi,
} from 'lucide-react';
import { AppBrandGlyph } from '../components/AppTile';
import { DEVICE_HARDWARE_SPECS, THEMES, WALLPAPERS } from '../data/mockCatalog';
import {
  LauncherApp,
  LauncherPreferences,
  SettingsTabId,
  WifiNetwork,
} from '../types/launcher';

interface SettingsScreenProps {
  activeTab: SettingsTabId;
  onChangeTab: (tab: SettingsTabId) => void;
  prefs: LauncherPreferences;
  onUpdatePrefs: (patch: Partial<LauncherPreferences>) => void;
  installedApps: LauncherApp[];
  onToggleFavorite: (appId: string) => void;
  onMoveAppOrder: (appId: string, direction: 'left' | 'right') => void;
  wifiNetworks: WifiNetwork[];
  onSystemUpdated: (newVersion: string) => void;
}

const SETTINGS_MENU: {
  id: SettingsTabId;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'personalization',
    label: 'Temas e Papéis de Parede',
    subtitle: 'Identidade visual e ambiente',
    icon: <Palette className="w-5 h-5" />,
  },
  {
    id: 'apps-order',
    label: 'Ordem e Favoritos',
    subtitle: 'Aplicativos da tela inicial',
    icon: <LayoutGrid className="w-5 h-5" />,
  },
  {
    id: 'network',
    label: 'Rede e Wi-Fi',
    subtitle: 'Conexão sem fio e IP',
    icon: <Wifi className="w-5 h-5" />,
  },
  {
    id: 'display',
    label: 'Tela e Desempenho',
    subtitle: 'Resolução e perfil Mali-400',
    icon: <Monitor className="w-5 h-5" />,
  },
  {
    id: 'device',
    label: 'Informações do Dispositivo',
    subtitle: 'Hardware RK3229 e armazenamento',
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    id: 'update',
    label: 'Atualização do Sistema',
    subtitle: 'X PLUS OS e ROM Android',
    icon: <DownloadCloud className="w-5 h-5" />,
  },
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  activeTab,
  onChangeTab,
  prefs,
  onUpdatePrefs,
  installedApps,
  onToggleFavorite,
  onMoveAppOrder,
  wifiNetworks,
  onSystemUpdated,
}) => {
  const [updateState, setUpdateState] = useState<'idle' | 'checking' | 'available' | 'downloading' | 'installed'>(
    prefs.systemVersion === 'X PLUS OS 2.5.0' ? 'installed' : 'available'
  );
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [cacheCleanedFeedback, setCacheCleanedFeedback] = useState(false);

  const usedAppsGb = useMemo(() => {
    const totalMb = installedApps.reduce((sum, app) => sum + app.sizeMb, 0);
    return Number((totalMb / 1024).toFixed(2));
  }, [installedApps]);

  const totalUsedGb = Number(
    (DEVICE_HARDWARE_SPECS.storageSystemGb + usedAppsGb + prefs.cacheMb / 1024).toFixed(2)
  );
  const freeStorageGb = Math.max(0, Number((DEVICE_HARDWARE_SPECS.storageTotalGb - totalUsedGb).toFixed(2)));
  const storagePercent = Math.min(100, Math.round((totalUsedGb / DEVICE_HARDWARE_SPECS.storageTotalGb) * 100));

  const ramPercent = Math.round(
    (DEVICE_HARDWARE_SPECS.ramUsedMb / DEVICE_HARDWARE_SPECS.ramTotalMb) * 100
  );

  const handleCheckUpdate = () => {
    setUpdateState('checking');
    window.setTimeout(() => {
      setUpdateState(prefs.systemVersion === 'X PLUS OS 2.5.0' ? 'installed' : 'available');
    }, 900);
  };

  const handleInstallUpdate = () => {
    setUpdateState('downloading');
    setDownloadProgress(12);
    let current = 12;
    const interval = window.setInterval(() => {
      current += 22;
      if (current >= 100) {
        window.clearInterval(interval);
        setDownloadProgress(100);
        setUpdateState('installed');
        onSystemUpdated('X PLUS OS 2.5.0');
      } else {
        setDownloadProgress(current);
      }
    }, 320);
  };

  const handleClearCache = () => {
    onUpdatePrefs({ cacheMb: 18 });
    setCacheCleanedFeedback(true);
    window.setTimeout(() => setCacheCleanedFeedback(false), 2600);
  };

  return (
    <div className="px-7 xl:px-11 pt-3 pb-14 h-full flex flex-col gap-5">
      <div className="shrink-0">
        <h1 className="font-display text-2xl xl:text-3xl font-bold text-white tracking-tight">
          Configurações do sistema
        </h1>
        <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
          Personalização espacial visionOS, conectividade, hardware RK3229 e atualizações X PLUS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Left Spatial Glass Sidebar */}
        <aside className="lg:col-span-4 rounded-[26px] xp-glass-floating p-3 space-y-1.5 overflow-y-auto tv-scroll-hidden">
          {SETTINGS_MENU.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-tv-focusable="true"
                data-tv-autofocus={isActive ? 'true' : undefined}
                data-tv-id={`settings-menu-${item.id}`}
                onClick={() => onChangeTab(item.id)}
                className={`tv-focusable w-full text-left rounded-[18px] p-3.5 flex items-center gap-3.5 border transition-colors ${
                  isActive
                    ? 'bg-white/15 border-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                    : 'bg-transparent border-transparent text-[var(--xp-text-secondary)] hover:text-white hover:bg-white/8'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'xp-btn-primary text-white'
                      : 'bg-white/10 text-[var(--xp-accent-bright)]'
                  }`}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-[14.5px] text-white truncate">
                    {item.label}
                  </p>
                  <p className="text-[12px] text-[var(--xp-text-secondary)] truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right Detail Glass Window */}
        <section className="lg:col-span-8 rounded-[28px] xp-glass-floating p-6 xl:p-8 overflow-y-auto tv-scroll-hidden space-y-7">
          {/* 1. PERSONALIZATION: THEMES & WALLPAPERS */}
          {activeTab === 'personalization' && (
            <>
              <div className="space-y-3.5">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">Tema visual</h2>
                  <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                    Escolha a atmosfera cromática e o reflexo dos painéis de vidro X PLUS
                  </p>
                </div>

                <div data-tv-row="settings-themes" className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {THEMES.map((theme) => {
                    const selected = prefs.theme === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        data-tv-focusable="true"
                        data-tv-id={`theme-${theme.id}`}
                        onClick={() => onUpdatePrefs({ theme: theme.id })}
                        className={`tv-focusable tv-focusable-card text-left rounded-[20px] p-4 border flex flex-col gap-3.5 ${
                          selected
                            ? 'bg-white/14 border-[var(--xp-focus-ring)]'
                            : 'bg-white/[0.04] border-white/12 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {theme.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-5 h-5 rounded-full border border-white/30"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          {selected && <Check className="w-4 h-4 text-[var(--xp-accent-bright)]" />}
                        </div>

                        <div>
                          <p className="font-display font-semibold text-[15px] text-white">
                            {theme.name}
                          </p>
                          <p className="text-[12px] text-[var(--xp-text-secondary)] mt-1 leading-snug">
                            {theme.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3.5 pt-5 border-t border-white/12">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">Papel de parede ambiente</h2>
                  <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                    Atmosferas luminosas que realçam a translucidez dos painéis visionOS
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
                  {WALLPAPERS.map((wp) => {
                    const selected = prefs.wallpaper === wp.id;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        data-tv-focusable="true"
                        data-tv-id={`wp-${wp.id}`}
                        onClick={() => onUpdatePrefs({ wallpaper: wp.id })}
                        className={`tv-focusable tv-focusable-card text-left rounded-[18px] overflow-hidden border ${
                          selected ? 'border-[var(--xp-focus-ring)]' : 'border-white/12'
                        }`}
                      >
                        <div className={`h-20 w-full ${wp.className} relative`}>
                          {selected && (
                            <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full xp-btn-primary flex items-center justify-center text-white">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <div className="p-3 bg-white/[0.04] border-t border-white/10">
                          <p className="font-display font-semibold text-[13px] text-white truncate">
                            {wp.name}
                          </p>
                          <p className="text-[11px] text-[var(--xp-text-secondary)] line-clamp-1 mt-0.5">
                            {wp.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-white/12 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-[15px] text-white">
                    Rotação automática do banner inicial
                  </p>
                  <p className="text-[12px] text-[var(--xp-text-secondary)]">
                    Alterna automaticamente os destaques cinematográficos a cada 8 segundos
                  </p>
                </div>
                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id="toggle-hero-rotate"
                  onClick={() => onUpdatePrefs({ heroAutoRotate: !prefs.heroAutoRotate })}
                  className={`tv-focusable tv-focusable-btn px-5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 ${
                    prefs.heroAutoRotate
                      ? 'xp-btn-primary text-white'
                      : 'xp-glass text-[var(--xp-text-secondary)]'
                  }`}
                >
                  {prefs.heroAutoRotate ? 'Ativada' : 'Desativada'}
                </button>
              </div>
            </>
          )}

          {/* 2. APPS ORDER & FAVORITES */}
          {activeTab === 'apps-order' && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Ordem dos aplicativos e favoritos
                </h2>
                <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                  Reorganize os aplicativos instalados e escolha quais aparecem no topo da tela inicial
                </p>
              </div>

              <div className="space-y-2.5">
                {installedApps.map((app, index) => {
                  const [c1, c2] = app.brandColors;
                  const isFav = prefs.favoriteAppIds.includes(app.id);
                  return (
                    <div
                      key={app.id}
                      className="rounded-[18px] bg-white/[0.04] border border-white/12 px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="font-mono tabular-nums text-xs text-[var(--xp-text-muted)] w-5">
                          {index + 1}
                        </span>
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/20"
                          style={{ background: `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)` }}
                        >
                          <AppBrandGlyph symbol={app.iconSymbol} className="w-5 h-5 text-white" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-[14px] text-white truncate">
                            {app.name}
                          </p>
                          <p className="text-[12px] text-[var(--xp-text-secondary)] truncate">
                            {isFav ? 'Nos favoritos da tela inicial' : 'Biblioteca geral'}
                          </p>
                        </div>
                      </div>

                      <div data-tv-row={`set-app-${app.id}`} className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          data-tv-focusable="true"
                          data-tv-id={`set-up-${app.id}`}
                          disabled={index === 0}
                          onClick={() => onMoveAppOrder(app.id, 'left')}
                          aria-label={`Mover ${app.name} para cima`}
                          className="tv-focusable tv-focusable-btn p-2 rounded-full xp-glass text-white disabled:opacity-30"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          data-tv-focusable="true"
                          data-tv-id={`set-down-${app.id}`}
                          disabled={index === installedApps.length - 1}
                          onClick={() => onMoveAppOrder(app.id, 'right')}
                          aria-label={`Mover ${app.name} para baixo`}
                          className="tv-focusable tv-focusable-btn p-2 rounded-full xp-glass text-white disabled:opacity-30"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          data-tv-focusable="true"
                          data-tv-id={`set-fav-${app.id}`}
                          onClick={() => onToggleFavorite(app.id)}
                          className={`tv-focusable tv-focusable-btn px-3.5 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap ${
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

          {/* 3. NETWORK & WI-FI */}
          {activeTab === 'network' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-white">Rede e Wi-Fi</h2>
                <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                  Conectado em {prefs.connectedWifiSsid} · DHCP automático ativo
                </p>
              </div>

              <div className="space-y-2.5">
                {wifiNetworks.map((net) => {
                  const connected = net.ssid === prefs.connectedWifiSsid;
                  return (
                    <button
                      key={net.ssid}
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`wifi-${net.ssid}`}
                      onClick={() => onUpdatePrefs({ connectedWifiSsid: net.ssid })}
                      className={`tv-focusable w-full text-left rounded-[18px] p-4 border flex items-center justify-between gap-4 ${
                        connected
                          ? 'bg-white/14 border-[var(--xp-focus-ring)]'
                          : 'bg-white/[0.04] border-white/12 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <Wifi
                          className={`w-5 h-5 ${
                            connected ? 'text-[var(--xp-accent-bright)]' : 'text-slate-400'
                          }`}
                        />
                        <div>
                          <p className="font-display font-semibold text-[15px] text-white">
                            {net.ssid}
                          </p>
                          <p className="text-[12px] text-[var(--xp-text-secondary)] mt-0.5 font-mono tabular-nums">
                            {net.band} · {net.speedMbps} Mbps · IP {net.ipAddress}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[13px] font-semibold ${
                          connected ? 'text-[var(--xp-accent-bright)]' : 'text-[var(--xp-text-muted)]'
                        }`}
                      >
                        {connected ? 'Conectado' : 'Conectar'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. DISPLAY & PERFORMANCE */}
          {activeTab === 'display' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-white">Tela e Desempenho</h2>
                <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                  Alternância entre vidro visionOS completo e perfil sem blur otimizado para Mali-400 MP
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[14px] font-medium text-white">Resolução de saída HDMI</p>
                <div data-tv-row="settings-res" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {(
                    [
                      { id: '1080p', title: '1920 × 1080 · 60 Hz', desc: 'Full HD nativo (recomendado)' },
                      { id: '720p', title: '1280 × 720 · 60 Hz', desc: 'HD leve para TVs antigas e máxima fluidez' },
                    ] as const
                  ).map((opt) => {
                    const active = prefs.resolution === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-tv-focusable="true"
                        data-tv-id={`res-${opt.id}`}
                        onClick={() => onUpdatePrefs({ resolution: opt.id })}
                        className={`tv-focusable text-left rounded-[18px] p-4 border ${
                          active
                            ? 'bg-white/14 border-[var(--xp-focus-ring)]'
                            : 'bg-white/[0.04] border-white/12'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono tabular-nums font-semibold text-white">
                            {opt.title}
                          </span>
                          {active && <Check className="w-4 h-4 text-[var(--xp-accent-bright)]" />}
                        </div>
                        <p className="text-[12px] text-[var(--xp-text-secondary)] mt-1">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/12">
                {[
                  {
                    id: 'perf-mode',
                    label: 'Modo Desempenho Mali-400 MP (Desativar Blur)',
                    desc: 'Substitui o desfoque óptico do visionOS por vidro sólido leve para manter 60 fps em 2 GB RAM',
                    value: prefs.performanceMode,
                    toggle: () => onUpdatePrefs({ performanceMode: !prefs.performanceMode }),
                  },
                  {
                    id: 'hdmi-cec',
                    label: 'Controle HDMI-CEC',
                    desc: 'Permite controlar o X PLUS utilizando o controle remoto original da televisão',
                    value: prefs.hdmiCec,
                    toggle: () => onUpdatePrefs({ hdmiCec: !prefs.hdmiCec }),
                  },
                  {
                    id: 'hdr-tone',
                    label: 'Mapeamento de Contraste Cinematográfico',
                    desc: 'Preserva detalhes em cenas escuras em painéis LED e OLED',
                    value: prefs.hdrToneMapping,
                    toggle: () => onUpdatePrefs({ hdrToneMapping: !prefs.hdrToneMapping }),
                  },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="rounded-[18px] bg-white/[0.04] border border-white/12 p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-semibold text-[14px] text-white">
                        {row.label}
                      </p>
                      <p className="text-[12px] text-[var(--xp-text-secondary)] mt-0.5">
                        {row.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`toggle-${row.id}`}
                      onClick={row.toggle}
                      className={`tv-focusable tv-focusable-btn px-5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 ${
                        row.value
                          ? 'xp-btn-primary text-white'
                          : 'xp-glass text-[var(--xp-text-secondary)]'
                      }`}
                    >
                      {row.value ? 'Ativado' : 'Desativado'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. DEVICE INFORMATION (RK3229 / MALI-400 / 2GB / 16GB) */}
          {activeTab === 'device' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Informações do dispositivo
                </h2>
                <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                  Perfil de referência de hardware Android TV para a plataforma X PLUS
                </p>
              </div>

              {/* RAM & Storage Bars */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-[20px] bg-white/[0.04] border border-white/12 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-white flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                      Memória RAM
                    </span>
                    <span className="font-mono tabular-nums text-[12px] text-slate-300">
                      {DEVICE_HARDWARE_SPECS.ramUsedMb} MB / 2048 MB
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${ramPercent}%`,
                        backgroundColor: 'var(--xp-accent-bright)',
                      }}
                    />
                  </div>
                  <p className="text-[12px] text-[var(--xp-text-secondary)]">
                    2 GB DDR3 · {100 - ramPercent}% livre para reprodução de mídia
                  </p>
                </div>

                <div className="rounded-[20px] bg-white/[0.04] border border-white/12 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-white flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-[var(--xp-accent-bright)]" />
                      Armazenamento interno
                    </span>
                    <span className="font-mono tabular-nums text-[12px] text-slate-300">
                      {totalUsedGb} GB / {DEVICE_HARDWARE_SPECS.storageTotalGb} GB
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${storagePercent}%`,
                        backgroundColor: 'var(--xp-accent)',
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--xp-text-secondary)]">
                      {freeStorageGb} GB livres · Cache: {prefs.cacheMb} MB
                    </span>
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id="device-clear-cache"
                      onClick={handleClearCache}
                      className="tv-focusable px-3 py-1 rounded-full bg-[var(--xp-accent-soft)] text-[var(--xp-accent-bright)] font-semibold whitespace-nowrap shrink-0"
                    >
                      {cacheCleanedFeedback ? 'Cache limpo' : 'Limpar cache'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Spec Table */}
              <div className="rounded-[20px] bg-white/[0.04] border border-white/12 divide-y divide-white/10">
                {[
                  ['Modelo', DEVICE_HARDWARE_SPECS.modelName],
                  ['Processador (SoC)', DEVICE_HARDWARE_SPECS.processor],
                  ['GPU', DEVICE_HARDWARE_SPECS.gpu],
                  ['Arquitetura', DEVICE_HARDWARE_SPECS.architecture],
                  ['Sistema operacional atual', DEVICE_HARDWARE_SPECS.androidCurrent],
                  ['Versão do Launcher', prefs.systemVersion],
                  ['Compatibilidade de ROM', DEVICE_HARDWARE_SPECS.androidRoadmap],
                  ['Kernel Linux', DEVICE_HARDWARE_SPECS.kernelVersion],
                  ['Número de série', DEVICE_HARDWARE_SPECS.serialNumber],
                  ['Endereço MAC Wi-Fi', DEVICE_HARDWARE_SPECS.macAddress],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]"
                  >
                    <span className="text-[var(--xp-text-secondary)]">{label}</span>
                    <span className="font-mono tabular-nums text-white text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. SYSTEM UPDATE */}
          {activeTab === 'update' && (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Atualização do sistema
                  </h2>
                  <p className="text-[13px] text-[var(--xp-text-secondary)] mt-0.5">
                    Build instalada: <span className="font-mono text-white">{prefs.systemVersion}</span> · Android 7.1.2 (RK3229)
                  </p>
                </div>

                <button
                  type="button"
                  data-tv-focusable="true"
                  data-tv-id="update-check-btn"
                  onClick={handleCheckUpdate}
                  className="tv-focusable tv-focusable-btn xp-glass px-4 py-2 rounded-full text-[13px] font-medium text-white flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-4 h-4 ${updateState === 'checking' ? 'animate-spin' : ''}`} />
                  <span>{updateState === 'checking' ? 'Verificando...' : 'Verificar agora'}</span>
                </button>
              </div>

              <div className="rounded-[22px] bg-white/[0.05] border border-white/16 p-6 space-y-4">
                {updateState === 'installed' ? (
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[var(--xp-accent-soft)] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-[var(--xp-accent-bright)]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        Seu sistema X PLUS está atualizado
                      </h3>
                      <p className="text-[13px] text-[var(--xp-text-secondary)] mt-1 leading-relaxed">
                        Versão X PLUS OS 2.5.0 instalada com sucesso. Pacote de preparação para a futura ROM Android 10 (ARM 32 bits) verificado.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <p className="text-[12px] font-semibold text-[var(--xp-accent-bright)]">
                        Atualização OTA disponível · 148 MB
                      </p>
                      <h3 className="font-display text-xl font-bold text-white mt-0.5">
                        X PLUS OS 2.5.0 — Pacote de Desempenho & ROM Android 10
                      </h3>
                    </div>

                    <ul className="space-y-2 text-[13px] text-slate-200 list-disc list-inside">
                      <li>Otimização de textura e cache para GPU ARM Mali-400 MP com menor uso de RAM.</li>
                      <li>Navegação por controle remoto aprimorada com latência reduzida em listas longas.</li>
                      <li>Preparação de partições e driver de vídeo para migração futura do Android 7.1.2 para ROM Android 10.</li>
                    </ul>

                    {updateState === 'downloading' ? (
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-[12px] font-mono tabular-nums text-slate-200">
                          <span>Baixando e verificando assinatura do pacote...</span>
                          <span>{downloadProgress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-200"
                            style={{
                              width: `${downloadProgress}%`,
                              backgroundColor: 'var(--xp-accent-bright)',
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2">
                        <button
                          type="button"
                          data-tv-focusable="true"
                          data-tv-id="update-install-btn"
                          onClick={handleInstallUpdate}
                          className="tv-focusable tv-focusable-btn xp-btn-primary px-6 py-2.5 rounded-full font-semibold text-[14px] text-white flex items-center gap-2 whitespace-nowrap shrink-0"
                        >
                          <DownloadCloud className="w-4 h-4" />
                          <span>Baixar e instalar atualização</span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
