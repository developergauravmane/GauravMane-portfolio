import { Box, GraduationCap, User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { SectionWatermark } from './SectionWatermark';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 bg-surface-container-low border-y border-outline-variant"
    >
      <SectionWatermark word="STORY" align="right" topClassName="top-6 md:top-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Framed Photograph */}
        <Reveal className="lg:col-span-5">
          <div className="relative rounded-xl bg-surface-container border border-outline-variant p-3">
            <div className="overflow-hidden rounded-lg aspect-[4/5] bg-surface-container-low">
              <SafeImage
                src={PROFILE.portraitUrl}
                fallbackSrcs={PROFILE.portraitFallbackUrls}
                alt={`Portrait of ${PROFILE.name}`}
                className="w-full h-full object-cover object-center portrait-enhanced"
                fallbackTitle={PROFILE.name}
                fallbackIcon={<User className="w-6 h-6" aria-hidden="true" />}
              />
            </div>
            <div className="mt-4 px-2 pb-1 flex items-center justify-between gap-4">
              <div>
                <p className="font-headline text-headline-sm text-on-surface">
                  {PROFILE.educationTitle}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {PROFILE.educationSubtitle}
                </p>
              </div>
              <span className="rounded-full bg-primary-container text-on-primary-container px-3 py-1 font-label text-label-sm whitespace-nowrap shrink-0">
                Pune, India
              </span>
            </div>
          </div>
        </Reveal>

        {/* Right: Personal Story */}
        <Reveal className="lg:col-span-7 flex flex-col gap-6" delayMs={100}>
          <span className="font-label text-label-sm text-primary uppercase tracking-widest">
            About Me
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            More Than Code. I Build Experiences.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            I&apos;m a BCA student and creative developer who enjoys designing and building modern
            digital experiences. I focus on combining creative design, interactive elements and
            development to create websites that help businesses and brands stand out.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Currently pursuing my Bachelor of Computer Applications at {PROFILE.college} (expected
            graduation 2027), I pair strong computer science fundamentals with creative
            problem-solving and modern web craft.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-lg bg-surface-container border border-outline-variant p-5 flex items-start gap-3.5">
              <GraduationCap className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">BCA Education</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  MIT ACSC, Alandi, Pune — Class of 2027
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-surface-container border border-outline-variant p-5 flex items-start gap-3.5">
              <Box className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Interactive Craft
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Creative problem-solving &amp; 3D web experiences
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
