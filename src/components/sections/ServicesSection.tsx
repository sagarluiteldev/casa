import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../../data/experiences';
import { UnderlineLink } from '../UnderlineLink';
import { usePageTransition } from '../../context/TransitionContext';
import { FadeUp, LineReveal, MaskReveal } from '../MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const cards = Array.from(
          pin.querySelectorAll<HTMLElement>('[data-service-img]')
        );
        const total = cards.length;

        // Initial stacked deck positions matching Halden's vertical tilt entry
        cards.forEach((card, idx) => {
          if (idx === 0) {
            gsap.set(card, { yPercent: 0, scale: 1, rotation: 0, opacity: 1 });
          } else {
            gsap.set(card, {
              yPercent: 118,
              scale: 1,
              rotation: idx % 2 === 0 ? 3.5 : -3.5,
              opacity: 1,
            });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${total * 95}%`,
            pin: true,
            scrub: 0.55,
            onUpdate: (self) => {
              const idx = Math.min(
                total - 1,
                Math.floor(self.progress * (total - 0.001))
              );
              setActiveIndex(idx);
            },
          },
        });

        for (let i = 0; i < total - 1; i++) {
          const outgoing = cards[i];
          const incoming = cards[i + 1];

          tl.to(
            outgoing,
            {
              scale: 0.65,
              rotation: i % 2 === 0 ? 5.2 : -5.2,
              yPercent: -6,
              opacity: 0.42,
              duration: 1,
              ease: 'none',
            },
            i
          ).to(
            incoming,
            {
              yPercent: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'none',
            },
            i
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const activeExperience = EXPERIENCES[activeIndex];

  return (
    <section id="experiences" ref={sectionRef} className="bg-[#edf5fc] py-16 md:py-[8vw]">
      {/* Section Header */}
      <div className="px-[20px] md:px-[5vw] mb-10 md:mb-[4vw] flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <MaskReveal>
            <h2 className="text-[38px] md:text-[4vw] font-normal leading-[1.08] tracking-[-0.045em] text-[#080708]">
              Travel <span className="casa-serif-grad">Styles</span>
            </h2>
          </MaskReveal>
          <LineReveal>
            <p className="mt-3 text-[15px] md:text-[1.1vw] text-[#5e5e5e]">
              Six ways Casa shapes a departure—all handled by one Swiss desk.
            </p>
          </LineReveal>
        </div>
        <FadeUp delay={0.1}>
          <UnderlineLink label="See All Experiences" to="/experiences" />
        </FadeUp>
      </div>

      {/* Desktop Pinned Tilt-and-Scale Card Deck */}
      <div
        ref={pinRef}
        className="hidden md:flex h-[100vh] w-full items-center px-[5vw] gap-[5vw]"
      >
        <a
          href={`/experiences/${activeExperience.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition(`/experiences/${activeExperience.slug}`);
          }}
          className="group relative h-[70vh] w-[62%] overflow-visible"
        >
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.slug}
              data-service-img
              style={{ zIndex: idx + 1 }}
              className="absolute inset-0 h-full w-full overflow-hidden rounded-[26px] bg-[#080708] shadow-[0_30px_70px_rgba(8,7,8,0.18)] will-change-transform"
            >
              <img
                src={exp.image}
                alt={exp.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
          ))}
        </a>

        {/* Right Cross-Fading Counter, Title & Short Description */}
        <div className="flex w-[33%] flex-col items-end text-right">
          <div className="flex items-center gap-1.5 text-[0.95vw] font-medium text-[#5e5e5e]">
            <span className="grid">
              {EXPERIENCES.map((s, idx) => (
                <span
                  key={s.number}
                  className={`col-start-1 row-start-1 transition-all duration-400 ${
                    idx === activeIndex
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-2'
                  }`}
                >
                  {s.number}
                </span>
              ))}
            </span>
            <span>/ 06</span>
          </div>

          <a
            href={`/experiences/${activeExperience.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(`/experiences/${activeExperience.slug}`);
            }}
            className="mt-4 grid w-full justify-end"
          >
            {EXPERIENCES.map((s, idx) => (
              <h3
                key={s.slug}
                className={`col-start-1 row-start-1 text-[2.45vw] font-normal leading-[1.15] tracking-[-0.025em] text-[#080708] transition-all duration-400 hover:text-[#2176ff] ${
                  idx === activeIndex
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                {s.title}
              </h3>
            ))}
          </a>

          <div className="mt-4 grid max-w-[340px]">
            {EXPERIENCES.map((s, idx) => (
              <p
                key={s.slug}
                className={`col-start-1 row-start-1 text-[1.02vw] leading-[1.5] text-[#5e5e5e] transition-all duration-400 ${
                  idx === activeIndex
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                {s.shortDesc}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Card Stack */}
      <div className="flex flex-col gap-10 px-[20px] md:hidden">
        {EXPERIENCES.map((exp) => (
          <a
            key={exp.slug}
            href={`/experiences/${exp.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(`/experiences/${exp.slug}`);
            }}
            className="flex flex-col gap-3"
          >
            <div className="overflow-hidden rounded-[20px] aspect-[4/3] bg-[#d9e5f0]">
              <img
                src={exp.image}
                alt={exp.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="text-[12px] font-medium text-[#5e5e5e]">
                {exp.number} / 06
              </span>
              <h3 className="text-[26px] font-normal tracking-[-0.03em] text-[#080708]">
                {exp.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
