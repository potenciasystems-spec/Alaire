import comunidadJson from '../../content/config/comunidad.json';
import liveJson from '../../content/config/live.json';
import parrillaJson from '../../content/config/parrilla.json';
import vozJson from '../../content/config/voz.json';
import {
  Article,
  CitizenReport,
  CommunityDirectoryItem,
  LiveConfig,
  MusicItem,
  PodcastItem,
  ScheduleItem,
  VideoItem,
} from '../types/content';
import { getYouTubeThumbnail, parseFrontmatter } from '../utils/markdown';

const rawArticleFiles = import.meta.glob('/content/noticias/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const rawPodcastFiles = import.meta.glob('/content/podcasts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const rawVideoFiles = import.meta.glob('/content/videos/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const rawMusicFiles = import.meta.glob('/content/musica/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function sortByDateDesc<T extends { publishedAt: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export function loadCmsArticles(): Article[] {
  const parsed: Article[] = Object.entries(rawArticleFiles).map(([filepath, raw]) => {
    const filename = filepath.split('/').pop() || 'articulo.md';
    const slug = filename.replace(/\.md$/, '');
    const { data, content } = parseFrontmatter(raw);
    const videoUrl = data.videoUrl ? String(data.videoUrl) : undefined;

    return {
      slug,
      title: String(data.title || 'Sin título'),
      category: String(data.category || 'Noticias'),
      municipality: String(data.municipality || 'Sureste de Veracruz'),
      publishedAt: String(data.publishedAt || new Date().toISOString()),
      isUrgent: Boolean(data.isUrgent),
      featured: Boolean(data.featured),
      author: String(data.author || 'Redacción Al Aire'),
      readTime: String(data.readTime || '3 min lectura'),
      coverImage: data.coverImage ? String(data.coverImage) : getYouTubeThumbnail(videoUrl),
      videoUrl,
      excerpt: String(data.excerpt || ''),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      body: content,
    };
  });

  return sortByDateDesc(parsed);
}

export function loadCmsPodcasts(): PodcastItem[] {
  const parsed: PodcastItem[] = Object.entries(rawPodcastFiles).map(([filepath, raw]) => {
    const filename = filepath.split('/').pop() || 'podcast.md';
    const slug = filename.replace(/\.md$/, '');
    const { data, content } = parseFrontmatter(raw);
    const youtubeUrl = String(data.youtubeUrl || '');

    return {
      slug,
      title: String(data.title || 'Episodio Al Aire'),
      episode: Number(data.episode || 1),
      host: String(data.host || 'Al Aire'),
      series: String(data.series || 'Voces del Istmo'),
      duration: String(data.duration || '30 min'),
      publishedAt: String(data.publishedAt || new Date().toISOString()),
      youtubeUrl,
      coverImage: data.coverImage ? String(data.coverImage) : getYouTubeThumbnail(youtubeUrl),
      excerpt: String(data.excerpt || ''),
      body: content,
    };
  });

  return sortByDateDesc(parsed);
}

export function loadCmsVideos(): VideoItem[] {
  const parsed: VideoItem[] = Object.entries(rawVideoFiles).map(([filepath, raw]) => {
    const filename = filepath.split('/').pop() || 'video.md';
    const slug = filename.replace(/\.md$/, '');
    const { data, content } = parseFrontmatter(raw);
    const youtubeUrl = String(data.youtubeUrl || '');

    return {
      slug,
      title: String(data.title || 'Video Al Aire'),
      category: String(data.category || 'Reportajes'),
      duration: String(data.duration || '08:00'),
      author: String(data.author || 'Al Aire Producción'),
      publishedAt: String(data.publishedAt || new Date().toISOString()),
      youtubeUrl,
      coverImage: data.coverImage ? String(data.coverImage) : getYouTubeThumbnail(youtubeUrl),
      excerpt: String(data.excerpt || ''),
      body: content,
    };
  });

  return sortByDateDesc(parsed);
}

export function loadCmsMusic(): MusicItem[] {
  const parsed: MusicItem[] = Object.entries(rawMusicFiles).map(([filepath, raw]) => {
    const filename = filepath.split('/').pop() || 'musica.md';
    const slug = filename.replace(/\.md$/, '');
    const { data, content } = parseFrontmatter(raw);
    const youtubeUrl = String(data.youtubeUrl || '');

    return {
      slug,
      title: String(data.title || 'Tema Musical'),
      artist: String(data.artist || 'Talento Sureste'),
      genre: String(data.genre || 'Sesión En Vivo'),
      origin: String(data.origin || 'Coatzacoalcos, Veracruz'),
      duration: String(data.duration || '4:00'),
      publishedAt: String(data.publishedAt || new Date().toISOString()),
      youtubeUrl,
      coverImage: data.coverImage ? String(data.coverImage) : getYouTubeThumbnail(youtubeUrl),
      excerpt: String(data.excerpt || ''),
      body: content,
    };
  });

  return sortByDateDesc(parsed);
}

export function getRecent48HoursArticles(articles: Article[]): Article[] {
  if (articles.length === 0) return [];
  const newestTs = Math.max(...articles.map((a) => new Date(a.publishedAt).getTime()));
  const nowTs = Date.now();
  const useSystemNow = Math.abs(nowTs - newestTs) <= 7 * 24 * 60 * 60 * 1000;
  const referenceTs = useSystemNow ? nowTs : newestTs;
  const twoDaysMs = 48 * 60 * 60 * 1000;

  return articles.filter((article) => {
    const pubTs = new Date(article.publishedAt).getTime();
    return referenceTs - pubTs <= twoDaysMs && pubTs <= referenceTs + 60 * 60 * 1000;
  });
}

export function loadLiveConfig(): LiveConfig {
  return liveJson as LiveConfig;
}

export function loadSchedule(): ScheduleItem[] {
  return (parrillaJson as { items: ScheduleItem[] }).items;
}

export function loadInitialCitizenReports(): CitizenReport[] {
  return (vozJson as { reports: CitizenReport[] }).reports;
}

export function loadCommunityDirectory(): CommunityDirectoryItem[] {
  return (comunidadJson as { items: CommunityDirectoryItem[] }).items;
}
