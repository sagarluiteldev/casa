import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS } from '../../data/assets';
import { CASA_INFO } from '../../data/siteData';
import { PillButton } from '../PillButton';

gsap.registerPlugin(ScrollTrigger);

export const ShowreelSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = (reduced: boolean) => {
      if (!videoEl) return;
      if (reduced) {
        videoEl.removeAttribute('autoplay');
        videoEl.pause();
      }
    };
    syncMotion(reducedMotionQuery.matches);
    const onChange = (e: MediaQueryListEvent) => syncMotion(e.matches);
    reducedMotionQuery.addEventListener('change', onChange);
    return () => reducedMotionQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const videoBox = videoBoxRef.current;
    const headline = headlineRef.current;
    const overlay = overlayRef.current;
    if (!section || !stage || !videoBox || !headline || !overlay) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            pin: stage,
            onEnter: () => {
              if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                videoRef.current?.play().catch(() => {});
              }
            },
          },
        });

        tl.to(
          headline,
          {
            scale: 1.08,
            opacity: 0.08,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0
        )
          .fromTo(
            videoBox,
            {
              width: '13vw',
              height: '6.8vw',
              borderRadius: '999px',
              x: '29.5vw',
              y: '-3.6vw',
            },
            {
              width: '100vw',
              height: '100vh',
              borderRadius: '0px',
              x: '0vw',
              y: '0vw',
              duration: 0.72,
              ease: 'power2.inOut',
            },
            0
          )
          .fromTo(
            overlay,
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
            0.62
          );
      });

      mm.add('(max-width: 767px)', () => {
        const pillHeight = 58;
        const gapAboveHeadline = 22;
        const getMobilePillY = () =>
          headline.offsetTop - stage.clientHeight / 2 - pillHeight / 2 - gapAboveHeadline;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            pin: stage,
            invalidateOnRefresh: true,
            onEnter: () => {
              if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                videoRef.current?.play().catch(() => {});
              }
            },
          },
        });

        tl.to(
          headline,
          { opacity: 0.08, duration: 0.4, ease: 'power2.inOut' },
          0
        )
          .fromTo(
            videoBox,
            {
              width: '124px',
              height: `${pillHeight}px`,
              borderRadius: '999px',
              x: '0px',
              y: getMobilePillY,
            },
            {
              width: '100vw',
              height: '100svh',
              borderRadius: '0px',
              x: '0px',
              y: 0,
              duration: 0.72,
              ease: 'power2.inOut',
            },
            0
          )
          .fromTo(
            overlay,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
            0.62
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[260vh] md:h-[300vh] w-full bg-[#edf5fc]"
    >
      <div
        ref={stageRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden"
      >
        {/* Background Headline */}
        <h2
          ref={headlineRef}
          className="relative z-10 mt-14 md:mt-0 max-w-[92vw] text-center text-[40px] sm:text-[62px] md:text-[7.2vw] font-normal leading-[1.12] tracking-[-0.028em] text-[#080708] select-none"
        >
          <span className="inline-block">We Craft Journeys</span>
          <span className="hidden md:inline-block w-[18vw]" />
          <br />
          <span className="inline-block">Worth&nbsp;</span>
          <span className="casa-serif-grad">Crossing For.</span>
        </h2>

        {/* Expanding Showreel Video Frame */}
        <div
          ref={videoBoxRef}
          className="absolute z-20 overflow-hidden bg-[#080708] shadow-2xl will-change-transform"
        >
          <video
            ref={videoRef}
            src={ASSETS.reelVideo}
            poster={ASSETS.reelPoster}
            width={1920}
            height={1080}
            preload="auto"
            muted
            loop
            playsInline
            autoPlay
            className="h-full w-full object-cover"
          />
          <div
            ref={overlayRef}
            className="absolute inset-0 flex flex-col justify-end p-[24px] md:p-[5vw] opacity-0"
            style={{ backgroundImage: 'var(--casa-scrim)' }}
          >
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <p className="max-w-[540px] md:max-w-[38vw] text-[24px] md:text-[2.3vw] font-normal leading-[1.15] tracking-[-0.04em] text-white">
                {CASA_INFO.showreelCaption}
              </p>
              <PillButton
                label="Explore Destinations"
                to="/destinations"
                variant="light"
                size="md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
