import { Bell, BellRing, CheckCircle2, X } from 'lucide-react';
import { Article } from '../types/content';
import { formatRelativeDateEs } from '../utils/markdown';

interface PushNotificationPanelProps {
  isOpen: boolean;
  permission: NotificationPermission | 'unsupported';
  pushEnabled: boolean;
  urgentArticles: Article[];
  onRequestPush: () => Promise<void>;
  onSendTestNotification: (article?: Article) => void;
  onToggleEnabled: () => void;
  onSelectArticle: (article: Article) => void;
  onClose: () => void;
}

export function PushNotificationPanel({
  isOpen,
  permission,
  pushEnabled,
  urgentArticles,
  onRequestPush,
  onSendTestNotification,
  onToggleEnabled,
  onSelectArticle,
  onClose,
}: PushNotificationPanelProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="push-panel-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
          <div className="flex items-center gap-2.5">
            <BellRing className="w-5 h-5 text-light-tertiary dark:text-wave-magenta shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="push-panel-title"
                className="font-headline text-lg font-bold text-light-primary dark:text-white"
              >
                Notificaciones Push · Noticias Urgentes
              </h2>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Recibe alertas inmediatas de clima, vialidad y última hora en Coatzacoalcos.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de alertas"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Permission Status Box */}
        <div className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
              {pushEnabled ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-wave-cyan shrink-0" aria-hidden="true" />
                  <span>Alertas urgentes activadas</span>
                </>
              ) : (
                <>
                  <Bell className="w-4 h-4 text-light-tertiary dark:text-wave-magenta shrink-0" aria-hidden="true" />
                  <span>Alertas urgentes desactivadas</span>
                </>
              )}
            </div>
            <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Navegador: {permission === 'granted' ? 'Autorizado' : permission === 'denied' ? 'Bloqueado' : permission === 'unsupported' ? 'Modo local' : 'Sin permiso'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {permission !== 'granted' && permission !== 'unsupported' ? (
              <button
                type="button"
                onClick={onRequestPush}
                className="px-4 py-2 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Permitir notificaciones push
              </button>
            ) : (
              <button
                type="button"
                onClick={onToggleEnabled}
                className="px-4 py-2 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                {pushEnabled ? 'Pausar alertas' : 'Activar alertas'}
              </button>
            )}

            <button
              type="button"
              onClick={() => onSendTestNotification(urgentArticles[0])}
              className="px-4 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm font-semibold hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
            >
              Probar alerta urgente
            </button>
          </div>
        </div>

        {/* Urgent Articles Feed */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Alertas marcadas como urgentes en el CMS</span>
            <span className="font-mono tabular-nums">{urgentArticles.length}</span>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {urgentArticles.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant py-4 text-center">
                No hay alertas urgentes activas en este momento.
              </p>
            ) : (
              urgentArticles.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectArticle(item);
                  }}
                  className="w-full text-left p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-tertiary dark:hover:border-wave-magenta transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-bold text-light-tertiary dark:text-wave-magenta">
                      URGENTE · {item.municipality}
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {formatRelativeDateEs(item.publishedAt)}
                    </span>
                  </div>
                  <div className="font-headline text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
