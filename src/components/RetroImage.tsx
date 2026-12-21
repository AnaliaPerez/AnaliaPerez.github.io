import { useState } from 'react';

interface RetroImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackLabel?: string;
}

export function RetroImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-4/3',
  fallbackLabel,
}: RetroImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center border-2 border-black bg-[#f4f4f4] p-6 text-center ${aspectClassName} ${className}`}
      >
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-3"
        >
          <rect x="8" y="8" width="48" height="40" rx="4" stroke="#000" strokeWidth="3" fill="#fff" />
          <rect x="15" y="14" width="34" height="22" rx="2" stroke="#000" strokeWidth="2.5" fill="#fff" />
          <circle cx="26" cy="23" r="2.5" fill="#000" />
          <circle cx="38" cy="23" r="2.5" fill="#000" />
          <path d="M25 30C28 33 36 33 39 30" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 48V56H42V48" stroke="#000" strokeWidth="3" />
          <line x1="16" y1="56" x2="48" y2="56" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="font-display text-sm font-bold text-black">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`select-none object-contain mix-blend-multiply ${className}`}
    />
  );
}
