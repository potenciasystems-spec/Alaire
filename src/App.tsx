import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BellRing,
  Headphones,
  Newspaper,
  Radio,
  Settings2,
  Users,
  Video,
  X,
} from 'lucide-react';
import { ArticleDetailModal } from './components/ArticleDetailModal';
import { BrandsView } from './components/BrandsView';
import { BreakingTicker } from './components/BreakingTicker';
import { CitizenVoiceView } from './components/CitizenVoiceView';
import { CmsGuideModal } from './components/CmsGuideModal';
import { CommunityView } from './components/CommunityView';
import { AL_AIRE_LOGO_URL, Header } from './components/Header';
import { LiveView } from './components/LiveView';
import { MusicView } from './components/MusicView';
import { NewsView } from './components/NewsView';
import { PodcastsView } from './components/PodcastsView';
import { PushNotificationPanel } from './components/PushNotificationPanel';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';
import { TopUtilityBar } from './components/TopUtilityBar';
import { VideosView } from './components/VideosView';
import {
  getRecent48HoursArticles,
  loadCmsArticles,
  loadCmsMusic,
  loadCmsPodcasts,
  loadCmsVideos,
  loadCommunityDirectory,
  loadInitialCitizenReports,
  loadLiveConfig,
  loadSchedule,
} from './data/cmsLoader';
import {
  Article,
  CitizenReport,
  CommunityDirectoryItem,
  NavSection,
  ReadingSettings,
} from './types/content';

const DEFAULT_READING_SETTINGS: ReadingSettings = {
  themeMode: 'light',
  darkTone: 'navy',
  fontSize: 'normal',
  contrast: 'standard',
};

const STORAGE_KEYS = {
  theme: 'al_aire_reading_settings',
  reports: 'al_aire_citizen_reports',
  community: 'al_aire_community_directory',
  founders: 'al_aire_founders_count',
  pushEnabled: 'al_aire_push_enabled',
};

interface ParsedRoute {
  section: NavSection;
  slug?: string;
}

function parseRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0 || parts[0] === 'en-vivo') {
    return { section: 'en-vivo' };
  }

  const [first, second] = parts;
  const slug = second ? decodeURIComponent(second) : undefined;

  if (first === 'noticias') return { section: 'noticias', slug };
  if (first === 'podcasts') return { section: 'podcasts', slug };
  if (first === 'videos') return { section: 'videos', slug };
  if (first === 'musica') return { section: 'musica', slug };
  if (first === 'voz-ciudadana') return { section: 'voz-ciudadana' };
  if (first === 'comunidad') return { section: 'comunidad' };
  if (first === 'marcas') return { section: 'marcas' };

  return { section: 'en-vivo' };
}

