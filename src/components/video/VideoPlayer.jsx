import React, { useState } from 'react';
import { Film } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/mediaUtils';
import { getOptimizedImage } from '../../utils/imageVariants';

export default function VideoPlayer({ src, poster, title, expectedPath }) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveMediaUrl(src);
  const resolvedPoster = getOptimizedImage(poster).src;

  if (!resolvedSrc || hasError) {
    return (
      <div className="relative w-full aspect-video bg-[#1D1B19] overflow-hidden flex items-center justify-center">
        {resolvedPoster && (
          <img
            src={resolvedPoster}
            alt={title || 'Film preview'}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        )}
        <div className="relative z-10 max-w-lg text-center px-6 py-8 bg-[#1D1B19]/75 backdrop-blur-sm border border-[#FFFFFF]/15 space-y-3">
          <Film className="w-7 h-7 text-[#9A8170] mx-auto" strokeWidth={1.3} />
          <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#FFFFFF]">
            {title || 'Film Preview'}
          </h4>
          <p className="text-xs sm:text-sm text-[#E8DED2]/80 font-light leading-relaxed">
            No video file is connected to this preview yet. Place the studio’s compressed MP4
            film with its original audio at:
          </p>
          <code className="inline-block px-3 py-1.5 bg-[#000000]/45 border border-[#9A8170]/35 text-[11px] text-[#E8DED2] break-all">
            public{expectedPath || '/videos/weddings/wedding-story-01/wedding-highlight.mp4'}
          </code>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-[#000000]">
      <video
        src={resolvedSrc}
        poster={resolvedPoster}
        controls
        autoPlay
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className="w-full h-full object-contain"
        aria-label={title || 'Studio film player'}
      >
        Your browser does not support HTML5 video playback.
      </video>
    </div>
  );
}
