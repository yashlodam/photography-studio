import React from 'react';
import { motion } from 'motion/react';

export default function PortfolioFilters({ categories, activeSlug, onSelect, counts = {} }) {
  return (
    <div
      role="tablist"
      aria-label="Filter portfolio by category"
      className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-x-6 gap-y-3 overflow-x-auto no-scrollbar border-b border-[#292522]/12 pb-4 sm:pb-6 -mx-5 px-5 sm:mx-0 sm:px-0"
    >
      {categories.map((cat) => {
        const isActive = activeSlug === cat.slug;
        const count = counts[cat.slug] ?? 0;

        return (
          <button
            key={cat.slug}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(cat.slug)}
            className={`relative shrink-0 pb-2 text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 cursor-pointer inline-flex items-center gap-1.5 min-h-[40px] ${
              isActive
                ? 'text-[#292522] font-medium'
                : 'text-[#766B63] hover:text-[#292522] font-normal'
            }`}
          >
            <span>{cat.label}</span>
            {count > 0 && (
              <span className="text-[9px] text-[#9A8170] tabular-nums">{count}</span>
            )}
            {isActive && (
              <motion.span
                layoutId="portfolioFilterUnderline"
                className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#9A8170]"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
