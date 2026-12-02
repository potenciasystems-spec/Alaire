import { ArrowLeft, Headphones, Play, PlayCircle } from 'lucide-react';
import { PodcastItem } from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { ArticleImage } from './ArticleImage';
import { ShareButtons } from './ShareButtons';

interface PodcastsViewProps {
  podcasts: PodcastItem[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function PodcastsView({
  podcasts,
  activeSlug,
  onNavigate,
}: PodcastsViewProps) {
  const selected = activeSlug
    ? podcasts.find((p) => p.slug === activeSlug) || null
    : null;

  if (selected) {
    const embed = getVideoEmbedInfo(selected.youtubeUrl);
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/podcasts/${selected.slug}`
        : `/podcasts/${selected.slug}`;

    return (
      <div className="flex flex-col gap-6 pop-in-card">
        <div>
          <a
            href="/podcasts"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/podcasts');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a todos los Podcasts</span>
          </a>
        </div>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden">
          {embed ? (
            <div className="aspect-video w-full bg-black">
              {embed.type === 'iframe' ? (
                <iframe
                  src={embed.src}
                  title={selected.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video controls src={embed.src} className="w-full h-full" />
              )}
            </div>
          ) : (
            <ArticleImage
              src={selected.coverImage}
              alt={selected.title}
              className="w-full h-72 object-cover"
            />
          )}

          <div className="p-6 sm:p-8 max-w-3xl mx-auto flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="font-bold text-light-tertiary dark:text-wave-magenta">
                Episodio {selected.episode} · {selected.series}
              </span>
              <span aria-hidden="true">·</span>
              <span>Con {selected.host}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{selected.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatRelativeDateEs(selected.publishedAt)}
              </span>
            </div>

            <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-light-primary dark:text-white text-balance">
              {selected.title}
            </h1>

            <p className="text-base text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {selected.excerpt}
            </p>

            {selected.body && (
              <div className="reader-prose pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-pre-line">
                {selected.body}
              </div>
            )}

            <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <ShareButtons
                title={selected.title}
                url={shareUrl}
                summary={selected.excerpt}
              />
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pop-in-card">
      <section className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-light-tertiary dark:text-wave-magenta">
          <Headphones className="w-4 h-4" aria-hidden="true" />
          <span>Canales de YouTube Al Aire</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
          Podcasts del Sureste
        </h1>
        <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
          Historias, entrevistas completas y análisis grabados en nuestro estudio. Mira cada episodio directamente desde nuestros canales de YouTube.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {podcasts.map((pod) => (
          <a
            key={pod.slug}
            href={`/podcasts/${pod.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/podcasts/${pod.slug}`);
            }}
            className="group h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:border-light-tertiary dark:hover:border-wave-magenta transition-all duration-300"
          >
            <div>
              <div className="relative h-52 overflow-hidden bg-brand-navy">
                <ArticleImage
                  src={pod.coverImage}
                  alt={pod.title}
                  fallbackTitle={pod.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/30 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-14 h-14 rounded-full bg-light-tertiary/90 text-white flex items-center justify-center shadow-xl play-beat">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-brand-navy/90 text-white font-mono text-xs font-bold tabular-nums">
                  EP. {pod.episode}
                </span>

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <PlayCircle className="w-4 h-4 text-wave-cyan" aria-hidden="true" />
                  <span>YouTube · {pod.duration}</span>
                </span>
              </div>

              <div className="p-5 flex flex-col gap-2">
                <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan">
                  {pod.series}
                </span>
                <h2 className="font-headline text-lg font-bold text-light-on-surface dark:text-white group-hover:text-light-tertiary dark:group-hover:text-wave-magenta transition-colors text-balance">
                  {pod.title}
                </h2>
                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                  {pod.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="font-semibold">{pod.host}</span>
              <span className="font-mono tabular-nums">{pod.duration}</span>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
