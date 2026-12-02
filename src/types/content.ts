export type NavSection =
  | 'en-vivo'
  | 'noticias'
  | 'podcasts'
  | 'videos'
  | 'musica'
  | 'voz-ciudadana'
  | 'comunidad'
  | 'marcas';

export type ArticleCategory =
  | 'Última Hora'
  | 'Noticias'
  | 'Blog Regional'
  | 'Podcasts'
  | 'Cultura y Sabor';

export type Municipality =
  | 'Coatzacoalcos'
  | 'Minatitlán'
  | 'Acayucan'
  | 'Sureste de Veracruz';

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory | string;
  municipality: Municipality | string;
  publishedAt: string;
  isUrgent: boolean;
  featured: boolean;
  author: string;
  readTime: string;
  coverImage?: string;
  videoUrl?: string;
  excerpt: string;
  tags: string[];
  body: string;
}

export interface PodcastItem {
  slug: string;
  title: string;
  episode: number;
  host: string;
  series: string;
  duration: string;
  publishedAt: string;
  youtubeUrl: string;
  coverImage?: string;
  excerpt: string;
  body: string;
}

export interface VideoItem {
  slug: string;
  title: string;
  category: string;
  duration: string;
  author: string;
  publishedAt: string;
  youtubeUrl: string;
  coverImage?: string;
  excerpt: string;
  body: string;
}

export interface MusicItem {
  slug: string;
  title: string;
  artist: string;
  genre: string;
  origin: string;
  duration: string;
  publishedAt: string;
  youtubeUrl: string;
  coverImage?: string;
  excerpt: string;
  body: string;
}

export type CommunityCategory =
  | 'Restaurantes'
  | 'Comercios'
  | 'Servicios'
  | 'Eventos';

export interface CommunityDirectoryItem {
  id: string;
  name: string;
  category: CommunityCategory;
  zone: string;
  city: string;
  description: string;
  contact?: string;
  featured?: boolean;
}

export interface LiveConfig {
  isLive: boolean;
  currentShow: string;
  host: string;
  description: string;
  streamUrl?: string;
  viewerCount: number;
  nextShowTime: string;
  nextShowTitle: string;
  foundersCount: number;
  foundersGoal: number;
}

export interface ScheduleItem {
  time: string;
  title: string;
  category: string;
  description: string;
  isLive: boolean;
}

export type CitizenCategory = 'Tráfico y Vías' | 'Clima' | 'Servicios' | 'Eventos';

export interface CitizenReport {
  id: string;
  zone: string;
  municipality: string;
  category: CitizenCategory;
  description: string;
  timeLabel: string;
  confirmations: number;
  x: number;
  y: number;
}

export type ThemeMode = 'light' | 'dark' | 'system';
export type DarkTone = 'navy' | 'oled' | 'sepia';
export type ReaderFontSize = 'normal' | 'comfortable' | 'large';
export type ContrastMode = 'standard' | 'high';

export interface ReadingSettings {
  themeMode: ThemeMode;
  darkTone: DarkTone;
  fontSize: ReaderFontSize;
  contrast: ContrastMode;
}
