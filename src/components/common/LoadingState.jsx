import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = 'Loading gallery...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-[#766B63] gap-4">
      <Loader2 className="w-6 h-6 animate-spin text-[#9A8170]" strokeWidth={1.5} />
      <p className="text-xs uppercase tracking-[0.22em]">{message}</p>
    </div>
  );
}
