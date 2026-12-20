import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { MagneticLink } from './MagneticLink';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 30);
      setScrollProgress(docHeight > 0 ? Math.min(y / docHeight, 1) : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = document.querySelectorAll('main > section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.5 bg-primary z-50 origin-left w-full pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-surface/92 border-outline-variant'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-6">
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-primary rounded-sm whitespace-nowrap shrink-0"
          >
            <span className="w-10 h-10 rounded-md bg-surface-container border border-outline-variant flex items-center justify-center font-display text-headline-sm text-on-surface group-hover:border-primary transition-colors">
              {PROFILE.monogram}
              <span className="text-primary">.</span>
            </span>
            <span className="hidden sm:inline font-display text-label-lg text-on-surface tracking-wide">
              {PROFILE.shortName}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`font-label text-label-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <MagneticLink
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
            </MagneticLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden bg-surface-container-low border-b border-outline-variant px-6 py-6"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`font-headline text-headline-sm transition-colors py-1 ${
                    activeSection === item.id
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg"
              >
                Let&apos;s Talk
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
