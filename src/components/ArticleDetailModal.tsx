import { useEffect } from 'react';
import { ExternalLink, PlayCircle, X } from 'lucide-react';
import { Article } from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { renderMarkdownBlocks } from '../utils/renderMarkdown';
import { ArticleImage } from './ArticleImage';
import { ShareButtons } from './ShareButtons';

interface ArticleDetailModalProps {
  article: Article | null;
  relatedArticles: Article[];
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticleDetailModal({
  article,
  relatedArticles,
  onClose,
  onSelectArticle,
}: ArticleDetailModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  const videoEmbed = getVideoEmbedInfo(article.videoUrl);
  const articleUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/noticias/${article.slug}`
      : `/noticias/${article.slug}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-detail-title"
      onClick={onClose}
    >
      <article
        className="w-full max-w-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden my-4 shadow-2xl pop-in-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur border-b border-light-outline-variant dark:border-dark-outline-variant px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="font-semibold text-light-tertiary dark:text-wave-magenta">
              {article.isUrgent ? 'URGENTE' : article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.municipality}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de noticia"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cover Media */}
        <ArticleImage
          src={article.coverImage}
          alt={article.title}
          fallbackTitle={article.title}
          className="w-full h-56 sm:h-72 object-cover"
        />

        {/* Editorial Body */}
        <div className="px-5 sm:px-8 py-6 sm:py-8">
          <div className="max-w-2xl mx-auto">
            <h2
              id="article-detail-title"
              className="font-headline text-2xl sm:text-3xl font-extrabold text-light-primary dark:text-white leading-tight text-balance"
            >
              {article.title}
            </h2>

            <div className="mt-3 flex flex-col gap-4 pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Por {article.author}
                </span>
                <span aria-hidden="true">·</span>
                <time className="font-mono tabular-nums" dateTime={article.publishedAt}>
                  {formatRelativeDateEs(article.publishedAt)}
                </time>
              </div>

              <ShareButtons
                title={article.title}
                url={articleUrl}
                summary={article.excerpt}
              />
            </div>

            <p className="mt-5 text-base sm:text-lg font-medium text-light-on-surface dark:text-dark-on-surface leading-relaxed">
              {article.excerpt}
            </p>

            {/* Optional Embedded Video from CMS */}
            {videoEmbed && (
              <div className="my-6 rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-brand-navy">
                <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10 text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <PlayCircle className="w-4 h-4 text-wave-cyan" aria-hidden="true" />
                    <span>Video adjunto · {videoEmbed.provider}</span>
                  </span>
                  {article.videoUrl && (
                    <a
                      href={article.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-wave-cyan hover:underline"
                    >
                      <span>Abrir original</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                {videoEmbed.type === 'iframe' ? (
                  <div className="aspect-video w-full">
                    <iframe
                      src={videoEmbed.src}
                      title={`Video: ${article.title}`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video controls className="w-full aspect-video bg-black" src={videoEmbed.src}>
                    Tu navegador no soporta reproducción directa de video.
                  </video>
                )}
              </div>
            )}

            <div className="reader-prose mt-4">
              {renderMarkdownBlocks(article.body)}
            </div>

            <div className="mt-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <ShareButtons
                title={article.title}
                url={articleUrl}
                summary={article.excerpt}
              />
            </div>

            {article.tags.length > 0 && (
              <div className="mt-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="font-semibold">Temas:</span>
                {article.tags.map((tag, idx) => (
                  <span key={tag}>
                    {tag}
                    {idx < article.tags.length - 1 && (
                      <span className="ml-2 text-light-outline" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-8 pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <h3 className="font-headline text-base font-bold text-light-primary dark:text-white mb-3">
                  Más noticias recientes del sureste
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedArticles.slice(0, 2).map((rel) => (
                    <a
                      key={rel.slug}
                      href={`/noticias/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(rel);
                      }}
                      className="text-left p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-wave-cyan transition-colors"
                    >
                      <div className="text-xs text-light-secondary dark:text-wave-cyan font-semibold mb-1">
                        {rel.category} · {rel.municipality}
                      </div>
                      <div className="font-headline text-sm font-bold text-light-on-surface dark:text-dark-on-surface line-clamp-2">
                        {rel.title}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
