import React, { useRef } from 'react';
import gsap from 'gsap';
import { usePageTransition } from '../context/TransitionContext';

interface PillButtonProps {
  label: string;
  to?: string;
  onClick?: () => void;
  variant?: 'dark' | 'light' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  to,
  onClick,
  variant = 'dark',
  size = 'md',
  className = '',
  type = 'button',
}) => {
  const { navigateWithTransition } = usePageTransition();
  const btnRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = btnRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.28;
    gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.5)' });
  };

  const variantClasses = {
    dark: 'bg-[#080708] text-[#edf5fc]',
    light: 'bg-[#edf5fc] text-[#080708]',
    accent: 'bg-[#2176ff] text-white',
  }[variant];

  const fillSweepClasses = {
    dark: 'bg-[#2176ff]',
    light: 'bg-[#2176ff]',
    accent: 'bg-[#080708]',
  }[variant];

  const hoverTextClasses = {
    dark: 'text-white',
    light: 'text-white',
    accent: 'text-white',
  }[variant];

  const circleClasses = {
    dark: 'bg-[#2176ff] text-white',
    light: 'bg-[#2176ff] text-white',
    accent: 'bg-white text-[#2176ff] group-hover:bg-[#2176ff] group-hover:text-white',
  }[variant];

  const sizeClasses = {
    sm: 'h-[42px] pl-5 pr-1.5 text-[14px] gap-3',
    md: 'h-[48px] pl-6 pr-1.5 text-[15px] gap-3.5',
    lg: 'h-[56px] pl-7 pr-2 text-[15px] gap-4',
  }[size];

  const circleSize = {
    sm: 'size-[30px]',
    md: 'size-[36px]',
    lg: 'size-[42px]',
  }[size];

  const content = (
    <>
      {/* Expanding fill pill sweep */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-right scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] group-hover:origin-left group-hover:scale-x-100 ${fillSweepClasses}`}
      />

      <span className="relative z-10 overflow-hidden leading-none">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] group-hover:translate-y-0 ${hoverTextClasses}`}
        >
          {label}
        </span>
      </span>

      <span
        className={`relative z-10 flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${circleSize} ${circleClasses}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-1/2 top-1/2 size-[42%] -translate-y-1/2 translate-x-[-170%] scale-0 transition-all duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] group-hover:-translate-x-1/2 group-hover:scale-100"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] group-hover:translate-x-[70%] group-hover:scale-0"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </>
  );

  const baseClass = `group relative overflow-hidden inline-flex items-center justify-between rounded-full font-medium transition-transform duration-300 active:scale-[0.98] ${variantClasses} ${sizeClasses} ${className}`;

  if (to) {
    return (
      <a
        ref={btnRef}
        href={to}
        data-cursor-quiet=""
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={(e) => {
          e.preventDefault();
          onClick?.();
          navigateWithTransition(to);
        }}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      data-cursor-quiet=""
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={baseClass}
    >
      {content}
    </button>
  );
};
