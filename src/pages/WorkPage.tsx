import React, { useMemo, useState } from 'react';
import { LayoutGrid, Maximize2 } from 'lucide-react';
import { ContinentRegion, DESTINATIONS } from '../data/destinations';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { usePageTransition } from '../context/TransitionContext';
import { FadeUp, LineReveal, MaskReveal, MediaReveal, RuleDraw } from '../components/MotionPrimitives';

const REGIONS: ('All' | ContinentRegion)[] = [
  'All',
  'Europe',
  'Asia',
  'Oceania',
  'Americas',
];

export const WorkPage: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<'All' | ContinentRegion>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'full'>('grid');
  const { navigateWithTransition } = usePageTransition();

  const filtered = useMemo(() => {
    if (selectedRegion === 'All') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.region === selectedRegion);
  }, [selectedRegion]);

  const countFor = (region: 'All' | ContinentRegion) =>
    region === 'All'
      ? DESTINATIONS.length
      : DESTINATIONS.filter((d) => d.region === region).length;

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      <section className="px-[20px] md:px-[5vw] pb-10">
        {/* Breadcrumb */}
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
          <span className="text-[#080708]">Destinations</span>
        </div>

        {/* Heading + View Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <MaskReveal>
              <h1 className="flex items-start gap-2 text-[44px] sm:text-[62px] md:text-[6.4vw] font-normal leading-[1.1] tracking-[-0.04em] text-[#080708]">
                <span>
                  Curated <span className="casa-serif-grad">Destinations</span>
                </span>
                <span className="mt-2 text-[18px] md:text-[1.4vw] font-normal text-[#5e5e5e]">
                  ({String(filtered.length).padStart(2, '0')})
                </span>
              </h1>
            </MaskReveal>
            <LineReveal>
              <p className="mt-5 max-w-[520px] text-[15px] md:text-[1.15vw] leading-[1.5] text-[#5e5e5e]">
                Anchored in Switzerland and weighted across Europe’s mountains
                and coastlines, alongside curated expeditions in Indonesia,
                Nepal, India, Japan, Oceania and the Americas.
              </p>
            </LineReveal>
          </div>

          <div
            data-cursor-quiet=""
            className="inline-flex items-center self-start rounded-full border border-casa-15 bg-white/60 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e] hover:text-[#080708]'
              }`}
            >
              <LayoutGrid className="size-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                viewMode === 'full'
                  ? 'bg-[#080708] text-white'
                  : 'text-[#5e5e5e] hover:text-[#080708]'
              }`}
            >
              <Maximize2 className="size-3.5" />
              Full
            </button>
          </div>
        </div>

        {/* Continent Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-5 pb-5">
          {REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`relative pb-1 text-[15px] md:text-[1.1vw] transition-colors ${
                  active
                    ? 'font-medium text-[#080708] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#080708]'
                    : 'text-[#5e5e5e] hover:text-[#080708]'
                }`}
              >
                {region}
                <sup className="ml-0.5 text-[0.7em]">{countFor(region)}</sup>
              </button>
            );
          })}
        </div>
        <RuleDraw className="h-px w-full bg-[#080708]/12" />
      </section>

      {/* Grid Mode */}
      {viewMode === 'grid' ? (
        <section className="px-[20px] md:px-[5vw] pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[2.4vw] gap-y-12 md:gap-y-[4.5vw]">
            {filtered.map((dest, idx) => (
              <a
                key={`${selectedRegion}-${dest.slug}`}
                href={`/destinations/${dest.slug}`}
                data-cursor="View"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(`/destinations/${dest.slug}`);
                }}
                className="group flex flex-col gap-3"
              >
                <FadeUp
                  delay={(idx % 4) * 0.04}
                  className="flex items-center justify-between text-[12px] md:text-[0.9vw] text-[#5e5e5e]"
                >
                  <span>
                    {dest.country} · {dest.year}
                  </span>
                  <span>{dest.region}</span>
                </FadeUp>
                <MediaReveal
                  variant="corner"
                  delay={(idx % 4) * 0.05}
                  className="rounded-[22px] aspect-[4/3] bg-[#d9e5f0]"
                >
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                  />
                </MediaReveal>
                <div className="flex items-baseline justify-between pt-1">
                  <h2 className="text-[22px] md:text-[1.6vw] font-normal tracking-[-0.025em] text-[#080708]">
                    {dest.title}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-[14px] md:text-[1.05vw] text-[#5e5e5e] group-hover:text-[#080708] transition-colors">
                    {dest.deliverables}
                    <svg
                      className="size-[13px] -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 max-lg:hidden"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M8.5 7H17v8.5" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      ) : (
        /* Full Viewport Showcase Mode */
        <section className="flex flex-col">
          {filtered.map((dest) => (
            <div
              key={dest.slug}
              className="relative flex min-h-[92svh] w-full items-center justify-center overflow-hidden bg-[#080708] px-[20px] md:px-[5vw] py-16 text-white"
            >
              <img
                src={dest.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#080708]/50" />

              <div className="relative z-10 grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-3 text-[24px] md:text-[2.1vw] font-light text-white/75">
                  {dest.country}
                </div>

                <a
                  href={`/destinations/${dest.slug}`}
                  data-cursor="View"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(`/destinations/${dest.slug}`);
                  }}
                  className="md:col-span-6 flex flex-col gap-4 group relative"
                >
                  <div className="relative overflow-hidden rounded-[20px] aspect-[16/9] shadow-2xl">
                    <img
                      src={dest.image}
                      alt={dest.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[20px] md:text-[1.4vw] font-medium text-white">
                      {dest.title}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[14px] text-white/80 group-hover:text-white transition-colors">
                      <span>View Itinerary</span>
                      <svg
                        className="size-4 transition-transform duration-500 group-hover:rotate-45"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7M8.5 7H17v8.5" />
                      </svg>
                    </span>
                  </div>
                </a>

                <div className="md:col-span-3 md:text-right text-[20px] md:text-[1.8vw] font-light text-white/75">
                  {dest.region} · {dest.year}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      <BriefCTASection />
    </div>
  );
};
