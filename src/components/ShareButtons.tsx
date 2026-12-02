import { useState } from 'react';
import { Check, Link2, MessageCircle, Share2 } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
  url: string;
  summary?: string;
}

export function ShareButtons({ title, url, summary }: ShareButtonsProps) {
  const [copiedPlatform, setCopiedPlatform] = useState<'link' | 'tiktok' | null>(null);

  const shareText = summary ? `${title} — ${summary}` : title;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${title} · Al Aire`);
  const encodedWhatsapp = encodeURIComponent(`${shareText}\n\nLee más en Al Aire: ${url}`);

  const handleCopy = async (mode: 'link' | 'tiktok') => {
    const payload = mode === 'tiktok' ? `${title}\n${url} #AlAire #Coatzacoalcos #Veracruz` : url;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // Fallback ignored in restricted environments
    }
    setCopiedPlatform(mode);
    window.setTimeout(() => setCopiedPlatform(null), 2600);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1">
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Compartir:</span>
      </span>

      {/* Facebook */}
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
      >
        <span>Facebook</span>
      </a>

      {/* TikTok (copia texto + link optimizado para publicar en TikTok) */}
      <button
        type="button"
        onClick={() => handleCopy('tiktok')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F0F0F] dark:bg-white/15 text-white text-xs font-semibold border border-white/15 hover:opacity-90 transition-opacity"
      >
        {copiedPlatform === 'tiktok' ? (
          <>
            <Check className="w-3.5 h-3.5 text-wave-cyan" aria-hidden="true" />
            <span>Copiado para TikTok</span>
          </>
        ) : (
          <span>TikTok</span>
        )}
      </button>

      {/* X (Twitter) */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-surface-container text-white text-xs font-semibold border border-light-outline-variant dark:border-dark-outline-variant hover:opacity-90 transition-opacity"
      >
        <span>X</span>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/?text=${encodedWhatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#128C7E] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
      >
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Copiar enlace directo */}
      <button
        type="button"
        onClick={() => handleCopy('link')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-xs font-semibold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
      >
        {copiedPlatform === 'link' ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-wave-cyan" aria-hidden="true" />
            <span>Enlace copiado</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar URL</span>
          </>
        )}
      </button>
    </div>
  );
}
