export interface ParsedFrontmatter {
  data: Record<string, unknown>;
  content: string;
}

export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, '\n').trimStart();
  if (!normalized.startsWith('---')) {
    return { data: {}, content: raw };
  }

  const endIdx = normalized.indexOf('\n---', 3);
  if (endIdx === -1) {
    return { data: {}, content: raw };
  }

  const fmBlock = normalized.slice(3, endIdx).trim();
  const body = normalized.slice(endIdx + 4).trim();
  const data: Record<string, unknown> = {};

  const lines = fmBlock.split('\n');
  let currentListKey: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (trimmed.startsWith('- ') && currentListKey) {
      const val = stripQuotes(trimmed.slice(2).trim());
      const existing = data[currentListKey];
      if (Array.isArray(existing)) {
        existing.push(val);
      }
      continue;
    }

    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    const rawVal = trimmed.slice(colonIdx + 1).trim();

    if (rawVal === '') {
      currentListKey = key;
      data[key] = [];
      continue;
    }

    currentListKey = null;
    if (rawVal === 'true') {
      data[key] = true;
    } else if (rawVal === 'false') {
      data[key] = false;
    } else if (/^-?\d+(\.\d+)?$/.test(rawVal)) {
      data[key] = Number(rawVal);
    } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      data[key] = rawVal
        .slice(1, -1)
        .split(',')
        .map((item) => stripQuotes(item.trim()))
        .filter(Boolean);
    } else {
      data[key] = stripQuotes(rawVal);
    }
  }

  return { data, content: body };
}

function stripQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function extractYouTubeId(url?: string): string | null {
  if (!url || !url.trim()) return null;
  const match = url
    .trim()
    .match(/(?:youtube\.com\/(?:watch\?v=|embed\/|live\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1] || null;
}

export function getYouTubeThumbnail(url?: string): string | undefined {
  const id = extractYouTubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined;
}

export type VideoEmbedInfo =
  | { type: 'iframe'; src: string; provider: 'YouTube' | 'Vimeo' | 'Facebook' }
  | { type: 'video'; src: string; provider: 'Video Directo' }
  | null;

export function getVideoEmbedInfo(url?: string): VideoEmbedInfo {
  if (!url || !url.trim()) return null;
  const clean = url.trim();

  const ytId = extractYouTubeId(clean);
  if (ytId) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytId}?rel=0`,
      provider: 'YouTube',
    };
  }

  const vimeoMatch = clean.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      provider: 'Vimeo',
    };
  }

  if (clean.includes('facebook.com/') && (clean.includes('/videos/') || clean.includes('watch'))) {
    return {
      type: 'iframe',
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false`,
      provider: 'Facebook',
    };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
    return {
      type: 'video',
      src: clean,
      provider: 'Video Directo',
    };
  }

  return null;
}

export function formatRelativeDateEs(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}
