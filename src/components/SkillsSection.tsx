import { useRef, useState } from 'react';
import {
  Box,
  Braces,
  Code2,
  Coffee,
  Database,
  Filter,
  Globe,
  HardDrive,
  Layers,
  Network,
  Palette,
  Rotate3d,
  RotateCcw,
  Server,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  ECO_NODES,
  MARQUEE_TECHS,
  SKILL_FILTER_TABS,
  SKILL_GROUP_LABELS,
  SKILL_GROUPS,
  type EcoNode,
  type SceneMoodKey,
  type SkillCategoryKey,
} from '../data/portfolio';
import { MoodSwitcher } from './MoodSwitcher';
import { Reveal } from './Reveal';
import { SkillsEcosystem3D } from './SkillsEcosystem3D';
import { SpotlightCard } from './SpotlightCard';
import { SectionWatermark } from './SectionWatermark';

interface SkillsSectionProps {
  mood: SceneMoodKey;
  onMoodChange: (mood: SceneMoodKey) => void;
}

function EcoIcon({ icon, accent }: { icon: EcoNode['icon']; accent: EcoNode['accent'] }) {
  const cls = `w-4 h-4 ${accent === 'primary' ? 'text-primary' : 'text-secondary'}`;
  switch (icon) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'box':
      return <Box className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
  }
}

function GroupIcon({ icon }: { icon: 'terminal' | 'globe' | 'server' | 'database' }) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
  }
}

function MarqueeIcon({
  icon,
  accent,
}: {
  icon: (typeof MARQUEE_TECHS)[number]['icon'];
  accent: 'primary' | 'secondary';
}) {
  const cls = `w-4 h-4 ${accent === 'primary' ? 'text-primary' : 'text-secondary'}`;
  switch (icon) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'box':
      return <Box className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'braces':
      return <Braces className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'harddrive':
      return <HardDrive className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection({ mood, onMoodChange }: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryKey>('all');
  const [selectedNode, setSelectedNode] = useState<EcoNode>(ECO_NODES[0]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<number>(0);
  const resetSignalRef = useRef<number>(0);

  const handleSelectNode = (node: EcoNode) => {
    setSelectedNode(node);
    pulseRef.current = 0.045;
  };

  const handleResetView = () => {
    resetSignalRef.current += 1;
    pulseRef.current = 0.025;
  };

  const handleJumpFilter = () => {
    const group = selectedNode.group;
    setActiveFilter(group);
    const card = document.querySelector(`[data-skill-group="${group}"]`);
    if (card) {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="skills" className="relative overflow-hidden py-24 bg-surface">
      <SectionWatermark word="STACK" align="left" topClassName="top-6 md:top-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Technical Stack
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Skills &amp; Technologies
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Full-stack languages, modern frontend frameworks, backend systems, and database tools
              I build with.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {SKILL_FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-2 font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Immersive Drag-to-Rotate 3D Skills Ecosystem Stage */}
        <Reveal>
          <div
            ref={stageRef}
            className="relative mb-10 rounded-xl bg-surface-container-low border border-outline-variant overflow-hidden min-h-[400px] md:min-h-[460px] flex flex-col justify-between p-5 md:p-8 cursor-grab select-none touch-none"
          >
            <SkillsEcosystem3D
              pulseRef={pulseRef}
              stageRef={stageRef}
              resetSignalRef={resetSignalRef}
              mood={mood}
            />

            {/* Radial Contrast & Depth Vignette */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-surface/70 via-transparent to-surface/90 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Ecosystem HUD */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-surface/90 border border-outline-variant px-4 py-1.5 font-label text-label-sm text-primary uppercase tracking-widest">
                  3D Interactive Stack
                </span>
                <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-surface/90 border border-outline-variant px-3.5 py-1.5 font-label text-label-sm text-on-surface-variant">
                  <Rotate3d className="w-4 h-4 text-primary" aria-hidden="true" />
                  Drag to rotate 360°
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <MoodSwitcher mood={mood} onChange={onMoodChange} compact />
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset 3D orientation"
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 border border-outline-variant px-3 py-1.5 font-label text-[11px] text-on-surface-variant hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Center Interactive 3D Orbit Nodes */}
            <div className="relative z-10 my-6 flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-3xl mx-auto">
              {ECO_NODES.map((node) => {
                const isActive = selectedNode.name === node.name;
                return (
                  <button
                    key={node.name}
                    type="button"
                    onClick={() => handleSelectNode(node)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-md text-on-surface shadow-lg transition-all duration-150 hover:-translate-y-1 hover:border-primary hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-surface-container-high border border-primary/70'
                        : 'bg-surface/92 border border-outline-variant'
                    }`}
                  >
                    <EcoIcon icon={node.icon} accent={node.accent} />
                    <span>{node.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Live Ecosystem Inspector */}
            <div className="relative z-10 rounded-lg bg-surface/92 border border-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <span className="w-9 h-9 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Network className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-headline text-headline-sm text-on-surface">
                      {selectedNode.name}
                    </span>
                    <span className="rounded-full bg-surface-container-high px-2.5 py-0.5 font-label text-label-sm text-primary uppercase">
                      {SKILL_GROUP_LABELS[selectedNode.group]}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                    {selectedNode.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleJumpFilter}
                className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-surface-container px-4 py-2 font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors shrink-0 self-start sm:self-center cursor-pointer whitespace-nowrap"
              >
                <span>Filter Category</span>
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Filtered Skill Group Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SKILL_GROUPS.filter((g) => activeFilter === 'all' || g.id === activeFilter).map(
            (group) => (
              <SpotlightCard
                key={group.id}
                className="rounded-lg bg-surface-container border border-outline-variant transition-colors hover:border-primary"
              >
                <div
                  data-skill-group={group.id}
                  className="relative z-10 p-6 flex flex-col gap-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                        <GroupIcon icon={group.icon} />
                      </span>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-label text-label-sm text-primary whitespace-nowrap">
                      {group.countLabel}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill) => (
                      <span
                        key={`${group.id}-${skill.name}`}
                        className="inline-flex items-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 font-label text-label-lg text-on-surface transition-transform duration-150 hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-high"
                      >
                        <span
                          className={`w-2 h-2 rounded-full tech-badge-dot ${
                            skill.accent === 'primary' ? 'bg-primary' : 'bg-secondary'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ),
          )}
        </div>

        {/* Animated Technology Badges Marquee */}
        <div
          className="mt-10 tech-marquee-wrap overflow-hidden rounded-lg bg-surface-container-low border border-outline-variant py-4"
          aria-label="Technology stack ticker"
        >
          <div className="tech-marquee-track gap-4 px-4">
            {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((item, idx) => (
              <span
                key={`${item.name}-${idx}`}
                aria-hidden={idx >= MARQUEE_TECHS.length ? 'true' : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-surface-container border border-outline-variant px-4 py-2 font-label text-label-md text-on-surface whitespace-nowrap shrink-0"
              >
                <MarqueeIcon icon={item.icon} accent={item.accent} />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
