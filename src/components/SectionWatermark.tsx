import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SectionWatermarkProps {
  word: string;
  align?: 'left' | 'right' | 'center';
  topClassName?: string;
}

export function SectionWatermark({
  word,
  align = 'right',
  topClassName = 'top-8 md:top-10',
}: SectionWatermarkProps) {
  const textRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = textRef.current;
    if (!el || reducedMotion) return;

    const section = el.closest('section') ?? el.parentElement;
    if (!section) return;

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh + rect.height * 0.5)));
      const direction = align === 'left' ? 1 : -1;
      const shiftX = progress * 56 * direction;
      el.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [align, reducedMotion]);

  const alignClass =
    align === 'left'
      ? 'left-4 md:left-10 text-left'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2 text-center'
        : 'right-4 md:right-10 text-right';

  return (
    <div
      className={`pointer-events-none select-none absolute ${topClassName} ${alignClass} z-0`}
      aria-hidden="true"
    >
      <span
        ref={textRef}
        className="section-watermark-text block font-display font-bold uppercase leading-none tracking-[0.08em] whitespace-nowrap"
      >
        {word}
      </span>
    </div>
  );
}
