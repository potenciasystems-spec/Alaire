import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavSection } from '../types/content';

export const AL_AIRE_LOGO_URL = 'https://i.imgur.com/gIS4ya6.jpeg';
export const AL_AIRE_LOGO_FALLBACK = '/src/assets/images/al_aire_logo_1796171080049.jpg';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (path: string) => void;
  onOpenClubModal: () => void;
}

const NAV_ITEMS: { id: NavSection; path: string; label: string }[] = [
  { id: 'en-vivo', path: '/', label: 'En Vivo' },
  { id: 'noticias', path: '/noticias', label: 'Noticias' },
  { id: 'podcasts', path: '/podcasts', label: 'Podcasts' },
  { id: 'videos', path: '/videos', label: 'Videos' },
  { id: 'musica', path: '/musica', label: 'Música' },
  { id: 'voz-ciudadana', path: '/voz-ciudadana', label: 'Voz Ciudadana' },
  { id: 'comunidad', path: '/comunidad', label: 'Comunidad' },
  { id: 'marcas', path: '/marcas', label: 'Marcas' },
];

export function Header({
  activeSection,
  onNavigate,
  onOpenClubModal,
}: HeaderProps) {
  const [logoSrc, setLogoSrc] = useState(AL_AIRE_LOGO_URL);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Exclusively Logo + Name "Al Aire" */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded-lg group"
          aria-label="Ir al inicio de Al Aire"
        >
          <img
            src={logoSrc}
            alt="Logotipo Al Aire"
            referrerPolicy="no-referrer"
            onError={() => setLogoSrc(AL_AIRE_LOGO_FALLBACK)}
            className="w-10 h-10 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          <span className="font-headline text-xl font-extrabold tracking-tight text-light-primary dark:text-white whitespace-nowrap shrink-0">
            Al Aire
          </span>
        </a>

        {/* Zone 2: Single-line URL-routed navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`py-1.5 text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                  isActive
                    ? 'text-light-primary dark:text-white border-light-tertiary dark:border-wave-magenta'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant border-transparent hover:text-light-primary dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenClubModal}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 rounded-xl bg-light-primary dark:bg-wave-blue text-light-on-primary dark:text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-light-primary-container dark:hover:opacity-95 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            Club de Fundadores
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="lg:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-4 py-3 grid grid-cols-2 gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-light-primary dark:bg-wave-blue text-white'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
