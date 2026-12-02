import { useState } from 'react';
import {
  AlertTriangle,
  Car,
  CheckCircle2,
  CloudRain,
  Droplets,
  MapPin,
  PartyPopper,
  ThumbsUp,
} from 'lucide-react';
import { CitizenCategory, CitizenReport } from '../types/content';

interface CitizenVoiceViewProps {
  reports: CitizenReport[];
  onAddReport: (report: Omit<CitizenReport, 'id' | 'timeLabel' | 'confirmations'>) => void;
  onConfirmReport: (id: string) => void;
}

const CATEGORIES: ('Todos' | CitizenCategory)[] = [
  'Todos',
  'Tráfico y Vías',
  'Clima',
  'Servicios',
  'Eventos',
];

export function CitizenVoiceView({
  reports,
  onAddReport,
  onConfirmReport,
}: CitizenVoiceViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | CitizenCategory>('Todos');
  const [selectedReportId, setSelectedReportId] = useState<string>(reports[0]?.id || '');

  const [zone, setZone] = useState('');
  const [municipality, setMunicipality] = useState('Coatzacoalcos');
  const [category, setCategory] = useState<CitizenCategory>('Tráfico y Vías');
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const visibleReports = reports.filter(
    (r) => selectedCategory === 'Todos' || r.category === selectedCategory
  );

  const activePin =
    visibleReports.find((r) => r.id === selectedReportId) || visibleReports[0] || null;

  const getPinIcon = (cat: CitizenCategory) => {
    switch (cat) {
      case 'Tráfico y Vías':
        return <Car className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'Clima':
        return <CloudRain className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'Servicios':
        return <Droplets className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'Eventos':
        return <PartyPopper className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (zone.trim().length < 2 || description.trim().length < 5) {
      setFeedback({
        type: 'error',
        text: 'Escribe la zona o avenida y una breve descripción para publicar.',
      });
      return;
    }

    const coordsByCity: Record<string, { x: number; y: number }> = {
      Coatzacoalcos: { x: 48 + Math.round(Math.random() * 14), y: 24 + Math.round(Math.random() * 14) },
      Minatitlán: { x: 26 + Math.round(Math.random() * 10), y: 58 + Math.round(Math.random() * 10) },
      Acayucan: { x: 14 + Math.round(Math.random() * 8), y: 74 + Math.round(Math.random() * 8) },
    };

    const coords = coordsByCity[municipality] || { x: 50, y: 40 };

    onAddReport({
      zone: zone.trim(),
      municipality,
      category,
      description: description.trim(),
      x: coords.x,
      y: coords.y,
    });

    setZone('');
    setDescription('');
    setFeedback({
      type: 'success',
      text: 'Reporte publicado en el mapa comunitario de Al Aire.',
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header & Category Filters */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan tracking-wide">
              Mapa Comunitario en Tiempo Real
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
              Voz Ciudadana del Sureste
            </h1>
            <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              Reportes verificados por vecinos de Coatzacoalcos, Minatitlán y Acayucan sobre tráfico, clima, servicios y eventos.
            </p>
          </div>
          <a
            href="#reportar-ahora"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-light-secondary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Enviar reporte</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-3 border-y border-light-outline-variant dark:border-dark-outline-variant">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-wave-blue text-white'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary'
                }`}
              >
                {cat === 'Todos' ? `Todos (${reports.length})` : cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive SVG Map + Live Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="relative rounded-2xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-[#EBF2F7] dark:bg-[#0D192E] min-h-[420px]">
            {/* Clean Stylized Vector Map of Coatzacoalcos - Minatitlán - Acayucan */}
            <svg
              viewBox="0 0 800 460"
              className="w-full h-[420px] sm:h-[460px] object-cover select-none"
              aria-hidden="true"
            >
              {/* Gulf of Mexico Water */}
              <path
                d="M0,0 L800,0 L800,110 C670,95 520,108 380,122 C240,136 120,115 0,135 Z"
                className="fill-[#BBD9EE] dark:fill-[#10294A]"
              />
              {/* Río Coatzacoalcos */}
              <path
                d="M495,112 C480,185 460,245 430,305 C395,375 340,420 290,460"
                fill="none"
                strokeWidth="22"
                strokeLinecap="round"
                className="stroke-[#BBD9EE] dark:stroke-[#10294A]"
              />
              {/* Highway / Corredor Transístmico */}
              <path
                d="M90,375 C195,330 275,285 375,235 C460,192 520,175 645,165"
                fill="none"
                strokeWidth="5"
                strokeDasharray="8 6"
                className="stroke-[#0042C7]/45 dark:stroke-[#00D2D3]/45"
              />
              {/* Malecón Costero Road */}
              <path
                d="M250,142 C350,132 435,126 490,124"
                fill="none"
                strokeWidth="4"
                className="stroke-[#BB0058]/60 dark:stroke-[#FF007A]/70"
              />

              {/* Subtle Geographic Labels */}
              <text x="560" y="60" className="fill-[#081229]/55 dark:fill-white/45 text-[14px] font-bold">
                GOLFO DE MÉXICO
              </text>
              <text x="330" y="160" className="fill-[#081229]/65 dark:fill-white/65 text-[12px] font-semibold">
                Coatzacoalcos
              </text>
              <text x="530" y="155" className="fill-[#081229]/55 dark:fill-white/55 text-[11px] font-semibold">
                Villa Allende
              </text>
              <text x="195" y="315" className="fill-[#081229]/65 dark:fill-white/65 text-[12px] font-semibold">
                Minatitlán
              </text>
              <text x="72" y="398" className="fill-[#081229]/65 dark:fill-white/65 text-[12px] font-semibold">
                Acayucan
              </text>
            </svg>

            {/* Interactive Pins */}
            {visibleReports.map((pin) => {
              const isSelected = activePin?.id === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedReportId(pin.id)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg transition-transform ${
                    isSelected
                      ? 'bg-light-tertiary text-white scale-110 z-20 ring-2 ring-white'
                      : 'bg-brand-navy text-white hover:scale-105 z-10'
                  }`}
                >
                  {getPinIcon(pin.category)}
                  <span className="max-w-[130px] truncate">{pin.zone}</span>
                </button>
              );
            })}

            {/* Floating Active Pin Card */}
            {activePin && (
              <div className="absolute bottom-4 left-4 right-4 md:right-auto md:max-w-md bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 shadow-lg flex flex-col gap-1.5 z-20">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-sm font-bold text-light-primary dark:text-white">
                    {activePin.zone}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-wave-cyan">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verificado</span>
                  </span>
                </div>
                <div className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {activePin.municipality} · {activePin.timeLabel} · {activePin.confirmations} vecinos
                </div>
                <p className="text-sm text-light-on-surface dark:text-dark-on-surface">
                  {activePin.description}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onConfirmReport(activePin.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-secondary dark:text-wave-cyan hover:underline"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Confirmar que sigue igual ({activePin.confirmations})</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Submit Citizen Report Form */}
          <section
            id="reportar-ahora"
            className="bg-brand-cream dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-xl font-bold text-light-primary dark:text-white">
                ¿Qué está pasando en tu colonia?
              </h2>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tu reporte aparece en el mapa al instante
              </span>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <label className="md:col-span-4 flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Zona o avenida
                </span>
                <input
                  type="text"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  placeholder="Ej. Puente Coatza I"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
                />
              </label>

              <label className="md:col-span-3 flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Municipio
                </span>
                <select
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
                >
                  <option value="Coatzacoalcos">Coatzacoalcos</option>
                  <option value="Minatitlán">Minatitlán</option>
                  <option value="Acayucan">Acayucan</option>
                </select>
              </label>

              <label className="md:col-span-5 flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Categoría
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CitizenCategory)}
                  className="w-full px-3 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
                >
                  <option value="Tráfico y Vías">Tráfico y Vías</option>
                  <option value="Clima">Clima</option>
                  <option value="Servicios">Servicios</option>
                  <option value="Eventos">Eventos</option>
                </select>
              </label>

              <label className="md:col-span-9 flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Descripción breve
                </span>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej. Encharcamiento moderado frente al Malecón, circular con precaución"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-sm focus:border-light-secondary focus:outline-none"
                />
              </label>

              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  Publicar reporte
                </button>
              </div>
            </form>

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
          </section>
        </div>

        {/* Live Community Feed Sidebar (4 cols) */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
            <h2 className="font-headline text-lg font-bold text-light-primary dark:text-white">
              Últimos reportes
            </h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-light-tertiary dark:text-wave-magenta">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>En vivo</span>
            </span>
          </div>

          <div className="flex flex-col gap-3 max-h-[580px] overflow-y-auto pr-1">
            {visibleReports.map((rep) => {
              const selected = activePin?.id === rep.id;
              return (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => setSelectedReportId(rep.id)}
                  className={`text-left p-3.5 rounded-xl border transition-colors flex flex-col gap-1 ${
                    selected
                      ? 'bg-light-tertiary-container/60 dark:bg-dark-tertiary-container/70 border-light-tertiary dark:border-wave-magenta'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-light-secondary dark:text-wave-cyan">
                      {rep.zone}
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {rep.timeLabel}
                    </span>
                  </div>
                  <p className="text-sm text-light-on-surface dark:text-dark-on-surface">
                    {rep.description}
                  </p>
                  <div className="text-[11px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {rep.municipality} · {rep.category} · {rep.confirmations} confirmaciones
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </section>
    </div>
  );
}
