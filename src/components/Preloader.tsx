import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HERO_STACK_DESTINATIONS } from '../data/destinations';
import { CASA_INFO } from '../data/siteData';
import { HERO_CARD_TRANSFORMS } from './sections/HeroSection';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = rootRef.current;
    const bgEl = bgRef.current;
    const spacerEl = spacerRef.current;
    const stageEl = stageRef.current;
    if (!el || !bgEl || !spacerEl || !stageEl) return;

    let cancelled = false;
    let rafId = 0;
    let ctx: gsap.Context | null = null;

    const completeHandoff = () => {
      if (cancelled) return;
      const heroStackWrap = document.querySelector<HTMLElement>('[data-hero-stack]');
      if (heroStackWrap) {
        heroStackWrap.style.opacity = '1';
      }
      el.style.display = 'none';
      window.__casaLoaderDone = true;
      window.dispatchEvent(new Event('casa:loader-done'));
      setDone(true);
      onComplete?.();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.dispatchEvent(new Event('casa:loader-text-enter'));
      completeHandoff();
      return;
    }

    const startChoreography = async () => {
      // Keep top-of-page scroll before measuring Hero stack target coordinates
      window.scrollTo(0, 0);

      if (document.fonts && document.fonts.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 140)),
        ]);
      }
      if (cancelled) return;

      rafId = window.requestAnimationFrame(() => {
        if (cancelled) return;

        window.scrollTo(0, 0);
        const cards = cardRefs.current.filter((c): c is HTMLDivElement => Boolean(c));
        const leftText = el.querySelector<HTMLElement>('[data-loader-left]');
        const rightText = el.querySelector<HTMLElement>('[data-loader-right]');
        const subText = el.querySelector<HTMLElement>('[data-loader-sub]');
        const heroBox = document.querySelector<HTMLElement>('[data-hero-stack-box]');

        const spacerRect = spacerEl.getBoundingClientRect();
        const heroRect = heroBox?.getBoundingClientRect() ?? null;

        const targetW = heroRect && heroRect.width > 0 ? heroRect.width : spacerRect.width * 2.4;
        const targetH = heroRect && heroRect.height > 0 ? heroRect.height : spacerRect.height * 2.4;
        const spacerCx = spacerRect.left + spacerRect.width / 2;
        const spacerCy = spacerRect.top + spacerRect.height / 2;
        const miniScale = targetW > 0 ? spacerRect.width / targetW : 0.42;

        const getHeroCenter = () => {
          const r = heroBox?.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 0) {
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          }
          return { x: window.innerWidth / 2, y: window.innerHeight * 0.46 };
        };

        ctx = gsap.context(() => {
          // Stage matches Hero stack dimensions 1:1 so GPU scale & translation land with zero reflow
          gsap.set(stageEl, {
            width: targetW,
            height: targetH,
            xPercent: -50,
            yPercent: -50,
            x: spacerCx,
            y: spacerCy,
            scale: miniScale,
            opacity: 1,
          });

          cards.forEach((card, idx) => {
            const t = HERO_CARD_TRANSFORMS[idx];
            gsap.set(card, {
              zIndex: t.z,
              x: t.x * 0.7,
              y: t.y + targetH * 0.24,
              rotation: t.rotate * 1.6 - 4,
              scale: t.scale * 0.88,
              opacity: 0,
            });
          });

          gsap.set([leftText, rightText, subText], {
            opacity: 0,
            y: 16,
          });

          const tl = gsap.timeline({ onComplete: completeHandoff });

          // 1. Flanking copy arrives softly alongside rising stacked deck
          tl.to(
            [leftText, rightText, subText],
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: 'power3.out',
            },
            0.06
          );

          // 2. Per-card continuous arc (no mid-flight pause or overlapping property tweens)
          const arrivalDuration = 0.7;
          const finishTime = 2.04;

          cards.forEach((card, idx) => {
            const t = HERO_CARD_TRANSFORMS[idx];
            const lead = (cards.length - 1 - idx) * 0.055;
            const settleStart = lead + arrivalDuration;

            tl.to(
              card,
              {
                x: t.x * 1.2,
                y: t.y * 1.2 - 6,
                rotation: t.rotate * 1.15,
                scale: t.scale,
                opacity: 1,
                duration: arrivalDuration,
                ease: 'power2.out',
              },
              lead
            ).to(
              card,
              {
                x: t.x,
                y: t.y,
                rotation: t.rotate,
                scale: t.scale,
                duration: finishTime - settleStart,
                ease: 'power2.inOut',
              },
              settleStart
            );
          });

          // 3. Flanking copy clears seamlessly as stack lifts into uninterrupted zoom-to-Hero flight
          tl.to(
            [leftText, rightText, subText],
            {
              y: -14,
              rotateX: 70,
              opacity: 0,
              transformPerspective: 1000,
              transformOrigin: '50% 0%',
              duration: 0.36,
              stagger: 0.04,
              ease: 'power3.in',
            },
            0.76
          ).to(
            stageEl,
            {
              y: spacerCy - 8,
              scale: miniScale * 1.06,
              duration: 0.32,
              ease: 'sine.inOut',
            },
            0.64
          );

          if (heroBox) {
            tl.to(
              stageEl,
              {
                x: () => getHeroCenter().x,
                y: () => getHeroCenter().y,
                scale: 1,
                duration: 1.1,
                ease: 'expo.inOut',
              },
              0.96
            )
              .to(
                bgEl,
                {
                  opacity: 0,
                  duration: 0.58,
                  ease: 'power2.inOut',
                },
                1.14
              )
              .call(
                () => {
                  window.dispatchEvent(new Event('casa:loader-text-enter'));
                },
                [],
                1.24
              );
          } else {
            tl.to(
              el,
              {
                opacity: 0,
                scale: 0.985,
                duration: 0.5,
                ease: 'power2.inOut',
              },
              0.98
            );
          }
        }, el);
      });
    };

    void startChoreography();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[120] overflow-hidden select-none text-[#080708]"
    >
      {/* Preloader background veil — fades to expose matching Hero canvas while cards glide */}
      <div ref={bgRef} className="absolute inset-0 bg-[#edf5fc]" />

      {/* Center spacer + flanking editorial text row */}
      <div className="relative z-[1] flex h-full w-full flex-col items-center justify-between px-[5vw] py-10 pointer-events-none">
        <div className="h-5" />

        <div className="flex w-full max-w-[1160px] flex-col items-center justify-between gap-8 md:flex-row">
          <p
            data-loader-left
            className="text-[28px] md:text-[2.3vw] font-medium tracking-[-0.04em] text-[#080708]"
          >
            Journeys Worth
          </p>

          {/* Exact aspect-matched reservation spacer so flanking phrases align horizontally */}
          <div
            ref={spacerRef}
            aria-hidden="true"
            className="h-[150px] w-[124px] sm:h-[170px] sm:w-[140px] md:h-[186px] md:w-[153px] shrink-0"
          />

          <p
            data-loader-right
            className="text-[28px] md:text-[2.3vw] font-medium tracking-[-0.04em] text-[#080708]"
          >
            Crossing For.
          </p>
        </div>

        <p
          data-loader-sub
          className="text-[14px] md:text-[1.1vw] text-[#5e5e5e]"
        >
          {CASA_INFO.preloaderTagline}
        </p>
      </div>

      {/* Shared full-Hero-scale GPU stage layer positioned directly in viewport coordinates */}
      <div
        ref={stageRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[10]"
      >
        {HERO_STACK_DESTINATIONS.map((dest, idx) => (
          <div
            key={dest.slug}
            ref={(node) => {
              cardRefs.current[idx] = node;
            }}
            data-loader-card
            className="absolute inset-0 overflow-hidden rounded-[22px] md:rounded-[26px] shadow-[0_24px_60px_rgba(8,7,8,0.16)] will-change-transform"
          >
            <img
              src={dest.image}
              alt={dest.imageAlt}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
