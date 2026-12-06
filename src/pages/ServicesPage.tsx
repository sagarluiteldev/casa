import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { EXPERIENCE_FAQS, EXPERIENCES } from '../data/experiences';
import { UnderlineLink } from '../components/UnderlineLink';
import { PillButton } from '../components/PillButton';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { usePageTransition } from '../context/TransitionContext';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../components/MotionPrimitives';

const RUN_STEPS = [
  {
    num: '01',
    title: 'Listen First',
    body: 'We speak with everyone travelling—on pace, altitude comfort, food, trains vs flights and how early you enjoy waking.',
    weeks: 'Weeks 1 to 2',
  },
  {
    num: '02',
    title: 'Draw the Route',
    body: 'Two distinct itinerary routes arrive from our Zürich desk with overnight stops balanced around daylight and calm evenings.',
    weeks: 'Weeks 3 to 4',
  },
  {
    num: '03',
    title: 'Confirm & Scout',
    body: 'Mountain guides, harbour skippers, panoramic rail seats and historic stays locked in directly with people we trust.',
    weeks: 'Weeks 5 to 9',
  },
  {
    num: '04',
    title: 'Travel With Casa',
    body: 'Clothbound printed field guide posted to your home, plus 24-hour Zürich and Zermatt support throughout every mile.',
    weeks: 'Week 10 onward',
  },
];

const WEEKS = ['W01', 'W02', 'W03', 'W04', 'W05', 'W06', 'W07', 'W08', 'W09', 'W10'];

