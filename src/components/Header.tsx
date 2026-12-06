import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { CASA_INFO, NAV_LINKS, OFFICES } from '../data/siteData';
import { usePageTransition } from '../context/TransitionContext';
import { useSoundtrack } from '../hooks/useSoundtrack';
import { useLiveClock } from '../hooks/useLiveClock';
import { PillButton } from './PillButton';

const MobileOfficeRow: React.FC<{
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
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-3">
        <span className="text-[20px] font-medium text-white">{city}</span>
        <span className="flex items-center gap-1.5 text-[14px] text-white/80">
          <span
            className={`size-2 rounded-full ${
              isOpen ? 'bg-[#63d69a]' : 'bg-[#9a9a9a]'
            }`}
          />
          {time} {statusLabel}
        </span>
      </div>
      <span className="text-[14px] leading-snug text-white/80">
        {addressLines[0]}
        <br />
        {addressLines[1]}
      </span>
    </div>
  );
};

export const Header: React.FC = () => {
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const { isPlaying, toggle } = useSoundtrack();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const headerRef = useRef<HTMLElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const lastYRef = useRef(0);

  const activeRouteIndex = NAV_LINKS.findIndex(
    (item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`)
  );

  // Sync sliding pill geometry inside the black capsule
  const updatePillForIndex = (idx: number | null) => {
    const ul = navListRef.current;
    if (!ul || idx === null || idx < 0) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const items = ul.querySelectorAll<HTMLLIElement>('li');
    const target = items[idx];
    if (!target) return;
    setPillStyle({
      left: target.offsetLeft,
      width: target.offsetWidth,
      opacity: 1,
    });
  };

  useLayoutEffect(() => {
    const targetIdx = hoveredIndex !== null ? hoveredIndex : activeRouteIndex;
    updatePillForIndex(targetIdx >= 0 ? targetIdx : null);
  }, [hoveredIndex, activeRouteIndex, location.pathname]);

  useEffect(() => {
    const onResize = () => {
      const targetIdx = hoveredIndex !== null ? hoveredIndex : activeRouteIndex;
      updatePillForIndex(targetIdx >= 0 ? targetIdx : null);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [hoveredIndex, activeRouteIndex]);

  // Hide-on-scroll-down / reveal-on-scroll-up with frosted paper backdrop
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (menuOpen) return;

      const delta = y - lastYRef.current;
      if (y > 120 && delta > 6) {
        gsap.to(header, {
          yPercent: -100,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else if (delta < -4 || y <= 40) {
        gsap.to(header, {
          yPercent: 0,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
      lastYRef.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    if (headerRef.current) {
      gsap.set(headerRef.current, { yPercent: 0 });
    }
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 top-0 z-[70] h-[80px] md:h-[90px] w-full pointer-events-none transition-[background-color,backdrop-filter] duration-500 ${
          menuOpen
            ? 'bg-transparent'
            : scrolled
            ? 'bg-[#edf5fc]/85 backdrop-blur-md border-b border-casa-10/60'
            : 'bg-transparent'
        }`}
      >
        <div className="flex h-full w-full items-center justify-between px-[20px] md:px-[5vw]">
          {/* Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              navigateWithTransition('/');
            }}
            className={`pointer-events-auto inline-flex items-start tracking-[-0.4px] transition-colors duration-300 ${
              menuOpen ? 'text-white' : 'text-[#080708]'
            }`}
          >
            <span className="text-[19px] md:text-[1.4vw] font-bold leading-none">
              {CASA_INFO.name}
            </span>
            <span className="text-[8px] md:text-[0.58vw] font-medium leading-none mt-[1px]">
              ®
            </span>
          </a>

          {/* Centered Desktop Pill Nav with Sliding Blue Indicator */}
          <nav
            aria-label="Primary"
            data-cursor-quiet=""
            className="pointer-events-auto hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <ul
              ref={navListRef}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative flex items-center gap-1 rounded-full bg-[#080708] p-1.5 shadow-sm"
            >
              {/* Sliding Blue Pill */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left - 6}px, 0, 0)`,
                  width: pillStyle.width,
                  opacity: pillStyle.opacity,
                }}
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 rounded-full bg-[#2176ff] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  hoveredIndex !== null
                    ? hoveredIndex === idx
                    : activeRouteIndex === idx;
                return (
                  <li
                    key={item.path}
                    className="relative z-10"
                    onMouseEnter={() => setHoveredIndex(idx)}
                  >
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateWithTransition(item.path);
                      }}
                      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[14.5px] font-medium leading-none transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Controls: Ambient Soundscape + Plan a Trip / Mobile Menu */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              data-cursor-quiet=""
              onClick={toggle}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? 'Turn sound off'
                  : 'Turn sound on'
              }
              title={
                isPlaying
                  ? 'Soundscape playing (click to mute)'
                  : 'Play alpine ambient soundscape'
              }
              className={`group flex size-[44px] md:size-[48px] items-center justify-center rounded-full border transition-all duration-300 ${
                menuOpen
                  ? 'border-white/25 bg-white/10 text-white'
                  : isPlaying
                  ? 'border-[#2176ff] bg-[#2176ff] text-white'
                  : 'border-[#080708]/25 bg-[#edf5fc]/85 text-[#080708] backdrop-blur-md hover:bg-[#080708] hover:text-[#edf5fc] hover:border-[#080708]'
              }`}
            >
              <span className="flex items-center gap-[3px] h-4">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2.2px] rounded-full bg-current transition-all duration-300 ${
                      isPlaying ? 'casa-eq-bar' : ''
                    }`}
                    style={{
                      height: isPlaying
                        ? `${[11, 15, 8, 13][bar]}px`
                        : '2.5px',
                      animationDelay: `${bar * 140}ms`,
                    }}
                  />
                ))}
              </span>
            </button>

            <div className="hidden md:block">
              <PillButton
                label="Plan a Trip"
                to="/contact"
                variant="dark"
                size="md"
              />
            </div>

            <button
              type="button"
              data-cursor-quiet=""
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`flex md:hidden size-[42px] items-center justify-center rounded-full transition-colors duration-300 ${
                menuOpen
                  ? 'bg-white text-[#080708]'
                  : 'bg-[#080708] text-white'
              }`}
            >
              <span className="flex flex-col gap-[5px] w-4">
                <span
                  className={`h-[1.6px] w-full bg-current transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[3.3px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`h-[1.6px] w-full bg-current transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[3.3px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[65] flex flex-col justify-between bg-[#080708] px-6 pb-8 pt-28 text-white transition-transform duration-500 ease-[cubic-bezier(0.8,0.1,0.2,0.9)] md:hidden ${
          menuOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-3">
          {[...NAV_LINKS, { label: 'Plan a Trip', path: '/contact' }].map(
            (item) => (
              <li key={item.path} className="border-b border-white/10 pb-3">
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigateWithTransition(item.path);
                  }}
                  className="group flex items-center justify-between text-[34px] font-medium leading-[1.1] tracking-[-0.04em] text-white"
                >
                  <span>{item.label}</span>
                  <svg
                    className="size-7 shrink-0 opacity-50 transition-transform duration-500 group-hover:rotate-45"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7M8.5 7H17v8.5" />
                  </svg>
                </a>
              </li>
            )
          )}
        </ul>

        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            {OFFICES.map((office) => (
              <MobileOfficeRow key={office.city} {...office} />
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-5">
            <a
              href={`mailto:${CASA_INFO.email}`}
              className="text-[20px] font-medium text-white"
            >
              {CASA_INFO.email}
            </a>
            <div className="text-[14px] text-white/75">{CASA_INFO.phone}</div>
          </div>
        </div>
      </div>
    </>
  );
};
