import { useEffect, useState } from 'react';

export interface CoatzaWeatherState {
  temperatureC: number;
  condition: string;
  windKmh: number;
  humidity: number;
  iconName: 'sun' | 'cloud-sun' | 'cloud' | 'rain' | 'storm';
  isLive: boolean;
}

const FALLBACK_WEATHER: CoatzaWeatherState = {
  temperatureC: 28,
  condition: 'Parcialmente nublado',
  windKmh: 18,
  humidity: 74,
  iconName: 'cloud-sun',
  isLive: false,
};

function mapWmoCode(code: number): { condition: string; iconName: CoatzaWeatherState['iconName'] } {
  if (code === 0) return { condition: 'Despejado', iconName: 'sun' };
  if (code === 1 || code === 2) return { condition: 'Poco nublado', iconName: 'cloud-sun' };
  if (code === 3 || code === 45 || code === 48) return { condition: 'Nublado', iconName: 'cloud' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { condition: 'Lluvia ligera', iconName: 'rain' };
  }
  if (code >= 95) return { condition: 'Tormenta eléctrica', iconName: 'storm' };
  return { condition: 'Parcialmente nublado', iconName: 'cloud-sun' };
}

export function useCoatzaWeather(): CoatzaWeatherState {
  const [weather, setWeather] = useState<CoatzaWeatherState>(FALLBACK_WEATHER);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchWeather() {
      try {
        // Coatzacoalcos, Veracruz coordinates: 18.1345° N, 94.4589° W
        const url =
          'https://api.open-meteo.com/v1/forecast?latitude=18.1345&longitude=-94.4589&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=America%2FMexico_City';
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) return;
        const json = await res.json();
        const current = json?.current;
        if (!current || !active) return;
        const mapped = mapWmoCode(Number(current.weather_code ?? 2));
        setWeather({
          temperatureC: Math.round(Number(current.temperature_2m ?? 28)),
          condition: mapped.condition,
          windKmh: Math.round(Number(current.wind_speed_10m ?? 16)),
          humidity: Math.round(Number(current.relative_humidity_2m ?? 72)),
          iconName: mapped.iconName,
          isLive: true,
        });
      } catch {
        // Silently keep fallback when offline or blocked in sandbox
      }
    }

    fetchWeather();
    const timer = window.setInterval(fetchWeather, 10 * 60 * 1000);

    return () => {
      active = false;
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);

  return weather;
}
