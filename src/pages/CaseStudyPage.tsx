import React from 'react';
import { useParams } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { TEAM_MEMBERS } from '../data/siteData';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { UnderlineLink } from '../components/UnderlineLink';
import { PillButton } from '../components/PillButton';
import { OdometerCounter } from '../components/OdometerCounter';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../components/MotionPrimitives';
import { usePageTransition } from '../context/TransitionContext';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();
  const destIndex = DESTINATIONS.findIndex((d) => d.slug === slug);
  const safeIndex = destIndex >= 0 ? destIndex : 0;
  const dest = DESTINATIONS[safeIndex];
  const nextDest = DESTINATIONS[(safeIndex + 1) % DESTINATIONS.length];
  const specialists = dest.curatedBy
    .map((id) => TEAM_MEMBERS.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      <section className="px-[20px] md:px-[5vw] pb-14">
        <div className="mb-6 flex items-center gap-2 text-[13px] text-[#5e5e5e]">
          <a
            href="/destinations"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition('/destinations');
            }}
            className="hover:text-[#080708]"
          >
            Destinations
          </a>
          <span>/</span>
          <span>{dest.region}</span>
          <span>/</span>
          <span className="text-[#080708]">{dest.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <MaskReveal>
              <h1 className="text-[42px] sm:text-[60px] md:text-[5.6vw] font-normal leading-[1.08] tracking-[-0.04em] text-[#080708]">
                {dest.title}
              </h1>
            </MaskReveal>
            <LineReveal>
              <p className="mt-5 max-w-[660px] text-[18px] md:text-[1.45vw] leading-[1.45] text-[#5e5e5e]">
                {dest.summary}
              </p>
            </LineReveal>
          </div>

          <FadeUp className="lg:col-span-4 grid grid-cols-2 gap-4 pt-5 text-[13.5px] border-t border-casa-12">
            <div>
              <span className="block text-[#5e5e5e]">Country</span>
              <span className="font-medium text-[#080708]">{dest.country}</span>
            </div>
            <div>
              <span className="block text-[#5e5e5e]">Ideal Season</span>
              <span className="font-medium text-[#080708]">{dest.season}</span>
            </div>
            <div>
              <span className="block text-[#5e5e5e]">Pacing</span>
              <span className="font-medium text-[#080708]">
                {dest.year} · {dest.deliverables}
              </span>
            </div>
            <div>
              <span className="block text-[#5e5e5e]">Signature Highlight</span>
              <span className="font-medium text-[#2176ff]">
                {dest.metric} {dest.metricLabel}
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Hero Panorama */}
        <MediaReveal
          variant="corner"
          parallax
          className="mt-10 md:mt-[4vw] rounded-[24px] aspect-[16/9] bg-[#080708]"
        >
          <img
            src={dest.image}
            alt={dest.imageAlt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </MediaReveal>
      </section>

      {/* Why Go & How Casa Designs It */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <span className="text-[13px] font-medium text-[#2176ff]">
              The terrain & rhythm
            </span>
          </div>
          <div className="md:col-span-8 flex flex-col gap-5 text-[18px] md:text-[1.45vw] leading-[1.5] text-[#080708]">
            <LineReveal>
              <p>{dest.brief[0]}</p>
            </LineReveal>
            <LineReveal delay={0.08}>
              <p className="text-[#5e5e5e]">{dest.brief[1]}</p>
            </LineReveal>
          </div>
        </div>
      </section>

      {/* Regional Film Reel or Gallery 1 */}
      {dest.video ? (
        <section className="px-[20px] md:px-[5vw] pb-12">
          <div className="mb-3 flex items-center justify-between text-[12.5px] text-[#5e5e5e]">
            <span>{dest.region} Field Film</span>
            <span>Scouted by Casa Switzerland</span>
          </div>
          <MediaReveal className="rounded-[24px] aspect-[16/9] bg-[#080708]">
            <video
              src={dest.video}
              poster={dest.videoPoster}
              width={1280}
              height={720}
              {...({ loading: 'lazy' } as Record<string, string>)}
              preload="metadata"
              controls
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          </MediaReveal>
        </section>
      ) : (
        <section className="px-[20px] md:px-[5vw] pb-12">
          <MediaReveal parallax className="rounded-[24px] aspect-[16/9] bg-[#080708]">
            <img
              src={dest.gallery[0].src}
              alt={dest.gallery[0].alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </MediaReveal>
        </section>
      )}

      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <span className="text-[13px] font-medium text-[#2176ff]">
              The Casa approach
            </span>
          </div>
          <div className="md:col-span-8 flex flex-col gap-5 text-[18px] md:text-[1.45vw] leading-[1.5] text-[#080708]">
            <LineReveal>
              <p>{dest.answer[0]}</p>
            </LineReveal>
            <LineReveal delay={0.08}>
              <p className="text-[#5e5e5e]">{dest.answer[1]}</p>
            </LineReveal>
            <FadeUp delay={0.12} className="pt-2">
              <PillButton
                label={`Request ${dest.country} Dossier`}
                to="/contact"
                variant="accent"
                size="md"
              />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Gallery Detail Studies */}
      <section className="px-[20px] md:px-[5vw] pb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {dest.gallery.slice(1).map((img, idx) => (
          <MediaReveal
            key={img.src}
            variant="corner"
            delay={idx * 0.08}
            className="rounded-[22px] aspect-[4/3] bg-[#080708]"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1100ms] hover:scale-105"
            />
          </MediaReveal>
        ))}
      </section>

      {/* Route Blueprint */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <MaskReveal>
            <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
              Route <span className="casa-serif-grad">Blueprint</span>
            </h2>
          </MaskReveal>
          <p className="text-[14.5px] text-[#5e5e5e]">
            Every itinerary is customized around your departure dates.
          </p>
        </div>

        <FadeUp className="grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-[24px] bg-[#080708] p-8 md:p-[4vw] text-white">
          {dest.results.map((r) => (
            <div key={r.label} className="flex flex-col gap-2">
              <OdometerCounter
                value={r.figure}
                className="text-[40px] md:text-[3.8vw] font-medium leading-none tracking-[-0.04em] !text-[#5c9bff]"
              />
              <span className="text-[14px] md:text-[1vw] text-white/75">
                {r.label}
              </span>
            </div>
          ))}
        </FadeUp>

        {/* Guest Testimonial */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <MaskReveal scrub className="md:col-span-9">
            <blockquote className="text-[24px] md:text-[2.3vw] font-normal leading-[1.2] tracking-[-0.025em] text-[#080708]">
              “{dest.quote.text}”
            </blockquote>
          </MaskReveal>
          <FadeUp className="md:col-span-3 flex items-center gap-3 md:justify-end">
            {dest.quote.avatar && (
              <img
                src={dest.quote.avatar}
                alt={`Portrait of traveller ${dest.quote.author}`}
                className="size-12 rounded-full object-cover"
              />
            )}
            <div>
              <div className="text-[14.5px] font-medium text-[#080708]">
                {dest.quote.author}
              </div>
              <div className="text-[12.5px] text-[#5e5e5e]">
                {dest.quote.role}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Curated By */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <MaskReveal>
          <h2 className="mb-8 text-[32px] md:text-[3vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            Curated <span className="casa-serif-grad">By</span>
          </h2>
        </MaskReveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {specialists.map((member, idx) => (
            <FadeUp key={member.id} delay={idx * 0.06} className="flex items-center gap-3">
              <img
                src={member.image}
                alt={`Editorial portrait of ${member.name}`}
                loading="lazy"
                className="size-12 rounded-full object-cover shrink-0"
              />
              <div>
                <div className="text-[14px] font-medium text-[#080708]">
                  {member.name}
                </div>
                <div className="text-[12px] text-[#5e5e5e]">{member.role}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Next Destination */}
      <section className="px-[20px] md:px-[5vw] py-14 border-t border-casa-12">
        <a
          href={`/destinations/${nextDest.slug}`}
          data-cursor="View"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition(`/destinations/${nextDest.slug}`);
          }}
          className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-[24px] border border-casa-12 bg-white/55 p-5 md:p-7"
        >
          <div className="md:col-span-7 flex flex-col items-start gap-3">
            <span className="text-[12.5px] text-[#5e5e5e]">
              Next Destination · {nextDest.country}
            </span>
            <h3 className="text-[32px] md:text-[3.2vw] font-normal tracking-[-0.03em] text-[#080708] group-hover:text-[#2176ff] transition-colors">
              {nextDest.title}
            </h3>
            <p className="text-[14.5px] text-[#5e5e5e] max-w-[460px]">
              {nextDest.summary}
            </p>
            <UnderlineLink
              label={`Explore ${nextDest.title}`}
              to={`/destinations/${nextDest.slug}`}
              className="mt-2"
            />
          </div>
          <div className="md:col-span-5 overflow-hidden rounded-[18px] aspect-[16/10] bg-[#080708]">
            <img
              src={nextDest.image}
              alt={nextDest.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
            />
          </div>
        </a>
      </section>

      <BriefCTASection />
    </div>
  );
};
