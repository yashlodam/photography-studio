import React from 'react';

export default function Container({ children, className = '', wide = false, narrow = false }) {
  const maxWidth = wide
    ? 'max-w-[1580px]'
    : narrow
    ? 'max-w-[920px]'
    : 'max-w-[1320px]';

  const horizontalPadding = wide
    ? 'px-5 sm:px-6 lg:px-10 xl:px-12'
    : 'px-5 sm:px-8 lg:px-12';

  return (
    <div className={`mx-auto w-full ${horizontalPadding} ${maxWidth} ${className}`}>
      {children}
    </div>
  );
}
