import { useMemo, useState } from 'react';
import { ArrowLeft, ExternalLink, PlayCircle, Search, X } from 'lucide-react';
import { Article } from '../types/content';
import { formatRelativeDateEs, getVideoEmbedInfo } from '../utils/markdown';
import { renderMarkdownBlocks } from '../utils/renderMarkdown';
import { ArticleImage } from './ArticleImage';
import { ShareButtons } from './ShareButtons';

interface NewsViewProps {
  articles: Article[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

const CATEGORIES = [
  'Todo',
  'Última Hora',
  'Noticias',
  'Blog Regional',
  'Podcasts',
  'Cultura y Sabor',
];

const MUNICIPALITIES = [
  'Todo el Sureste',
  'Coatzacoalcos',
  'Minatitlán',
  'Acayucan',
];

export function NewsView({ articles, activeSlug, onNavigate }: NewsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todo');
  const [selectedMunicipality, setSelectedMunicipality] = useState('Todo el Sureste');
  const [subInput, setSubInput] = useState('');
  const [subFeedback, setSubFeedback] = useState<string | null>(null);

  const selectedArticle = useMemo(() => {
    if (!activeSlug) return null;
    return articles.find((a) => a.slug === activeSlug) || null;
  }, [articles, activeSlug]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'Todo' || article.category === selectedCategory;

      const matchesMunicipality =
        selectedMunicipality === 'Todo el Sureste' ||
        article.municipality === selectedMunicipality;

      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.body.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.municipality.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesMunicipality && matchesQuery;
    });
  }, [articles, searchQuery, selectedCategory, selectedMunicipality]);

  if (activeSlug) {
    if (!selectedArticle) {
      return (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-10 text-center flex flex-col items-center gap-4 pop-in-card">
          <h1 className="font-headline text-2xl font-bold text-light-primary dark:text-white">
            No encontramos esta noticia
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Es posible que la nota haya sido movida o el enlace esté incompleto.
          </p>
          <a
            href="/noticias"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/noticias');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Ir al archivo de noticias</span>
          </a>
        </div>
      );
    }

    const videoEmbed = getVideoEmbedInfo(selectedArticle.videoUrl);
    const articleUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/noticias/${selectedArticle.slug}`
        : `/noticias/${selectedArticle.slug}`;
    const relatedArticles = articles.filter((a) => a.slug !== selectedArticle.slug).slice(0, 3);

    return (
      <div className="flex flex-col gap-6 pop-in-card">
        <div>
          <a
            href="/noticias"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/noticias');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a todas las noticias</span>
          </a>
        </div>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden shadow-sm">
          <ArticleImage
            src={selectedArticle.coverImage}
            alt={selectedArticle.title}
            fallbackTitle={selectedArticle.title}
            className="w-full h-64 sm:h-96 object-cover"
          />

          <div className="px-5 sm:px-10 py-7 sm:py-9">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mb-3">
                <span className="font-bold text-light-tertiary dark:text-wave-magenta">
                  {selectedArticle.isUrgent ? 'URGENTE' : selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.municipality}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedArticle.readTime}</span>
              </div>

              <h1 className="font-headline text-2xl sm:text-4xl font-extrabold text-light-primary dark:text-white leading-tight text-balance">
                {selectedArticle.title}
              </h1>

              <div className="mt-4 flex flex-col gap-4 pb-6 border-b border-light-outline-variant dark:border-dark-outline-variant text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Por {selectedArticle.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time className="font-mono tabular-nums" dateTime={selectedArticle.publishedAt}>
                    {formatRelativeDateEs(selectedArticle.publishedAt)}
                  </time>
                </div>

                <ShareButtons
                  title={selectedArticle.title}
                  url={articleUrl}
                  summary={selectedArticle.excerpt}
                />
              </div>

              <p className="mt-6 text-base sm:text-xl font-medium text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                {selectedArticle.excerpt}
              </p>

              {videoEmbed && (
                <div className="my-7 rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-brand-navy">
                  <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/10 text-xs text-white">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <PlayCircle className="w-4 h-4 text-wave-cyan" aria-hidden="true" />
                      <span>Video adjunto · {videoEmbed.provider}</span>
                    </span>
                    {selectedArticle.videoUrl && (
                      <a
                        href={selectedArticle.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-wave-cyan hover:underline"
                      >
                        <span>Abrir en {videoEmbed.provider}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {videoEmbed.type === 'iframe' ? (
                    <div className="aspect-video w-full">
                      <iframe
                        src={videoEmbed.src}
                        title={`Video: ${selectedArticle.title}`}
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

              <div className="reader-prose mt-5">
                {renderMarkdownBlocks(selectedArticle.body)}
              </div>

              <div className="mt-8 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <ShareButtons
                  title={selectedArticle.title}
                  url={articleUrl}
                  summary={selectedArticle.excerpt}
                />
              </div>

              {selectedArticle.tags.length > 0 && (
                <div className="mt-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="font-semibold">Temas:</span>
                  {selectedArticle.tags.map((tag, idx) => (
                    <span key={tag}>
                      {tag}
                      {idx < selectedArticle.tags.length - 1 && (
                        <span className="ml-2 text-light-outline" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="font-headline text-xl font-bold text-light-primary dark:text-white">
              Más noticias recientes del sureste
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/noticias/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/noticias/${rel.slug}`);
                  }}
                  className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-wave-cyan hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-xs text-light-secondary dark:text-wave-cyan font-semibold mb-1">
                      {rel.category} · {rel.municipality}
                    </div>
                    <h3 className="font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {formatRelativeDateEs(rel.publishedAt)}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  const featuredStory =
    filteredArticles.find((a) => a.featured) || filteredArticles[0] || null;
  const gridStories = featuredStory
    ? filteredArticles.filter((a) => a.slug !== featuredStory.slug)
    : [];

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todo');
    setSelectedMunicipality('Todo el Sureste');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subInput.trim().length < 5) {
      setSubFeedback('Ingresa tu correo electrónico o WhatsApp a 10 dígitos.');
      return;
    }
    setSubInput('');
    setSubFeedback('Suscripción activa. Recibirás cada nueva nota regional directo.');
  };

  return (
    <div className="flex flex-col gap-8 pop-in-card">
      {/* Editorial Header + Search + Category Filters */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-light-secondary dark:text-wave-cyan tracking-wide">
            Redacción Sureste · Coatzacoalcos, Minatitlán y Acayucan
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
            Noticias y Blog Regional de Veracruz
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Crónicas locales, movilidad, economía portuaria y cultura del sureste veracruzano sin filtros ni algoritmos.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <label className="relative flex-1">
              <span className="sr-only">Buscar noticias y artículos por palabra clave</span>
              <Search
                className="w-4 h-4 text-light-outline dark:text-dark-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar noticias, temas, colonias, autores..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline text-sm focus:border-light-secondary dark:focus:border-wave-cyan focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-outline hover:text-light-on-surface dark:hover:text-white"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Municipio:
              </span>
              {MUNICIPALITIES.map((city) => {
                const active = selectedMunicipality === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedMunicipality(city)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-white'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por categoría">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-wave-blue text-white'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container/80'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
        </div>
      </section>

      {filteredArticles.length === 0 ? (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-10 text-center flex flex-col items-center gap-3">
          <h2 className="font-headline text-xl font-bold text-light-primary dark:text-white">
            No encontramos artículos con esos criterios
          </h2>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Prueba buscando otro término o limpia los filtros de categoría y municipio para ver todo el archivo.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-2 px-4 py-2 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold"
          >
            Mostrar todas las noticias
          </button>
        </div>
      ) : (
        <>
          {/* Featured Story (8 cols) + Direct Newsletter Box (4 cols) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {featuredStory && (
              <article className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 hover:border-light-secondary dark:hover:border-wave-cyan transition-colors">
                <a
                  href={`/noticias/${featuredStory.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/noticias/${featuredStory.slug}`);
                  }}
                  className="md:col-span-6 relative block overflow-hidden group"
                >
                  <ArticleImage
                    src={featuredStory.coverImage}
                    alt={featuredStory.title}
                    fallbackTitle={featuredStory.title}
                    className="w-full h-full min-h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {featuredStory.videoUrl && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-navy/90 text-white text-xs font-semibold">
                      <PlayCircle className="w-3.5 h-3.5 text-wave-cyan" aria-hidden="true" />
                      <span>Video incluido</span>
                    </span>
                  )}
                </a>

                <div className="md:col-span-6 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span className="font-bold text-light-tertiary dark:text-wave-magenta">
                        {featuredStory.isUrgent ? 'Nota Urgente' : featuredStory.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredStory.municipality}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{featuredStory.readTime}</span>
                    </div>

                    <a
                      href={`/noticias/${featuredStory.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/noticias/${featuredStory.slug}`);
                      }}
                      className="hover:underline"
                    >
                      <h2 className="font-headline text-xl sm:text-2xl font-bold text-light-primary dark:text-white leading-snug text-balance">
                        {featuredStory.title}
                      </h2>
                    </a>

                    <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed text-pretty">
                      {featuredStory.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Por {featuredStory.author}
                    </span>
                    <a
                      href={`/noticias/${featuredStory.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/noticias/${featuredStory.slug}`);
                      }}
                      className="text-sm font-semibold text-light-secondary dark:text-wave-cyan hover:underline whitespace-nowrap"
                    >
                      Leer nota completa
                    </a>
                  </div>
                </div>
              </article>
            )}

            {/* Direct Alert Box */}
            <aside className="lg:col-span-4 bg-brand-navy text-white rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-wave-amber tracking-wide">
                  Al Aire Directo
                </span>
                <h2 className="font-headline text-xl font-bold text-white leading-snug text-balance">
                  Que las noticias de Veracruz lleguen directo a ti
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed text-pretty">
                  En redes solo ves el 10%. Suscríbete gratis y recibe cada artículo regional en tu correo o WhatsApp al instante.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-200">
                    Correo o WhatsApp
                  </span>
                  <input
                    type="text"
                    value={subInput}
                    onChange={(e) => setSubInput(e.target.value)}
                    placeholder="tu@correo.com o 921 123 4567"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 text-sm focus:border-wave-cyan focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-light-tertiary text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  Suscribirme al boletín
                </button>
                {subFeedback && (
                  <p role="status" className="text-xs font-semibold text-wave-cyan">
                    {subFeedback}
                  </p>
                )}
              </form>
            </aside>
          </section>

          {/* Remaining Articles Grid */}
          {gridStories.length > 0 && (
            <section className="flex flex-col gap-5">
              <h2 className="font-headline text-2xl font-bold text-light-on-surface dark:text-white">
                Crónicas, podcasts y archivo regional
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {gridStories.map((article) => (
                  <a
                    key={article.slug}
                    href={`/noticias/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/noticias/${article.slug}`);
                    }}
                    className="group h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-light-secondary dark:hover:border-wave-cyan"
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

                        <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                      <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {formatRelativeDateEs(article.publishedAt)}
                      </span>
                      <span className="text-sm font-semibold text-light-secondary dark:text-wave-cyan group-hover:underline whitespace-nowrap">
                        Ver detalle
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
