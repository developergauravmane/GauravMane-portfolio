import { Code2, Compass, Palette, Rocket } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';
import { SectionWatermark } from './SectionWatermark';

function StepIcon({ icon }: { icon: ProcessStep['icon'] }) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden py-24 bg-surface border-b border-outline-variant"
    >
      <SectionWatermark word="PROCESS" align="right" topClassName="top-6 md:top-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Workflow
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              How I Work.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              A clear four-step process that keeps every project focused, transparent, and built
              for real business results.
            </p>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
            Discovery → Design → Build → Launch
          </span>
        </Reveal>

        <div className="relative">
          {/* Desktop timeline connector */}
          <div
            className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-primary/40 via-secondary/40 to-primary/40 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70} className="h-full">
                <SpotlightCard className="h-full rounded-xl bg-surface-container border border-outline-variant p-6 flex flex-col justify-between gap-6 transition-transform duration-300 hover:-translate-y-1 hover:border-primary">
                  <div className="relative z-10 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                        <StepIcon icon={item.icon} />
                      </span>
                      <span className="font-mono text-headline-sm text-primary/90 tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-outline-variant/70">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Output · <span className="text-on-surface">{item.deliverable}</span>
                    </span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
