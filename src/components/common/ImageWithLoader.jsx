import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/mediaUtils';

export default function ImageWithLoader({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspectRatio,
  loading = 'lazy',
  fetchPriority,
  objectPosition = 'center',
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveMediaUrl(src);

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE3DA] ${wrapperClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 img-skeleton" aria-hidden="true" />
      )}

      {!resolvedSrc || hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#E8DED2] text-[#766B63] px-4 text-center">
          <ImageOff className="w-6 h-6 opacity-60" strokeWidth={1.25} />
          <span className="text-[11px] uppercase tracking-[0.18em]">
            Add studio photo
          </span>
        </div>
      ) : (
        <img
          src={resolvedSrc}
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
      )}
    </div>
  );
}
