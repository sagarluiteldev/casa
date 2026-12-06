import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  CASA_INFO,
  FOOTER_LINKS,
  OFFICES,
} from '../data/siteData';
import { useLiveClock } from '../hooks/useLiveClock';
import { usePageTransition } from '../context/TransitionContext';

const FooterClockLine: React.FC<{
  city: string;
  timeZone: string;
  openHour: number;
  closeHour: number;
}> = ({ city, timeZone, openHour, closeHour }) => {
  const { time, isOpen } = useLiveClock(timeZone, openHour, closeHour);
  return (
    <li className="flex items-center gap-2 text-[14px] md:text-[1.08vw] text-white/75">
      <span
        className={`size-[6px] rounded-full ${
          isOpen ? 'bg-[#63d69a]' : 'bg-white/40'
        }`}
      />
      <span>
        {city} {time}, {isOpen ? 'open' : 'closed'}
      </span>
    </li>
  );
};

const RollLink: React.FC<{ label: string; to: string }> = ({ label, to }) => {
  const { navigateWithTransition } = usePageTransition();
  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        navigateWithTransition(to);
      }}
      className="group relative inline-block overflow-hidden text-[14.5px] md:text-[1.08vw] leading-[1.35] text-white/75 transition-colors duration-300 hover:text-white"
    >
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:translate-y-0"
      >
        {label}
      </span>
    </a>
  );
};

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const footer = footerRef.current;
    const glow = glowRef.current;
    if (!footer || !glow) return;

    const xTo = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      xTo(e.clientX - rect.left - rect.width * 0.5);
      yTo(e.clientY - rect.top - rect.height * 0.5);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative md:fixed md:inset-x-0 md:bottom-0 z-0 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#080708] px-[20px] md:px-[5vw] pb-8 pt-10 md:pt-6 text-white"
    >
      {/* Interactive Cursor-Tracking & Ambient Blue Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={glowRef}
          className="absolute left-1/2 top-1/2 h-[72vw] w-[72vw] min-h-[460px] min-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-95 will-change-transform"
          style={{
            backgroundImage:
              'radial-gradient(50% 50%, rgba(33, 118, 255, 0.55) 0%, rgba(15, 82, 201, 0.35) 40%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="casa-footer-blob absolute -right-[10%] bottom-[5%] h-[50vw] w-[50vw] rounded-full"
          style={{
            backgroundImage:
              'radial-gradient(50% 50%, rgba(15, 82, 201, 0.45) 0%, rgba(0, 0, 0, 0) 70%)',
          }}
        />
      </div>

      {/* Top Giant Wordmark: C a s a */}
      <div className="relative z-10 w-full select-none pt-4 md:pt-0">
        <div
          aria-label="Casa"
          className="flex w-full items-center justify-between font-normal leading-[0.9] tracking-[-0.03em] text-white text-[26vw] md:text-[28vw]"
        >
          {'Casa'.split('').map((letter, idx) => (
            <span
              key={idx}
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] hover:-translate-y-3"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Middle 3-Column Grid */}
      <div className="relative z-10 my-10 md:my-0 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5 flex flex-col gap-5 max-w-[400px]">
          <h3 className="text-[15px] md:text-[1.1vw] font-normal text-white">
            Casa Switzerland
          </h3>
          <p className="text-[14.5px] md:text-[1.08vw] leading-[1.55] text-white/75">
            {CASA_INFO.footerAbout}
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex size-[42px] items-center justify-center rounded-lg border border-white/20 text-white/85 transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#080708]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[42%]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex size-[42px] items-center justify-center rounded-lg border border-white/20 text-white/85 transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#080708]"
            >
              <svg
                className="size-[42%]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="4.6" cy="4.6" r="2.6" />
                <rect x="2.4" y="8.6" width="4.4" height="13" rx="0.3" />
                <path d="M9.4 8.6h4.2v1.9c.8-1.4 2.5-2.4 4.5-2.4 3.6 0 5.1 2.2 5.1 6.1v7.4h-4.4v-6.6c0-1.8-.6-3-2.3-3-1.7 0-2.7 1.2-2.7 3.1v6.5H9.4z" />
              </svg>
            </a>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="md:col-span-3 md:col-start-7 flex flex-col gap-3.5"
        >
          <h3 className="text-[15px] md:text-[1.1vw] font-normal text-white">
            Explore
          </h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.map((item) => (
              <li key={item.path}>
                <RollLink label={item.label} to={item.path} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3 flex flex-col gap-3.5">
          <h3 className="text-[15px] md:text-[1.1vw] font-normal text-white">
            Swiss Concierge
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <RollLink label="Plan a Journey" to="/contact" />
            </li>
            <li>
              <a
                href={`mailto:${CASA_INFO.email}`}
                className="text-[14.5px] md:text-[1.08vw] text-white/75 transition-colors duration-300 hover:text-white"
              >
                {CASA_INFO.email}
              </a>
            </li>
            <li className="text-[14px] md:text-[1.02vw] text-white/65">
              {CASA_INFO.phone}
            </li>
            {OFFICES.map((office) => (
              <FooterClockLine key={office.city} {...office} />
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] md:text-[0.9vw] text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <span>{CASA_INFO.copyright}</span>
        <a
          href="/privacy-policy"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition('/privacy-policy');
          }}
          className="transition-colors duration-300 hover:text-white"
        >
          Privacy Policy
        </a>
        <span>Zürich & Zermatt · Switzerland</span>
      </div>
    </footer>
  );
};
