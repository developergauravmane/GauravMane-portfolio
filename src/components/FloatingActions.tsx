import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setShowTop((window.scrollY || window.pageYOffset) > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface shadow-lg hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      <a
        href={PROFILE.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gaurav on WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-3 font-label text-label-lg shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
