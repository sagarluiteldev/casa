import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface OdometerCounterProps {
  value: string;
  className?: string;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const OdometerCounter: React.FC<OdometerCounterProps> = ({
  value,
  className = '',
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const reels = el.querySelectorAll<HTMLElement>('[data-reel-digit]');
      reels.forEach((reel, idx) => {
        const targetDigit = Number(reel.dataset.reelDigit ?? '0');
        gsap.fromTo(
          reel,
          { yPercent: 0 },
          {
            yPercent: -(targetDigit * 10),
            duration: 1.85,
            delay: idx * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span
      ref={containerRef}
      aria-label={value}
      className={`inline-flex items-baseline overflow-hidden font-medium leading-[1.1] tracking-[-0.025em] text-[#080708] ${className}`}
    >
      {value.split('').map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit) {
          return (
            <span key={idx} className="inline-block">
              {char}
            </span>
          );
        }
        return (
          <span
            key={idx}
            className="relative inline-block h-[1.1em] overflow-hidden align-top"
            aria-hidden="true"
          >
            <span
              data-reel-digit={char}
              className="flex flex-col will-change-transform"
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1.1em] leading-[1.1em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};
