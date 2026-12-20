import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface IntroLoaderProps {
  onRevealStart?: () => void;
}

const NAME_CHARS = PROFILE.name.toUpperCase().split('');

export function IntroLoader({ onRevealStart }: IntroLoaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onRevealStart?.();
      setRemoved(true);
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let removeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          onRevealStart?.();
        }, 160);
        removeTimer = window.setTimeout(() => setRemoved(true), 920);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, [reducedMotion, onRevealStart]);

  if (removed) return null;

  const handleSkip = () => {
    setExiting(true);
    onRevealStart?.();
    window.setTimeout(() => setRemoved(true), 680);
  };

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden flex items-center justify-center ${
        exiting ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label="Portfolio intro"
    >
      {/* Top Split Curtain Panel */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-surface overflow-hidden transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? '-translate-y-full' : 'translate-y-0'
        }`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern hero-grid-fade opacity-70" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[36rem] h-[36rem] rounded-full hero-glow-cyan" />
      </div>

      {/* Bottom Split Curtain Panel */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-surface overflow-hidden transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? 'translate-y-full' : 'translate-y-0'
        }`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern hero-grid-fade opacity-70" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full hero-glow-indigo" />
      </div>

      {/* Glowing Horizontal Seam Flash on Split */}
      {exiting && (
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_24px_rgba(var(--mood-primary-rgb),0.9)] intro-seam-line z-20 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Center Content (fades cleanly as doors split) */}
      <div
        className={`relative z-10 flex flex-col items-center gap-7 px-6 transition-all duration-300 ${
          exiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        {/* Dual Orbital Monogram Ring */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full border border-outline-variant border-t-primary border-r-primary/40 intro-ring-outer"
            aria-hidden="true"
          />
          <div
            className="absolute inset-3 rounded-full border border-outline-variant/60 border-b-secondary border-l-secondary/40 intro-ring-inner"
            aria-hidden="true"
          />
          <div className="w-20 h-20 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center shadow-2xl">
            <span className="font-display text-headline-lg text-on-surface tracking-tight">
              {PROFILE.monogram}
              <span className="text-primary">.</span>
            </span>
          </div>
        </div>

        {/* Letter-by-Letter Unmasked Name Reveal */}
        <div className="text-center flex flex-col gap-2 items-center">
          <p
            className="font-display text-headline-md md:text-[2rem] md:leading-[2.4rem] text-on-surface tracking-[0.18em] flex flex-wrap justify-center"
            aria-label={PROFILE.name}
          >
            {NAME_CHARS.map((char, idx) => (
              <span key={`${char}-${idx}`} className="overflow-hidden inline-flex">
                <span
                  className="intro-letter"
                  style={{ animationDelay: `${0.08 + idx * 0.045}s` }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              </span>
            ))}
          </p>
          <p className="font-label text-label-sm text-primary uppercase tracking-[0.2em]">
            {PROFILE.role}
          </p>
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-64 sm:w-72 flex flex-col gap-2.5">
          <div className="relative h-1 w-full rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-[width] duration-75 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent intro-progress-sheen" />
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-label-sm text-on-surface-variant tabular-nums">
            <span>Loading Experience</span>
            <span className="text-primary">{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-1 rounded-full border border-outline-variant bg-surface-container px-5 py-1.5 font-label text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
