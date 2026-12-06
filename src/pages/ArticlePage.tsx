import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { JOURNAL_ARTICLES } from '../data/journal';
import { UnderlineLink } from '../components/UnderlineLink';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { usePageTransition } from '../context/TransitionContext';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();
  const [copied, setCopied] = useState(false);

  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? JOURNAL_ARTICLES[0];
  const moreArticles = JOURNAL_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      <article className="px-[20px] md:px-[5vw] pb-20">
        {/* Header */}
        <div className="max-w-[920px]">
          <div className="mb-6 flex items-center gap-2 text-[13px] text-[#5e5e5e]">
            <a
              href="/journal"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition('/journal');
              }}
              className="hover:text-[#080708]"
            >
              Journal
            </a>
            <span>/</span>
            <span className="text-[#080708]">{article.category}</span>
          </div>

          <div className="flex items-center gap-3 text-[13px] text-[#5e5e5e]">
            <span className="font-medium text-[#2176ff]">
              {article.category}
            </span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 text-[36px] sm:text-[52px] md:text-[4.5vw] font-normal leading-[1.1] tracking-[-0.035em] text-[#080708]">
            {article.title}
          </h1>

          <p className="mt-5 text-[18px] md:text-[1.4vw] leading-[1.45] text-[#5e5e5e]">
            {article.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <img
              src={article.authorImage}
              alt={`Portrait of author ${article.author}`}
              className="size-11 rounded-full object-cover"
            />
            <div>
              <div className="text-[14.5px] font-medium text-[#080708]">
                {article.author}
              </div>
              <div className="text-[12.5px] text-[#5e5e5e]">
                {article.authorRole}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="my-10 md:my-14 overflow-hidden rounded-[24px] aspect-[16/9] bg-[#080708]">
          <img
            src={article.image}
            alt={article.imageAlt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Sticky Sidebar & Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-8">
            <div>
              <h3 className="text-[12.5px] font-medium uppercase tracking-wider text-[#5e5e5e]">
                In This Dispatch
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-[14px]">
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#080708]/75 hover:text-[#2176ff] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-casa-12 pt-5">
              <h3 className="text-[12.5px] font-medium uppercase tracking-wider text-[#5e5e5e]">
                Share Dispatch
              </h3>
              <button
                type="button"
                onClick={handleCopyLink}
                className="mt-3 rounded-full border border-casa-15 px-4 py-1.5 text-[13px] font-medium text-[#080708] hover:border-[#080708]"
              >
                {copied ? 'Link Copied' : 'Copy Dispatch Link'}
              </button>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-10 text-[17.5px] leading-[1.7] text-[#080708]">
            <div className="flex flex-col gap-5 text-[19px] leading-[1.6]">
              {article.lead.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="flex flex-col gap-5">
                <h2 className="text-[28px] md:text-[2.2vw] font-normal tracking-[-0.03em] text-[#080708]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[#080708]/90">
                    {p}
                  </p>
                ))}
                {sec.subheadings?.map((sub) => (
                  <div
                    key={sub.title}
                    className="border-l-2 border-[#2176ff] pl-5 py-1"
                  >
                    <h3 className="text-[19px] font-medium text-[#080708]">
                      {sub.title}
                    </h3>
                    <p className="mt-1.5 text-[16px] text-[#5e5e5e]">
                      {sub.body}
                    </p>
                  </div>
                ))}
                {sec.image && (
                  <div className="my-4 overflow-hidden rounded-[20px] aspect-[16/10] bg-[#080708]">
                    <img
                      src={sec.image.src}
                      alt={sec.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </section>
            ))}

            {/* Author Bio Card */}
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-[22px] border border-casa-12 bg-white/60 p-6">
              <img
                src={article.authorImage}
                alt={`Portrait of author ${article.author}`}
                className="size-16 rounded-full object-cover shrink-0"
              />
              <div>
                <h3 className="text-[18px] font-medium text-[#080708]">
                  {article.author}
                </h3>
                <p className="mt-1 text-[14.5px] leading-[1.55] text-[#5e5e5e]">
                  {article.authorBio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* More From the Journal */}
      <section className="casa-section border-t border-casa-12">
        <h2 className="mb-10 text-[34px] md:text-[3.4vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
          More From <span className="casa-serif-grad">Casa</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {moreArticles.map((m) => (
            <div key={m.slug} className="group flex flex-col gap-3">
              <a
                href={`/journal/${m.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(`/journal/${m.slug}`);
                }}
                className="flex flex-col gap-3"
              >
                <div className="overflow-hidden rounded-[18px] aspect-[4/3] bg-[#080708]">
                  <img
                    src={m.image}
                    alt={m.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="text-[19px] font-normal leading-[1.25] text-[#080708] group-hover:text-[#2176ff]">
                  {m.title}
                </h3>
                <p className="text-[14px] text-[#5e5e5e]">{m.excerpt}</p>
              </a>
              <UnderlineLink
                label="Read Dispatch"
                to={`/journal/${m.slug}`}
                className="text-[13.5px]"
              />
            </div>
          ))}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
