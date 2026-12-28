import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { getOptimizedImage } from '../../utils/imageVariants';

export default function ImageWithLoader({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspectRatio,
  loading = 'lazy',
  fetchPriority,
  objectPosition = 'center',
  sizes = '(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 33vw',
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const opt = getOptimizedImage(src);

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE3DA] ${wrapperClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 img-skeleton" aria-hidden="true" />
      )}

      {!opt.src || hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#E8DED2] text-[#766B63] px-4 text-center">
          <ImageOff className="w-6 h-6 opacity-60" strokeWidth={1.25} />
          <span className="text-[11px] uppercase tracking-[0.18em]">
            Image unavailable
          </span>
        </div>
      ) : (
        <picture className="block w-full h-full">
          {opt.srcSet && (
            <source type="image/webp" srcSet={opt.srcSet} sizes={sizes} />
          )}
          <img
            src={opt.originalSrc || opt.src}
            width={opt.width}
            height={opt.height}
            alt={alt || ''}
            loading={loading}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            fetchPriority={fetchPriority}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            style={{ objectPosition }}
            className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } ${className}`}
          />
        </picture>
      )}
    </div>
  );
}
