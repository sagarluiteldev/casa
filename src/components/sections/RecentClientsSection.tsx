import React from 'react';
import { HOME_ROUTES_GRID } from '../../data/destinations';
import { usePageTransition } from '../../context/TransitionContext';
import { FadeUp, LineReveal, MaskReveal, RuleDraw } from '../MotionPrimitives';

export const RecentClientsSection: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();

  return (
    <section id="regions" className="casa-section bg-[#edf5fc]">
      <div className="mb-10 md:mb-[3.5vw] flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <MaskReveal>
          <h2 className="text-[38px] md:text-[4vw] font-normal leading-[1.08] tracking-[-0.045em] text-[#080708]">
            Across Four <span className="casa-serif-grad">Continents</span>
          </h2>
        </MaskReveal>
        <LineReveal>
          <p className="max-w-[390px] text-[14.5px] md:text-[1.1vw] leading-[1.45] text-[#5e5e5e]">
            Rooted in Switzerland and Europe, alongside curated routes across
            Indonesia, Nepal, India, Japan, Oceania and the Americas.
          </p>
        </LineReveal>
      </div>

      {/* Animated Border Grid (4x2 Desktop / 2x4 Mobile) */}
      <div className="relative">
        <RuleDraw className="h-px w-full bg-[#080708]/12" />
        <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-casa-12">
          {HOME_ROUTES_GRID.map((dest, idx) => (
            <a
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              data-cursor-quiet=""
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(`/destinations/${dest.slug}`);
              }}
              className="group relative flex min-h-[175px] md:min-h-[14.5vw] flex-col justify-between overflow-hidden border-b border-r border-casa-12 p-4 md:p-[1.6vw] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#2176ff]"
            >
              {/* Top Region + Rotating Arrow */}
              <FadeUp
                delay={idx * 0.04}
                className="relative z-10 flex items-center justify-between text-[12px] md:text-[0.9vw] text-[#5e5e5e] transition-colors duration-300 group-hover:text-white/80"
              >
                <span>
                  {dest.region} · {dest.country}
                </span>
                <svg
                  className="size-3.5 md:size-[0.9vw] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M8.5 7H17v8.5" />
                </svg>
              </FadeUp>

              {/* Bottom Dual-State CSS Grid Stack */}
              <div className="relative z-10 mt-8 grid">
                <div className="col-start-1 row-start-1 transition-all delay-150 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:delay-0 group-hover:duration-300 group-hover:-translate-y-3 group-hover:opacity-0">
                  <div className="text-[18px] md:text-[1.6vw] font-medium leading-[1.1] tracking-[-0.025em] text-[#080708]">
                    {dest.title}
                  </div>
                  <div className="mt-1.5 text-[12px] md:text-[0.88vw] leading-snug text-[#5e5e5e]">
                    <span className="font-medium text-[#2176ff]">
                      {dest.metric}
                    </span>{' '}
                    {dest.metricLabel}
                  </div>
                </div>

                <div className="pointer-events-none col-start-1 row-start-1 self-end translate-y-4 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:delay-75 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="text-[28px] md:text-[2.3vw] font-medium leading-none tracking-[-0.04em] text-white">
                    {dest.metric}
                  </div>
                  <div className="mt-1.5 text-[12px] md:text-[0.9vw] leading-snug text-white/85">
                    {dest.metricLabel}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
