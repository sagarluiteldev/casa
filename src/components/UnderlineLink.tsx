import React from 'react';
import { usePageTransition } from '../context/TransitionContext';

interface UnderlineLinkProps {
  label: string;
  to: string;
  className?: string;
  external?: boolean;
}

export const UnderlineLink: React.FC<UnderlineLinkProps> = ({
  label,
  to,
  className = '',
  external = false,
}) => {
  const { navigateWithTransition } = usePageTransition();

  return (
    <a
      href={to}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onClick={(e) => {
        if (!external) {
          e.preventDefault();
          navigateWithTransition(to);
        }
      }}
      className={`group/underline casa-underline text-[15px] md:text-[1.15vw] font-medium text-[#080708] ${className}`}
    >
      <span>{label}</span>
      <svg
        className="size-[14px] md:size-[1vw] shrink-0 transition-transform duration-500 group-hover/underline:rotate-45"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17 17 7M8.5 7H17v8.5" />
      </svg>
    </a>
  );
};
