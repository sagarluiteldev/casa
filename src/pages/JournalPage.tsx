import React from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { UnderlineLink } from '../components/UnderlineLink';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../components/MotionPrimitives';
import { usePageTransition } from '../context/TransitionContext';

export const JournalPage: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const [featured, ...rest] = JOURNAL_ARTICLES;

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
          <span className="text-[#080708]">Journal</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <MaskReveal className="lg:col-span-8">
            <h1 className="text-[42px] sm:text-[60px] md:text-[6vw] font-normal leading-[1.1] tracking-[-0.04em] text-[#080708]">
              Field Dispatches on Travelling{' '}
              <span className="casa-serif-grad">Slower</span>
            </h1>
          </MaskReveal>
          <LineReveal className="lg:col-span-4">
            <p className="text-[15px] md:text-[1.1vw] leading-[1.5] text-[#5e5e5e]">
              Route notes from Zürich, Zermatt and our scouting trips across
              Europe, Indonesia, Nepal, India, Japan, Oceania and the Americas.
            </p>
          </LineReveal>
        </div>

        {/* Featured Dispatch */}
        <a
          href={`/journal/${featured.slug}`}
          data-cursor="Read"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition(`/journal/${featured.slug}`);
          }}
          className="group mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[26px] border border-casa-12 bg-white/55 p-4 md:p-6"
        >
          <MediaReveal
            variant="corner"
            className="lg:col-span-6 rounded-[20px] aspect-[16/10] bg-[#d9e5f0]"
          >
            <img
              src={featured.image}
              alt={featured.imageAlt}
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
            />
          </MediaReveal>
          <div className="lg:col-span-6 flex flex-col items-start gap-4 p-2 md:p-4">
            <div className="flex items-center gap-2.5 text-[12.5px]">
              <span className="rounded-full bg-[#2176ff]/10 px-3 py-1 font-medium text-[#2176ff]">
                {featured.category}
              </span>
              <span className="text-[#5e5e5e]">{featured.date}</span>
              <span className="text-[#9a9a9a]">·</span>
              <span className="text-[#5e5e5e]">{featured.readTime}</span>
            </div>
            <h2 className="text-[28px] md:text-[2.6vw] font-normal leading-[1.12] tracking-[-0.03em] text-[#080708] group-hover:text-[#2176ff] transition-colors">
              {featured.title}
            </h2>
            <p className="text-[15px] md:text-[1.1vw] leading-[1.55] text-[#5e5e5e]">
              {featured.excerpt}
            </p>
            <UnderlineLink
              label="Read Dispatch"
              to={`/journal/${featured.slug}`}
              className="pt-2"
            />
          </div>
        </a>

        {/* Remaining Dispatches */}
        <div className="mt-16 mb-8">
          <div className="flex items-center justify-between pb-4">
            <span className="text-[13.5px] font-medium text-[#080708]">
              Archive
            </span>
            <span className="text-[13.5px] text-[#5e5e5e]">
              {rest.length} dispatches
            </span>
          </div>
          <RuleDraw className="h-px w-full bg-[#080708]/12" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {rest.map((article, idx) => (
            <article key={article.slug} className="group flex flex-col gap-4">
              <a
                href={`/journal/${article.slug}`}
                data-cursor="Read"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(`/journal/${article.slug}`);
                }}
                className="flex flex-col gap-4"
              >
                <MediaReveal
                  variant="corner"
                  delay={(idx % 3) * 0.06}
                  className="rounded-[22px] aspect-[4/3] bg-[#080708]"
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                  />
                </MediaReveal>
                <FadeUp className="flex items-center gap-2 text-[12.5px] text-[#5e5e5e]">
                  <span className="font-medium text-[#080708]">
                    {article.category}
                  </span>
                  <span>·</span>
                  <span>{article.date}</span>
                </FadeUp>
                <MaskReveal>
                  <h3 className="text-[22px] md:text-[1.6vw] font-normal leading-[1.2] tracking-[-0.025em] text-[#080708] group-hover:text-[#2176ff] transition-colors">
                    {article.title}
                  </h3>
                </MaskReveal>
                <p className="text-[14.5px] leading-[1.55] text-[#5e5e5e]">
                  {article.excerpt}
                </p>
              </a>
              <div className="mt-auto pt-1">
                <UnderlineLink
                  label="Read Dispatch"
                  to={`/journal/${article.slug}`}
                  className="text-[14px]"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
