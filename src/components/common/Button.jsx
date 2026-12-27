import React from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-[#292522] text-[#FFFFFF] border border-[#292522] hover:bg-[#9A8170] hover:border-[#9A8170]',
  secondary:
    'bg-transparent text-[#292522] border border-[#292522]/40 hover:border-[#292522] hover:bg-[#292522] hover:text-[#FFFFFF]',
  light:
    'bg-[#FFFFFF] text-[#292522] border border-[#FFFFFF] hover:bg-[#E8DED2] hover:border-[#E8DED2]',
  lightOutline:
    'bg-transparent text-[#FFFFFF] border border-[#FFFFFF]/65 hover:bg-[#FFFFFF] hover:text-[#292522] hover:border-[#FFFFFF]',
  accent:
    'bg-[#9A8170] text-[#FFFFFF] border border-[#9A8170] hover:bg-[#292522] hover:border-[#292522]',
};

const sizes = {
  sm: 'px-5 py-2.5 text-[11px] tracking-[0.2em]',
  md: 'px-7 py-3.5 text-[11px] tracking-[0.22em]',
  lg: 'px-9 py-4 text-xs tracking-[0.24em]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
