import { useState } from 'react';
import { Pause, Play, Radio } from 'lucide-react';
import { Article } from '../types/content';

interface BreakingTickerProps {
  recentArticles: Article[];
  onSelectArticle: (article: Article) => void;
}

export function BreakingTicker({
  recentArticles,
  onSelectArticle,
}: BreakingTickerProps) {
  const [paused, setPaused] = useState(false);

  if (recentArticles.length === 0) {
    return null;
  }

  // Duplicate list once for seamless continuous CSS marquee loop
  const loopedItems = [...recentArticles, ...recentArticles];

  return (
    <section
      aria-label="Última Hora — Contenidos recientes de las últimas 48 horas"
      className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-11 flex items-center gap-3">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0 pr-2.5 sm:pr-3 border-r border-light-outline-variant dark:border-dark-outline-variant">
          <span
            className="w-2 h-2 rounded-full bg-light-tertiary dark:bg-wave-magenta live-glow-dot shrink-0"
            aria-hidden="true"
          />
          <span className="font-headline text-[11px] sm:text-xs font-bold tracking-wide text-light-tertiary dark:text-wave-magenta whitespace-nowrap uppercase">
            Última Hora<span className="hidden sm:inline"> · 48h</span>
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track items-center" data-paused={paused ? 'true' : 'false'}>
            {loopedItems.map((article, index) => (
              <a
                key={`${article.slug}-${index}`}
                href={`/noticias/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(article);
                }}
                className="group inline-flex items-center gap-2.5 px-4 py-1 text-left whitespace-nowrap hover:text-light-secondary dark:hover:text-wave-cyan transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-light-secondary dark:text-wave-cyan">
                  <Radio className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{article.category}</span>
                </span>
                <span className="text-sm font-bold text-light-on-surface dark:text-dark-on-surface group-hover:underline">
                  {article.title}:
                </span>
                <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[420px] truncate">
                  {article.excerpt}
                </span>
                <span className="text-light-outline dark:text-dark-outline px-2" aria-hidden="true">
                  ·
                </span>
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Reanudar barra de última hora' : 'Pausar barra de última hora'}
          className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          {paused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
