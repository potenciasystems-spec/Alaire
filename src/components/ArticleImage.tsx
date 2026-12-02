import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface ArticleImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ArticleImage({
  src,
  alt,
  className = 'w-full h-48 object-cover',
  fallbackTitle,
}: ArticleImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-brand-navy via-light-primary-container to-light-secondary flex flex-col items-center justify-center p-4 text-center text-white`}
        role="img"
        aria-label={alt}
      >
        <Newspaper className="w-8 h-8 text-wave-cyan mb-2 opacity-90" aria-hidden="true" />
        <span className="font-headline text-sm font-semibold line-clamp-2 max-w-[240px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
