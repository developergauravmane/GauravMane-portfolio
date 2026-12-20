import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SectionRail } from './components/SectionRail';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SCENE_MOODS, type SceneMoodKey } from './data/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [mood, setMood] = useState<SceneMoodKey>('cyan');
  const reducedMotion = usePrefersReducedMotion();
  const [heroReady, setHeroReady] = useState(reducedMotion);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.dataset.mood = mood;
  }, [mood]);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 450);
  };

  const moodConfig = useMemo(
    () => SCENE_MOODS.find((item) => item.id === mood) ?? SCENE_MOODS[0],
    [mood],
  );

  const rootStyle = useMemo(
    () => ({ '--spotlight-color': moodConfig.spotlightRgba }) as CSSProperties,
    [moodConfig.spotlightRgba],
  );

  return (
    <div style={rootStyle} className="min-h-screen bg-surface text-on-surface overflow-x-hidden">
      <CustomCursor />
      <IntroLoader onRevealStart={handleRevealStart} />
      <Navbar />
      <SectionRail />

      <main>
        <HeroSection isReady={heroReady} mood={mood} onMoodChange={setMood} />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProcessSection />
        <SkillsSection mood={mood} onMoodChange={setMood} />
        <TestimonialsSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
