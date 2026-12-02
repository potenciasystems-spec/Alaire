import { useMemo, useState } from 'react';
import { ArrowLeft, Disc3, Music, Play } from 'lucide-react';
import { MusicItem } from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { ArticleImage } from './ArticleImage';
import { ShareButtons } from './ShareButtons';

interface MusicViewProps {
  musicItems: MusicItem[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function MusicView({
  musicItems,
  activeSlug,
  onNavigate,
}: MusicViewProps) {
  const [selectedGenre, setSelectedGenre] = useState('Todos');

  const genres = useMemo(() => {
    const unique = Array.from(new Set(musicItems.map((m) => m.genre)));
    return ['Todos', ...unique];
  }, [musicItems]);

  const filtered = useMemo(() => {
    if (selectedGenre === 'Todos') return musicItems;
    return musicItems.filter((m) => m.genre === selectedGenre);
  }, [musicItems, selectedGenre]);

  const selected = activeSlug
    ? musicItems.find((m) => m.slug === activeSlug) || null
    : null;

  if (selected) {
    const embed = getVideoEmbedInfo(selected.youtubeUrl);
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/musica/${selected.slug}`
        : `/musica/${selected.slug}`;

    return (
      <div className="flex flex-col gap-6 pop-in-card">
        <div>
          <a
            href="/musica"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/musica');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Música</span>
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
                {selected.genre}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selected.artist}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.origin}</span>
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
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-light-tertiary dark:text-wave-magenta">
            <Music className="w-4 h-4" aria-hidden="true" />
            <span>Escena Musical del Sureste</span>
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
            Música y Sesiones En Vivo
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Información de lanzamientos, sesiones acústicas, reseñas de bandas locales y videoclips musicales en YouTube.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-3 border-y border-light-outline-variant dark:border-dark-outline-variant">
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-wave-blue text-white'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filtered.map((item) => (
          <a
            key={item.slug}
            href={`/musica/${item.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/musica/${item.slug}`);
            }}
            className="group h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:border-light-tertiary dark:hover:border-wave-magenta transition-all duration-300"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-brand-navy">
                <ArticleImage
                  src={item.coverImage}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-14 h-14 rounded-full bg-light-tertiary/90 text-white flex items-center justify-center shadow-xl play-beat">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Disc3 className="w-4 h-4 text-wave-amber" aria-hidden="true" />
                  <span>{item.artist}</span>
                </span>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-xs tabular-nums">
                  {item.duration}
                </span>
              </div>

              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="font-semibold text-light-tertiary dark:text-wave-magenta">
                    {item.genre}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.origin}</span>
                </div>

                <h2 className="font-headline text-lg font-bold text-light-on-surface dark:text-white group-hover:text-light-secondary dark:group-hover:text-wave-cyan transition-colors text-balance">
                  {item.title}
                </h2>

                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                  {item.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-light-secondary dark:text-wave-cyan">
                Ver nota y video
              </span>
              <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                YouTube
              </span>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
