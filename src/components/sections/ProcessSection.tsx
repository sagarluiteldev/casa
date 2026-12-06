import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_PHASES } from '../../data/siteData';
import { FadeUp, LineReveal, MaskReveal, RuleDraw } from '../MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const WEEKS = ['W01', 'W02', 'W03', 'W04', 'W05', 'W06', 'W07', 'W08', 'W09', 'W10'];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const bars = el.querySelectorAll<HTMLElement>('[data-gantt-bar]');
      const vRules = el.querySelectorAll<HTMLElement>('[data-gantt-rule]');

      gsap.fromTo(
        vRules,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 0.75,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        bars,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="casa-section bg-[#edf5fc]">
      <div className="mb-10 md:mb-[3.8vw] flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <MaskReveal>
          <h2 className="text-[38px] md:text-[4vw] font-normal leading-[1.08] tracking-[-0.045em] text-[#080708]">
            How We <span className="casa-serif-grad">Plan</span>
          </h2>
        </MaskReveal>
        <LineReveal>
          <p className="max-w-[420px] text-[14.5px] md:text-[1.18vw] leading-[1.5] text-[#5e5e5e]">
            Four thoughtful phases across roughly ten weeks before departure. Each
            stage closes with your calm yes before bookings lock.
          </p>
        </LineReveal>
      </div>

      {/* Desktop 10-Week Gantt Chart */}
      <div className="hidden md:block relative mb-[4vw] pb-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-10"
        >
          {WEEKS.map((w) => (
            <div
              key={w}
              data-gantt-rule
              className="border-l border-casa-10 h-full will-change-transform"
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col gap-3 py-4">
          {PROCESS_PHASES.map((phase) => (
            <div key={phase.number} className="grid grid-cols-10 items-center">
              <div
                data-gantt-bar
                style={{
                  gridColumn: `${phase.startCol} / span ${phase.spanCols}`,
                }}
                className="flex h-[54px] items-center rounded-[10px] bg-[#080708] px-5 text-[15px] font-normal text-[#edf5fc] shadow-sm"
              >
                <span className="truncate">{phase.title}</span>
              </div>
            </div>
          ))}
        </div>

        <RuleDraw className="h-px w-full bg-[#080708]/12" />

        <div className="mt-4 grid grid-cols-10 text-[12px] font-mono text-[#5e5e5e]">
          {WEEKS.map((w) => (
            <span key={w} className="pl-2">
              {w}
            </span>
          ))}
        </div>
      </div>

      {/* 4 Phase Descriptions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-[2.5vw]">
        {PROCESS_PHASES.map((phase, idx) => (
          <div key={phase.number} className="flex flex-col gap-2.5 pt-2 md:pt-0">
            <RuleDraw
              delay={idx * 0.06}
              className="h-px w-full bg-[#080708]/12 md:hidden mb-2"
            />
            <FadeUp delay={idx * 0.06}>
              <span className="text-[12px] md:text-[0.9vw] font-medium text-[#5e5e5e]">
                <span className="text-[#2176ff]">{phase.number}</span> /{' '}
                {phase.weeks}
              </span>
            </FadeUp>
            <MaskReveal delay={idx * 0.05}>
              <h3 className="text-[22px] md:text-[1.6vw] font-normal tracking-[-0.025em] text-[#080708]">
                {phase.title}
              </h3>
            </MaskReveal>
            <LineReveal delay={idx * 0.06}>
              <p className="text-[14.5px] md:text-[1.05vw] leading-[1.5] text-[#5e5e5e]">
                {phase.description}
              </p>
            </LineReveal>
          </div>
        ))}
      </div>
    </section>
  );
};
