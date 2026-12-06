import React from 'react';
import { JOURNAL_ARTICLES } from '../../data/journal';
import { UnderlineLink } from '../UnderlineLink';
import { usePageTransition } from '../../context/TransitionContext';
import { FadeUp, LineReveal, MaskReveal, MediaReveal } from '../MotionPrimitives';

export const JournalSection: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const homeArticles = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <section id="journal" className="casa-section bg-[#edf5fc]">
      <div className="mb-10 md:mb-[3.5vw] flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <MaskReveal>
            <h2 className="text-[38px] md:text-[4vw] font-normal leading-[1.08] tracking-[-0.045em] text-[#080708]">
              From the <span className="casa-serif-grad">Journal</span>
            </h2>
          </MaskReveal>
          <LineReveal>
            <p className="mt-3 text-[14.5px] md:text-[1.1vw] text-[#5e5e5e]">
              Field dispatches from Zürich, Zermatt and the routes we scout.
            </p>
          </LineReveal>
        </div>
        <FadeUp delay={0.1}>
          <UnderlineLink label="Open the Journal" to="/journal" />
        </FadeUp>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-[2.2vw]">
        {homeArticles.map((article, idx) => (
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
                delay={idx * 0.08}
                className="rounded-[20px] aspect-[4/3] bg-[#d9e5f0]"
              >
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </MediaReveal>

              <FadeUp delay={idx * 0.06} className="flex items-center gap-2.5 text-[12px] md:text-[0.9vw]">
                <span className="font-medium text-[#080708]">
                  {article.category}
                </span>
                <span className="text-[#9a9a9a]">·</span>
                <span className="text-[#5e5e5e]">{article.date}</span>
              </FadeUp>

              <MaskReveal delay={idx * 0.06}>
                <h3 className="text-[20px] md:text-[1.5vw] font-normal leading-[1.2] tracking-[-0.025em] text-[#080708] transition-colors group-hover:text-[#2176ff]">
                  {article.title}
                </h3>
              </MaskReveal>
            </a>

            <div className="mt-auto pt-1">
              <UnderlineLink
                label="Read Dispatch"
                to={`/journal/${article.slug}`}
                className="text-[14px] md:text-[1vw]"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
