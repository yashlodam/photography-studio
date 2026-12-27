import React from 'react';
import { motion } from 'motion/react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
  as: Tag = 'h2',
}) {
  const alignment =
    align === 'center'
      ? 'text-center items-center mx-auto max-w-2xl'
      : align === 'right'
      ? 'text-right items-end ml-auto max-w-2xl'
      : 'text-left items-start max-w-2xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3.5 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span
          className={`text-[11px] uppercase tracking-[0.28em] font-medium ${
            dark ? 'text-[#E8DED2]' : 'text-[#9A8170]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <Tag
        className={`font-serif font-light tracking-[-0.01em] leading-[1.08] text-4xl sm:text-5xl lg:text-[3.5rem] ${
          dark ? 'text-[#FFFFFF]' : 'text-[#292522]'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`text-[15px] leading-[1.75] font-light max-w-xl ${
            dark ? 'text-[#E8DED2]/80' : 'text-[#766B63]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
