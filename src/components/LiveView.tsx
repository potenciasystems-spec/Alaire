import { useEffect, useState } from 'react';
import {
  ArrowRight,
  LockOpen,
  Megaphone,
  Pause,
  Play,
  PlayCircle,
  Radio,
  Zap,
} from 'lucide-react';
import {
  Article,
  CitizenReport,
  LiveConfig,
  ScheduleItem,
} from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { ArticleImage } from './ArticleImage';

interface LiveViewProps {
  liveConfig: LiveConfig;
  schedule: ScheduleItem[];
  citizenReports: CitizenReport[];
  articles: Article[];
  foundersCount: number;
  onJoinClub: (member: { name: string; phone: string }) => void;
  onSelectArticle: (article: Article) => void;
  onNavigate: (path: string) => void;
}

export function LiveView({
  liveConfig,
  schedule,
  citizenReports,
  articles,
  foundersCount,
  onJoinClub,
  onSelectArticle,
  onNavigate,
}: LiveViewProps) {
  const [rightTab, setRightTab] = useState<'parrilla' | 'voz'>('parrilla');
  const [isPlayingStream, setIsPlayingStream] = useState(false);
  const [liveViewers, setLiveViewers] = useState(liveConfig.viewerCount);
  const [nameInput, setNameInput] = useState('');
  const [whatsappInput, setWhatsappInput] = useState('');
  const [whatsappFeedback, setWhatsappFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveViewers((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const min = Math.max(120, liveConfig.viewerCount - 18);
        const max = liveConfig.viewerCount + 24;
        return Math.min(max, Math.max(min, prev + delta));
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [liveConfig.viewerCount]);

  const liveStreamEmbed = getVideoEmbedInfo(liveConfig.streamUrl);
  const topThreeArticles = articles.slice(0, 3);

  const handleClubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const digits = whatsappInput.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setWhatsappFeedback({
        type: 'error',
        message: 'Ingresa tu nombre para registrarte en el Club de Fundadores.',
      });
      return;
    }
    if (digits.length < 10) {
      setWhatsappFeedback({
        type: 'error',
        message: 'Ingresa tu número de WhatsApp a 10 dígitos para activar tus alertas.',
      });
      return;
    }
    onJoinClub({ name: cleanName, phone: digits });
    setNameInput('');
    setWhatsappInput('');
    setWhatsappFeedback({
      type: 'success',
      message: `Listo, ${cleanName}. Quedaste registrado en el Club de Fundadores y alertas por WhatsApp.`,
    });
  };

  return (
    <div className="flex flex-col gap-10 pop-in-card">
      {/* HERO: 24/7 Live Broadcast Stage + Interactive Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Broadcast Stage (8 cols) */}
        <div className="lg:col-span-8 relative bg-brand-navy text-white rounded-2xl overflow-hidden border border-dark-outline-variant flex flex-col justify-between shadow-lg">
          {/* Ambient Animated Broadcast Blobs */}
          <div className="live-blob w-64 h-64 bg-wave-cyan/40 -top-20 -left-16" aria-hidden="true" />
          <div
            className="live-blob w-72 h-72 bg-wave-magenta/35 -bottom-24 -right-16"
            style={{ animationDelay: '-7s' }}
            aria-hidden="true"
          />

          <div className="relative aspect-video w-full overflow-hidden bg-brand-navy">
            {isPlayingStream && liveStreamEmbed ? (
              liveStreamEmbed.type === 'iframe' ? (
                <iframe
                  src={liveStreamEmbed.src}
                  title={liveConfig.currentShow}
                  className="w-full h-full relative z-10"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={liveStreamEmbed.src}
                  controls
                  autoPlay
                  className="w-full h-full object-cover relative z-10"
                />
              )
            ) : (
              <>
                <img
                  src="/src/assets/images/hero_studio_live_1796171081914.jpg"
                  alt="Estudio de transmisión en vivo de Al Aire en Coatzacoalcos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/75 to-brand-navy/25" />
              </>
            )}

            {/* Top Status Overlay */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-3 pointer-events-none">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-light-tertiary text-white text-xs font-bold tracking-wide whitespace-nowrap shadow-md">
                  <span className="w-2 h-2 rounded-full bg-white live-glow-dot" aria-hidden="true" />
                  <span>AL AIRE 24/7</span>
                </span>
                <span className="hidden sm:inline-block font-mono text-xs text-slate-200 bg-brand-navy/85 px-2.5 py-1 rounded-md border border-white/15 tabular-nums transition-all">
                  {liveViewers.toLocaleString('es-MX')} viendo ahora
                </span>
              </div>

              {/* Animated Equalizer Bars */}
              <div
                className="flex items-end gap-1 h-7 px-2.5 py-1.5 rounded-md bg-brand-navy/85 border border-white/15"
                aria-hidden="true"
              >
                <span className="w-1 h-4 rounded-full bg-wave-cyan eq-bar" />
                <span className="w-1 h-5 rounded-full bg-wave-blue eq-bar" />
                <span className="w-1 h-4 rounded-full bg-wave-purple eq-bar" />
                <span className="w-1 h-5 rounded-full bg-wave-magenta eq-bar" />
                <span className="w-1 h-3.5 rounded-full bg-wave-amber eq-bar" />
              </div>
            </div>

            {/* Bottom Overlay Info (hidden if iframe is active so controls aren't blocked) */}
            {!(isPlayingStream && liveStreamEmbed) && (
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-xl min-w-0">
                  <span className="text-xs font-semibold text-wave-cyan tracking-wide">
                    En vivo · Coatzacoalcos · Con {liveConfig.host}
                  </span>
                  <h1 className="font-headline text-2xl sm:text-4xl font-extrabold text-white leading-tight text-balance">
                    {liveConfig.currentShow}
                  </h1>
                  <p className="hidden sm:block text-sm text-slate-200 leading-relaxed text-pretty">
                    {liveConfig.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlayingStream((prev) => !prev)}
                  className={`shrink-0 self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-navy text-sm font-bold hover:bg-brand-cream transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-cyan ${
                    !isPlayingStream ? 'play-beat' : ''
                  }`}
                >
                  {isPlayingStream ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Pausar señal</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Escuchar en vivo</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Live Signal Animated Progress Strip */}
          <div className="w-full h-1 bg-white/10 overflow-hidden" aria-hidden="true">
            <div className="h-full w-full shimmer-strip live-progress-bar" />
          </div>

          {/* Stage Footer Bar */}
          <div className="px-5 py-3 bg-dark-surface-container-low border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-sm relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">
                A las {liveConfig.nextShowTime}:
              </span>
              <span className="text-white font-medium">{liveConfig.nextShowTitle}</span>
              {isPlayingStream && !liveStreamEmbed && (
                <span className="inline-flex items-center gap-1.5 text-xs text-wave-cyan font-mono">
                  <Radio className="w-3.5 h-3.5 animate-pulse" aria-hidden="true" />
                  <span>Audio en vivo reproduciéndose</span>
                </span>
              )}
            </div>

            <a
              href="#club-fundadores"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-wave-amber hover:underline whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Alerta por WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Parrilla 24/7 & Voz Ciudadana (4 cols) */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant dark:border-dark-outline-variant pb-3">
              <div
                className="flex items-center gap-1 p-1 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low"
                role="tablist"
                aria-label="Actividad en tiempo real"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightTab === 'parrilla'}
                  onClick={() => setRightTab('parrilla')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    rightTab === 'parrilla'
                      ? 'bg-light-primary dark:bg-wave-blue text-white'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-white'
                  }`}
                >
                  Parrilla 24/7
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightTab === 'voz'}
                  onClick={() => setRightTab('voz')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    rightTab === 'voz'
                      ? 'bg-light-primary dark:bg-wave-blue text-white'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-white'
                  }`}
                >
                  Voz Ciudadana
                </button>
              </div>
              <span className="font-mono text-xs text-light-tertiary dark:text-wave-magenta tabular-nums">
                {rightTab === 'parrilla' ? `${schedule.length} hoy` : `${citizenReports.length} activos`}
              </span>
            </div>

            {rightTab === 'parrilla' ? (
              <div className="flex flex-col gap-2.5">
                {schedule.map((slot) => (
                  <div
                    key={`${slot.time}-${slot.title}`}
                    className={`p-3 rounded-xl border flex items-start justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5 ${
                      slot.isLive
                        ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container border-light-tertiary/30 dark:border-wave-magenta/30'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-transparent'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          slot.isLive
                            ? 'text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                            : 'text-light-secondary dark:text-wave-cyan'
                        }`}
                      >
                        {slot.isLive && (
                          <span className="w-2 h-2 rounded-full bg-light-tertiary dark:bg-wave-magenta live-glow-dot shrink-0" aria-hidden="true" />
                        )}
                        <span>{slot.category}</span>
                      </span>
                      <p
                        className={`font-headline text-sm font-bold truncate ${
                          slot.isLive
                            ? 'text-light-on-tertiary-container dark:text-white'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {slot.title}
                      </p>
                      <span
                        className={`text-xs truncate ${
                          slot.isLive
                            ? 'text-light-on-tertiary-container/80 dark:text-dark-on-tertiary-container/80'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {slot.description}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        slot.isLive
                          ? 'text-light-on-tertiary-container dark:text-wave-magenta font-bold'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {citizenReports.slice(0, 4).map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-light-secondary dark:text-wave-cyan truncate">
                        {rep.zone}
                      </span>
                      <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                        {rep.timeLabel}
                      </span>
                    </div>
                    <p className="text-xs text-light-on-surface dark:text-dark-on-surface line-clamp-2">
                      {rep.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <a
              href="/voz-ciudadana"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/voz-ciudadana');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-secondary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enviar reporte ciudadano</span>
            </a>
          </div>
        </aside>
      </section>

      {/* LEAD MAGNET: Club de Fundadores + Alerta WhatsApp */}
      <section
        id="club-fundadores"
        className="scroll-mt-24 club-loop-card relative overflow-hidden bg-brand-cream dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 shimmer-strip" aria-hidden="true" />
        <div
          className="live-blob w-52 h-52 bg-wave-magenta/20 -top-20 -right-12"
          aria-hidden="true"
        />
        <div
          className="live-blob w-48 h-48 bg-wave-cyan/20 -bottom-20 -left-12"
          style={{ animationDelay: '-9s' }}
          aria-hidden="true"
        />
        <div className="lg:col-span-7 relative z-10 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-light-tertiary dark:text-wave-magenta float-gentle">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Club de Fundadores · {foundersCount} / {liveConfig.foundersGoal}</span>
            </span>
            <span className="text-light-outline" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sorteo $1,000 MXN
            </span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary dark:text-white leading-tight text-balance">
            Recibe las 3 noticias clave del sureste en tu WhatsApp y participa por $1,000 MXN
          </h2>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Sin depender de algoritmos. Sé de los primeros {liveConfig.foundersGoal} Fundadores de Al Aire, recibe alertas de tráfico y clima, y desbloquea la Guía VIP y entrevistas sin cortes.
          </p>
        </div>

        <form
          onSubmit={handleClubSubmit}
          className="lg:col-span-5 relative z-10 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3.5"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              Tu nombre completo
            </span>
            <input
              id="club-nombre-input"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Ej. Sofía Hernández"
              className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline text-sm focus:border-light-secondary dark:focus:border-wave-cyan focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              Tu número de WhatsApp (10 dígitos)
            </span>
            <input
              type="tel"
              inputMode="numeric"
              value={whatsappInput}
              onChange={(e) => setWhatsappInput(e.target.value)}
              placeholder="921 123 4567"
              className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline text-sm focus:border-light-secondary dark:focus:border-wave-cyan focus:outline-none"
            />
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Cero spam. Solo alertas locales verificadas cada mañana.
            </span>
          </label>

          <button
            type="submit"
            className="club-btn-shine relative overflow-hidden w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            Unirme al Club y recibir alertas
          </button>

          {whatsappFeedback && (
            <p
              role="status"
              className={`text-xs font-semibold ${
                whatsappFeedback.type === 'error'
                  ? 'text-light-error dark:text-red-400'
                  : 'text-light-secondary dark:text-wave-cyan'
              }`}
            >
              {whatsappFeedback.message}
            </p>
          )}
        </form>
      </section>

      {/* EDITORIAL GRID: Lo que está pasando hoy */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface dark:text-white">
              Lo que está pasando hoy
            </h2>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Noticias regionales, entrevistas con video y guías del sur de Veracruz publicadas desde el gestor editorial.
            </p>
          </div>
          <a
            href="/noticias"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/noticias');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline whitespace-nowrap"
          >
            <span>Ver todo el archivo y buscar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {topThreeArticles.map((article) => (
            <a
              key={article.slug}
              href={`/noticias/${article.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(article);
              }}
              className="group h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-light-secondary dark:hover:border-wave-cyan pop-in-card"
            >
              <div>
                <div className="relative overflow-hidden">
                  <ArticleImage
                    src={article.coverImage}
                    alt={article.title}
                    fallbackTitle={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {article.videoUrl && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-navy/90 text-white text-xs font-semibold">
                      <PlayCircle className="w-3.5 h-3.5 text-wave-cyan" aria-hidden="true" />
                      <span>Video</span>
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span
                      className={`font-semibold ${
                        article.isUrgent
                          ? 'text-light-tertiary dark:text-wave-magenta'
                          : 'text-light-secondary dark:text-wave-cyan'
                      }`}
                    >
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.municipality}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.readTime}</span>
                  </div>

                  <h3 className="font-headline text-lg font-bold text-light-on-surface dark:text-white leading-snug text-balance group-hover:text-light-secondary dark:group-hover:text-wave-cyan transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3 text-pretty">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {formatRelativeDateEs(article.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary dark:text-wave-cyan group-hover:underline whitespace-nowrap">
                  {article.category === 'Podcasts' && (
                    <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Leer detalle</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