export default function App() {
  const articles = useMemo(() => loadCmsArticles(), []);
  const podcasts = useMemo(() => loadCmsPodcasts(), []);
  const videos = useMemo(() => loadCmsVideos(), []);
  const musicItems = useMemo(() => loadCmsMusic(), []);
  const recent48hArticles = useMemo(
    () => getRecent48HoursArticles(articles),
    [articles]
  );
  const urgentArticles = useMemo(
    () => articles.filter((a) => a.isUrgent),
    [articles]
  );
  const liveConfig = useMemo(() => loadLiveConfig(), []);
  const schedule = useMemo(() => loadSchedule(), []);

  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { section: 'en-vivo' }
  );
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const navigate = useCallback(
    (path: string, options?: { skipScrollTop?: boolean }) => {
      const normalized = path.startsWith('/') ? path : `/${path}`;
      if (typeof window !== 'undefined' && window.location.pathname !== normalized) {
        window.history.pushState({}, '', normalized);
      }
      setRoute(parseRoute(normalized));
      setSelectedArticle(null);
      if (typeof window !== 'undefined' && !options?.skipScrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
      setSelectedArticle(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const base = 'Al Aire';
    if (route.section === 'noticias' && route.slug) {
      const match = articles.find((a) => a.slug === route.slug);
      document.title = match ? `${match.title} | ${base}` : `Noticias | ${base}`;
      return;
    }
    if (route.section === 'podcasts' && route.slug) {
      const match = podcasts.find((p) => p.slug === route.slug);
      document.title = match ? `${match.title} | Podcasts | ${base}` : `Podcasts | ${base}`;
      return;
    }
    if (route.section === 'videos' && route.slug) {
      const match = videos.find((v) => v.slug === route.slug);
      document.title = match ? `${match.title} | Videos | ${base}` : `Videos | ${base}`;
      return;
    }
    if (route.section === 'musica' && route.slug) {
      const match = musicItems.find((m) => m.slug === route.slug);
      document.title = match ? `${match.title} | Música | ${base}` : `Música | ${base}`;
      return;
    }

    const sectionTitles: Record<NavSection, string> = {
      'en-vivo': `${base} — en vivo 24/7`,
      noticias: `Noticias | ${base}`,
      podcasts: `Podcasts | ${base}`,
      videos: `Videos | ${base}`,
      musica: `Música | ${base}`,
      'voz-ciudadana': `Voz Ciudadana | ${base}`,
      comunidad: `Comunidad | ${base}`,
      marcas: `90% de alcance | ${base}`,
    };
    document.title = sectionTitles[route.section];
  }, [route, articles, podcasts, videos, musicItems]);

  const [readingSettings, setReadingSettings] = useState<ReadingSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved) {
        return { ...DEFAULT_READING_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_READING_SETTINGS;
  });

  const [citizenReports, setCitizenReports] = useState<CitizenReport[]>(() => {
    const initial = loadInitialCitizenReports();
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.reports);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return initial;
  });

  const [communityItems, setCommunityItems] = useState<CommunityDirectoryItem[]>(() => {
    const initial = loadCommunityDirectory();
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.community);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return initial;
  });

  const [foundersCount, setFoundersCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.founders);
      if (saved) return Number(saved) || liveConfig.foundersCount;
    } catch {
      // ignore
    }
    return liveConfig.foundersCount;
  });

  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isPushModalOpen, setIsPushModalOpen] = useState(false);
  const [isCmsGuideOpen, setIsCmsGuideOpen] = useState(false);

  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'unsupported';
    }
    return Notification.permission;
  });

  const [pushEnabled, setPushEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.pushEnabled);
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const [urgentToast, setUrgentToast] = useState<Article | null>(null);

  // Apply reading & dark mode settings to <html>
  useEffect(() => {
    const root = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark =
      readingSettings.themeMode === 'dark' ||
      (readingSettings.themeMode === 'system' && prefersDark);

    root.classList.toggle('dark', isDark);
    root.setAttribute('data-dark-tone', readingSettings.darkTone);
    root.setAttribute('data-contrast', readingSettings.contrast);

    const fontMap = {
      normal: '16px',
      comfortable: '18px',
      large: '20px',
    };
    root.style.setProperty('--reader-font-size', fontMap[readingSettings.fontSize]);

    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(readingSettings));
    } catch {
      // ignore
    }
  }, [readingSettings]);

  const openArticleUrl = useCallback(
    (article: Article) => {
      navigate(`/noticias/${article.slug}`);
    },
    [navigate]
  );

  const dispatchUrgentAlert = useCallback(
    (article?: Article) => {
      const target = article || urgentArticles[0] || articles[0];
      if (!target) return;

      setUrgentToast(target);

      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          const notif = new Notification(`Al Aire · Última Hora (${target.municipality})`, {
            body: `${target.title} — ${target.excerpt}`,
            icon: AL_AIRE_LOGO_URL,
            tag: target.slug,
          });
          notif.onclick = () => {
            window.focus();
            openArticleUrl(target);
            notif.close();
          };
        } catch {
          // Some iframe sandboxes block Notification constructor; toast still renders cleanly
        }
      }
    },
    [urgentArticles, articles, openArticleUrl]
  );

  const handleRequestPush = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPushEnabled(true);
      localStorage.setItem(STORAGE_KEYS.pushEnabled, 'true');
      dispatchUrgentAlert(urgentArticles[0]);
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setNotificationPermission(result);
      setPushEnabled(true);
      localStorage.setItem(STORAGE_KEYS.pushEnabled, 'true');
      dispatchUrgentAlert(urgentArticles[0]);
    } catch {
      setPushEnabled(true);
      dispatchUrgentAlert(urgentArticles[0]);
    }
  };

  const handleTogglePush = () => {
    setPushEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEYS.pushEnabled, String(next));
      } catch {
        // ignore
      }
      if (next && urgentArticles[0]) {
        dispatchUrgentAlert(urgentArticles[0]);
      }
      return next;
    });
  };

  const handleOpenClub = useCallback(() => {
    if (route.section !== 'en-vivo') {
      navigate('/', { skipScrollTop: true });
    } else {
      setSelectedArticle(null);
    }

    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById('club-fundadores');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const nameField = document.getElementById('club-nombre-input') as HTMLInputElement | null;
        if (nameField) {
          window.setTimeout(() => nameField.focus({ preventScroll: true }), 450);
        }
        return;
      }
      attempts += 1;
      if (attempts < 15) {
        window.requestAnimationFrame(tryScroll);
      }
    };

    window.requestAnimationFrame(tryScroll);
  }, [route.section, navigate]);

  const handleJoinClub = (_member: { name: string; phone: string }) => {
    setFoundersCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(STORAGE_KEYS.founders, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleAddReport = (
    draft: Omit<CitizenReport, 'id' | 'timeLabel' | 'confirmations'>
  ) => {
    const created: CitizenReport = {
      ...draft,
      id: `rep-${Date.now()}`,
      timeLabel: 'Ahora',
      confirmations: 1,
    };
    setCitizenReports((prev) => {
      const next = [created, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleConfirmReport = (id: string) => {
    setCitizenReports((prev) => {
      const next = prev.map((rep) =>
        rep.id === id ? { ...rep, confirmations: rep.confirmations + 1 } : rep
      );
      try {
        localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleAddBusiness = (draft: Omit<CommunityDirectoryItem, 'id'>) => {
    const created: CommunityDirectoryItem = {
      ...draft,
      id: `com-${Date.now()}`,
    };
    setCommunityItems((prev) => {
      const next = [created, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.community, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return articles.filter((a) => a.slug !== selectedArticle.slug);
  }, [articles, selectedArticle]);

  return (
    <div className="min-h-screen flex flex-col pb-20 lg:pb-0 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
      {/* Top Location + Real-Time Weather + Real-Time Clock Bar */}
      <TopUtilityBar
        themeMode={readingSettings.themeMode}
        urgentCount={urgentArticles.length}
        pushEnabled={pushEnabled}
        onOpenPushPanel={() => setIsPushModalOpen(true)}
        onOpenThemeCustomizer={() => setIsThemeModalOpen(true)}
      />

      {/* Main 3-Zone Header (Strictly Logo + Name "Al Aire") */}
      <Header
        activeSection={route.section}
        onNavigate={navigate}
        onOpenClubModal={handleOpenClub}
      />

      {/* Rolling 48-Hour Breaking News Ticker ("Última Hora") */}
      <BreakingTicker
        recentArticles={recent48hArticles}
        onSelectArticle={openArticleUrl}
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {route.section === 'en-vivo' && (
          <LiveView
            liveConfig={liveConfig}
            schedule={schedule}
            citizenReports={citizenReports}
            articles={articles}
            foundersCount={foundersCount}
            onJoinClub={handleJoinClub}
            onSelectArticle={openArticleUrl}
            onNavigate={navigate}
          />
        )}

        {route.section === 'noticias' && (
          <NewsView
            articles={articles}
            activeSlug={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.section === 'podcasts' && (
          <PodcastsView
            podcasts={podcasts}
            activeSlug={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.section === 'videos' && (
          <VideosView
            videos={videos}
            activeSlug={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.section === 'musica' && (
          <MusicView
            musicItems={musicItems}
            activeSlug={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.section === 'voz-ciudadana' && (
          <CitizenVoiceView
            reports={citizenReports}
            onAddReport={handleAddReport}
            onConfirmReport={handleConfirmReport}
          />
        )}

        {route.section === 'comunidad' && (
          <CommunityView
            items={communityItems}
            onAddBusiness={handleAddBusiness}
          />
        )}

        {route.section === 'marcas' && <BrandsView />}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant mt-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center text-sm">
            <span className="font-headline font-bold text-light-primary dark:text-white">
              Al Aire
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <a
              href="/marcas"
              onClick={(e) => {
                e.preventDefault();
                navigate('/marcas');
              }}
              className="text-light-secondary dark:text-wave-cyan hover:underline"
            >
              90% de alcance
            </a>
            <button
              type="button"
              onClick={() => setIsCmsGuideOpen(true)}
              aria-label="Configuración editorial"
              title="Configuración editorial"
              className="inline-flex items-center justify-center p-1.5 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-white transition-colors"
            >
              <Settings2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur border-t border-light-outline-variant dark:border-dark-outline-variant px-2 flex items-center justify-around"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            route.section === 'en-vivo'
              ? 'text-light-primary dark:text-wave-cyan'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Radio className="w-5 h-5" aria-hidden="true" />
          <span>En Vivo</span>
        </a>

        <a
          href="/noticias"
          onClick={(e) => {
            e.preventDefault();
            navigate('/noticias');
          }}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            route.section === 'noticias'
              ? 'text-light-primary dark:text-wave-cyan'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Newspaper className="w-5 h-5" aria-hidden="true" />
          <span>Noticias</span>
        </a>

        <a
          href="/podcasts"
          onClick={(e) => {
            e.preventDefault();
            navigate('/podcasts');
          }}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            route.section === 'podcasts'
              ? 'text-light-primary dark:text-wave-cyan'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Headphones className="w-5 h-5" aria-hidden="true" />
          <span>Podcasts</span>
        </a>

        <a
          href="/videos"
          onClick={(e) => {
            e.preventDefault();
            navigate('/videos');
          }}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            route.section === 'videos'
              ? 'text-light-primary dark:text-wave-cyan'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Video className="w-5 h-5" aria-hidden="true" />
          <span>Videos</span>
        </a>

        <a
          href="/comunidad"
          onClick={(e) => {
            e.preventDefault();
            navigate('/comunidad');
          }}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            route.section === 'comunidad'
              ? 'text-light-primary dark:text-wave-cyan'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Users className="w-5 h-5" aria-hidden="true" />
          <span>Comunidad</span>
        </a>
      </nav>

      {/* Urgent Push Notification In-App Toast */}
      {urgentToast && (
        <div
          role="alert"
          className="fixed bottom-18 lg:bottom-6 right-4 z-40 max-w-sm bg-brand-navy text-white border border-wave-magenta/60 rounded-2xl p-4 shadow-2xl flex items-start gap-3 pop-in-card"
        >
          <BellRing className="w-5 h-5 text-wave-magenta shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold text-wave-magenta uppercase tracking-wide">
              Alerta Urgente · {urgentToast.municipality}
            </div>
            <a
              href={`/noticias/${urgentToast.slug}`}
              onClick={(e) => {
                e.preventDefault();
                openArticleUrl(urgentToast);
                setUrgentToast(null);
              }}
              className="block text-left font-headline text-sm font-bold text-white hover:underline mt-0.5 line-clamp-2"
            >
              {urgentToast.title}
            </a>
            <p className="text-xs text-slate-300 mt-1 line-clamp-2">
              {urgentToast.excerpt}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setUrgentToast(null)}
            aria-label="Cerrar alerta urgente"
            className="text-slate-400 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Modals */}
      <ArticleDetailModal
        article={selectedArticle}
        relatedArticles={relatedArticles}
        onClose={() => setSelectedArticle(null)}
        onSelectArticle={(article) => openArticleUrl(article)}
      />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        settings={readingSettings}
        onChange={setReadingSettings}
        onClose={() => setIsThemeModalOpen(false)}
      />

      <PushNotificationPanel
        isOpen={isPushModalOpen}
        permission={notificationPermission}
        pushEnabled={pushEnabled}
        urgentArticles={urgentArticles}
        onRequestPush={handleRequestPush}
        onSendTestNotification={(art) => dispatchUrgentAlert(art)}
        onToggleEnabled={handleTogglePush}
        onSelectArticle={(art) => openArticleUrl(art)}
        onClose={() => setIsPushModalOpen(false)}
      />

      <CmsGuideModal
        isOpen={isCmsGuideOpen}
        onClose={() => setIsCmsGuideOpen(false)}
      />
    </div>
  );
}
