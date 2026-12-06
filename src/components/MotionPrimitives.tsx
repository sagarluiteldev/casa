import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- FadeUp ---------------- */
interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  className = '',
  delay = 0,
  y = 24,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

/* ---------------- RuleDraw ---------------- */
interface RuleDrawProps {
  direction?: 'x' | 'y';
  className?: string;
  delay?: number;
}

export const RuleDraw: React.FC<RuleDrawProps> = ({
  direction = 'x',
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const prop = direction === 'x' ? 'scaleX' : 'scaleY';
    const origin = direction === 'x' ? 'left center' : 'top center';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { [prop]: 0, transformOrigin: origin },
        {
          [prop]: 1,
          duration: 0.85,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [direction, delay]);

  return <div ref={ref} aria-hidden="true" className={className} />;
};

/* ---------------- MaskReveal ---------------- */
interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  scrub?: boolean;
  delay?: number;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  scrub = false,
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      if (el) {
        el.style.webkitMaskImage = 'none';
        el.style.maskImage = 'none';
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (scrub) {
        gsap.fromTo(
          el,
          {
            WebkitMaskPosition: '100% 100%',
            maskPosition: '100% 100%',
          },
          {
            WebkitMaskPosition: '0% 100%',
            maskPosition: '0% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 44%',
              scrub: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          {
            WebkitMaskPosition: '100% 100%',
            maskPosition: '100% 100%',
            y: 12,
          },
          {
            WebkitMaskPosition: '0% 100%',
            maskPosition: '0% 100%',
            y: 0,
            duration: 1.35,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              once: true,
            },
            onComplete: () => {
              el.style.webkitMaskImage = 'none';
              el.style.maskImage = 'none';
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [scrub, delay]);

  return (
    <div
      ref={ref}
      className={`casa-mask-line py-[0.14em] -my-[0.14em] px-[0.06em] -mx-[0.06em] ${className}`}
    >
      {children}
    </div>
  );
};

/* ---------------- LineReveal ---------------- */
interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const LineReveal: React.FC<LineRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const inner = el.querySelector<HTMLElement>('[data-line-inner]');
    if (!inner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 105, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
          onComplete: () => {
            el.style.overflow = 'visible';
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden py-[0.14em] -my-[0.14em] px-[0.06em] -mx-[0.06em] ${className}`}
    >
      <div data-line-inner className="will-change-transform">
        {children}
      </div>
    </div>
  );
};

/* ---------------- MediaReveal ---------------- */
interface MediaRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'up' | 'corner';
  delay?: number;
  parallax?: boolean;
}

export const MediaReveal: React.FC<MediaRevealProps> = ({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  parallax = false,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;

    const media = el.querySelector<HTMLElement>('img, video');
    const fromClip =
      variant === 'corner'
        ? 'inset(100% 0% 0% 100%)'
        : 'inset(100% 0% 0% 0%)';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });

      tl.fromTo(
        el,
        { clipPath: fromClip },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: variant === 'corner' ? 1.45 : 1.25,
          ease: variant === 'corner' ? 'expo.inOut' : 'power3.inOut',
        },
        0
      );

      if (media) {
        tl.fromTo(
          media,
          { scale: variant === 'corner' ? 1.28 : 1.18 },
          {
            scale: parallax ? 1.12 : 1,
            duration: 1.55,
            ease: 'power3.out',
            clearProps: parallax ? undefined : 'transform',
          },
          0
        );

        if (parallax) {
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }
    }, el);

    return () => ctx.revert();
  }, [variant, delay, parallax]);

  return (
    <div ref={wrapRef} className={`overflow-hidden will-change-[clip-path] ${className}`}>
      {children}
    </div>
  );
};
