import { ExternalLink, FileEdit, FolderGit2, Globe, X } from 'lucide-react';

interface CmsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CmsGuideModal({ isOpen, onClose }: CmsGuideModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
          <div>
            <h2
              id="cms-guide-title"
              className="font-headline text-lg font-bold text-light-primary dark:text-white"
            >
              Redacción sin código: GitHub + Netlify + Decap CMS
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Configuración lista para que tu equipo publique noticias, fotos y enlaces de video.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de CMS"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <div className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex gap-3">
            <FolderGit2 className="w-5 h-5 text-light-secondary dark:text-wave-cyan shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-headline font-bold text-light-on-surface dark:text-white">
                1. Subir este proyecto a GitHub
              </h3>
              <p className="mt-1">
                Todos los contenidos viven en <code className="font-mono text-xs">/content/noticias/</code> y <code className="font-mono text-xs">/content/config/</code>. La configuración de Decap CMS ya está incluida en <code className="font-mono text-xs">/public/admin/config.yml</code>.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex gap-3">
            <Globe className="w-5 h-5 text-light-secondary dark:text-wave-cyan shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-headline font-bold text-light-on-surface dark:text-white">
                2. Conectar a Netlify y activar Identity + Git Gateway
              </h3>
              <p className="mt-1">
                En tu panel gratuito de Netlify: <strong>Add new site → Import from Git</strong>. Luego ve a <strong>Site configuration → Identity → Enable Identity</strong> y activa <strong>Git Gateway</strong> en Services.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex gap-3">
            <FileEdit className="w-5 h-5 text-light-tertiary dark:text-wave-magenta shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-headline font-bold text-light-on-surface dark:text-white">
                3. Acceso para Comunicación Social en /admin/
              </h3>
              <p className="mt-1">
                Invita los correos de tus editores desde Netlify Identity. Podrán entrar a <code className="font-mono text-xs">tusitio.netlify.app/admin</code> para crear noticias, subir imágenes, pegar ligas de YouTube/Facebook, marcar notas urgentes y actualizar la señal En Vivo 24/7.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <a
            href="/admin/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <span>Abrir panel /admin/</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
