import React from 'react';
import { ASSETS } from '../../data/assets';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../MotionPrimitives';

export const StoriesSection: React.FC = () => {
  return (
    <section id="stories" className="casa-section bg-[#edf5fc]">
      <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12 md:mb-[4.5vw]" />

      {/* Featured Quote Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-[4vw] items-center">
        <div className="lg:col-span-4">
          <MediaReveal className="rounded-[22px] md:rounded-[26px] aspect-[4/5] bg-[#d9e5f0]">
            <img
              src={ASSETS.galleries.norway[1]}
              alt="White sailing yacht gliding past sheer emerald fjord cliffs into silver sea mist"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </MediaReveal>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between gap-8 md:pl-[2vw]">
          <MaskReveal scrub>
            <blockquote className="text-[28px] sm:text-[36px] md:text-[3.3vw] font-normal leading-[1.12] tracking-[-0.025em] text-[#080708]">
              “Standing by the lake in Sils at blue hour with not another soul
              in sight made us feel like the Swiss Alps had opened solely for
              us.”
            </blockquote>
          </MaskReveal>

          <FadeUp delay={0.1} className="flex items-center gap-3.5">
            <img
              src={ASSETS.travelers.henrik}
              alt="Portrait of travellers Henrik & Laura Baumann"
              loading="lazy"
              className="size-[46px] rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="text-[15.5px] md:text-[1.18vw] font-normal text-[#080708]">
                Henrik & Laura Baumann
              </span>
              <span className="text-[13px] md:text-[0.95vw] text-[#5e5e5e]">
                Engadin & Lofoten travellers · Basel
              </span>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Two Secondary Quotes with RuleDraw dividers */}
      <div className="mt-14 md:mt-[5vw]">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-10 md:mb-[3.5vw]" />
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[4vw]">
          <RuleDraw
            direction="y"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#080708]/12"
          />

          <div className="flex flex-col justify-between gap-6">
            <LineReveal>
              <p className="text-[18px] md:text-[1.4vw] leading-[1.4] text-[#080708]">
                “Going from misty rice-terrace mornings in Bali to sleeping
                beneath southern stars on a wooden phinisi yacht was effortless.”
              </p>
            </LineReveal>
            <FadeUp delay={0.15} className="flex items-center gap-3">
              <img
                src={ASSETS.travelers.saskia}
                alt="Portrait of traveller Saskia Keller"
                loading="lazy"
                className="size-[41px] rounded-full object-cover"
              />
              <div className="flex flex-col">
                <span className="text-[14.5px] md:text-[1.1vw] text-[#080708]">
                  Saskia Keller
                </span>
                <span className="text-[12.5px] md:text-[0.9vw] text-[#5e5e5e]">
                  Indonesia & Rajasthan · Zürich
                </span>
              </div>
            </FadeUp>
          </div>

          <div className="flex flex-col justify-between gap-6 md:pl-4">
            <LineReveal delay={0.1}>
              <p className="text-[18px] md:text-[1.4vw] leading-[1.4] text-[#080708]">
                “Casa planned every altitude step in Upper Mustang with Swiss
                calm—we reached Lo Manthang feeling strong and deeply welcomed.”
              </p>
            </LineReveal>
            <FadeUp delay={0.2} className="flex items-center gap-3">
              <img
                src={ASSETS.travelers.amara}
                alt="Portrait of travellers Amara & Thomas Vogt"
                loading="lazy"
                className="size-[41px] rounded-full object-cover"
              />
              <div className="flex flex-col">
                <span className="text-[14.5px] md:text-[1.1vw] text-[#080708]">
                  Amara & Thomas Vogt
                </span>
                <span className="text-[12.5px] md:text-[0.9vw] text-[#5e5e5e]">
                  Nepal & Peru travellers · Zug
                </span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
};
