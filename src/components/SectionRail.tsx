import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RailSection {
  id: string;
  num: string;
  label: string;
}

const RAIL_SECTIONS: RailSection[] = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'services', num: '04', label: 'Services' },
  { id: 'process', num: '05', label: 'Process' },
  { id: 'skills', num: '06', label: 'Skills' },
  { id: 'testimonials', num: '07', label: 'Feedback' },
  { id: 'contact', num: '08', label: 'Contact' },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState('home');
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = RAIL_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -42% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {RAIL_SECTIONS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleJump(item.id)}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-2.5 py-1 pl-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
          >
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-wider whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-surface-container border-primary/60 text-primary opacity-100 translate-x-0'
                  : 'bg-surface-container/95 border-outline-variant text-on-surface-variant opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0'
              }`}
            >
              {item.num} · {item.label}
            </span>

            <span
              className={`block rounded-full transition-all duration-250 ${
                isActive
                  ? 'w-2 h-6 bg-primary shadow-[0_0_12px_rgba(var(--mood-primary-rgb),0.75)]'
                  : 'w-2 h-2 bg-outline group-hover:bg-primary group-hover:scale-125'
              }`}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </nav>
  );
}
