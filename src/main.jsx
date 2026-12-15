import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './tailwind.css';
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';

const CONTACT_EMAIL = 'hello@kelvinibeh.work';

function contactHref(subject, message) {
  const params = new URLSearchParams({ subject, body: message });
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}

/**
 * Portfolio Data for Kelvin Ibeh
 * Preserves every project, URL, service, process step, and impact item.
 */
const PROJECTS = [
  {
    name: 'FitAccess',
    category: 'Fitness technology',
    description:
      'A multi-gym access platform that makes fitness memberships more flexible.',
    url: 'https://fitaccess.org/',
    domain: 'fitaccess.org',
    tone: 'fit',
    visual: 'fitaccess',
    highlights: [
      'Unified multi-gym membership & digital check-in pass',
      'Real-time studio discovery & workout scheduling',
      'Flexible subscription management for members & gym partners',
    ],
  },
  {
    name: 'IMARA',
    category: 'Digital workspace',
    description:
      'A focused workspace for organising, sharing and managing digital files.',
    url: 'https://useimara.space/',
    domain: 'useimara.space',
    tone: 'imara',
    visual: 'imara',
    snapshot: '/assets/imara-site-snapshot.jpg',
    highlights: [
      'Distraction-free cloud workspace for structured project files',
      'Granular permission controls & instant collaborative sharing',
      'Fast search, version clarity, and clean document organization',
    ],
  },
  {
    name: 'CHIGO',
    category: 'Mobility & property',
    description:
      'A moving and relocation platform for simpler property journeys.',
    url: 'https://chigomove.online/',
    domain: 'chigomove.online',
    tone: 'chigo',
    visual: 'chigo',
    snapshot: '/assets/chigo-site-snapshot.jpg',
    highlights: [
      'End-to-end relocation planning & vetted logistics coordination',
      'Transparent moving quotes & milestone tracking',
      'Streamlined property transition tools for individuals & teams',
    ],
  },
  {
    name: 'Techspare',
    category: 'Technology & education',
    description:
      'Software engineering, technology education and enterprise solutions.',
    url: 'https://techspare.online/',
    domain: 'techspare.online',
    tone: 'techspare',
    visual: 'techspare',
    snapshot: '/assets/techspare-site-snapshot.jpg',
    highlights: [
      'Practical software engineering cohorts & mentorship',
      'Custom enterprise software architecture & delivery',
      'Bridging technical education with real-world product execution',
    ],
  },
  {
    name: 'Sammya ERP',
    category: 'ERP mobile app',
    description:
      'An Android onboarding experience for downloading the Sammya ERP app and signing in.',
    url: 'https://sammyaerp.online',
    domain: 'sammyaerp.online',
    tone: 'sammya',
    visual: 'sammya',
    highlights: [
      'Download the Android installer',
      'Install the app on an Android device',
      'Sign in with a Sammya account',
    ],
  },
  {
    name: 'Cafe Coffee Day',
    category: 'Coffee & food',
    description:
      'A fresh-made coffee, smoothie and food experience with pickup or delivery.',
    url: 'https://www.cafecoffeeday.online',
    domain: 'cafecoffeeday.online',
    tone: 'cafe',
    visual: 'cafe',
    highlights: [
      'Coffee, smoothies and something to eat',
      'Made fresh to order',
      'Choose pickup or delivery',
    ],
  },
  {
    name: 'Ken Sirius',
    category: 'African commodity trade',
    description:
      'A corporate web presence for Ken Sirius Nigeria Limited and its African commodity trade focus.',
    url: 'https://www.kensirius.com',
    domain: 'kensirius.com',
    tone: 'kensirius',
    visual: 'kensirius',
    highlights: [
      'Ken Sirius Nigeria Limited company identity',
      'African commodity trade positioning',
      'A clear online introduction to the company',
    ],
  },
  {
    name: 'QRing',
    category: 'Smart secure access',
    description:
      'A visitor access experience using QR passes, approvals and gate verification.',
    url: 'https://www.useqring.online',
    domain: 'useqring.online',
    tone: 'qring',
    visual: 'qring',
    highlights: [
      'QR visitor passes',
      'Resident approval and visitor notifications',
      'Gate verification and access history',
    ],
  },
  {
    name: 'Axiom Gateway',
    category: 'Digital gateway',
    description:
      'An online gateway experience for Axiom Gateway.',
    url: 'https://axiomgateway.online/',
    domain: 'axiomgateway.online',
    tone: 'axiom',
    visual: 'axiom',
    highlights: [
      'Axiom Gateway digital identity',
      'A focused online entry point',
      'Direct access to the live website',
    ],
  },
];

const SERVICES = [
  {
    number: '01',
    title: 'Software Engineering',
    copy: 'Building reliable, scalable and practical software solutions.',
    detail:
      'Full-stack web applications, APIs, and resilient cloud systems engineered for speed, security, and maintainability.',
  },
  {
    number: '02',
    title: 'Product Development',
    copy: 'Turning ideas into functional digital products, from concept to launch.',
    detail:
      'Rapid prototyping, MVP architecture, user-centered interface engineering, and iterative product launches.',
  },
  {
    number: '03',
    title: 'AI & Automation',
    copy: 'Developing intelligent workflows and automation systems that improve efficiency.',
    detail:
      'Custom LLM integrations, operational workflow automation, and intelligent agents tailored to real business bottlenecks.',
  },
  {
    number: '04',
    title: 'Business & Technology Strategy',
    copy: 'Connecting technology, business objectives and practical execution.',
    detail:
      'Technical roadmapping, venture architecture, and pragmatic build-vs-buy decisions that align with growth.',
  },
  {
    number: '05',
    title: 'Digital Solutions',
    copy: 'Designing and building digital experiences that solve real-world problems.',
    detail:
      'Purpose-built platforms and tools crafted with clarity, usability, and measurable everyday value.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understanding the problem',
    copy: 'Understanding the challenge, users and objectives.',
  },
  {
    number: '02',
    title: 'Exploring ideas and direction',
    copy: 'Researching possibilities and defining the right approach.',
  },
  {
    number: '03',
    title: 'Building the solution',
    copy: 'Turning concepts into functional products and experiences.',
  },
  {
    number: '04',
    title: 'Refining and delivering',
    copy: 'Testing, improving and delivering a reliable final solution.',
  },
];

