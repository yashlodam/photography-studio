import React from 'react';
import { motion } from 'motion/react';

// Carefully spaced, organic falling/drifting warm light motes.
// Driven directly by Motion for React (GPU transform + opacity) so height scaling
// works accurately across short hero bands and tall dark sections alike.
const motes = [
  { left: '4%', size: 5, duration: 9, delay: 0, drift: 22, opacity: 0.65 },
  { left: '10%', size: 4, duration: 11, delay: 0.6, drift: -18, opacity: 0.58 },
  { left: '17%', size: 6, duration: 10.5, delay: 0.2, drift: 26, opacity: 0.52 },
  { left: '24%', size: 4, duration: 12, delay: 1.4, drift: -16, opacity: 0.62 },
  { left: '31%', size: 5.5, duration: 9.5, delay: 0.8, drift: 20, opacity: 0.55 },
  { left: '38%', size: 4, duration: 13, delay: 0.4, drift: -22, opacity: 0.58 },
  { left: '46%', size: 6, duration: 11, delay: 1.8, drift: 18, opacity: 0.5 },
  { left: '53%', size: 4, duration: 10, delay: 0.1, drift: -24, opacity: 0.64 },
  { left: '61%', size: 5, duration: 12.5, delay: 1.1, drift: 16, opacity: 0.52 },
  { left: '68%', size: 4, duration: 9.6, delay: 0.3, drift: -20, opacity: 0.62 },
  { left: '75%', size: 6.5, duration: 11.8, delay: 1.6, drift: 24, opacity: 0.48 },
  { left: '82%', size: 4, duration: 10.8, delay: 0.9, drift: -18, opacity: 0.58 },
  { left: '89%', size: 5, duration: 9.8, delay: 1.9, drift: 15, opacity: 0.56 },
  { left: '95%', size: 4.5, duration: 12, delay: 0.5, drift: -22, opacity: 0.62 },
];

export default function FloatingLightMotes({ variant = 'light', className = '' }) {
  const isDark = variant === 'dark';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {motes.map((mote, i) => (
        <motion.span
          key={i}
          initial={{ y: '-24px', x: 0, opacity: 0, scale: 0.8 }}
          animate={{
            y: ['-24px', '520px'],
            x: [0, mote.drift, mote.drift * -0.4, mote.drift * 0.6],
            opacity: [0, mote.opacity, mote.opacity, 0],
            scale: [0.85, 1.05, 0.95, 0.85],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-0 rounded-full"
          style={{
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: isDark ? '#F3E8DC' : '#9A8170',
            boxShadow: isDark
              ? '0 0 10px 2px rgba(232, 222, 210, 0.55)'
              : '0 0 8px 1.5px rgba(154, 129, 112, 0.35)',
          }}
        />
      ))}
    </div>
  );
}
