import { useState } from 'react';
import { FiHome } from 'react-icons/fi';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  label,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#DCEBE3]/70 via-[#F5F7F6] to-[#DCEBE3]/40 text-[#174C3C] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 160"
          className="absolute inset-0 h-full w-full opacity-30"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="raf-arch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#174C3C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#raf-arch-grid)" />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-[#174C3C] border border-[#E2E8E5]">
            <FiHome className="h-5 w-5" />
          </span>
          {label && (
            <span className="text-xs font-medium text-[#17211D]/80 line-clamp-1">
              {label}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
