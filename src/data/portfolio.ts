export const PROFILE = {
  name: 'Gaurav Mane',
  shortName: 'GAURAV',
  monogram: 'GM',
  role: 'Full Stack & 3D Web Developer',
  location: 'Pune, Maharashtra, India',
  locationShort: 'PUNE · IN',
  email: 'developergauravmane@gmail.com',
  whatsappDisplay: '+91 9022589712',
  whatsappNumber: '919022589712',
  whatsappDefaultUrl:
    'https://wa.me/919022589712?text=Hi%20Gaurav!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20with%20you.',
  portraitUrl: '/assets/aistudio/phot_cfbf80f6.png',
  portraitFallbackUrls: [] as string[],
  educationTitle: 'BCA Student',
  educationSubtitle: 'Expected Graduation 2027',
  college: "MAEER'S MIT Arts, Commerce & Science College, Alandi, Pune",
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export interface ProjectItem {
  id: string;
  indexLabel: string;
  category: string;
  title: string;
  domain: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
  imageUrl: string;
  imageAlt: string;
  reverseOnDesktop?: boolean;
  role: string;
  timeline: string;
  goal: string;
  highlights: string[];
  outcome: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cafe-9',
    indexLabel: 'PROJECT 01',
    category: 'Cafe & Restaurant Website',
    title: 'Cafe #9',
    domain: 'cafe-9-one.vercel.app',
    description:
      'A premium digital experience designed for Cafe #9, combining elegant visual storytelling, interactive 3D elements and a modern cafe atmosphere.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Interactive 3D'],
    liveUrl: 'https://cafe-9-one.vercel.app/',
    githubUrl: 'https://github.com/developergauravmane/cafe-9',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_at_5.27.56_PM_6f5d89c6.png',
    imageAlt: 'Cafe #9 homepage screenshot',
    reverseOnDesktop: false,
    role: 'Design & Full Development',
    timeline: 'Hospitality Brand Launch',
    goal: 'Translate the warm, vibrant ambience of Cafe #9 in Umarkhed into a memorable online experience that invites guests to explore the menu and visit.',
    highlights: [
      'Atmospheric hero showcase with bold editorial typography and high-contrast yellow CTAs',
      'Interactive sections for Menu, Celebrations, Gallery, and Facilities built for mobile visitors',
      'Smooth motion polish and responsive layout tailored for fast phone browsing',
    ],
    outcome: 'Delivered a distinct, live brand presence that makes menu discovery and store visits effortless.',
  },
  {
    id: 'haygold-coffee',
    indexLabel: 'PROJECT 02',
    category: 'Premium Coffee Brand Website',
    title: 'HayGold Coffee Beans',
    domain: 'haygold-coffee-brand.vercel.app',
    description:
      'A cinematic digital experience for a premium coffee brand, featuring immersive product presentation, interactive visuals and elegant brand storytelling.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Brand Storytelling'],
    liveUrl: 'https://haygold-coffee-brand.vercel.app/',
    githubUrl: 'https://github.com/developergauravmane/HayGold-coffee',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_at_5.33.00_PM_614bd6dc.png',
    imageAlt: 'HAYGOLD Coffee Beans homepage screenshot',
    reverseOnDesktop: true,
    role: 'Creative Direction & Build',
    timeline: 'Specialty Coffee Showcase',
    goal: 'Elevate 100% Arabica specialty coffee packaging into a luxury digital story with strong visual craft and clear product details.',
    highlights: [
      'Cinematic dark-luxury palette paired with floating roasted bean visuals and gold accents',
      'Dedicated packaging showcase highlighting roast profile, origin story, and brew compatibility',
      'Streamlined enquiry pathway designed for both retail buyers and wholesale partners',
    ],
    outcome: 'Created a flagship product showcase that positions HayGold as a refined, modern specialty coffee brand.',
  },
  {
    id: 'jr-kurukshetra',
    indexLabel: 'PROJECT 03',
    category: 'Event & Hackathon Website',
    title: 'Jr. Kurukshetra Hackathon 2026',
    domain: 'jr-kurukshetra-hackathon.vercel.app',
    description:
      'An engaging event website showcasing a junior hackathon with event details, innovation tracks, prizes, schedules and registration information.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Event Experience'],
    liveUrl: 'https://jr-kurukshetra-hackathon.vercel.app/',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19_at_5.37.02_PM_5d1e701b.png',
    imageAlt: 'JR. Kurukshetra Hackathon 2026 homepage screenshot',
    reverseOnDesktop: false,
    role: 'UI Design & Frontend Build',
    timeline: 'Collegiate Event Portal',
    goal: 'Give MIT ACSC’s junior hackathon an energetic, high-trust portal where students can immediately understand tracks, prizes, rulebooks, and registration.',
    highlights: [
      'Dramatic emblem-led hero with direct Rulebook download and prominent Register Now action',
      'Structured navigation covering Why Join, Prizes, Tracks, Timeline, Organizers, Venue, and FAQs',
      'Responsive event layout engineered to stay crisp across student laptops and smartphones',
    ],
    outcome: 'Launched a centralized event hub that simplified participant discovery and boosted registration clarity.',
  },
];