const IMPACT_PILLARS = [
  {
    number: '01',
    title: 'Products & ventures',
    copy: 'Building and growing digital businesses across fitness, workspace, mobility and technology education.',
    tag: 'VENTURE BUILDER',
  },
  {
    number: '02',
    title: 'Product development',
    copy: 'Turning early ideas into practical, usable and scalable digital products.',
    tag: 'FOUNDER / ENGINEER',
    featured: true,
  },
  {
    number: '03',
    title: 'Software engineering',
    copy: 'Designing and developing technology solutions with attention to reliability and real-world use.',
    tag: 'SYSTEMS & CRAFT',
  },
];

/**
 * Hand-drawn curved SVG arrow matching the reference aesthetic
 */
function CurvedHandArrow({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 42 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block w-7 h-5 text-[#16A34A] ${
        flip ? 'scale-x-[-1]' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 26C14 25 26 19 30 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M23 9L30.5 5L34 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rich UI Preview Mockup inside each floating / showcase card
 */
function ProjectVisual({ project, compact = false }) {
  if (project.snapshot) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/10 bg-[#E9ECE7]">
        <img
          src={project.snapshot}
          alt={`${project.name} website screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2 py-1 text-[9px] font-semibold text-[#333] shadow-sm">
          Live site snapshot
        </span>
      </div>
    );
  }

  if (project.visual === 'fitaccess') {
    return (
      <div
        className={`w-full h-full rounded-xl overflow-hidden border border-black/10 bg-[#F4F8FB] text-[#111111] flex flex-col select-none ${
          compact ? 'text-[10px]' : 'text-xs'
        }`}
      >
        <div className="flex items-center gap-1.5 px-3 py-2 bg-white border-b border-black/5">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[10px] font-medium text-gray-400 truncate">
            fitaccess.org
          </span>
        </div>
        <div className="flex-1 grid grid-cols-12 p-2.5 gap-2 bg-gradient-to-br from-[#EEF6FF] via-white to-[#ECFDF5]">
          <aside className="col-span-4 bg-white/90 rounded-lg p-2 border border-black/5 flex flex-col justify-between">
            <div>
              <div className="font-extrabold tracking-tight text-[#0F172A] text-[11px] mb-2">
                fitaccess<span className="text-[#22C55E]">.</span>
              </div>
              <div className="space-y-1 text-[9px] font-medium text-gray-500">
                <div className="px-1.5 py-0.5 rounded bg-[#111111] text-white">
                  Discover
                </div>
                <div className="px-1.5 py-0.5">Membership</div>
                <div className="px-1.5 py-0.5">My pass</div>
              </div>
            </div>
            <div className="p-1.5 rounded bg-emerald-50 border border-emerald-200/70 text-[8px] font-semibold text-emerald-800">
              Active Pass • 42 Gyms
            </div>
          </aside>
          <main className="col-span-8 bg-white rounded-lg p-2.5 border border-black/5 flex flex-col justify-between">
            <div>
              <span className="text-[8px] font-bold tracking-widest uppercase text-emerald-600">
                GOOD MORNING
              </span>
              <h4 className="font-bold text-[#111111] text-xs leading-snug mt-0.5">
                Find your next workout
              </h4>
            </div>
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              <div className="h-12 rounded-md bg-gradient-to-br from-slate-800 to-slate-900 p-1.5 flex flex-col justify-end">
                <span className="w-4 h-1 bg-emerald-400 rounded-full mb-1" />
                <span className="text-[7px] text-white/80 font-medium">
                  Strength
                </span>
              </div>
              <div className="h-12 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 p-1.5 flex flex-col justify-end">
                <span className="w-4 h-1 bg-white/80 rounded-full mb-1" />
                <span className="text-[7px] text-white font-medium">Cardio</span>
              </div>
              <div className="h-12 rounded-md bg-gradient-to-br from-sky-500 to-indigo-600 p-1.5 flex flex-col justify-end">
                <span className="w-4 h-1 bg-white/80 rounded-full mb-1" />
                <span className="text-[7px] text-white font-medium">Studio</span>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const themes = {
    imara: {
      brand: 'IMARA',
      headline: 'Your digital workspace',
      meta: 'Files  /  Projects  /  Shared',
      shell: 'bg-[#121316] text-white border-white/10',
      bar: 'bg-[#1A1C20] border-white/10 text-gray-400',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
      accent: 'bg-white text-[#111111]',
      glow: 'from-emerald-500/20 via-transparent to-sky-500/10',
    },
    chigo: {
      brand: 'CHIGO',
      headline: 'Move with confidence',
      meta: 'Plan  /  Pack  /  Relocate',
      shell: 'bg-[#F8FAFC] text-[#111111] border-black/10',
      bar: 'bg-white border-black/5 text-gray-400',
      badge: 'bg-sky-500/10 text-sky-700 border-sky-200',
      accent: 'bg-[#111111] text-white',
      glow: 'from-sky-100/80 via-white to-amber-50/70',
    },
    techspare: {
      brand: 'TECHSPARE',
      headline: 'Build your tech future',
      meta: 'Learn  /  Build  /  Grow',
      shell: 'bg-[#FFFDF9] text-[#111111] border-black/10',
      bar: 'bg-white border-black/5 text-gray-400',
      badge: 'bg-amber-500/15 text-amber-800 border-amber-300/60',
      accent: 'bg-[#16A34A] text-white',
      glow: 'from-amber-100/70 via-white to-emerald-50/70',
    },
    sammya: {
      brand: 'SAMMYA ERP',
      headline: 'Sammya ERP on Android',
      meta: 'Get the app, install, sign in.',
      eyebrow: 'ANDROID APP',
      scene: 'app',
      shell: 'bg-[#F3F6FB] text-[#17263C] border-black/10',
      bar: 'bg-white border-black/5 text-gray-400',
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      accent: 'bg-[#1E4E8C] text-white',
      glow: 'from-blue-100/70 via-white to-slate-100',
    },
    cafe: {
      brand: 'CAFÉ COFFEE DAY',
      headline: 'Freshly made, your way.',
      meta: 'Coffee · smoothies · something to eat',
      eyebrow: 'MADE TO ORDER',
      scene: 'cafe',
      shell: 'bg-[#FBF4E9] text-[#3F2B20] border-[#9D704A]/20',
      bar: 'bg-[#FFFCF7] border-[#9D704A]/10 text-[#9A887A]',
      badge: 'bg-[#F0E2D0] text-[#714B2E] border-[#E0C8AB]',
      accent: 'bg-[#63452E] text-white',
      glow: 'from-[#F2E3D0] via-[#FFF9F1] to-[#EAD7BD]',
    },
    kensirius: {
      brand: 'KEN SIRIUS',
      headline: 'African commodity trade',
      meta: 'Ken Sirius Nigeria Limited',
      eyebrow: 'COMPANY PROFILE',
      scene: 'trade',
      shell: 'bg-[#F6F4ED] text-[#252D26] border-[#7A866E]/20',
      bar: 'bg-white border-black/5 text-gray-400',
      badge: 'bg-[#E6EADF] text-[#48553F] border-[#CFD6C7]',
      accent: 'bg-[#34483A] text-white',
      glow: 'from-[#E9E8D9] via-[#FBFAF5] to-[#DCE5D8]',
    },
    qring: {
      brand: 'QRING',
      headline: 'Smart, secure access.',
      meta: 'Visitor pass · Approval · Gate check',
      eyebrow: 'ACCESS VERIFIED',
      scene: 'access',
      shell: 'bg-[#111822] text-white border-white/10',
      bar: 'bg-[#19222E] border-white/10 text-gray-400',
      badge: 'bg-emerald-400/15 text-emerald-200 border-emerald-300/25',
      accent: 'bg-emerald-400 text-[#10231C]',
      glow: 'from-[#23364A] via-[#172333] to-[#18372F]',
    },
    axiom: {
      brand: 'AXIOM GATEWAY',
      headline: 'Welcome to Axiom Gateway.',
      meta: 'A focused online entry point.',
      eyebrow: 'AXIOM GATEWAY',
      scene: 'gateway',
      shell: 'bg-[#F2F4F8] text-[#182334] border-[#253B5B]/15',
      bar: 'bg-white border-black/5 text-gray-400',
      badge: 'bg-[#E1E9F3] text-[#385475] border-[#CFDAE8]',
      accent: 'bg-[#213B5B] text-white',
      glow: 'from-[#DDE7F1] via-[#F8FAFC] to-[#E6E8F0]',
    },
  };

  const theme = themes[project.visual];

  return (
    <div
      className={`w-full h-full rounded-xl overflow-hidden border flex flex-col justify-between select-none relative ${theme.shell}`}
    >
      <div
        className={`flex items-center gap-1.5 px-3 py-2 border-b ${theme.bar}`}
      >
        <span className="w-2 h-2 rounded-full bg-rose-400/80" />
        <span className="w-2 h-2 rounded-full bg-amber-400/80" />
        <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-[10px] font-medium truncate">
          {project.domain}
        </span>
      </div>

      <div
        className={`flex-1 p-3.5 flex flex-col justify-between bg-gradient-to-br ${theme.glow} relative`}
      >
        <div className="flex items-center justify-between text-[9px] opacity-80">
          <span className="font-extrabold tracking-wider">{theme.brand}</span>
          <span className="space-x-2 hidden sm:inline">
            <span>About</span>
            <span>Services</span>
            <span>Contact</span>
          </span>
        </div>

        <div className="my-auto py-1">
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-[8px] font-bold tracking-wider uppercase border mb-1.5 ${theme.badge}`}
          >
            {theme.eyebrow || 'PRODUCT PLATFORM'}
          </span>
          <h4 className="font-extrabold text-sm sm:text-base tracking-tight leading-tight">
            {theme.headline}
          </h4>
          <p className="text-[10px] opacity-70 mt-0.5 font-medium">
            {theme.meta}
          </p>
          {theme.scene === 'app' && (
            <div className="mt-2 grid grid-cols-3 gap-1">
              {['1  Download', '2  Install', '3  Sign in'].map((step) => (
                <span
                  key={step}
                  className="rounded border border-blue-900/10 bg-white/80 px-1 py-1 text-[7px] font-semibold"
                >
                  {step}
                </span>
              ))}
            </div>
          )}
          {theme.scene === 'cafe' && (
            <div className="mt-2 grid grid-cols-3 gap-1">
              {[
                ['Coffee', 'bg-[#B78963]'],
                ['Smoothies', 'bg-[#C98567]'],
                ['Something to eat', 'bg-[#D6B77E]'],
              ].map(([label, color]) => (
                <div
                  key={label}
                  className={`min-h-8 rounded px-1 py-1 flex items-end text-[7px] font-semibold text-white ${color}`}
                >
                  {label}
                </div>
              ))}
            </div>
          )}
          {theme.scene === 'trade' && (
            <div className="mt-2 flex items-center gap-2 rounded border border-[#34483A]/10 bg-white/75 px-2 py-1.5">
              <span className="h-5 w-5 rounded-full border border-[#71836A]/50 flex items-center justify-center text-[8px]">
                K
              </span>
              <span className="text-[8px] font-semibold">
                Ken Sirius Nigeria Limited
              </span>
            </div>
          )}
          {theme.scene === 'access' && (
            <div className="mt-2 flex items-center justify-between rounded border border-white/10 bg-white/5 px-2 py-1.5">
              <span className="text-[8px]">Visitor pass</span>
              <span className="rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[7px] font-semibold text-emerald-200">
                Approved
              </span>
            </div>
          )}
          {theme.scene === 'gateway' && (
            <div className="mt-2 flex items-center gap-2 rounded border border-[#213B5B]/10 bg-white/80 px-2 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6684A8]" />
              <span className="text-[8px] font-medium">
                Continue to the Axiom Gateway website
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[9px] font-semibold ${theme.accent}`}
          >
            Explore <ArrowRight className="w-2.5 h-2.5" />
          </span>
          <div className="flex -space-x-1.5">
            <span className="w-4 h-4 rounded-full bg-emerald-400/40 border border-current/20" />
            <span className="w-4 h-4 rounded-full bg-sky-400/40 border border-current/20" />
            <span className="w-4 h-4 rounded-full bg-amber-400/40 border border-current/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ShowcaseProjectCard({ project, onSelect, tilt = '' }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Preview ${project.name} project`}
      className={`group w-full cursor-pointer text-left bg-white p-2.5 rounded-2xl border border-black/[0.06] shadow-[0_20px_40px_rgba(0,0,0,0.07)] ${tilt} hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] transition-all duration-300`}
    >
      <div className="h-44 sm:h-48">
        <ProjectVisual project={project} compact />
      </div>
      <div className="pt-2.5 px-1.5 pb-1 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#111111] truncate">
            {project.name}
          </p>
          <p className="text-[10px] text-[#6B7280] truncate">
            {project.category}
          </p>
        </div>
        <span className="shrink-0 text-[11px] font-semibold text-[#16A34A] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
          Preview <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </button>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(2); // Center card '03 AI & Automation' featured by default
  const [activeProcessIdx, setActiveProcessIdx] = useState(0); // First step '01' has green layered card by default
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [mascotOpen, setMascotOpen] = useState(false);
  const [mascotCue, setMascotCue] = useState(0);
  const additionalProjectsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }

        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-block').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionCues = [
      ['work', 1],
      ['ventures', 2],
      ['how-i-work', 2],
      ['experience', 2],
      ['contact', 3],
    ];

    const updateMascotSection = () => {
      let activeCue = 0;
      let greatestVisibleHeight = 0;

      sectionCues.forEach(([id, cue]) => {
        const section = document.getElementById(id);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
        );

        if (visibleHeight > greatestVisibleHeight) {
          greatestVisibleHeight = visibleHeight;
          activeCue = cue;
        }
      });

      setMascotCue(activeCue);
    };

    updateMascotSection();
    window.addEventListener('scroll', updateMascotSection, { passive: true });
    window.addEventListener('resize', updateMascotSection);

    return () => {
      window.removeEventListener('scroll', updateMascotSection);
      window.removeEventListener('resize', updateMascotSection);
    };
  }, []);

  useEffect(() => {
    if (!showAllProjects) return;

    additionalProjectsRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'nearest',
    });
  }, [showAllProjects]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans antialiased selection:bg-[#22C55E]/20 selection:text-[#111111] overflow-x-clip">
      {/* Embedded Google Fonts & Architectural Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap');

        :root {
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          --font-script: 'Caveat', cursive;
        }

        body {
          font-family: var(--font-sans);
          background-color: #FAFAFA;
          color: #111111;
        }

        .font-display {
          font-family: var(--font-sans);
          letter-spacing: -0.035em;
        }

        .font-script {
          font-family: var(--font-script);
        }

        /* Subtle 24px architectural graph-paper grid background */
        .graph-grid-bg {
          background-image:
            linear-gradient(to right, rgba(229, 231, 235, 0.55) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(229, 231, 235, 0.55) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        /* Soft fade mask on grid edges */
        .graph-grid-fade {
          mask-image: radial-gradient(ellipse 85% 75% at 50% 45%, #000 58%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 45%, #000 58%, transparent 100%);
        }

        /* Smooth scroll reveal */
        .reveal-block {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-block.reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Spiral notepad binding notches for featured service card */
        @keyframes mascot-pop {
          0% { opacity: 0; transform: translateY(18px) scale(.82) rotate(-3deg); }
          65% { opacity: 1; transform: translateY(-4px) scale(1.04) rotate(1deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }

        .notepad-rings {
          background-image: radial-gradient(circle at 50% 50%, #FAFAFA 3.5px, transparent 4px);
          background-size: 22px 14px;
          background-repeat: repeat-x;
        }
      `}</style>

      {/* =========================================================
          1. TOP NAVIGATION BAR
      ========================================================= */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/85 backdrop-blur-md border-b border-black/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          {/* Left Wordmark */}
          <a
            href="#top"
            aria-label="Kelvin Ibeh, home"
            className="flex items-center"
          >
            <img
              src="/assets/kelvin-logo-new.png"
              alt="Kelvin Ibeh"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Centered Minimalist Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#6B7280]"
          >
            <a
              href="#top"
              className="hover:text-[#111111] transition-colors py-1"
            >
              Home
            </a>
            <a
              href="#work"
              className="hover:text-[#111111] transition-colors py-1"
            >
              Work
            </a>
            <a
              href="#ventures"
              className="hover:text-[#111111] transition-colors py-1"
            >
              Ventures
            </a>
            <a
              href="#about"
              className="hover:text-[#111111] transition-colors py-1"
            >
              About Me
            </a>
          </nav>

          {/* Right CTA + Handwritten "grab a coffee?" annotation */}
          <div className="hidden sm:flex flex-col items-end relative">
            <a
              href={contactHref(
                "Let's work together",
                "Hi Kelvin,\n\nI'd like to discuss a project with you.\n\n"
              )}
              aria-label={`Email Kelvin at ${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-4 py-2.5 rounded-md shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Let&apos;s work together</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="flex items-center gap-0.5 -mb-5 mt-0.5 pr-1 pointer-events-none select-none">
              <span className="font-script text-[16px] text-[#16A34A] leading-none -rotate-3">
                grab a coffee?
              </span>
              <CurvedHandArrow className="w-5 h-4 -mt-1" />
            </div>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="md:hidden p-2.5 rounded-md border border-black/10 bg-white text-[#111111]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-black/10 px-6 py-5 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-2.5 text-sm font-semibold text-[#111111]">
              <a href="#top" onClick={closeMenu} className="py-1.5">
                Home
              </a>
              <a href="#work" onClick={closeMenu} className="py-1.5">
                Work
              </a>
              <a href="#ventures" onClick={closeMenu} className="py-1.5">
                Ventures
              </a>
              <a href="#about" onClick={closeMenu} className="py-1.5">
                About Me
              </a>
            </div>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <a
                href={contactHref(
                  "Let's work together",
                  "Hi Kelvin,\n\nI'd like to discuss a project with you.\n\n"
                )}
                aria-label={`Email Kelvin at ${CONTACT_EMAIL}`}
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 bg-[#111111] text-white text-xs font-semibold px-4 py-2.5 rounded-md"
              >
                Let&apos;s work together <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="font-script text-lg text-[#16A34A]">
                grab a coffee?
              </span>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* =========================================================
            2. HERO & INTERLOCKED FLOATING PROJECT SHOWCASE
        ========================================================= */}
        <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-28 overflow-hidden">
          {/* Graph-paper grid layer */}
          <div
            className="absolute inset-0 graph-grid-bg graph-grid-fade pointer-events-none"
            aria-hidden="true"
          />

          {/* Large subtle organic ribbon loop strokes behind Hero */}
          <svg
            className="absolute top-6 left-1/2 -translate-x-1/2 w-[1240px] max-w-none h-[640px] pointer-events-none opacity-80"
            viewBox="0 0 1240 640"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-80 260C80 90 270 60 360 190C450 320 230 470 390 540C550 610 740 420 880 220C1020 20 1210 90 1320 260"
              stroke="#EFEFEF"
              strokeWidth="44"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
            {/* Hero Centered Copy */}
            <div className="relative text-center max-w-2xl mx-auto reveal-block">
              {mascotCue === 0 && (
                <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
                </div>
              )}
              {mascotCue === 0 && (
                <div className="pointer-events-none absolute -right-24 sm:-right-44 top-0 hidden md:flex items-end gap-1 animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <div className="mb-14 rounded-xl border border-black/[0.07] bg-white px-3 py-2 text-xs font-semibold text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,.10)]">
                    Hi! Let&apos;s explore.<br />Tap a project below.
                    <span className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-black/[0.07] bg-white" />
                  </div>
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-28 w-28 object-contain" />
                </div>
              )}
              <p className="font-script text-2xl sm:text-[26px] text-[#16A34A] mb-2 tracking-wide">
                Hi, I&apos;m Kelvin.
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] leading-[1.08] text-[#111111]">
                Building technology products that solve{' '}
                <span className="relative inline-block">
                  real problems.
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-2 bg-[#22C55E]/20 -z-10 rounded-full"
                    aria-hidden="true"
                  />
                </span>
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#6B7280] max-w-lg mx-auto leading-relaxed">
                I&apos;m a technology entrepreneur and software engineer building
                digital products, businesses and experiences that make a
                difference.
              </p>
            </div>

            {/* Upper Fanned Floating Cards Row (FitAccess, IMARA, CHIGO) */}
            <div
              id="work"
              className="relative mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-center max-w-4xl mx-auto reveal-block"
            >
              {mascotCue === 1 && (
                <div className="pointer-events-none absolute -left-24 -bottom-8 z-20 hidden lg:flex items-end animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-24 w-24 object-contain" />
                  <div className="mb-12 -ml-2 rounded-xl border border-black/[0.07] bg-white px-3 py-2 text-xs font-semibold text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,.10)]">
                    These projects are live.
                  </div>
                </div>
              )}
              {/* Left Angled Card: FitAccess (-6deg) */}
              <div
                onClick={() => setSelectedProject(PROJECTS[0])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' && setSelectedProject(PROJECTS[0])
                }
                aria-label="Inspect FitAccess project"
                className="group cursor-pointer bg-white p-2.5 rounded-2xl border border-black/[0.06] shadow-[0_20px_40px_rgba(0,0,0,0.07)] md:-rotate-6 hover:rotate-0 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-44 sm:h-48">
                  <ProjectVisual project={PROJECTS[0]} compact />
                </div>
                <div className="pt-2.5 px-1.5 pb-1 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-[#111111]">
                      FitAccess
                    </p>
                    <p className="text-[10px] text-[#6B7280]">
                      Fitness technology
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#16A34A] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                    Preview <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Center Elevated High-Contrast Card: IMARA (0deg, elevated) */}
              <div
                onClick={() => setSelectedProject(PROJECTS[1])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' && setSelectedProject(PROJECTS[1])
                }
                aria-label="Inspect IMARA project"
                className="group cursor-pointer bg-[#18191C] p-2.5 rounded-2xl border border-black/15 shadow-[0_24px_48px_rgba(0,0,0,0.14)] md:-translate-y-5 hover:-translate-y-7 transition-all duration-300"
              >
                <div className="h-48 sm:h-52">
                  <ProjectVisual project={PROJECTS[1]} compact />
                </div>
                <div className="pt-2.5 px-1.5 pb-1 flex items-center justify-between text-white">
                  <div>
                    <p className="text-[11px] font-bold">IMARA</p>
                    <p className="text-[10px] text-gray-400">
                      Digital workspace
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#22C55E] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                    Preview <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Right Angled Card: CHIGO (+5deg) */}
              <div
                onClick={() => setSelectedProject(PROJECTS[2])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' && setSelectedProject(PROJECTS[2])
                }
                aria-label="Inspect CHIGO project"
                className="group cursor-pointer bg-white p-2.5 rounded-2xl border border-black/[0.06] shadow-[0_20px_40px_rgba(0,0,0,0.07)] md:rotate-6 hover:rotate-0 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-44 sm:h-48">
                  <ProjectVisual project={PROJECTS[2]} compact />
                </div>
                <div className="pt-2.5 px-1.5 pb-1 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-[#111111]">CHIGO</p>
                    <p className="text-[10px] text-[#6B7280]">
                      Mobility &amp; property
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#16A34A] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                    Preview <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>

            {/* Nestled Center Selected Work Transition (Exact Reference Placement) */}
            <div className="mt-14 sm:mt-16 text-center max-w-xl mx-auto reveal-block">
              {mascotCue === 1 && (
                <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
                </div>
              )}
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#16A34A] mb-2">
                01 — Selected work
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl leading-[1.15] text-[#111111]">
                Here are some things I&apos;ve built, each driven by{' '}
                <span className="text-[#111111]">
                  real problems worth solving.
                </span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#6B7280] max-w-md mx-auto leading-relaxed">
                Every product starts with an idea, a problem and the
                determination to create something useful.
              </p>
            </div>

            {/* Three more featured projects sit directly below the centered heading. */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-center max-w-4xl mx-auto reveal-block">
              {PROJECTS.slice(3, 6).map((project, index) => (
                <ShowcaseProjectCard
                  key={project.name}
                  project={project}
                  onSelect={() => setSelectedProject(project)}
                  tilt={index === 0 ? 'md:-rotate-3' : index === 2 ? 'md:rotate-3' : ''}
                />
              ))}
            </div>

            {/* The first six projects form the compact view; expand for the rest. */}
            {showAllProjects && (
            <div
              ref={additionalProjectsRef}
              id="additional-projects"
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-4xl mx-auto"
            >
                {PROJECTS.slice(6).map((project, index) => (
                  <article
                    key={project.name}
                    className="bg-white rounded-2xl p-5 border border-black/[0.08] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 sm:h-48 mb-4">
                        <ProjectVisual project={project} />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                        {project.category}
                      </p>
                      <h3 className="font-display font-extrabold text-xl text-[#111111] mt-1">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-semibold text-[#111111] hover:text-[#16A34A] cursor-pointer"
                      >
                        Inspect details
                      </button>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#111111] text-white px-3.5 py-2 rounded-md hover:bg-[#262626] transition-colors"
                      >
                        View project <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="mt-8 flex justify-center reveal-block">
              <button
                type="button"
                onClick={() => setShowAllProjects((isExpanded) => !isExpanded)}
                aria-expanded={showAllProjects}
                aria-controls="additional-projects"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-5 py-2.5 rounded-md shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{showAllProjects ? 'Compact work' : 'See all my work'}</span>
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform ${showAllProjects ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. PHILOSOPHY SECTION
        ========================================================= */}
        <section
          id="ventures"
          className="relative py-24 sm:py-32 bg-white border-y border-black/[0.04] overflow-hidden"
        >
          {/* Large subtle organic loop curve behind Philosophy */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1200 420"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-60 90C180 40 310 350 600 320C890 290 1010 70 1260 140"
              stroke="#F3F4F6"
              strokeWidth="48"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center reveal-block">
            {mascotCue === 2 && (
              <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
              </div>
            )}
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280] mb-4">
              02 — Philosophy
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[42px] leading-[1.14] text-[#111111]">
              Good technology starts with understanding, not just building{' '}
              <span className="font-script font-bold text-[#16A34A] text-4xl sm:text-5xl inline-block -rotate-2 ml-1">
                that&apos;s my philosophy.
              </span>
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#6B7280] max-w-xl mx-auto leading-relaxed">
              I believe meaningful technology comes from understanding people,
              identifying real problems and building solutions that make
              everyday experiences better.
            </p>
          </div>
        </section>

        {/* =========================================================
            4. WHAT I DO (FANNED / STACKED NOTEPAD CARDS SECTION)
        ========================================================= */}
        <section
          id="about"
          className="relative py-24 sm:py-32 overflow-hidden"
        >
          <div
            className="absolute inset-0 graph-grid-bg graph-grid-fade pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-xl mx-auto reveal-block">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#16A34A] mb-2">
                03 — What I do
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[44px] leading-[1.12] text-[#111111]">
                Let&apos;s explore
                <br />
                what I do.
              </h2>
            </div>

            {/* Fanned-Out Horizontal Deck of 5 Cards */}
            <div className="mt-14 sm:mt-16 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-0 reveal-block">
              {SERVICES.map((service, index) => {
                const isFeatured = index === activeServiceIdx;

                // Subtle fan angles matching reference image
                const fanTransforms = [
                  'lg:-rotate-6 lg:translate-y-4 lg:-mr-4',
                  'lg:-rotate-3 lg:translate-y-1 lg:-mr-3',
                  'lg:rotate-0 lg:-translate-y-3 z-20',
                  'lg:rotate-3 lg:translate-y-1 lg:-ml-3',
                  'lg:rotate-6 lg:translate-y-4 lg:-ml-4',
                ];

                return (
                  <button
                    key={service.number}
                    type="button"
                    onClick={() => setActiveServiceIdx(index)}
                    aria-pressed={isFeatured}
                    className={`w-full max-w-xs lg:w-56 text-left rounded-2xl transition-all duration-300 cursor-pointer relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] ${
                      fanTransforms[index]
                    } ${
                      isFeatured
                        ? 'bg-[#22C55E] text-white shadow-[0_24px_48px_rgba(34,197,94,0.28)] scale-[1.03] z-20 border-2 border-[#16A34A]'
                        : 'bg-white text-[#111111] border border-black/[0.07] shadow-[0_14px_30px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:z-10'
                    }`}
                  >
                    {/* Spiral-bound perforated top strip on featured green notepad card */}
                    {isFeatured && (
                      <div
                        className="h-4 w-full notepad-rings border-b border-white/25 rounded-t-xl"
                        aria-hidden="true"
                      />
                    )}

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-xs font-extrabold tracking-wider ${
                            isFeatured ? 'text-white/90' : 'text-[#16A34A]'
                          }`}
                        >
                          {service.number}
                        </span>
                        {isFeatured && (
                          <Sparkles className="w-4 h-4 text-white/90" />
                        )}
                      </div>

                      <h3
                        className={`leading-tight mb-3 ${
                          isFeatured
                            ? 'font-script text-3xl font-bold text-white'
                            : 'font-display font-extrabold text-lg text-[#111111]'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-xs leading-relaxed ${
                          isFeatured ? 'text-white/95 font-medium' : 'text-[#6B7280]'
                        }`}
                      >
                        {service.copy}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Service Detail Readout + Bottom CTA with Handwritten Annotation */}
            <div className="mt-12 text-center max-w-md mx-auto reveal-block">
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                {SERVICES[activeServiceIdx].detail}
              </p>

              <div className="mt-6 inline-flex flex-col items-center">
                <a
                  href={contactHref(
                    `Service enquiry: ${SERVICES[activeServiceIdx].title}`,
                    `Hi Kelvin,\n\nI'm interested in discussing ${SERVICES[activeServiceIdx].title}.\n\n`
                  )}
                  className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-5 py-2.5 rounded-md shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Let&apos;s work together</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <div className="flex items-center gap-1 mt-1 -ml-14 pointer-events-none select-none">
                  <CurvedHandArrow flip className="w-5 h-4 -mt-2" />
                  <span className="font-script text-lg text-[#16A34A] -rotate-3">
                    let&apos;s talk!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. HOW I WORK (4-COLUMN STEP-BY-STEP PROCESS ROW)
        ========================================================= */}
        <section id="how-i-work" className="relative py-24 sm:py-28 bg-white border-t border-black/[0.04]">
          <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
            {mascotCue === 2 && (
              <div className="pointer-events-none absolute -left-20 top-8 hidden lg:flex items-end animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-24 w-24 object-contain" />
                <div className="mb-14 -ml-2 rounded-xl border border-black/[0.07] bg-white px-3 py-2 text-xs font-semibold text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,.10)]">
                  Understand first.<br />Then build right.
                </div>
              </div>
            )}
            <div className="text-center max-w-xl mx-auto reveal-block">
              {mascotCue === 2 && (
                <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
                </div>
              )}
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280] mb-2">
                04 — How I work
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.15] text-[#111111]">
                Here&apos;s how I bring ideas to life,
                <span className="block font-script font-bold text-[#16A34A] text-4xl sm:text-5xl mt-1">
                  step by step.
                </span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#6B7280]">
                A clear, collaborative rhythm from initial discovery to
                production launch.
              </p>
            </div>

            {/* 4-Column Step Grid with Signature Layered Green Back-Card */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-block">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeProcessIdx;
                return (
                  <div
                    key={step.number}
                    onMouseEnter={() => setActiveProcessIdx(idx)}
                    onClick={() => setActiveProcessIdx(idx)}
                    className="relative group cursor-pointer"
                  >
                    {/* Vibrant Emerald Green Layered Back-Card Accent */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-2xl bg-[#22C55E] transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 translate-x-2 translate-y-2 rotate-3'
                          : 'opacity-0 translate-x-0 translate-y-0 rotate-0 group-hover:opacity-100 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-3'
                      }`}
                    />

                    {/* Foreground Crisp White Card */}
                    <article
                      className={`relative h-full bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                        isActive
                          ? 'border-[#16A34A]/40 shadow-[0_18px_36px_rgba(0,0,0,0.08)] -translate-y-0.5'
                          : 'border-black/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.03)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold ${
                              isActive
                                ? 'bg-[#22C55E]/15 text-[#16A34A]'
                                : 'bg-gray-100 text-[#6B7280]'
                            }`}
                          >
                            {step.number}
                          </span>
                          <span className="h-px flex-1 bg-gray-100 ml-3" />
                        </div>

                        <h3 className="font-display font-extrabold text-base text-[#111111] leading-snug mb-2.5">
                          {step.title}
                        </h3>
                        <p className="text-xs text-[#6B7280] leading-relaxed">
                          {step.copy}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            6. EXPERIENCE & IMPACT (EDITORIAL CARDS & VENTURE STRIP)
        ========================================================= */}
        <section id="experience" className="relative py-24 sm:py-32 overflow-hidden">
          <div
            className="absolute inset-0 graph-grid-bg graph-grid-fade pointer-events-none"
            aria-hidden="true"
          />

          {/* Subtle Oversized Editorial Quotation Marks in Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none max-w-5xl mx-auto relative"
          >
            <span className="font-display font-extrabold text-[180px] leading-none text-black/[0.03] absolute -top-10 left-4">
              &ldquo;
            </span>
            <span className="font-display font-extrabold text-[180px] leading-none text-black/[0.03] absolute -top-10 right-4">
              &rdquo;
            </span>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto reveal-block">
              {mascotCue === 2 && (
                <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                  <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
                </div>
              )}
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#16A34A] mb-2">
                05 — Experience &amp; impact
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.14] text-[#111111]">
                Building across products, platforms and possibilities.
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-[#6B7280] max-w-xl mx-auto leading-relaxed">
                My work sits at the intersection of product thinking and
                software engineering — from identifying an opportunity to
                shaping and building the solution behind it.
              </p>
            </div>

            {/* 3-Column Horizontal Editorial Card Row */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch reveal-block">
              {IMPACT_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className={`rounded-2xl p-6 sm:p-7 bg-white transition-all duration-300 flex flex-col justify-between ${
                    pillar.featured
                      ? 'border-2 border-[#22C55E]/35 shadow-[0_24px_48px_rgba(0,0,0,0.08)] md:-translate-y-2'
                      : 'border border-black/[0.07] shadow-[0_12px_28px_rgba(0,0,0,0.04)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-display font-extrabold text-xs text-[#6B7280]">
                        {pillar.number}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full ${
                          pillar.featured
                            ? 'bg-[#22C55E]/15 text-[#16A34A]'
                            : 'bg-gray-100 text-[#6B7280]'
                        }`}
                      >
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-lg text-[#111111] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                      {pillar.copy}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>Founder-led execution</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Monochrome Venture / Platform Logo Strip */}
            <div className="mt-14 pt-8 border-t border-black/[0.06] text-center reveal-block">
              <p className="text-[11px] font-medium text-[#6B7280] mb-5">
                Ventures, platforms &amp; ecosystems built and shipped
              </p>
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-[#6B7280]">
                {PROJECTS.map((proj) => (
                  <a
                    key={proj.name}
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display font-extrabold text-base sm:text-lg tracking-tight opacity-65 hover:opacity-100 hover:text-[#111111] transition-all"
                  >
                    {proj.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            7. FINAL CONTACT CTA SECTION
        ========================================================= */}
        <section id="contact" className="relative py-24 sm:py-32 bg-white border-t border-black/[0.04] overflow-hidden">
          {/* Subtle bottom organic ribbon stroke */}
          <svg
            className="absolute bottom-0 left-0 w-full h-36 pointer-events-none"
            viewBox="0 0 1200 140"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-40 110C260 20 560 150 860 65C1040 15 1150 55 1240 85"
              stroke="#F3F4F6"
              strokeWidth="38"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center reveal-block">
            {mascotCue === 3 && (
              <div className="flex justify-center mb-3 md:hidden animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-20 w-20 object-contain" />
              </div>
            )}
            {mascotCue === 3 && (
              <div className="pointer-events-none absolute -right-28 top-2 hidden lg:flex items-end animate-[mascot-pop_.7s_cubic-bezier(.2,.9,.2,1)_both]">
                <div className="mb-14 rounded-xl border border-black/[0.07] bg-white px-3 py-2 text-xs font-semibold text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,.10)]">
                  Ready when you are!
                </div>
                <img src="/assets/kelvin-mascot.gif" alt="" aria-hidden="true" className="h-24 w-24 -ml-1 object-contain" />
              </div>
            )}
            <p className="font-script text-2xl sm:text-[28px] text-[#16A34A] mb-2">
              Thinking about a project?
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] leading-[1.06] text-[#111111]">
              Let&apos;s work together.
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#6B7280] max-w-md mx-auto leading-relaxed">
              Have an idea, a project or an opportunity you&apos;d like to
              explore? Let&apos;s talk and see what we can build together.
            </p>

            <div className="mt-8 inline-flex flex-col items-center">
              <a
                href={contactHref(
                  "New project enquiry",
                  "Hi Kelvin,\n\nI'd like to discuss a project or opportunity.\n\n"
                )}
                aria-label={`Start a project by emailing ${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#262626] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-md shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-1 mt-1.5 ml-16 pointer-events-none select-none">
                <span className="font-script text-lg text-[#16A34A] -rotate-3">
                  let&apos;s build something
                </span>
                <CurvedHandArrow className="w-5 h-4 -mt-2" />
              </div>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 text-xs text-[#6B7280] underline underline-offset-4 hover:text-[#111111]"
            >
              or email {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      {/* =========================================================
          8. MINIMALIST FOOTER
      ========================================================= */}
      <footer className="bg-[#FAFAFA] border-t border-black/[0.06] py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Centered Social Links Row */}
          <div className="flex items-center justify-center gap-8 text-xs font-semibold text-[#111111] pb-8 border-b border-black/[0.05]">
            <a
              href="https://www.linkedin.com/in/kelvinibeh"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#16A34A] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/papikelscode"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#16A34A] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#16A34A] transition-colors"
            >
              Email
            </a>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6B7280]">
            <a
              href="#top"
              aria-label="Kelvin Ibeh, home"
              className="flex items-center"
            >
              <img
                src="/assets/kelvin-logo-new.png"
                alt="Kelvin Ibeh"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </a>
            <p>© {new Date().getFullYear()} Kelvin Ibeh. All rights reserved.</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#111111] transition-colors font-medium"
            >
              hello@kelvinibeh.work
            </a>
          </div>
        </div>
      </footer>

      {/* Persistent mascot navigation guide */}
      <div className="fixed z-[45] bottom-5 right-5 flex items-end gap-3">
        {mascotOpen && (
          <div className="w-[250px] sm:w-[280px] rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_18px_50px_rgba(0,0,0,0.16)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#16A34A]">
                  Kelvin&apos;s guide
                </p>
                <p className="mt-1 text-sm font-bold text-[#111111]">
                  Where would you like to go?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMascotOpen(false)}
                aria-label="Close navigation guide"
                className="p-1.5 rounded-full bg-gray-100 text-[#111111] hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                ['Work', '#work'],
                ['Ventures', '#ventures'],
                ['How I work', '#how-i-work'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMascotOpen(false)}
                  className="rounded-lg border border-black/[0.07] px-3 py-2 text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
            <a
              href={contactHref(
                "Project direction request",
                "Hi Kelvin,\n\nI'd like help exploring a project idea.\n\n"
              )}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#13843C] transition-colors"
            >
              Start a conversation <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
        <button
          type="button"
          onClick={() => setMascotOpen((open) => !open)}
          aria-expanded={mascotOpen}
          aria-label={mascotOpen ? 'Close Kelvin guide' : 'Open Kelvin guide'}
          className="h-24 w-24 sm:h-28 sm:w-28 overflow-hidden cursor-pointer rounded-full border-4 border-white bg-[#8DBF3F] shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-1"
        >
          <img
            src="/assets/kelvin-mascot.gif"
            alt="Kelvin mascot"
            className="h-full w-full object-cover object-top"
          />
        </button>
      </div>

      {/* =========================================================
          INTERACTIVE PROJECT QUICK-VIEW MODAL
      ========================================================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-black/10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-[#111111] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-52 mb-5">
              <ProjectVisual project={selectedProject} />
            </div>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#16A34A]">
              <Layers className="w-3.5 h-3.5" />
              <span>{selectedProject.category}</span>
            </div>

            <h3
              id="modal-project-title"
              className="font-display font-extrabold text-2xl text-[#111111] mt-1"
            >
              {selectedProject.name}
            </h3>

            <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
              {selectedProject.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-gray-100 pt-4">
              {selectedProject.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#111111]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-md text-xs font-semibold text-[#6B7280] hover:text-[#111111] cursor-pointer"
              >
                Close
              </button>
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#262626] text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
              >
                <span>Open {selectedProject.domain}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Unable to mount the portfolio: #root element was not found.');
}

const root = import.meta.hot?.data.portfolioRoot ?? createRoot(rootElement);

if (import.meta.hot) {
  import.meta.hot.data.portfolioRoot = root;
}

root.render(<App />);