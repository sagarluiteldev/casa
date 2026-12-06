import React, { useState } from 'react';
import { ASSETS } from '../data/assets';
import { AWARDS, BELIEFS, CASA_STATS, TEAM_MEMBERS } from '../data/siteData';
import { OdometerCounter } from '../components/OdometerCounter';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../components/MotionPrimitives';
import { usePageTransition } from '../context/TransitionContext';

export const AboutPage: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const [activeBelief, setActiveBelief] = useState(0);

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      {/* Hero Split */}
      <section className="px-[20px] md:px-[5vw] pb-16">
        <div className="mb-6 flex items-center gap-2 text-[13px] text-[#5e5e5e]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition('/');
            }}
            className="hover:text-[#080708]"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-[#080708]">About</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <MaskReveal>
              <h1 className="text-[42px] sm:text-[60px] md:text-[5.6vw] font-normal leading-[1.1] tracking-[-0.04em] text-[#080708]">
                A Private Swiss House for Journeys Worth{' '}
                <span className="casa-serif-grad">Remembering.</span>
              </h1>
            </MaskReveal>

            <LineReveal>
              <p className="max-w-[540px] text-[16px] md:text-[1.2vw] leading-[1.55] text-[#5e5e5e]">
                Casa began in Zürich in 2016 with one conviction: great travel is
                quiet, unhurried and deeply local. Rooted across Europe’s mountain
                passes and harbours, our eighteen curators also guide departures
                through Indonesia, Nepal, India, Japan, Oceania and the Americas.
              </p>
            </LineReveal>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2">
            <MediaReveal
              variant="corner"
              className="rounded-[24px] aspect-[16/10] bg-[#080708]"
            >
              <img
                src={ASSETS.destinations.switzerland}
                alt="Engadin twilight panorama overlooking an alpine lake in Switzerland"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </MediaReveal>
            <div className="flex items-center justify-between text-[12.5px] text-[#5e5e5e]">
              <span>Engadin Scouting Circuit</span>
              <span>Graubünden, Switzerland</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16">
          <RuleDraw className="h-px w-full bg-[#080708]/12 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CASA_STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <OdometerCounter
                  value={s.value}
                  className="text-[32px] md:text-[2.6vw]"
                />
                <span className="text-[12.5px] text-[#5e5e5e]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Two Swiss Houses: Zürich & Zermatt */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[2.4vw]">
          <div className="flex flex-col gap-2.5">
            <MediaReveal className="rounded-[22px] aspect-[16/10] bg-[#080708]">
              <img
                src={ASSETS.ateliers.zurich}
                alt="Monochrome waterfront architecture along the Limmat quay in Zürich"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </MediaReveal>
            <div className="flex items-center justify-between text-[12.5px] text-[#5e5e5e]">
              <span className="font-medium text-[#080708]">Zürich House</span>
              <span>Talstrasse 82, 8001 Zürich</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <MediaReveal delay={0.1} className="rounded-[22px] aspect-[16/10] bg-[#080708]">
              <img
                src={ASSETS.ateliers.zermatt}
                alt="Snow-covered stone and timber alpine chalet glowing warmly at twilight in Zermatt"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </MediaReveal>
            <div className="flex items-center justify-between text-[12.5px] text-[#5e5e5e]">
              <span className="font-medium text-[#080708]">Zermatt House</span>
              <span>Bahnhofstrasse 28, 3920 Zermatt</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dark "How We Travel" Section */}
      <section className="bg-[#080708] px-[20px] md:px-[5vw] py-20 md:py-[8vw] text-white">
        <MaskReveal>
          <h2 className="mb-14 text-[40px] md:text-[4.5vw] font-normal leading-none tracking-[-0.04em]">
            How We <span className="casa-serif-grad">Travel</span>
          </h2>
        </MaskReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col">
            {BELIEFS.map((belief, idx) => {
              const isActive = activeBelief === idx;
              return (
                <div
                  key={belief.number}
                  onMouseEnter={() => setActiveBelief(idx)}
                  onClick={() => setActiveBelief(idx)}
                  className={`cursor-pointer border-t border-white/15 py-9 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                  }`}
                >
                  <span className="text-[13px] font-mono text-[#5c9bff]">
                    {belief.number}
                  </span>
                  <h3 className="mt-2 text-[28px] md:text-[2.4vw] font-normal tracking-[-0.03em]">
                    {belief.title}
                  </h3>
                  <p className="mt-3 max-w-[490px] text-[15px] md:text-[1.1vw] leading-[1.6] text-white/75">
                    {belief.body}
                  </p>
                  <div className="mt-5 overflow-hidden rounded-[18px] aspect-[16/10] lg:hidden">
                    <img
                      src={belief.image}
                      alt={belief.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[24px] aspect-[4/3] bg-white/5">
              {BELIEFS.map((belief, idx) => (
                <img
                  key={belief.number}
                  src={belief.image}
                  alt={belief.imageAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeBelief === idx
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                />
              ))}
              {/* 3-dot active indicator */}
              <div className="absolute bottom-4 right-5 z-10 flex items-center gap-2 rounded-full bg-[#080708]/60 px-3 py-1.5 backdrop-blur-sm">
                {BELIEFS.map((b, idx) => (
                  <button
                    key={b.number}
                    type="button"
                    aria-label={b.title}
                    onClick={() => setActiveBelief(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeBelief === idx ? 'w-5 bg-[#5c9bff]' : 'w-1.5 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curators & Specialists with sibling dim hover */}
      <section className="casa-section bg-[#edf5fc]">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <MaskReveal>
            <h2 className="text-[38px] md:text-[4.2vw] font-normal leading-[1.05] tracking-[-0.04em] text-[#080708]">
              The Curators You’ll
              <br />
              <span className="casa-serif-grad">Actually</span> Travel With
            </h2>
          </MaskReveal>
          <LineReveal>
            <p className="max-w-[420px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
              Eight regional specialists across Zürich and Zermatt—personally
              scouting Europe, Asia, Oceania and the Americas.
            </p>
          </LineReveal>
        </div>

        <div className="group/list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {TEAM_MEMBERS.map((member, idx) => (
            <FadeUp
              key={member.id}
              delay={(idx % 4) * 0.06}
              className="group flex flex-col gap-3 transition-opacity duration-500 group-hover/list:[&:not(:hover)]:opacity-50"
            >
              <div className="overflow-hidden rounded-[20px] aspect-[3/4] bg-[#080708]">
                <img
                  src={member.image}
                  alt={`Editorial portrait of ${member.name}, ${member.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-start justify-between gap-2 pt-1">
                <div>
                  <h3 className="text-[17px] font-medium text-[#080708]">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-[#5e5e5e]">{member.role}</p>
                </div>
                <span className="text-[12px] font-mono text-[#9a9a9a]">
                  {member.index}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Recognition Marquee */}
      <section className="py-16 md:py-[6vw] overflow-hidden bg-[#edf5fc]">
        <div className="px-[20px] md:px-[5vw]">
          <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        </div>
        <div className="px-[20px] md:px-[5vw] mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <MaskReveal>
            <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
              Field <span className="casa-serif-grad">Recognition</span>
            </h2>
          </MaskReveal>
          <p className="max-w-[390px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
            Honoured across global editorial lists for slow Swiss route craft
            and low-impact alpine stewardship.
          </p>
        </div>

        <div className="casa-marquee gap-5 px-5">
          {[...AWARDS, ...AWARDS].map((award, idx) => (
            <div
              key={`${award.org}-${idx}`}
              className="flex w-[240px] md:w-[270px] shrink-0 flex-col gap-3 rounded-[20px] border border-casa-12 bg-white/65 p-4 transition-colors duration-300 hover:border-[#2176ff]/45"
            >
              <div className="overflow-hidden rounded-[14px] aspect-[4/3] bg-[#080708]">
                <img
                  src={award.image}
                  alt={award.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="text-[15px] font-medium text-[#080708]">
                  {award.org}
                </div>
                <div className="text-[13px] text-[#5e5e5e]">{award.prize}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