export type SceneMoodKey = 'cyan' | 'indigo' | 'amber';

export interface SceneMood {
  id: SceneMoodKey;
  label: string;
  swatch: string;
  primaryHex: number;
  secondaryHex: number;
  emissiveHex: number;
  spotlightRgba: string;
}

export const SCENE_MOODS: SceneMood[] = [
  {
    id: 'cyan',
    label: 'Cyan',
    swatch: '#70DDF5',
    primaryHex: 0x70ddf5,
    secondaryHex: 0x6c8dff,
    emissiveHex: 0x071a2b,
    spotlightRgba: 'rgba(112, 221, 245, 0.14)',
  },
  {
    id: 'indigo',
    label: 'Indigo',
    swatch: '#8B9DFF',
    primaryHex: 0x8b9dff,
    secondaryHex: 0xc084fc,
    emissiveHex: 0x161233,
    spotlightRgba: 'rgba(139, 157, 255, 0.16)',
  },
  {
    id: 'amber',
    label: 'Gold',
    swatch: '#F5B970',
    primaryHex: 0xf5b970,
    secondaryHex: 0xff8a5b,
    emissiveHex: 0x261607,
    spotlightRgba: 'rgba(245, 185, 112, 0.15)',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
  icon: 'compass' | 'palette' | 'code' | 'rocket';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Brief',
    description:
      'We clarify your goals, target audience, content structure, and the visual direction that sets your brand apart.',
    deliverable: 'Project scope & roadmap',
    icon: 'compass',
  },
  {
    step: '02',
    title: 'Design & 3D Direction',
    description:
      'I craft the layout rhythm, typography, color system, and interactive 3D motion concepts before writing production code.',
    deliverable: 'UI direction & interactive concept',
    icon: 'palette',
  },
  {
    step: '03',
    title: 'Full-Stack Build',
    description:
      'Clean, responsive React, Tailwind, and Three.js development paired with solid APIs, forms, and fast load performance.',
    deliverable: 'Responsive staging build',
    icon: 'code',
  },
  {
    step: '04',
    title: 'Review & Launch',
    description:
      'Cross-device testing, polish passes, live deployment on Vercel, and smooth handover so your site runs confidently.',
    deliverable: 'Live production website',
    icon: 'rocket',
  },
];

export type ServiceIconKey =
  | 'briefcase'
  | 'box'
  | 'coffee'
  | 'rocket'
  | 'network'
  | 'layout'
  | 'bag'
  | 'smartphone'
  | 'sparkles';

export interface ServiceItem {
  title: string;
  tag: string;
  highlightTag?: boolean;
  description: string;
  icon: ServiceIconKey;
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Business Website Development',
    tag: 'Web Experience',
    description:
      'High-trust corporate and agency websites engineered to communicate value and convert visitors.',
    icon: 'briefcase',
  },
  {
    title: 'Premium 3D Website Development',
    tag: '3D & WebGL',
    highlightTag: true,
    description:
      'Interactive Three.js and WebGL experiences with smooth motion that set your brand apart.',
    icon: 'box',
  },
  {
    title: 'Cafe & Restaurant Websites',
    tag: 'Hospitality',
    description:
      'Atmospheric hospitality websites with digital menus, storytelling, and reservation pathways.',
    icon: 'coffee',
  },
  {
    title: 'Landing Page Development',
    tag: 'Conversion',
    description:
      'Focused, fast-loading campaign and product launch pages designed for maximum enquiry conversion.',
    icon: 'rocket',
  },
  {
    title: 'CRM System Development',
    tag: 'Workflows',
    description:
      'Custom customer relationship workflows tailored to how your team tracks leads and clients.',
    icon: 'network',
  },
  {
    title: 'Admin Dashboard Development',
    tag: 'Operations',
    description:
      'Clean, structured operational panels for managing data, users, and business metrics.',
    icon: 'layout',
  },
  {
    title: 'E-commerce Website Development',
    tag: 'E-Commerce',
    description:
      'Modern online storefronts with crisp product presentation and seamless checkout flows.',
    icon: 'bag',
  },
  {
    title: 'Mobile App Development',
    tag: 'Mobile',
    description:
      'Responsive, intuitive mobile applications built with clean architecture and smooth interactions.',
    icon: 'smartphone',
  },
  {
    title: 'Custom Digital Solutions',
    tag: 'Bespoke',
    description:
      'Bespoke web tools, interactive event portals, and tailored software built around your goals.',
    icon: 'sparkles',
  },
];

export type SkillCategoryKey = 'all' | 'languages' | 'frontend' | 'backend' | 'database';

export interface EcoNode {
  name: string;
  group: Exclude<SkillCategoryKey, 'all'>;
  role: string;
  accent: 'primary' | 'secondary';
  icon: 'zap' | 'box' | 'palette' | 'coffee' | 'server' | 'network' | 'code' | 'database';
}

