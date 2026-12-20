import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    if (!ring && !spotlight) return;

    const handleMove = (event: MouseEvent) => {
      if (ring) {
        ring.style.left = `${event.clientX}px`;
        ring.style.top = `${event.clientY}px`;
      }
      if (spotlight) {
        spotlight.style.left = `${event.clientX}px`;
        spotlight.style.top = `${event.clientY}px`;
      }
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, select, textarea'));
      if (ring) {
        ring.classList.toggle('is-hovering', interactive);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring hidden md:block" aria-hidden="true" />
      <div ref={spotlightRef} className="cursor-spotlight hidden md:block" aria-hidden="true" />
    </>
  );
}
