import { ArrowRight, MessagesSquare } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionWatermark } from './SectionWatermark';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 bg-surface-container-low border-y border-outline-variant"
    >
      <SectionWatermark word="VOICES" align="center" topClassName="top-6 md:top-8" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col gap-3 mb-12 text-center items-center">
          <span className="font-label text-label-sm text-primary uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            What People Say.
          </h2>
        </Reveal>

        <Reveal>
          <div className="max-w-3xl mx-auto rounded-xl bg-surface-container border border-outline-variant p-8 md:p-12 text-center flex flex-col items-center gap-6">
            <span className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <MessagesSquare className="w-6 h-6" aria-hidden="true" />
            </span>
            <p className="font-headline text-headline-md text-on-surface text-balance">
              &ldquo;Every great project starts with a conversation. Your feedback could be part of
              my journey.&rdquo;
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:scale-105 transition-transform whitespace-nowrap"
            >
              <span>Start a Project Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
