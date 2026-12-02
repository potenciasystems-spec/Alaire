import { useEffect, useState } from 'react';
import {
  Bell,
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  MapPin,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { useCoatzaWeather } from '../hooks/useCoatzaWeather';
import { ThemeMode } from '../types/content';

interface TopUtilityBarProps {
  themeMode: ThemeMode;
  urgentCount: number;
  pushEnabled: boolean;
  onOpenPushPanel: () => void;
  onOpenThemeCustomizer: () => void;
}

export function TopUtilityBar({
  themeMode,
  urgentCount,
  pushEnabled,
  onOpenPushPanel,
  onOpenThemeCustomizer,
}: TopUtilityBarProps) {
  const weather = useCoatzaWeather();
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const formattedTime = new Intl.DateTimeFormat('es-MX', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const formattedDateDesktop = new Intl.DateTimeFormat('es-MX', {
    timeZone: 'America/Mexico_City',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(now);

  const formattedDateMobile = new Intl.DateTimeFormat('es-MX', {
    timeZone: 'America/Mexico_City',
    day: 'numeric',
    month: 'short',
  }).format(now);

  const WeatherIcon = () => {
    switch (weather.iconName) {
      case 'sun':
        return <Sun className="w-3.5 h-3.5 text-wave-amber shrink-0" aria-hidden="true" />;
      case 'rain':
        return <CloudRain className="w-3.5 h-3.5 text-wave-cyan shrink-0" aria-hidden="true" />;
      case 'storm':
        return <CloudLightning className="w-3.5 h-3.5 text-wave-magenta shrink-0" aria-hidden="true" />;
      case 'cloud':
        return <Cloud className="w-3.5 h-3.5 text-light-on-primary-container shrink-0" aria-hidden="true" />;
      default:
        return <CloudSun className="w-3.5 h-3.5 text-wave-amber shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="bg-brand-navy text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 py-2 grid grid-cols-[1fr_auto] sm:flex sm:flex-row sm:items-center gap-x-2 gap-y-1.5 sm:gap-4 text-xs">
        {/* Row 1 Left: Location */}
        <div className="order-1 inline-flex items-center gap-1.5 font-medium text-white whitespace-nowrap min-w-0">
          <MapPin className="w-3.5 h-3.5 text-wave-cyan shrink-0" aria-hidden="true" />
          <span className="truncate text-[12px] sm:text-xs">Coatzacoalcos, Veracruz</span>
        </div>

        {/* Row 1 Right on Mobile / Far Right on Desktop: Action Buttons */}
        <div className="order-2 sm:order-3 sm:ml-auto flex items-center gap-1.5 sm:gap-2 shrink-0 justify-self-end">
          <button
            type="button"
            onClick={onOpenPushPanel}
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-cyan whitespace-nowrap"
            aria-label="Alertas push de noticias urgentes"
          >
            <Bell className="w-3.5 h-3.5 text-wave-magenta shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {pushEnabled ? 'Push activo' : 'Alertas urgentes'}
            </span>
            {urgentCount > 0 && (
              <span className="font-mono tabular-nums text-[11px] font-semibold text-wave-amber">
                ({urgentCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenThemeCustomizer}
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-cyan whitespace-nowrap"
            aria-label="Personalizar modo oscuro y lectura"
          >
            {themeMode === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-wave-cyan shrink-0" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="w-3.5 h-3.5 text-wave-amber shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Modo lectura</span>
          </button>
        </div>

        {/* Row 2 Full Width on Mobile / Inline Middle on Desktop: Weather + Live Clock */}
        <div className="order-3 sm:order-2 col-span-2 sm:col-span-1 flex items-center justify-between sm:justify-start gap-2 sm:gap-4 pt-1.5 sm:pt-0 border-t border-white/10 sm:border-t-0 min-w-0">
          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            ·
          </span>

          <div
            className="inline-flex items-center gap-1.5 text-slate-200 whitespace-nowrap min-w-0"
            title={`Humedad ${weather.humidity}% · Viento ${weather.windKmh} km/h`}
          >
            <WeatherIcon />
            <span className="font-mono tabular-nums font-semibold text-white">
              {weather.temperatureC}°C
            </span>
            <span className="text-slate-300 truncate">{weather.condition}</span>
            <span className="hidden lg:inline text-slate-400 font-mono tabular-nums">
              · Viento {weather.windKmh} km/h
            </span>
          </div>

          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            ·
          </span>

          <div className="inline-flex items-center gap-1.5 font-mono tabular-nums text-wave-cyan whitespace-nowrap shrink-0">
            <span className="sm:hidden capitalize text-slate-300 font-body text-[11px]">
              {formattedDateMobile}
            </span>
            <span className="hidden sm:inline capitalize text-slate-300 font-body">
              {formattedDateDesktop}
            </span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="text-[11px] sm:text-xs">
              {formattedTime}
              <span className="hidden sm:inline"> hrs</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
