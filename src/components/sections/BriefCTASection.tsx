import React from 'react';
import { AVAILABILITY_MONTHS, CASA_INFO } from '../../data/siteData';
import { PillButton } from '../PillButton';
import { UnderlineLink } from '../UnderlineLink';
import { FadeUp, LineReveal, MaskReveal, RuleDraw } from '../MotionPrimitives';

export const BriefCTASection: React.FC = () => {
  return (
    <section className="casa-section bg-[#edf5fc]">
      <RuleDraw className="h-px w-full bg-[#080708]/10 mb-12 md:mb-[4.5vw]" />

      <MaskReveal>
        <h2 className="text-[46px] sm:text-[64px] md:text-[7vw] font-normal leading-[1.08] tracking-[-0.03em] text-[#080708]">
          Ready to{' '}
          <span className="casa-serif-grad block sm:inline">Depart?</span>
        </h2>
      </MaskReveal>

      <div className="mt-12 md:mt-[4.5vw] grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-[4vw] items-end">
        {/* Left: Unified FadeUp Availability Bar Chart (matching Halden) */}
        <FadeUp className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] md:text-[0.9vw]">
            <span className="font-medium text-[#080708]">
              Departure Windows
            </span>
            <span className="text-[#5e5e5e]">{CASA_INFO.bookingNote}</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 md:gap-3">
            {AVAILABILITY_MONTHS.map((m) => {
              const isOpen = m.status === 'Open';
              const isFew = m.status === 'Few slots';
              return (
                <div key={m.month} className="flex flex-col gap-2">
                  <div className="flex h-[74px] md:h-[5.4vw] items-end rounded-[12px] bg-[#080708]/[0.05] p-1">
                    <div
                      style={{ height: `${Math.round(m.fillRatio * 100)}%` }}
                      className={`w-full rounded-[9px] transition-all duration-500 ${
                        isOpen
                          ? 'bg-[#2176ff]'
                          : isFew
                          ? 'bg-[#2176ff]/45'
                          : 'bg-[#080708]/15'
                      }`}
                    />
                  </div>
                  <div className="flex flex-col text-[12px] md:text-[0.88vw] leading-[1.35]">
                    <span className="text-[#080708]">{m.month}</span>
                    <span
                      className={
                        isOpen
                          ? 'text-[#2176ff] font-medium'
                          : 'text-[#5e5e5e]'
                      }
                    >
                      {m.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeUp>

        {/* Right: LineReveal Copy + Direct Email + Magnetic CTA */}
        <div className="lg:col-span-5 flex flex-col items-start gap-5">
          <LineReveal>
            <p className="max-w-[390px] text-[14.5px] md:text-[1.08vw] leading-[1.5] text-[#5e5e5e]">
              {CASA_INFO.ctaSubcopy}
            </p>
          </LineReveal>
          <FadeUp delay={0.08}>
            <UnderlineLink
              label={CASA_INFO.email}
              to={`mailto:${CASA_INFO.email}`}
              external
              className="text-[20px] md:text-[1.5vw] font-medium text-[#080708]"
            />
          </FadeUp>
          <FadeUp delay={0.14}>
            <PillButton
              label="Plan Your Journey"
              to="/contact"
              variant="accent"
              size="lg"
            />
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
