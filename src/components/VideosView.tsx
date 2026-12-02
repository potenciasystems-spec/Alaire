import { useMemo, useState } from 'react';
import { ArrowLeft, Play, Video } from 'lucide-react';
import { VideoItem } from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { ArticleImage } from './ArticleImage';
import { ShareButtons } from './ShareButtons';

interface VideosViewProps {
  videos: VideoItem[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function VideosView({ videos, activeSlug, onNavigate }: VideosViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(videos.map((v) => v.category)));
    return ['Todos', ...unique];
  }, [videos]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Todos') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const selected = activeSlug
    ? videos.find((v) => v.slug === activeSlug) || null
    : null;

  if (selected) {
    const embed = getVideoEmbedInfo(selected.youtubeUrl);
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/videos/${selected.slug}`
        : `/videos/${selected.slug}`;

    return (
      <div className="flex flex-col gap-6 pop-in-card">
        <div>
          <a
            href="/videos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/videos');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Videos</span>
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
              <span className="font-bold text-wave-amber">{selected.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.author}</span>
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
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-wave-amber">
            <Video className="w-4 h-4" aria-hidden="true" />
            <span>Videoteca Al Aire · YouTube</span>
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
            Videos Destacados
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Documentales, reportajes, gastronomía, tecnología y recorridos de la región insertados directamente desde YouTube.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-3 border-y border-light-outline-variant dark:border-dark-outline-variant">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-wave-blue text-white'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {filtered.map((vid) => (
          <a
            key={vid.slug}
            href={`/videos/${vid.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/videos/${vid.slug}`);
            }}
            className="group h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:border-wave-amber/70 transition-all duration-300"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-brand-navy">
                <ArticleImage
                  src={vid.coverImage}
                  alt={vid.title}
                  fallbackTitle={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-12 h-12 rounded-full bg-white/25 backdrop-blur text-white flex items-center justify-center play-beat">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-xs tabular-nums">
                  {vid.duration}
                </span>
              </div>

              <div className="p-4 flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-wave-amber">
                  {vid.category}
                </span>
                <h2 className="font-headline text-base font-bold text-light-on-surface dark:text-white group-hover:text-light-secondary dark:group-hover:text-wave-cyan transition-colors line-clamp-2">
                  {vid.title}
                </h2>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                  {vid.excerpt}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>{vid.author}</span>
              <span className="font-mono tabular-nums">{vid.duration}</span>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