export const ECO_NODES: EcoNode[] = [
  {
    name: 'React.js',
    group: 'frontend',
    role: 'Component architecture, interactive SPAs & stateful UI systems',
    accent: 'primary',
    icon: 'zap',
  },
  {
    name: 'Three.js',
    group: 'frontend',
    role: 'Real-time WebGL 3D scenes, shaders, lighting & camera motion',
    accent: 'secondary',
    icon: 'box',
  },
  {
    name: 'Tailwind CSS',
    group: 'frontend',
    role: 'Token-driven responsive design systems & precision layouts',
    accent: 'primary',
    icon: 'palette',
  },
  {
    name: 'Java',
    group: 'languages',
    role: 'Object-oriented systems, data structures & enterprise backend logic',
    accent: 'secondary',
    icon: 'coffee',
  },
  {
    name: 'Spring Boot',
    group: 'backend',
    role: 'Scalable Java REST services, security & business logic layers',
    accent: 'primary',
    icon: 'server',
  },
  {
    name: 'Node.js',
    group: 'backend',
    role: 'Event-driven APIs, server workflows & full-stack JavaScript',
    accent: 'secondary',
    icon: 'network',
  },
  {
    name: 'Python',
    group: 'languages',
    role: 'Scripting, backend automation & algorithmic problem solving',
    accent: 'primary',
    icon: 'code',
  },
  {
    name: 'PostgreSQL',
    group: 'database',
    role: 'Relational schema design, indexing & transactional data integrity',
    accent: 'secondary',
    icon: 'database',
  },
];

export const SKILL_GROUP_LABELS: Record<Exclude<SkillCategoryKey, 'all'>, string> = {
  frontend: 'Frontend & 3D UI',
  languages: 'Programming Languages',
  backend: 'Backend & APIs',
  database: 'Database & Tools',
};

export interface SkillGroupCard {
  id: Exclude<SkillCategoryKey, 'all'>;
  title: string;
  countLabel: string;
  icon: 'terminal' | 'globe' | 'server' | 'database';
  skills: { name: string; accent: 'primary' | 'secondary' }[];
}

export const SKILL_GROUPS: SkillGroupCard[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    countLabel: '6 Core',
    icon: 'terminal',
    skills: [
      { name: 'Python', accent: 'primary' },
      { name: 'C', accent: 'secondary' },
      { name: 'C++', accent: 'primary' },
      { name: 'Java', accent: 'secondary' },
      { name: 'JavaScript', accent: 'primary' },
      { name: 'Dart', accent: 'secondary' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & 3D UI',
    countLabel: '6 Core',
    icon: 'globe',
    skills: [
      { name: 'React.js', accent: 'primary' },
      { name: 'Tailwind CSS', accent: 'secondary' },
      { name: 'Three.js', accent: 'primary' },
      { name: 'HTML5', accent: 'secondary' },
      { name: 'CSS3', accent: 'primary' },
      { name: 'JavaScript', accent: 'secondary' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    countLabel: '5 Core',
    icon: 'server',
    skills: [
      { name: 'Java', accent: 'primary' },
      { name: 'Spring Boot', accent: 'secondary' },
      { name: 'Node.js', accent: 'primary' },
      { name: 'REST APIs', accent: 'secondary' },
      { name: 'Python', accent: 'primary' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Tools',
    countLabel: '5 Core',
    icon: 'database',
    skills: [
      { name: 'SQL', accent: 'primary' },
      { name: 'MySQL', accent: 'secondary' },
      { name: 'PostgreSQL', accent: 'primary' },
      { name: 'Git & GitHub', accent: 'secondary' },
      { name: 'Vercel', accent: 'primary' },
    ],
  },
];

export const SKILL_FILTER_TABS: { id: SkillCategoryKey; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database & Tools' },
];

export const MARQUEE_TECHS: {
  name: string;
  accent: 'primary' | 'secondary';
  icon: 'zap' | 'palette' | 'box' | 'coffee' | 'server' | 'network' | 'code' | 'braces' | 'database' | 'harddrive' | 'terminal' | 'layers';
}[] = [
  { name: 'React.js', accent: 'primary', icon: 'zap' },
  { name: 'Tailwind CSS', accent: 'secondary', icon: 'palette' },
  { name: 'Three.js', accent: 'primary', icon: 'box' },
  { name: 'Java', accent: 'secondary', icon: 'coffee' },
  { name: 'Spring Boot', accent: 'primary', icon: 'server' },
  { name: 'Node.js', accent: 'secondary', icon: 'network' },
  { name: 'Python', accent: 'primary', icon: 'code' },
  { name: 'JavaScript', accent: 'secondary', icon: 'braces' },
  { name: 'MySQL', accent: 'primary', icon: 'database' },
  { name: 'PostgreSQL', accent: 'secondary', icon: 'harddrive' },
  { name: 'C / C++', accent: 'primary', icon: 'terminal' },
  { name: 'Dart', accent: 'secondary', icon: 'layers' },
];
