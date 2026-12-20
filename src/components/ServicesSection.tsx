import {
  ArrowRight,
  Box,
  Briefcase,
  Coffee,
  LayoutDashboard,
  Network,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SERVICES, type ServiceIconKey } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';
import { SectionWatermark } from './SectionWatermark';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceIconKey }) {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'box':
      return <Box className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case 'bag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 bg-surface-container-low border-y border-outline-variant"
    >
      <SectionWatermark word="CRAFT" align="left" topClassName="top-6 md:top-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Capabilities
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Turning Ideas Into Digital Reality.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Tailored web, 3D, and application development services built for clarity, performance,
              and client conversion.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container px-5 py-2.5 font-label text-label-lg text-on-surface hover:border-primary hover:text-primary transition-colors w-fit shrink-0 whitespace-nowrap"
          >
            <span>Discuss a Custom Scope</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delayMs={(index % 3) * 60} className="h-full">
              <SpotlightCard className="group h-full rounded-lg bg-surface-container border border-outline-variant transition-transform duration-300 hover:-translate-y-1 hover:border-primary">
                <article className="relative z-10 h-full p-6 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center transition-transform duration-150 group-hover:scale-110 shrink-0">
                        <ServiceIcon name={service.icon} />
                      </span>
                      <span
                        className={`font-label text-label-sm whitespace-nowrap ${
                          service.highlightTag ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline w-fit cursor-pointer"
                  >
                    <span>Enquire about this</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
