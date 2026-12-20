import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronDown, Code2, Globe, Layers, MapPin, User, Zap } from 'lucide-react';
import { PROFILE, SCENE_MOODS, type SceneMoodKey } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { HeroScene3D } from './HeroScene3D';
import { MagneticLink } from './MagneticLink';
import { MoodSwitcher } from './MoodSwitcher';
import { TiltCard } from './TiltCard';
import { SafeImage } from './SafeImage';

const HERO_PILLARS = [
  { icon: Layers, label: '3D WebGL & Three.js', sub: 'Interactive spatial web craft' },
  { icon: Code2, label: 'Full Stack Architecture', sub: 'React, Java, Spring Boot & Node.js' },
  { icon: Globe, label: 'Modern Brand Websites', sub: 'Fast, responsive & built to convert' },
];

const KINETIC_PHRASES = [
  '3D Experiences.',
  'Brand Websites.',
  'Digital Products.',
  'Web Universes.',
];

interface HeroSectionProps {
  isReady?: boolean;
  mood: SceneMoodKey;
  onMoodChange: (mood: SceneMoodKey) => void;
}

export function HeroSection({ isReady = true, mood, onMoodChange }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion || !isReady) return;
    const id = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % KINETIC_PHRASES.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reducedMotion, isReady]);

  const activeMood = SCENE_MOODS.find((m) => m.id === mood) ?? SCENE_MOODS[0];

  return (
    <section
      id="home"
      className={`relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden ${
        isReady ? 'hero-ready' : ''
      }`}
    >
      {/* Faded architectural grid backdrop */}
      <div
        className="absolute inset-0 bg-grid-pattern hero-grid-fade pointer-events-none"
        aria-hidden="true"
      />

      {/* Diagonal Cinematic Studio Aurora Light Beam (mood-reactive) */}
      <div
        className="absolute -top-32 left-1/4 w-[65vw] max-w-[900px] h-[360px] rounded-full blur-3xl hero-aurora-beam pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${activeMood.spotlightRgba.replace(
            /0\.\d+\)$/,
            '0.22)',
          )} 45%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      <HeroScene3D mood={mood} isReady={isReady} />

      {/* Protective Contrast Scrim over 3D Canvas */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-surface/75 via-surface/55 to-surface/90 lg:bg-gradient-to-r lg:from-surface/88 lg:via-surface/48 lg:to-surface/25 pointer-events-none"
        aria-hidden="true"
      />

      {/* Atmospheric Soft Glows */}
      <div
        className="absolute -top-36 -left-36 w-[30rem] h-[30rem] rounded-full hero-glow-cyan pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -right-24 w-[32rem] h-[32rem] rounded-full hero-glow-indigo pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Split Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full flex-1 flex items-center py-8 lg:py-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="hero-stagger hero-stagger-1 inline-flex items-center gap-2.5 rounded-full bg-surface-container/90 border border-outline-variant px-4 py-1.5">
              <Zap className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                Available for Freelance Projects · Pune, India
              </span>
            </div>

            <h1 className="hero-stagger hero-stagger-2 font-display text-display-lg-mobile sm:text-[2.75rem] sm:leading-[3.2rem] md:text-[3.75rem] md:leading-[4.25rem] md:tracking-[-0.04em] text-on-surface text-balance">
              Designing the Future.{' '}
              <span className="block mt-1">
                Building{' '}
                <span className="inline-flex overflow-hidden align-bottom pb-1">
                  <span
                    key={KINETIC_PHRASES[phraseIdx]}
                    className="text-gradient-animated kinetic-word-in whitespace-nowrap"
                  >
                    {KINETIC_PHRASES[phraseIdx]}
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-stagger hero-stagger-3 font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
              I&apos;m <span className="text-on-surface font-medium">{PROFILE.name}</span> — Full
              Stack Developer &amp; Creative 3D Web Developer crafting interactive WebGL worlds,
              high-converting brand websites, and modern web architecture.
            </p>

            <div className="hero-stagger hero-stagger-4 flex flex-wrap items-center gap-4 pt-2">
              <MagneticLink
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-label-lg shadow-lg hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </MagneticLink>

              <MagneticLink
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container text-on-surface px-7 py-3.5 font-label text-label-lg hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticLink>
            </div>

            <div className="hero-stagger hero-stagger-5 flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-on-surface-variant font-body text-body-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-outline">
                ·
              </span>
              <span>BCA — MIT ACSC, Class of 2027</span>
            </div>
          </div>

          {/* Hero Portrait — Crisp Full HD Studio Frame */}
          <div className="hero-stagger hero-stagger-3 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[23rem]">
              <div
                className="absolute -inset-8 rounded-full portrait-aura pointer-events-none"
                aria-hidden="true"
              />

              <span
                className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-primary/70 rounded-tl-sm pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-secondary/70 rounded-br-sm pointer-events-none"
                aria-hidden="true"
              />

              <TiltCard
                maxTilt={4.5}
                className="relative w-full rounded-xl bg-surface-container border border-outline-variant p-2.5 shadow-2xl hover:border-primary"
              >
                <div className="relative overflow-hidden rounded-lg aspect-[4/5] bg-surface-container-low">
                  <SafeImage
                    src={PROFILE.portraitUrl}
                    fallbackSrcs={PROFILE.portraitFallbackUrls}
                    alt={`${PROFILE.name} — Full Stack Developer and Creative Web Developer`}
                    className="w-full h-full object-cover object-center portrait-enhanced"
                    loading="eager"
                    fetchPriority="high"
                    fallbackTitle={PROFILE.name}
                    fallbackIcon={<User className="w-6 h-6" aria-hidden="true" />}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface/95 via-surface/70 to-transparent pt-14 pb-4 px-5">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="font-display text-headline-sm text-on-surface leading-tight">
                          {PROFILE.name}
                        </p>
                        <p className="font-label text-label-sm text-primary mt-0.5">
                          {PROFILE.role}
                        </p>
                      </div>
                      <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                        {PROFILE.locationShort}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Focus Pillars Strip & Scroll Cue */}
      <div className="hero-stagger hero-stagger-5 relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-4">
        <div className="border-t border-outline-variant/80 pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8 flex-1">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-md bg-surface-container border border-outline-variant text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-headline text-label-lg text-on-surface">{pillar.label}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{pillar.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <MoodSwitcher mood={mood} onChange={onMoodChange} compact />
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="hidden lg:inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant uppercase tracking-widest hover:text-primary transition-colors shrink-0 whitespace-nowrap"
            >
              <span>Scroll</span>
              <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
