import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePageTransition } from '../context/TransitionContext';

export const PageTransition: React.FC = () => {
  const { isTransitioning } = usePageTransition();
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = veilRef.current;
    if (!el) return;

    if (isTransitioning) {
      gsap.fromTo(
        el,
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', autoAlpha: 1 },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.44,
          ease: 'power3.inOut',
        }
      );
    } else {
      gsap.to(el, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
        duration: 0.52,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0 });
        },
      });
    }
  }, [isTransitioning]);

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      style={{
        clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        opacity: 0,
        visibility: 'hidden',
      }}
      className="pointer-events-none fixed inset-0 z-[85] bg-[#080708] will-change-[clip-path]"
    />
  );
};
