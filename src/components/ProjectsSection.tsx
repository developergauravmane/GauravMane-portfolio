import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Globe,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';
import { SectionWatermark } from './SectionWatermark';

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeProject: ProjectItem | null =
    activeIndex !== null ? PROJECTS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex]);

  const goNext = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length,
    );

  return (
    <section id="projects" className="relative overflow-hidden py-28 md:py-32 bg-surface">
      <SectionWatermark word="WORK" align="right" topClassName="top-8 md:top-12" />
      <div className="relative z-10 max-w-[88rem] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 md:mb-24">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Selected Work
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Featured Projects
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Real websites personally designed and built for hospitality brands, specialty coffee,
            and collegiate innovation. Click any preview for the full case study.
          </p>
        </Reveal>

        <div className="flex flex-col">
          {PROJECTS.map((project, idx) => {
            const reversed = Boolean(project.reverseOnDesktop);
            return (
              <Reveal
                key={project.id}
                delayMs={idx * 60}
                className={
                  idx > 0
                    ? 'mt-20 pt-20 md:mt-28 md:pt-28 border-t border-outline-variant/45'
                    : ''
                }
              >
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
                  {/* Browser Mockup Frame */}
                  <div
                    className={`lg:col-span-7 relative group ${
                      reversed ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    <div
                      className="absolute -inset-4 rounded-xl project-glow opacity-55 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      aria-hidden="true"
                    />
                    <TiltCard
                      maxTilt={3.5}
                      className="relative rounded-xl bg-surface-container border border-outline-variant overflow-hidden shadow-2xl group-hover:border-primary"
                    >
                      <SpotlightCard className="rounded-xl">
                        {/* Browser Chrome */}
                        <div className="relative z-10 flex items-center justify-between px-4 py-2.5 bg-surface-container-low border-b border-outline-variant">
                          <div className="flex items-center gap-2" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
                            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
                            <span className="w-2.5 h-2.5 rounded-full bg-outline" />
                          </div>
                          <span className="font-label text-label-sm text-on-surface-variant truncate px-3">
                            {project.domain}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Open ${project.title} case study`}
                            className="inline-flex items-center justify-center w-7 h-7 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer shrink-0"
                          >
                            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className="relative z-10 block w-full overflow-hidden aspect-video bg-surface cursor-zoom-in text-left"
                          aria-label={`Open full case study for ${project.title}`}
                        >
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                            <SafeImage
                              src={project.imageUrl}
                              alt={project.imageAlt}
                              className="w-full h-full object-cover object-top"
                              fallbackTitle={project.title}
                              fallbackIcon={<Globe className="w-6 h-6" aria-hidden="true" />}
                            />
                          </div>
                        </button>
                      </SpotlightCard>
                    </TiltCard>
                  </div>

                  {/* Project Details */}
                  <div
                    className={`lg:col-span-5 flex flex-col gap-6 md:gap-7 ${
                      reversed ? 'order-2 lg:order-1 lg:pr-2' : 'lg:pl-2'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-label text-label-sm text-primary whitespace-nowrap">
                        {project.indexLabel}
                      </span>
                      <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
                      <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      {project.title}
                    </h3>

                    <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-x-3 gap-y-2 text-label-sm font-label text-on-surface-variant">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-3">
                          {tagIdx > 0 && (
                            <span aria-hidden="true" className="text-outline">
                              ·
                            </span>
                          )}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 pt-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-transform duration-150 hover:scale-105 whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Live Website</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-5 py-3 font-label text-label-lg hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>Case Study</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface-variant px-4 py-3 font-label text-label-lg hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* View All Projects Toggle Drawer */}
        <Reveal className="mt-24 md:mt-28 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="all-projects-panel"
            className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container px-7 py-3.5 font-label text-label-lg text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <span>View All Projects</span>
            {expanded ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {expanded && (
            <div
              id="all-projects-panel"
              className="w-full max-w-3xl rounded-lg bg-surface-container border border-outline-variant p-6 text-center"
            >
              <p className="font-body text-body-md text-on-surface-variant mb-4">
                All three live flagship builds are showcased above. New client launches and
                interactive 3D experiments are added here as they ship.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                <span>Want your brand featured next? Start a conversation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </Reveal>
      </div>

      {/* Interactive Case Study Modal */}
      {activeProject && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-surface/94 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} case study`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-surface-container border border-outline-variant shadow-2xl my-auto"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-3.5 bg-surface-container-low border-b border-outline-variant">
              <div className="min-w-0">
                <p className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {activeProject.indexLabel} · {activeProject.category}
                </p>
                <h3 className="font-display text-headline-sm md:text-headline-md text-on-surface truncate">
                  {activeProject.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-1.5 font-label text-label-md hover:scale-105 transition-transform whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Live Site</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close case study"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Full 16:9 Screenshot */}
            <div className="aspect-video w-full bg-surface overflow-hidden border-b border-outline-variant">
              <SafeImage
                src={activeProject.imageUrl}
                alt={activeProject.imageAlt}
                className="w-full h-full object-cover object-top"
                fallbackTitle={activeProject.title}
              />
            </div>

            {/* Case Study Breakdown */}
            <div className="p-6 md:p-8 flex flex-col gap-8">
              {/* Quick meta row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-outline-variant">
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Role</p>
                  <p className="font-headline text-label-lg text-on-surface mt-1">
                    {activeProject.role}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Engagement</p>
                  <p className="font-headline text-label-lg text-on-surface mt-1">
                    {activeProject.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant">Tech Stack</p>
                  <p className="font-headline text-label-lg text-on-surface mt-1">
                    {activeProject.tags.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5 flex flex-col gap-5">
                  <div>
                    <h4 className="font-label text-label-sm text-primary uppercase tracking-wider mb-2">
                      Project Goal
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {activeProject.goal}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-label text-label-sm text-primary uppercase tracking-wider mb-2">
                      Outcome
                    </h4>
                    <p className="font-body text-body-md text-on-surface text-pretty">
                      {activeProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col gap-3">
                  <h4 className="font-label text-label-sm text-primary uppercase tracking-wider mb-1">
                    What Was Built
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {activeProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 font-body text-body-md text-on-surface-variant"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions & Prev/Next Case Study Switcher */}
              <div className="pt-6 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-4 py-2 font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-4 py-2 font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-5 py-2.5 font-label text-label-md hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                    >
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                      <span>View Code</span>
                    </a>
                  )}
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-md hover:scale-105 transition-transform whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Visit Live Website</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
