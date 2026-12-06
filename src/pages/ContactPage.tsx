import React, { useRef, useState } from 'react';
import { CASA_INFO, OFFICES } from '../data/siteData';
import { DESTINATIONS } from '../data/destinations';
import { PillButton } from '../components/PillButton';
import { BriefCTASection } from '../components/sections/BriefCTASection';
import { useLiveClock } from '../hooks/useLiveClock';
import { usePageTransition } from '../context/TransitionContext';

const ContactOfficeCard: React.FC<{
  city: string;
  timeZone: string;
  addressLines: [string, string];
  openHour: number;
  closeHour: number;
}> = ({ city, timeZone, addressLines, openHour, closeHour }) => {
  const { time, isOpen, statusLabel } = useLiveClock(
    timeZone,
    openHour,
    closeHour
  );
  return (
    <div className="rounded-[20px] border border-casa-12 bg-white/60 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[20px] font-medium text-[#080708]">{city}</h3>
        <span className="inline-flex items-center gap-1.5 text-[13px] text-[#5e5e5e]">
          <span
            className={`size-2 rounded-full ${
              isOpen ? 'bg-[#1e8e50]' : 'bg-[#9a9a9a]'
            }`}
          />
          {time} {statusLabel}
        </span>
      </div>
      <p className="mt-3 text-[14.5px] leading-[1.5] text-[#5e5e5e]">
        {addressLines[0]}
        <br />
        {addressLines[1]}
      </p>
    </div>
  );
};

const REGION_INTERESTS = [
  'Swiss Alps & Europe',
  'Norway & Scotland',
  'Spain, Portugal & Italy',
  'Indonesia',
  'Nepal & Himalayas',
  'India & Japan',
  'Oceania (New Zealand / Pacific)',
  'Patagonia & Peru',
];

