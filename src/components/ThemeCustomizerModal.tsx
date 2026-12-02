import { Monitor, Moon, Sun, X } from 'lucide-react';
import {
  ContrastMode,
  DarkTone,
  ReaderFontSize,
  ReadingSettings,
  ThemeMode,
} from '../types/content';

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  settings: ReadingSettings;
  onChange: (next: ReadingSettings) => void;
  onClose: () => void;
}

export function ThemeCustomizerModal({
  isOpen,
  settings,
  onChange,
  onClose,
}: ThemeCustomizerModalProps) {
  if (!isOpen) return null;

  const update = (patch: Partial<ReadingSettings>) => {
    onChange({ ...settings, ...patch });
  };

  const modes: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
    { id: 'light', label: 'Claro', icon: Sun },
    { id: 'dark', label: 'Oscuro', icon: Moon },
    { id: 'system', label: 'Sistema', icon: Monitor },
  ];

  const tones: { id: DarkTone; label: string; swatch: string; desc: string }[] = [
    { id: 'navy', label: 'Marino Al Aire', swatch: '#0D1322', desc: 'Tono editorial nocturno' },
    { id: 'oled', label: 'Negro Puro', swatch: '#04060A', desc: 'Máximo ahorro OLED' },
    { id: 'sepia', label: 'Sepia Nocturno', swatch: '#171411', desc: 'Luz cálida descanso visual' },
  ];

  const fontSizes: { id: ReaderFontSize; label: string; size: string }[] = [
    { id: 'normal', label: 'Estándar', size: '16px' },
    { id: 'comfortable', label: 'Cómodo', size: '18px' },
    { id: 'large', label: 'Amplio', size: '20px' },
  ];

  const contrasts: { id: ContrastMode; label: string }[] = [
    { id: 'standard', label: 'Contraste estándar' },
    { id: 'high', label: 'Alto contraste' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-customizer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
          <div>
            <h2
              id="theme-customizer-title"
              className="font-headline text-lg font-bold text-light-primary dark:text-white"
            >
              Modo oscuro y experiencia de lectura
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Personaliza el contraste, tono nocturno y tamaño de texto.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ajustes de lectura"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Apariencia */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
            Apariencia general
          </span>
          <div className="grid grid-cols-3 gap-2">
            {modes.map((m) => {
              const Icon = m.icon;
              const active = settings.themeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => update({ themeMode: m.id })}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-wave-blue text-white border-transparent'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tono de Modo Oscuro */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
            Tono del modo oscuro
          </span>
          <div className="grid grid-cols-1 gap-2">
            {tones.map((t) => {
              const active = settings.darkTone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => update({ darkTone: t.id, themeMode: 'dark' })}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition-colors ${
                    active
                      ? 'border-light-secondary dark:border-wave-cyan bg-light-secondary-container/40 dark:bg-dark-surface-container'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-7 h-7 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: t.swatch }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {t.label}
                      </div>
                      <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.desc}
                      </div>
                    </div>
                  </div>
                  {active && (
                    <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan">
                      Activo
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tamaño de letra en artículos */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
            Tamaño de texto para lectura de noticias
          </span>
          <div className="grid grid-cols-3 gap-2">
            {fontSizes.map((f) => {
              const active = settings.fontSize === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => update({ fontSize: f.id })}
                  className={`py-2 px-3 rounded-xl border text-center transition-colors ${
                    active
                      ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-secondary dark:border-wave-cyan font-bold'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <div className="text-sm">{f.label}</div>
                  <div className="font-mono text-[11px] opacity-75">{f.size}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contraste */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
            Nivel de contraste en modo oscuro
          </span>
          <div className="grid grid-cols-2 gap-2">
            {contrasts.map((c) => {
              const active = settings.contrast === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => update({ contrast: c.id })}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-wave-blue text-white border-transparent'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
