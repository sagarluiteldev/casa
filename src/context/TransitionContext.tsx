import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';

interface TransitionContextValue {
  isTransitioning: boolean;
  navigateWithTransition: (to: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  isTransitioning: false,
  navigateWithTransition: () => {},
});

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (to === location.pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setIsTransitioning(true);
      const mainEl = document.querySelector('main');
      if (mainEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.to(mainEl, {
          y: -28,
          opacity: 0.72,
          duration: 0.38,
          ease: 'power2.in',
        });
      }
      window.setTimeout(() => {
        navigate(to);
        if (mainEl) {
          gsap.fromTo(
            mainEl,
            { y: 24, opacity: 0.85 },
            { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
        window.setTimeout(() => {
          setIsTransitioning(false);
        }, 420);
      }, 380);
    },
    [location.pathname, navigate]
  );

  return (
    <TransitionContext.Provider
      value={{ isTransitioning, navigateWithTransition }}
    >
      {children}
    </TransitionContext.Provider>
  );
};

export function usePageTransition() {
  return useContext(TransitionContext);
}
