import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HERO_STACK_DESTINATIONS } from '../../data/destinations';
import { CASA_INFO } from '../../data/siteData';
import { usePageTransition } from '../../context/TransitionContext';

declare global {
  interface Window {
    __casaLoaderDone?: boolean;
  }
}

export const HERO_CARD_TRANSFORMS = [
  { rotate: 0, x: 0, y: 0, scale: 1, z: 40 },
  { rotate: -6, x: -24, y: -14, scale: 0.96, z: 30 },
  { rotate: 5, x: 26, y: -22, scale: 0.93, z: 20 },
  { rotate: -2, x: 6, y: -32, scale: 0.9, z: 10 },
];

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [loaderReady, setLoaderReady] = useState(() => Boolean(window.__casaLoaderDone));
  const heroRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevActiveRef = useRef(0);
  const stackInitializedRef = useRef(false);
  const { navigateWithTransition } = usePageTransition();

  // Synchronously place Hero stack cards via GSAP before first paint so React never fights GSAP transforms
  useLayoutEffect(() => {
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const t = HERO_CARD_TRANSFORMS[idx];
      gsap.set(card, {
        zIndex: t.z,
        x: t.x,
        y: t.y,
        rotation: t.rotate,
        scale: t.scale,
      });
    });

    const stackWrap = heroRef.current?.querySelector<HTMLElement>('[data-hero-stack]');
    if (
      stackWrap &&
      !window.__casaLoaderDone &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.set(stackWrap, { opacity: 0 });
    }
  }, []);

  // Entrance choreography:
  // - If returning to "/" after initial preloader, animate stack + words in together.
  // - During initial load, keep Hero stack invisible until preloader cards morph 1:1 into place,
  //   while rising text starts smoothly on `casa:loader-text-enter`.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const chars = el.querySelectorAll<HTMLElement>('[data-hero-char]');
    const charMasks = el.querySelectorAll<HTMLElement>('[data-hero-char-mask]');
    const fades = el.querySelectorAll<HTMLElement>('[data-hero-fade]');
    const tagline = el.querySelector<HTMLElement>('[data-hero-tagline]');
    const stackWrap = el.querySelector<HTMLElement>('[data-hero-stack]');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (stackWrap) gsap.set(stackWrap, { opacity: 1 });
      setLoaderReady(true);
      return;
    }

    const animateText = () => {
      gsap.fromTo(
        chars,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.055,
          ease: 'expo.out',
          clearProps: 'transform',
          onComplete: () => {
            charMasks.forEach((m) => {
              m.style.overflow = 'visible';
            });
          },
        }
      );

      if (tagline) {
        gsap.fromTo(
          tagline,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            delay: 0.12,
            ease: 'power3.out',
          }
        );
      }

      gsap.fromTo(
        fades,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          delay: 0.18,
          ease: 'power3.out',
        }
      );
    };

    if (window.__casaLoaderDone) {
      const ctx = gsap.context(() => {
        animateText();
        if (stackWrap) {
          gsap.fromTo(
            stackWrap,
            { scale: 0.94, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.95, ease: 'expo.out' }
          );
        }
      }, el);
      setLoaderReady(true);
      return () => ctx.revert();
    }

    // Initial load: hide hero typography & stack cleanly inside context until Preloader cues entry
    let ctx: gsap.Context | null = null;
    ctx = gsap.context(() => {
      gsap.set(chars, { yPercent: 108 });
      if (tagline) gsap.set(tagline, { yPercent: 105, opacity: 0 });
      gsap.set(fades, { y: 16, opacity: 0 });
      if (stackWrap) gsap.set(stackWrap, { opacity: 0 });
    }, el);

    const onTextEnter = () => {
      animateText();
    };

    const onLoaderDone = () => {
      // Preloader cards are resting 1:1 over Hero stack — reveal instantaneously with zero jump
      if (stackWrap) gsap.set(stackWrap, { opacity: 1 });
      setLoaderReady(true);
    };

    window.addEventListener('casa:loader-text-enter', onTextEnter, { once: true });
    window.addEventListener('casa:loader-done', onLoaderDone, { once: true });

    const safety = window.setTimeout(() => {
      if (!window.__casaLoaderDone) {
        onTextEnter();
        onLoaderDone();
      }
    }, 3500);

    return () => {
      window.removeEventListener('casa:loader-text-enter', onTextEnter);
      window.removeEventListener('casa:loader-done', onLoaderDone);
      window.clearTimeout(safety);
      ctx?.revert();
    };
  }, []);

  // 3.4s card cycle starts only after loader morph handoff finishes
  useEffect(() => {
    if (!loaderReady || isHovered) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STACK_DESTINATIONS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [loaderReady, isHovered]);

  // Animate stack positions only after initial mount on activeIndex change or hover fan-out
  useEffect(() => {
    if (!stackInitializedRef.current) {
      stackInitializedRef.current = true;
      return;
    }

    const total = HERO_STACK_DESTINATIONS.length;
    const prevIdx = prevActiveRef.current;
    const changed = prevIdx !== activeIndex;
    prevActiveRef.current = activeIndex;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const offset = (idx - activeIndex + total) % total;
      const t = HERO_CARD_TRANSFORMS[offset];
      const mult = isHovered ? 1.8 : 1;

      if (changed && idx === prevIdx) {
        gsap.killTweensOf(card);
        gsap
          .timeline()
          .to(card, {
            y: '+=46',
            rotation: 9,
            duration: 0.24,
            ease: 'power2.in',
          })
          .set(card, { zIndex: t.z })
          .to(card, {
            x: t.x * mult,
            y: t.y * mult,
            rotation: t.rotate * mult,
            scale: t.scale,
            duration: 0.78,
            ease: 'power3.out',
          });
      } else {
        gsap.to(card, {
          zIndex: t.z,
          x: t.x * mult,
          y: t.y * mult,
          rotation: t.rotate * mult,
          scale: t.scale,
          duration: 0.72,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    });
  }, [activeIndex, isHovered]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#edf5fc] px-[20px] md:px-[5vw] pb-[18px] md:pb-[1vw] pt-[96px] md:pt-[112px]"
    >
      {/* Top Row: Casa Swiss Tagline */}
      <div className="relative z-20 flex items-start justify-between py-1 -my-1 overflow-hidden">
        <h1
          data-hero-tagline
          className="max-w-[330px] md:max-w-[27vw] text-[14.5px] md:text-[1.1vw] font-medium leading-[1.42] text-[#080708] will-change-transform"
        >
          Casa is a Swiss private travel house crafting unhurried journeys
          across Europe, Asia, Oceania and the Americas from Zürich and Zermatt.
        </h1>
      </div>

      {/* Center Fanned 4-Card Destination Stack */}
      <div
        data-hero-stack
        className="relative z-20 mx-auto my-8 md:my-0 flex items-center justify-center md:absolute md:left-1/2 md:top-[46%] md:-translate-x-1/2 md:-translate-y-1/2"
      >
        <div
          data-hero-stack-box
          data-cursor="Explore"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative h-[300px] w-[248px] sm:h-[340px] sm:w-[280px] md:h-[31vw] md:w-[25.5vw] max-h-[460px] max-w-[380px] cursor-pointer"
          onClick={() => navigateWithTransition('/destinations')}
        >
          {HERO_STACK_DESTINATIONS.map((dest, idx) => {
            const offset =
              (idx - activeIndex + HERO_STACK_DESTINATIONS.length) %
              HERO_STACK_DESTINATIONS.length;
            const t = HERO_CARD_TRANSFORMS[offset];
            return (
              <div
                key={dest.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="absolute inset-0 overflow-hidden rounded-[22px] md:rounded-[26px] shadow-[0_24px_60px_rgba(8,7,8,0.16)] will-change-transform"
              >
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  width={1376}
                  height={768}
                  loading="eager"
                  decoding="sync"
                  fetchPriority={offset === 0 ? 'high' : 'low'}
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: © 2016–26 + Massive Casa Wordmark (without ® and unclipped ascenders/descenders) */}
      <div className="relative z-10 flex w-full flex-col">
        <div
          data-hero-fade
          className="mb-2 md:mb-[1vw] flex justify-end text-[16px] md:text-[1.6vw] font-bold leading-none text-[#080708]"
        >
          <span>{CASA_INFO.years}</span>
        </div>

        <div
          aria-label="Casa"
          className="flex w-full select-none items-end justify-center font-bold leading-[0.88] tracking-[-0.05em] text-[#080708] text-[28vw] md:text-[32vw]"
        >
          {'Casa'.split('').map((char, idx) => (
            <span
              key={idx}
              data-hero-char-mask
              className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] px-[0.04em] -mx-[0.04em]"
            >
              <span data-hero-char className="inline-block will-change-transform">
                {char}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
