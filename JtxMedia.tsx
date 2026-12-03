import { useState } from 'react';
import { Shield } from 'lucide-react';

export const JTX_LOGO_SRC = '/assets/aistudio/file_000000001bfc71f487f4539b9cd1d441_c25136f8.png';
export const HERO_ARENA_SRC = '/src/assets/images/hero_esports_arena_1795594752279.jpg';
export const ROSTER_BANNER_SRC = '/src/assets/images/roster_tactical_banner_1795594753266.jpg';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FF2020]/20 via-[#101218] to-[#1677FF]/20 text-white/80 ${className}`}
      >
        <Shield className="h-10 w-10 text-[#FF2020]" />
        {fallbackTitle && (
          <span className="mt-2 font-display-en text-sm font-bold tracking-wider uppercase">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
