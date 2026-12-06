import React from 'react';
import { ASSETS } from '../../data/assets';
import { CASA_STATS } from '../../data/siteData';
import { UnderlineLink } from '../UnderlineLink';
import { OdometerCounter } from '../OdometerCounter';
import { FadeUp, MaskReveal, MediaReveal, RuleDraw } from '../MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="casa-section bg-[#edf5fc]">
      {/* Right-aligned two-tone scrub-masked statement block on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8 md:col-start-5 flex flex-col items-start gap-7">
          <MaskReveal scrub>
            <p className="text-[28px] sm:text-[36px] md:text-[3.4vw] font-normal leading-[1.15] tracking-[-0.045em] text-[#080708]">
              A Swiss travel atelier for people who would rather arrive well
              than move fast.{' '}
              <span className="text-[#5e5e5e]">
                We scout every mountain pass, coastal village and private rail
                route ourselves, then build each departure around season and
                light.
              </span>
            </p>
          </MaskReveal>
          <FadeUp delay={0.1}>
            <UnderlineLink label="Meet the Swiss House" to="/about" />
          </FadeUp>
        </div>
      </div>

      {/* Lower Row: 6 Rolling Odometer Stats with animated rules + MediaReveal Alpine Photo */}
      <div className="mt-14 md:mt-[6vw] grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-[4vw] items-end">
        <div className="lg:col-span-6 grid grid-cols-2 gap-x-6 gap-y-8 md:gap-x-[3vw] md:gap-y-[2.6vw]">
          {CASA_STATS.map((stat, idx) => (
            <div key={stat.label} className="flex flex-col gap-2 pt-1">
              <RuleDraw
                delay={idx * 0.05}
                className="h-px w-full bg-[#080708]/12 mb-2"
              />
              <OdometerCounter
                value={stat.value}
                className="text-[36px] sm:text-[42px] md:text-[3.4vw]"
              />
              <FadeUp delay={idx * 0.04}>
                <span className="text-[13px] md:text-[0.95vw] leading-snug text-[#5e5e5e]">
                  {stat.label}
                </span>
              </FadeUp>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6">
          <MediaReveal className="rounded-[22px] md:rounded-[26px] aspect-[3/2] bg-[#d9e5f0]">
            <img
              src={ASSETS.ateliers.scouting}
              alt="Sunlit stone mountain village and terraced fields overlooking high snow-dusted alpine peaks"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,1,0.3,1)] hover:scale-[1.04]"
            />
          </MediaReveal>
        </div>
      </div>
    </section>
  );
};
