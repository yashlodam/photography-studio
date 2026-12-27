import React from 'react';
import { Camera } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No stories found here yet.',
  description = 'Try selecting another category or check back soon as new collections are added.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-[#292522]/10 bg-[#FFFFFF]/60">
      <div className="w-12 h-12 flex items-center justify-center border border-[#9A8170]/35 text-[#9A8170] mb-6">
        <Camera className="w-5 h-5" strokeWidth={1.25} />
      </div>
      <h3 className="font-serif text-3xl text-[#292522] font-light mb-3">{title}</h3>
      <p className="text-sm text-[#766B63] max-w-md leading-relaxed mb-7">{description}</p>
      {actionLabel && (actionTo || onAction) && (
        <Button to={actionTo} onClick={onAction} variant="secondary" size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