export const ContactPage: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const [selectedRegions, setSelectedRegions] = useState<string[]>([
    'Swiss Alps & Europe',
  ]);
  const [submitted, setSubmitted] = useState(false);

  const dragRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };

  return (
    <div className="bg-[#edf5fc] pt-[124px] md:pt-[150px]">
      <section className="px-[20px] md:px-[5vw] pb-20">
        <h1 className="text-[46px] sm:text-[64px] md:text-[6.6vw] font-normal leading-[1.1] tracking-[-0.04em] text-[#080708]">
          Plan Your <span className="casa-serif-grad">Journey</span>
        </h1>
        <p className="mt-5 max-w-[600px] text-[16px] md:text-[1.25vw] leading-[1.5] text-[#5e5e5e]">
          Tell our Zürich and Zermatt curators where you feel drawn to travel.
          Whether an alpine rail crossing in Europe or an expedition through
          Indonesia, Nepal, India, Oceania or Patagonia, we shape every mile
          around you.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Travel Enquiry Form */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-[30px] font-normal tracking-[-0.03em] text-[#080708]">
                  Journey Brief
                </h2>
                <p className="text-[14px] text-[#5e5e5e]">
                  A senior specialist in Switzerland replies within one working
                  day.
                </p>
              </div>
              <span className="text-[12.5px] text-[#5e5e5e]">
                Fields marked * are required. Private and confidential.
              </span>
            </div>

            {submitted ? (
              <div className="rounded-[24px] border border-[#2176ff]/30 bg-white/80 p-10">
                <span className="text-[13px] font-medium text-[#2176ff]">
                  Enquiry Received in Zürich.
                </span>
                <h3 className="mt-2 text-[32px] font-normal tracking-[-0.03em] text-[#080708]">
                  Your dedicated Casa curator is reviewing your dates and will
                  respond by the next working day.
                </h3>
                <p className="mt-3 text-[15px] text-[#5e5e5e]">
                  Regions noted: {selectedRegions.join(', ') || 'Global'} ·{' '}
                  {CASA_INFO.email}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="flex flex-col gap-10 rounded-[26px] border border-casa-12 bg-white/65 p-6 md:p-10"
              >
                {/* 1. Travellers */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-[18px] font-medium text-[#080708] border-b border-casa-10 pb-2">
                    Your Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Full name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Clara Meier"
                        className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Email address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@domain.ch"
                        className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Party & Origin */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-[18px] font-medium text-[#080708] border-b border-casa-10 pb-2">
                    Travelling Party
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Number of guests *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. 2 adults (or family of 4)"
                        className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Departure city / country
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Zürich, London, New York"
                        className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Regions & Preferences */}
                <div className="flex flex-col gap-5">
                  <h3 className="text-[18px] font-medium text-[#080708] border-b border-casa-10 pb-2">
                    Where & When
                  </h3>

                  <div>
                    <label className="mb-3 block text-[13px] text-[#5e5e5e]">
                      Regions of interest *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {REGION_INTERESTS.map((region) => {
                        const active = selectedRegions.includes(region);
                        return (
                          <button
                            key={region}
                            type="button"
                            onClick={() => toggleRegion(region)}
                            className={`rounded-full px-4 py-2 text-[13.5px] transition-colors ${
                              active
                                ? 'bg-[#2176ff] text-white'
                                : 'border border-casa-15 bg-transparent text-[#080708] hover:border-[#080708]'
                            }`}
                          >
                            {region}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Preferred travel window
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. September 2027 · 10 nights"
                        className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                        Estimated journey budget
                      </label>
                      <select className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]">
                        <option>CHF 8k – CHF 15k per guest</option>
                        <option>CHF 15k – CHF 28k per guest</option>
                        <option>CHF 28k+ Private Horizon</option>
                        <option>Annual House Membership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[13px] text-[#5e5e5e]">
                      Tell us how you love to travel *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Walking pace, scenic rail vs charter boats, special occasions, favourite hotels or regions..."
                      className="w-full rounded-xl border border-casa-15 bg-[#edf5fc]/60 px-4 py-3 text-[15px] text-[#080708] outline-none focus:border-[#2176ff]"
                    />
                  </div>
                </div>

                <div>
                  <PillButton
                    label="Send Journey Brief"
                    type="submit"
                    variant="accent"
                    size="lg"
                  />
                </div>
              </form>
            )}
          </div>

          {/* Right Swiss Concierge Offices */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-[20px] border border-casa-12 bg-white/60 p-6">
              <span className="text-[12.5px] font-medium text-[#5e5e5e]">
                Direct Swiss Desk
              </span>
              <a
                href={`mailto:${CASA_INFO.email}`}
                className="mt-1 block text-[20px] font-medium text-[#080708] hover:text-[#2176ff]"
              >
                {CASA_INFO.email}
              </a>
              <div className="mt-2 text-[14.5px] text-[#5e5e5e]">
                {CASA_INFO.phone}
              </div>
            </div>
            {OFFICES.map((office) => (
              <ContactOfficeCard key={office.city} {...office} />
            ))}
          </div>
        </div>
      </section>

      {/* Draggable 16-Destination Strip */}
      <section className="border-t border-casa-12 py-16 md:py-[6vw]">
        <div className="px-[20px] md:px-[5vw] mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="text-[36px] md:text-[3.8vw] font-normal leading-none tracking-[-0.04em] text-[#080708]">
            Global <span className="casa-serif-grad">Portfolio</span>
          </h2>
          <p className="text-[14.5px] text-[#5e5e5e]">
            Sixteen regions led by Europe, extending across Asia, Oceania and
            the Americas. Drag to browse.
          </p>
        </div>

        <div
          ref={dragRef}
          onMouseDown={(e) => {
            if (!dragRef.current) return;
            dragState.current = {
              active: true,
              startX: e.pageX - dragRef.current.offsetLeft,
              scrollLeft: dragRef.current.scrollLeft,
            };
          }}
          onMouseLeave={() => {
            dragState.current.active = false;
          }}
          onMouseUp={() => {
            dragState.current.active = false;
          }}
          onMouseMove={(e) => {
            if (!dragState.current.active || !dragRef.current) return;
            e.preventDefault();
            const x = e.pageX - dragRef.current.offsetLeft;
            dragRef.current.scrollLeft =
              dragState.current.scrollLeft - (x - dragState.current.startX) * 1.4;
          }}
          className="flex gap-5 overflow-x-auto px-[20px] md:px-[5vw] pb-4 cursor-grab active:cursor-grabbing select-none"
        >
          {DESTINATIONS.map((d) => (
            <div
              key={d.slug}
              onClick={() => navigateWithTransition(`/destinations/${d.slug}`)}
              className="flex w-[280px] shrink-0 flex-col justify-between rounded-[20px] border border-casa-12 bg-white/65 p-5 transition-colors hover:bg-[#2176ff] hover:text-white group"
            >
              <div className="text-[12px] text-[#5e5e5e] group-hover:text-white/80">
                {d.region} · {d.country}
              </div>
              <div className="my-5 overflow-hidden rounded-[14px] aspect-[16/10] bg-[#080708]">
                <img
                  src={d.image}
                  alt={d.imageAlt}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="text-[19px] font-medium">{d.title}</div>
                <div className="text-[13px] text-[#2176ff] group-hover:text-white/90">
                  {d.metric} {d.metricLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