export const ServicesPage: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'alpine-and-european-trails',
    'coastal-and-archipelago-yachting',
    'heritage-rail-and-slow-crossings',
  ]);
  const [engagement, setEngagement] = useState<'project' | 'retainer'>('project');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleExperience = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const activeExperiences = EXPERIENCES.filter((s) =>
    selectedSlugs.includes(s.slug)
  );

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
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
          <span className="text-[#080708]">Experiences</span>
        </div>

        <MaskReveal>
          <h1 className="text-[44px] sm:text-[64px] md:text-[6.8vw] font-normal leading-[1.08] tracking-[-0.04em] text-[#080708]">
            Six Travel Styles.
            <br />
            <span className="casa-serif-grad">One</span> Swiss House.
          </h1>
        </MaskReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12">
          <LineReveal className="md:col-span-6 md:col-start-7">
            <p className="text-[16px] md:text-[1.25vw] leading-[1.55] text-[#5e5e5e]">
              From high Engadin passes and Lofoten fjord crossings to Bali
              highlands, Nepal passes, India palaces, New Zealand sounds and
              Patagonian estancias—every journey is crafted end to end from Zürich
              and Zermatt.
            </p>
          </LineReveal>
        </div>
      </section>

      {/* Alternating 6 Travel Styles */}
      <section className="px-[20px] md:px-[5vw] pb-20 flex flex-col gap-16 md:gap-[7vw]">
        {EXPERIENCES.map((exp, idx) => (
          <div key={exp.slug} className="pt-2">
            <RuleDraw className="h-px w-full bg-[#080708]/12 mb-10 md:mb-[4vw]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-[4vw] items-center">
              <div className="lg:col-span-6 flex flex-col items-start gap-5">
                <FadeUp>
                  <span className="text-[13px] font-mono text-[#5e5e5e]">
                    {exp.number}
                  </span>
                </FadeUp>
                <MaskReveal>
                  <h3 className="text-[34px] md:text-[3.4vw] font-normal leading-[1.05] tracking-[-0.035em] text-[#080708]">
                    {exp.title}
                  </h3>
                </MaskReveal>
                <LineReveal>
                  <p className="max-w-[460px] text-[15.5px] md:text-[1.15vw] leading-[1.55] text-[#5e5e5e]">
                    {exp.shortDesc}
                  </p>
                </LineReveal>

                <FadeUp className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-casa-15 px-3.5 py-1.5 text-[12.5px] text-[#080708]"
                    >
                      {tag}
                    </span>
                  ))}
                </FadeUp>

                <div className="pt-2">
                  <UnderlineLink
                    label={`Explore ${exp.title}`}
                    to={`/experiences/${exp.slug}`}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-2">
                <a
                  href={`/experiences/${exp.slug}`}
                  data-cursor="Explore"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(`/experiences/${exp.slug}`);
                  }}
                  className="group"
                >
                  <MediaReveal
                    variant="corner"
                    delay={idx * 0.04}
                    className="rounded-[24px] aspect-[4/3] bg-[#d9e5f0]"
                  >
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                    />
                  </MediaReveal>
                </a>
                <div className="flex items-center justify-between text-[12px] text-[#5e5e5e]">
                  <span>{exp.title}</span>
                  <span>{exp.number} / 06</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Journey Lead-Time Planner */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <MaskReveal>
              <h2 className="text-[38px] md:text-[4vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
                Plan Your <span className="casa-serif-grad">Timeline</span>
              </h2>
            </MaskReveal>
            <LineReveal>
              <p className="mt-3 max-w-[540px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
                Combine the travel styles you want in one departure. Each bar
                shows when our Swiss team handles route design, mountain guides
                and berth reservations ahead of departure.
              </p>
            </LineReveal>
          </div>

          <div
            data-cursor-quiet=""
            className="inline-flex rounded-full border border-casa-15 bg-white/60 p-1 self-start"
          >
            <button
              type="button"
              onClick={() => setEngagement('project')}
              className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                engagement === 'project'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e]'
              }`}
            >
              Single Journey
            </button>
            <button
              type="button"
              onClick={() => setEngagement('retainer')}
              className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                engagement === 'retainer'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e]'
              }`}
            >
              House Membership
            </button>
          </div>
        </div>

        <div data-cursor-quiet="" className="mb-8 flex flex-wrap gap-2.5">
          {EXPERIENCES.map((s) => {
            const active = selectedSlugs.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => toggleExperience(s.slug)}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#2176ff] text-white'
                    : 'border border-casa-15 bg-white/50 text-[#080708] hover:border-[#080708]'
                }`}
              >
                {s.number} {s.title}
              </button>
            );
          })}
        </div>

        <FadeUp className="rounded-[24px] border border-casa-12 bg-white/65 p-6 md:p-8">
          <div className="hidden md:grid grid-cols-10 gap-2 border-b border-casa-10 pb-3 text-[12px] font-mono text-[#5e5e5e]">
            {WEEKS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 min-h-[120px]">
            {activeExperiences.length === 0 ? (
              <p className="py-8 text-center text-[14.5px] text-[#5e5e5e]">
                Select one or more travel styles above to preview planning
                timeline.
              </p>
            ) : (
              activeExperiences.map((s) => (
                <div
                  key={s.slug}
                  className="grid grid-cols-1 md:grid-cols-10 items-center"
                >
                  <div
                    style={{
                      gridColumn: `${s.defaultWeeks.start} / span ${s.defaultWeeks.span}`,
                    }}
                    className="flex items-center justify-between rounded-[10px] bg-[#080708] px-4 py-3 text-[13.5px] text-[#edf5fc] transition-all duration-300"
                  >
                    <span className="truncate font-medium">{s.title}</span>
                    <span className="ml-3 text-[12px] text-[#5c9bff]">
                      {engagement === 'project'
                        ? s.pricing[1].projectPrice
                        : `${s.pricing[1].retainerPrice}/mo`}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-casa-12 pt-6 md:flex-row md:items-center">
            <div className="text-[14px] text-[#5e5e5e]">
              <span className="font-medium text-[#080708]">
                {engagement === 'project'
                  ? 'Clear Swiss Franc itinerary quoting with zero hidden hotel markups.'
                  : 'Dedicated year-round concierge across Zürich and Zermatt for multi-trip families.'}
              </span>{' '}
              Europe, Asia, Oceania & Americas.
            </div>
            <PillButton
              label="Request This Route"
              to="/contact"
              variant="accent"
              size="md"
            />
          </div>
        </FadeUp>
      </section>

      {/* How a Journey Comes Together */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <MaskReveal>
            <h2 className="text-[38px] md:text-[4vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
              How a Trip <span className="casa-serif-grad">Unfolds</span>
            </h2>
          </MaskReveal>
          <LineReveal>
            <p className="max-w-[400px] text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
              Ten calm weeks from first conversation to departure day. Shorter
              two-week turnarounds available for Switzerland and Europe.
            </p>
          </LineReveal>
        </div>

        <div className="flex flex-col">
          {RUN_STEPS.map((step, idx) => (
            <div key={step.num}>
              <RuleDraw delay={idx * 0.05} className="h-px w-full bg-[#080708]/12" />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline py-8">
                <span className="md:col-span-1 text-[13px] font-mono text-[#5e5e5e]">
                  {step.num}
                </span>
                <h3 className="md:col-span-4 text-[24px] md:text-[2vw] font-normal tracking-[-0.03em] text-[#080708]">
                  {step.title}
                </h3>
                <p className="md:col-span-5 text-[15px] md:text-[1.1vw] leading-[1.5] text-[#5e5e5e]">
                  {step.body}
                </p>
                <span className="md:col-span-2 md:text-right text-[13px] text-[#5e5e5e]">
                  {step.weeks}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Smooth Animated FAQs */}
      <section className="casa-section">
        <RuleDraw className="h-px w-full bg-[#080708]/12 mb-12" />
        <MaskReveal>
          <h2 className="mb-10 text-[38px] md:text-[4vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            Questions Travellers <span className="casa-serif-grad">Ask</span>
          </h2>
        </MaskReveal>

        <div className="flex flex-col border-t border-casa-12">
          {EXPERIENCE_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="border-b border-casa-12">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left group"
                >
                  <span className="text-[18px] md:text-[1.4vw] font-normal text-[#080708] transition-colors group-hover:text-[#2176ff]">
                    {item.q}
                  </span>
                  <Plus
                    className={`size-5 shrink-0 text-[#5e5e5e] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'rotate-45 text-[#080708]' : 'rotate-0'
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 max-w-[700px] text-[15px] md:text-[1.1vw] leading-[1.6] text-[#5e5e5e]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
