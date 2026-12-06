import React from 'react';
import { CASA_INFO, OFFICES } from '../data/siteData';
import { BriefCTASection } from '../components/sections/BriefCTASection';

const POLICY_SECTIONS = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    paragraphs: [
      'Casa Travel AG is a Swiss private travel house with offices in Zürich and Zermatt, Switzerland. This policy covers our digital platform and journey enquiry forms; confirmed departures are governed by your bespoke Swiss travel agreement.',
      'As a Swiss company arranging journeys across Europe, Asia, Oceania and the Americas, we safeguard personal data under the Swiss Federal Act on Data Protection (FADP) and the EU General Data Protection Regulation (GDPR).',
    ],
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    paragraphs: [
      'We collect only the details necessary to draft your travel brief and communicate with you: guest names, contact details, preferred travel dates and itinerary notes you submit voluntarily.',
      'Passport details and dietary preferences are requested exclusively through encrypted guest links after you confirm a departure.',
    ],
  },
  {
    id: 'how-we-use-it',
    title: 'How we use it',
    paragraphs: [
      'Your assigned curator in Zürich or Zermatt uses your enquiry details strictly to design routes, hold provisional lodge or rail space upon your instruction and coordinate local guides.',
      'We never sell, broker or share guest lists with unrelated third parties.',
    ],
  },
  {
    id: 'cookies',
    title: 'Soundscape & local storage',
    paragraphs: [
      'Casa sets zero third-party advertising cookies. If you activate the ambient alpine soundscape in the navigation bar, that audio preference lives strictly inside your browser session.',
    ],
  },
  {
    id: 'sharing-and-storage',
    title: 'International bookings & storage',
    paragraphs: [
      'When you book a departure in Europe, Indonesia, Nepal, India, Japan, Oceania or the Americas, only essential reservation details are shared with vetted hotels, rail operators, yacht skippers and mountain guides.',
      'Client dossiers are hosted on Swiss-compliant encrypted infrastructure and retained only as long as active travel planning or statutory Swiss retention requires.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights under Swiss FADP & GDPR',
    paragraphs: [
      'You may request access to, correction of, export of or deletion of any personal records held by Casa Travel AG at any time, free of charge, with responses within 30 days.',
      'Guests may also contact the Swiss Federal Data Protection and Information Commissioner (FDPIC) regarding Swiss data governance.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact our Swiss Desk',
    paragraphs: [
      `Questions about privacy or your guest record? Write to ${CASA_INFO.email}, call ${CASA_INFO.phone} or reach either Swiss house:`,
    ],
  },
];

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#edf5fc] pt-[130px] md:pt-[160px]">
      <section className="px-[20px] md:px-[5vw] pb-24">
        <h1 className="text-[42px] sm:text-[58px] md:text-[5.4vw] font-normal leading-[1.1] tracking-[-0.04em] text-[#080708]">
          Swiss Privacy, in <span className="casa-serif-grad">Plain Words</span>
        </h1>
        <p className="mt-5 max-w-[600px] text-[15.5px] md:text-[1.15vw] text-[#5e5e5e]">
          How Casa Travel AG protects traveller details across Zürich, Zermatt
          and our partner destinations worldwide. Last updated December 2026.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-casa-12 pt-10">
          <aside className="lg:col-span-3 lg:sticky lg:top-28">
            <h3 className="text-[12.5px] font-medium uppercase tracking-wider text-[#5e5e5e]">
              In This Policy
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px]">
              {POLICY_SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-[#080708]/75 hover:text-[#2176ff] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-12">
            {POLICY_SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="flex flex-col gap-4">
                <h2 className="text-[28px] md:text-[2.1vw] font-normal tracking-[-0.03em] text-[#080708]">
                  {s.title}
                </h2>
                {s.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] md:text-[1.15vw] leading-[1.7] text-[#080708]/85"
                  >
                    {p}
                  </p>
                ))}
                {s.id === 'contact' && (
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {OFFICES.map((o) => (
                      <div
                        key={o.city}
                        className="rounded-2xl border border-casa-12 bg-white/60 p-4 text-[14px] text-[#5e5e5e]"
                      >
                        <div className="font-medium text-[#080708]">
                          Casa {o.city}
                        </div>
                        <div>{o.addressLines[0]}</div>
                        <div>{o.addressLines[1]}</div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <BriefCTASection />
    </div>
  );
};
