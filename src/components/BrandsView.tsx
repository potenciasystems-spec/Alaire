import { useState } from 'react';

interface CityOption {
  name: string;
  baseAudience: number;
}

interface AgeOption {
  label: string;
  multiplier: number;
}

const CITIES: CityOption[] = [
  { name: 'Coatzacoalcos', baseAudience: 4200 },
  { name: 'Minatitlán', baseAudience: 2850 },
  { name: 'Acayucan', baseAudience: 1920 },
];

const AGES: AgeOption[] = [
  { label: '18–24 años', multiplier: 0.32 },
  { label: '25–40 años', multiplier: 0.48 },
  { label: '41+ años', multiplier: 0.2 },
];

export function BrandsView() {
  const [selectedCity, setSelectedCity] = useState<CityOption>(CITIES[0]);
  const [selectedAge, setSelectedAge] = useState<AgeOption>(AGES[1]);
  const [brandName, setBrandName] = useState('');
  const [brandPhone, setBrandPhone] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const estimatedSubscribers = Math.round(
    selectedCity.baseAudience * selectedAge.multiplier
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (brandName.trim().length < 2 || brandPhone.trim().length < 8) {
      setFeedback({
        type: 'error',
        text: 'Ingresa el nombre de tu marca y tu WhatsApp de contacto.',
      });
      return;
    }
    setBrandName('');
    setBrandPhone('');
    setFeedback({
      type: 'success',
      text: 'Solicitud enviada. El equipo de Al Aire te enviará el media kit por WhatsApp.',
    });
  };

  return (
    <div className="flex flex-col gap-10">
      {/* HERO: 90% Entrega Directa vs 10% Redes */}
      <section className="bg-brand-navy text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-semibold text-wave-magenta tracking-wide uppercase">
            Portal para Marcas, Creadores y Anunciantes
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-white leading-tight text-balance">
            Deja de pagar por algoritmos. Llega al 90% de nuestra comunidad verificada.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-prose leading-relaxed text-pretty">
            En Facebook tu video solo lo ve el 10% de tus seguidores. En Al Aire, tu mensaje llega directo por WhatsApp, notificaciones push y correo electrónico a usuarios reales del sureste de Veracruz.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#cotizar-pauta"
              className="px-5 py-3 rounded-xl bg-white text-brand-navy text-sm font-bold hover:bg-brand-cream transition-colors"
            >
              Reservar espacio 24/7
            </a>
            <a
              href="#segmentador"
              className="px-5 py-3 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Simular alcance regional
            </a>
          </div>
        </div>

        {/* Reach Comparison */}
        <div className="lg:col-span-5 bg-dark-surface-container border border-white/15 rounded-2xl p-6 flex flex-col gap-5">
          <h2 className="font-headline text-lg font-bold text-white">
            Comparativa de entrega real
          </h2>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Redes sociales tradicionales</span>
              <span className="font-mono text-slate-300 tabular-nums">10% alcance</span>
            </div>
            <div className="w-full h-3 rounded-full bg-brand-navy overflow-hidden">
              <div className="h-full w-1/12 bg-slate-500 rounded-full" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-wave-cyan font-semibold">Al Aire Directo (Base verificada)</span>
              <span className="font-mono text-wave-cyan tabular-nums">90% entrega</span>
            </div>
            <div className="w-full h-3 rounded-full bg-brand-navy overflow-hidden">
              <div className="h-full w-11/12 bg-wave-cyan rounded-full" />
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <span className="font-headline text-2xl font-bold text-wave-amber tabular-nums">
                98%
              </span>
              <span className="text-xs text-slate-300">Apertura en WhatsApp</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-2xl font-bold text-white tabular-nums">
                24/7
              </span>
              <span className="text-xs text-slate-300">Presencia en vivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Audience Segmenter */}
      <section
        id="segmentador"
        className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan uppercase tracking-wide">
              Segmentación Hiperlocal
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary dark:text-white text-balance">
              Elige exactamente a quién le llega tu anuncio
            </h2>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Envía tu promoción solo a suscriptores verificados que viven en tu ciudad y rango de edad objetivo.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              1. Municipio objetivo
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {CITIES.map((city) => {
                const active = selectedCity.name === city.name;
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-wave-blue text-white'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              2. Rango de edad
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {AGES.map((age) => {
                const active = selectedAge.label === age.label;
                return (
                  <button
                    key={age.label}
                    type="button"
                    onClick={() => setSelectedAge(age)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {age.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-brand-cream dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-xs font-semibold text-light-tertiary dark:text-wave-magenta uppercase">
            Audiencia verificada lista
          </span>
          <div className="flex items-baseline gap-3">
            <span className="font-headline text-4xl font-extrabold text-light-primary dark:text-white tabular-nums">
              {estimatedSubscribers.toLocaleString('es-MX')}
            </span>
            <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              suscriptores directos
            </span>
          </div>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Segmento activo: {selectedCity.name} · {selectedAge.label} (entrega garantizada por WhatsApp y Push).
          </p>
        </div>
      </section>

      {/* Sponsorship Packages */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface dark:text-white">
            Paquetes de patrocinio 24/7
          </h2>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Opciones diseñadas para negocios locales, marcas regionales e influencers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan uppercase">
                Transmisión & Audio
              </span>
              <h3 className="font-headline text-lg font-bold text-light-primary dark:text-white">
                Mención en Streaming 24/7 y Podcasts
              </h3>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Presencia de marca en pantalla durante Coatza al Día y menciones orgánicas en los episodios de Voces del Istmo.
              </p>
            </div>
            <a
              href="#cotizar-pauta"
              className="w-full py-2.5 px-4 rounded-xl text-center bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Elegir Streaming 24/7
            </a>
          </article>

          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-wave-cyan rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-light-tertiary dark:text-wave-magenta uppercase">
                Mayor Conversión
              </span>
              <h3 className="font-headline text-lg font-bold text-light-primary dark:text-white">
                Campaña Al Aire Directo (90% alcance)
              </h3>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Envío segmentado por ciudad y edad directo a WhatsApp, Push Notification y boletín de correo con métricas reales de apertura.
              </p>
            </div>
            <a
              href="#cotizar-pauta"
              className="w-full py-2.5 px-4 rounded-xl text-center bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Elegir Al Aire Directo
            </a>
          </article>

          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan uppercase">
                Tráfico a Sucursal
              </span>
              <h3 className="font-headline text-lg font-bold text-light-primary dark:text-white">
                Aliado Club de Fundadores y Guía VIP
              </h3>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Patrocina el sorteo mensual o incluye tu cupón exclusivo dentro de la Guía VIP del Sur de Veracruz.
              </p>
            </div>
            <a
              href="#cotizar-pauta"
              className="w-full py-2.5 px-4 rounded-xl text-center bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Elegir Club y Guía VIP
            </a>
          </article>
        </div>
      </section>

      {/* Brand Inquiry Form */}
      <section
        id="cotizar-pauta"
        className="bg-brand-cream dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="lg:col-span-6 flex flex-col gap-2">
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary dark:text-white text-balance">
            Agenda una pauta con el equipo de Al Aire
          </h2>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Déjanos el nombre de tu marca o canal y tu WhatsApp. Te enviamos el media kit y disponibilidad de espacios esta semana.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              Marca o negocio
            </span>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Ej. Restaurante El Malecón"
              className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              WhatsApp de contacto
            </span>
            <input
              type="tel"
              inputMode="numeric"
              value={brandPhone}
              onChange={(e) => setBrandPhone(e.target.value)}
              placeholder="921 123 4567"
              className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
            />
          </label>

          <div className="md:col-span-2 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Solicitar media kit y cotización
            </button>
            {feedback && (
              <p
                role="status"
                className={`text-xs font-semibold ${
                  feedback.type === 'error'
                    ? 'text-light-error dark:text-red-400'
                    : 'text-light-secondary dark:text-wave-cyan'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
