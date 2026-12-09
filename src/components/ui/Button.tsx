'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  className?: string;
  onClick?: () => void;
  external?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon = true,
  className = '',
  onClick,
  external = false,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    'group inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0 select-none';

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-sm md:text-base px-7 py-3.5 gap-2.5',
  }[size];

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] hover:brightness-110 shadow-[0_10px_28px_-6px_rgba(212,175,55,0.45),inset_0_1px_0_rgba(255,255,255,0.4)] font-bold',
    secondary:
      'bg-[#141417]/90 border border-[var(--line-strong)] text-[#F7F6F2] hover:border-[#D4AF37] hover:bg-[#1C1C21] backdrop-blur-md shadow-[0_8px_24px_-8px_rgba(0,0,0,0.75)] font-semibold',
    accent:
      'bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] hover:brightness-110 shadow-[0_10px_30px_-6px_rgba(212,175,55,0.45)] font-bold',
    ghost:
      'bg-transparent text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]',
  }[variant];

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={size === 'sm' ? 13 : size === 'lg' ? 17 : 15}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl-flip"
        />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
