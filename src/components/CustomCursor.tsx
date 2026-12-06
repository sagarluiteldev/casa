import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useCursor } from '../context/CursorContext';

type ComputedCursorState = 'rest' | 'link' | 'badge' | 'quiet';

export const CustomCursor: React.FC = () => {
  const { mode, label } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverState, setHoverState] = useState<ComputedCursorState>('rest');
  const [badgeLabel, setBadgeLabel] = useState<string>('');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.24, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.24, ease: 'power3.out' });

    const inspectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setHoverState('rest');
        setBadgeLabel('');
        return;
      }
      const badgeEl = target.closest('[data-cursor]');
      if (badgeEl) {
        const text = badgeEl.getAttribute('data-cursor') || 'View';
        setHoverState('badge');
        setBadgeLabel(text);
        return;
      }
      if (target.closest('[data-cursor-quiet]')) {
        setHoverState('quiet');
        setBadgeLabel('');
        return;
      }
      if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setHoverState('link');
        setBadgeLabel('');
        return;
      }
      setHoverState('rest');
      setBadgeLabel('');
    };

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      inspectTarget(e.target);
    };

    const onLeave = () => {
      gsap.to(el, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isContextBadge = mode === 'view' || mode === 'read';
  const effectiveState: ComputedCursorState = isContextBadge ? 'badge' : hoverState;
  const activeText = isContextBadge
    ? label || (mode === 'view' ? 'View' : 'Read')
    : badgeLabel;

  const isBadge = effectiveState === 'badge';
  const isLink = effectiveState === 'link';
  const isQuiet = effectiveState === 'quiet';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        mixBlendMode: isBadge ? 'normal' : 'difference',
      }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 opacity-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isQuiet
          ? 'size-[28px] scale-0'
          : isBadge
          ? 'size-[82px] scale-100 bg-[#080708] text-white border border-transparent shadow-xl'
          : isLink
          ? 'size-[42px] scale-100 bg-white border border-transparent'
          : 'size-[34px] scale-100 bg-transparent border border-white/85'
      }`}
    >
      {!isBadge && !isLink && !isQuiet && (
        <span className="size-[5px] rounded-full bg-white" />
      )}
      {isBadge && (
        <span className="text-[12.5px] font-medium tracking-[-0.01em] text-white">
          {activeText}
        </span>
      )}
    </div>
  );
};
