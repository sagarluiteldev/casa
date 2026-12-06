import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { EXPERIENCES } from '../data/experiences';
import { DESTINATIONS } from '../data/destinations';
import { PillButton } from '../components/PillButton';
import { UnderlineLink } from '../components/UnderlineLink';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { usePageTransition } from '../context/TransitionContext';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();
  const [billing, setBilling] = useState<'project' | 'retainer'>('project');

  const experience = EXPERIENCES.find((s) => s.slug === slug) ?? EXPERIENCES[0];
  const relatedDestinations = experience.relatedDestinationSlugs
    .map((s) => DESTINATIONS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherExperiences = EXPERIENCES.filter((s) => s.slug !== experience.slug);

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      <section className="px-[20px] md:px-[5vw] pb-16">
        <div className="mb-6 flex items-center gap-2 text-[13px] text-[#5e5e5e]">
          <a
            href="/experiences"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition('/experiences');
            }}
            className="hover:text-[#080708]"
          >
            Experiences
          </a>
          <span>/</span>
          <span className="text-[#080708]">{experience.title}</span>
        </div>

        <h1 className="text-[42px] sm:text-[60px] md:text-[5.8vw] font-normal leading-[1.08] tracking-[-0.04em] text-[#080708]">
          {experience.title}
        </h1>
        <p className="mt-5 max-w-[660px] text-[18px] md:text-[1.4vw] leading-[1.45] text-[#5e5e5e]">
          {experience.heroDesc}
        </p>

        <div className="mt-10 overflow-hidden rounded-[24px] aspect-[16/9] bg-[#080708]">
          {experience.video ? (
            <video
              src={experience.video}
              poster={experience.videoPoster}
              width={1280}
              height={720}
              preload="metadata"
              controls
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={experience.image}
              alt={experience.imageAlt}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </section>

      {/* How It Runs */}
      <section className="casa-section border-t border-casa-12">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            How It <span className="casa-serif-grad">Unfolds</span>
          </h2>
          <p className="max-w-[420px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
            {experience.howItRunsIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experience.steps.map((step, idx) => (
            <div
              key={step.title}
              className="flex flex-col gap-2.5 border-t border-casa-12 pt-5"
            >
              <span className="text-[12px] font-mono text-[#2176ff]">
                0{idx + 1}
              </span>
              <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#080708]">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-[#5e5e5e]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Travel With Casa */}
      <section className="casa-section grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-casa-12">
        <div className="md:col-span-5">
          <h3 className="text-[32px] md:text-[3vw] font-normal tracking-[-0.035em] text-[#080708]">
            Why Travel <span className="casa-serif-grad">With Casa</span>
          </h3>
        </div>
        <div className="md:col-span-7 flex flex-col gap-5 text-[17px] md:text-[1.25vw] leading-[1.55] text-[#080708]">
          <p>{experience.whyCopy[0]}</p>
          <p className="text-[#5e5e5e]">{experience.whyCopy[1]}</p>
        </div>
      </section>

      {/* Who It's Designed For */}
      <section className="casa-section border-t border-casa-12">
        <h3 className="mb-10 text-[32px] md:text-[3vw] font-normal tracking-[-0.035em] text-[#080708]">
          Built <span className="casa-serif-grad">For</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experience.whoItsFor.map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-[20px] border border-casa-12 bg-white/55 p-6"
            >
              <span className="text-[12px] font-mono text-[#2176ff]">
                0{idx + 1}
              </span>
              <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#080708]">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-[#5e5e5e]">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What Is Included */}
      <section className="casa-section border-t border-casa-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            What Is <span className="casa-serif-grad">Included</span>
          </h2>
          <p className="max-w-[420px] text-[14.5px] text-[#5e5e5e]">
            Every rail pass, harbour transfer, mountain guide and historic inn,
            orchestrated from Switzerland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experience.whatYouGet.map((group) => (
            <div
              key={group.tier}
              className="flex flex-col gap-5 rounded-[24px] border border-casa-12 bg-white/60 p-6"
            >
              <div className="overflow-hidden rounded-[16px] aspect-[16/10] bg-[#080708]">
                <img
                  src={group.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="text-[24px] font-normal tracking-[-0.02em] text-[#080708]">
                {group.tier}
              </h2>
              <ul className="flex flex-col gap-2 text-[14.5px] text-[#5e5e5e]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2176ff]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Routes + Quote */}
      <section className="casa-section border-t border-casa-12">
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            Signature <span className="casa-serif-grad">Routes</span>
          </h2>
          <p className="text-[14.5px] text-[#5e5e5e]">
            Journeys shaped around this discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedDestinations.map((p) => (
            <a
              key={p.slug}
              href={`/destinations/${p.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(`/destinations/${p.slug}`);
              }}
              className="group flex flex-col gap-3"
            >
              <div className="overflow-hidden rounded-[20px] aspect-[4/3] bg-[#080708]">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-[20px] font-normal text-[#080708] group-hover:text-[#2176ff]">
                  {p.title}
                </h3>
                <span className="text-[13px] text-[#5e5e5e]">
                  {p.country} · {p.year}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[22px] border border-casa-12 bg-white/55 p-6 md:p-8">
          <p className="max-w-[680px] text-[20px] md:text-[1.6vw] leading-[1.35] text-[#080708]">
            “{experience.quote.text}”
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <img
              src={experience.quote.avatar}
              alt={`Portrait of traveller ${experience.quote.author}`}
              className="size-12 rounded-full object-cover"
            />
            <div>
              <div className="text-[14.5px] font-medium text-[#080708]">
                {experience.quote.author}
              </div>
              <div className="text-[12.5px] text-[#5e5e5e]">
                {experience.quote.role}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent CHF Indicative Tiers */}
      <section className="casa-section border-t border-casa-12">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
              Indicative <span className="casa-serif-grad">Rates</span>
            </h2>
            <p className="mt-3 max-w-[460px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
              Every departure is quoted transparently in Swiss Francs (CHF) once
              your dates and hotels are agreed.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-casa-15 bg-white/60 p-1 self-start">
            <button
              type="button"
              onClick={() => setBilling('project')}
              className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                billing === 'project'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e]'
              }`}
            >
              Per Journey
            </button>
            <button
              type="button"
              onClick={() => setBilling('retainer')}
              className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                billing === 'retainer'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e]'
              }`}
            >
              House Membership
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experience.pricing.map((tier) => {
            const isAtelier = tier.name === 'Atelier';
            return (
              <div
                key={tier.name}
                className={`flex flex-col justify-between gap-8 rounded-[24px] p-7 ${
                  isAtelier
                    ? 'bg-[#080708] text-white'
                    : 'border border-casa-12 bg-white/65 text-[#080708]'
                }`}
              >
                <div>
                  <h3 className="text-[22px] font-medium">{tier.name}</h3>
                  <p
                    className={`mt-2 text-[14.5px] ${
                      isAtelier ? 'text-white/75' : 'text-[#5e5e5e]'
                    }`}
                  >
                    {tier.summary}
                  </p>
                  <div className="mt-6 text-[42px] md:text-[3.4vw] font-medium leading-none tracking-[-0.04em]">
                    {billing === 'project'
                      ? tier.projectPrice
                      : tier.retainerPrice}
                  </div>
                  <div
                    className={`mt-2 text-[13px] ${
                      isAtelier ? 'text-white/65' : 'text-[#5e5e5e]'
                    }`}
                  >
                    {billing === 'project'
                      ? tier.projectDuration
                      : tier.retainerNote}
                  </div>
                </div>

                <PillButton
                  label={`Enquire ${tier.name}`}
                  to="/contact"
                  variant={isAtelier ? 'accent' : 'dark'}
                  size="md"
                />
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[13px] text-[#5e5e5e]">
          Rates exclude international airfare unless requested. Swiss VAT
          applied where applicable.
        </p>
      </section>

      {/* Other Travel Styles */}
      <section className="casa-section border-t border-casa-12">
        <h3 className="mb-6 text-[24px] font-normal text-[#080708]">
          Other Travel Styles
        </h3>
        <div className="flex flex-wrap gap-6">
          {otherExperiences.map((s) => (
            <UnderlineLink
              key={s.slug}
              label={s.title}
              to={`/experiences/${s.slug}`}
            />
          ))}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
