import React from 'react';
import { FEATURED_DESTINATIONS } from '../../data/destinations';
import { UnderlineLink } from '../UnderlineLink';
import { usePageTransition } from '../../context/TransitionContext';
import { FadeUp, MaskReveal, MediaReveal, RuleDraw } from '../MotionPrimitives';

export const SelectedWorkSection: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();

  return (
    <section id="destinations" className="casa-section bg-[#edf5fc]">
      {/* Section Header */}
      <div className="mb-10 md:mb-[3.5vw] flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <MaskReveal>
          <h2 className="text-[38px] md:text-[4vw] font-normal leading-[1.08] tracking-[-0.045em] text-[#080708]">
            Signature <span className="casa-serif-grad">Journeys</span>
          </h2>
        </MaskReveal>
        <FadeUp delay={0.1}>
          <UnderlineLink label="See All 16 Destinations" to="/destinations" />
        </FadeUp>
      </div>

      {/* 2x2 European Flagship Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[2.4vw] gap-y-10 md:gap-y-[4vw]">
        {FEATURED_DESTINATIONS.map((dest, idx) => (
          <a
            key={dest.slug}
            href={`/destinations/${dest.slug}`}
            data-cursor="View"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(`/destinations/${dest.slug}`);
            }}
            className="group flex flex-col gap-3"
          >
            <RuleDraw
              delay={idx * 0.06}
              className="h-px w-full bg-[#080708]/12"
            />

            {/* Top Meta Row */}
            <FadeUp delay={idx * 0.06} className="flex items-center justify-between text-[12px] md:text-[0.9vw] text-[#5e5e5e]">
              <span>{dest.year}</span>
              <span>
                {dest.country} · {dest.region}
              </span>
            </FadeUp>

            {/* Clipped MediaReveal Card with 1.05 hover zoom */}
            <MediaReveal
              delay={idx * 0.07}
              className="rounded-[20px] md:rounded-[24px] aspect-[4/3] bg-[#dce7f2]"
            >
              <img
                src={dest.image}
                alt={dest.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
              />
            </MediaReveal>

            {/* Bottom Title (stays #080708) + Deliverables with hover ↗ */}
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <MaskReveal delay={idx * 0.05}>
                <h3 className="text-[20px] md:text-[1.6vw] font-normal leading-tight tracking-[-0.025em] text-[#080708]">
                  {dest.title}
                </h3>
              </MaskReveal>
              <span className="inline-flex items-center gap-1.5 text-[14px] md:text-[1.08vw] text-[#5e5e5e] transition-colors duration-300 group-hover:text-[#080708]">
                {dest.deliverables}
                <svg
                  className="size-[13px] md:size-[1vw] -translate-x-1 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100 max-lg:hidden"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M8.5 7H17v8.5" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
