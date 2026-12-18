import React from 'react';
import { Bell, CheckCheck, ChevronRight, Trash2, X } from 'lucide-react';
import { LauncherNotification, NavSectionId, SettingsTabId } from '../types/launcher';

interface NotificationsOverlayProps {
  notifications: LauncherNotification[];
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onTriggerAction: (section: NavSectionId, settingsTab?: SettingsTabId) => void;
  onClose: () => void;
}

export const NotificationsOverlay: React.FC<NotificationsOverlayProps> = ({
  notifications,
  onMarkAllRead,
  onDismiss,
  onTriggerAction,
  onClose,
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      data-tv-scope="modal"
      role="dialog"
      aria-modal="true"
      aria-label="Central de notificações"
      className="fixed inset-0 z-50 bg-black/62 backdrop-blur-sm flex justify-end p-5 xl:p-7"
    >
      <div className="w-full max-w-lg h-full rounded-[28px] xp-glass-strong flex flex-col overflow-hidden">
        {/* Header */}
        <div
          data-tv-row="notif-header"
          className="px-7 py-6 border-b border-white/12 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
              <Bell className="w-5 h-5 text-[var(--xp-accent-bright)]" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white leading-tight">
                Central de notificações
              </h2>
              <p className="text-[12px] text-[var(--xp-text-secondary)] mt-0.5">
                {unreadCount > 0
                  ? `${unreadCount} ${unreadCount === 1 ? 'aviso não lido' : 'avisos não lidos'}`
                  : 'Tudo atualizado'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                data-tv-focusable="true"
                data-tv-id="notif-mark-all"
                onClick={onMarkAllRead}
                className="tv-focusable tv-focusable-btn px-3.5 py-2 rounded-full xp-glass text-[12px] font-medium text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <CheckCheck className="w-3.5 h-3.5 text-[var(--xp-accent-bright)]" />
                <span>Ler todas</span>
              </button>
            )}

            <button
              type="button"
              data-tv-focusable="true"
              data-tv-autofocus="true"
              data-tv-id="notif-close"
              onClick={onClose}
              aria-label="Fechar central de notificações"
              className="tv-focusable tv-focusable-btn w-10 h-10 rounded-full xp-glass flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto tv-scroll-hidden p-6 space-y-3.5">
          {notifications.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <Bell className="w-10 h-10 text-[var(--xp-text-muted)] mb-3" />
              <p className="font-display text-lg font-semibold text-white">
                Nenhuma notificação pendente
              </p>
              <p className="text-[13px] text-[var(--xp-text-secondary)] mt-1">
                Alertas de jogos, atualizações do sistema e rede aparecerão aqui.
              </p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className={`rounded-[20px] p-4.5 border ${
                  notif.read
                    ? 'xp-glass'
                    : 'xp-glass-floating'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--xp-text-muted)]">
                  <span>
                    {notif.category} · {notif.timestamp}
                  </span>
                  {!notif.read && (
                    <span className="text-[var(--xp-accent-bright)] font-semibold">Novo</span>
                  )}
                </div>

                <h3 className="font-display text-[15px] font-semibold text-white mt-1.5">
                  {notif.title}
                </h3>
                <p className="text-[13px] text-[var(--xp-text-secondary)] leading-relaxed mt-1">
                  {notif.message}
                </p>

                <div
                  data-tv-row={`notif-item-${notif.id}`}
                  className="mt-3.5 flex items-center justify-between gap-3"
                >
                  {notif.actionTarget ? (
                    <button
                      type="button"
                      data-tv-focusable="true"
                      data-tv-id={`notif-go-${notif.id}`}
                      onClick={() =>
                        onTriggerAction(
                          notif.actionTarget!.section,
                          notif.actionTarget!.settingsTab
                        )
                      }
                      className="tv-focusable tv-focusable-btn xp-btn-primary px-4 py-1.5 rounded-full text-[13px] font-medium text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>{notif.actionLabel || 'Abrir'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    data-tv-focusable="true"
                    data-tv-id={`notif-del-${notif.id}`}
                    onClick={() => onDismiss(notif.id)}
                    className="tv-focusable tv-focusable-btn px-3.5 py-1.5 rounded-full xp-glass text-[12px] text-[var(--xp-text-secondary)] hover:text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Dispensar</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
