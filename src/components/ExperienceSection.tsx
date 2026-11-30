import React from 'react';
import { useIsEurope } from '../utils/useRegion';

type Role = {
  title: string;
  company: string;
  period: string;
  years: string;
  location: string;
  summary: string;
  bullets: string[];
  tech: string[];
};

const roles: Role[] = [
  {
    title: 'Software Development Engineer',
    company: 'CVS Health',
    period: 'Jun 2024 – Present',
    years: '2024 — now',
    location: 'Remote',
    summary: 'Promoted June 2024. Now on Health Records in the CVS Health app, after CVS.com scheduling and internal pharmacy tools.',
    bullets: [
      'Develop new Flutter/Dart features for Health Records in the CVS Health app (Health 100), including shared widgets used across app and web. Joined the team in September 2026 and moved from learning the stack to shipping features within two months.',
      'Fix accessibility defects across Health Records, bringing WCAG practice from Angular and React work into Flutter, and implemented missing Adobe Analytics tagging across multiple Health Records pages.',
      'Built pages and business logic for new GLP-1 scheduling flows on CVS.com Web Scheduling (Angular, Adobe Experience Manager), and fixed functional and accessibility defects across multi-step scheduling flows.',
      'Built the Intelligent Questionnaire Engine (IQE) in React/Next.js in 2025: conditional branching from declarative rule config, dynamic form state, and a decoupled question schema so new questionnaire types need no code changes.',
      'Kept building the Appointment Management Tool’s Angular/RxJS UI through 2024: overnight time-slot configuration, edge-case flows, and data tables with search, filtering, and validation.',
      'Engineered Chronos AI features in React/Next.js: AI-session workflows, iframe embedding, token handling, and SSO routing logic.',
      'Write unit tests (Vitest, Jest, React Testing Library) alongside features and fixes, and onboarded and mentored an intern on the Web Scheduling team.',
    ],
    tech: ['Flutter', 'Dart', 'Angular', 'RxJS', 'React', 'Next.js', 'TypeScript', 'AEM', 'Adobe Analytics', 'Vitest', 'Jest'],
  },
  {
    title: 'Digital Development Engineer I',
    company: 'CVS Health',
    period: 'Jun 2023 – Jun 2024',
    years: '2023 — 24',
    location: 'Remote',
    summary: 'Joined CVS Health Digital in June 2023.',
    bullets: [
      'Led WCAG 2.1 remediation across CVS.com product detail pages (ARIA roles, semantic HTML, keyboard navigation, color contrast) as the squad’s designated accessibility reviewer, and wrote review criteria the team adopted.',
      'Joined the Appointment Management Tool in January 2024, building core Angular/RxJS UI CVS pharmacies use to manage vaccine scheduling, closures, and time slots across 9,000+ locations.',
    ],
    tech: ['React', 'Next.js', 'Angular', 'RxJS', 'TypeScript', 'WCAG 2.1', 'ARIA'],
  },
  {
    title: 'Associate Systems Engineer (co-op)',
    company: 'Insight Enterprises',
    period: 'May 2022 – Dec 2022',
    years: '2022',
    location: 'Remote',
    summary: 'Fortune 500 IT solutions company.',
    bullets: [
      'Built a client portal integrating external ITSM platforms with internal systems using React and REST APIs, with reusable UI components.',
      'Developed device-management automation tooling across Jamf, Workspace ONE, and Microsoft Intune, and wrote onboarding documentation.',
    ],
    tech: ['React', 'REST APIs', 'Jamf', 'Workspace ONE', 'Intune'],
  },
];

const ExperienceSection: React.FC = () => {
  const isEurope = useIsEurope();
  return (
  <section id="experience" className="py-20 sm:py-28 bg-white border-y border-line scroll-mt-16">
    <div className="page">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <div>
          <p className="kicker-accent mb-4">Experience</p>
          <h2 className="section-title">Where I have worked</h2>
        </div>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="link-u text-sm font-semibold text-ink">
          Full résumé (PDF) →
        </a>
      </div>

      <ol className="space-y-0">
        {roles.map((r) => (
          <li key={r.period} className="grid md:grid-cols-[10rem_1fr] gap-4 md:gap-10 border-t border-line py-10 first:border-t-0 first:pt-0">
            <div>
              <p className="font-display text-3xl text-ink leading-none">{r.years}</p>
              <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">{r.location}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">
                {r.title} <span className="text-ink-faint font-normal">at</span> {r.company}
              </h3>
              <p className="mt-1 text-sm text-ink-faint">{r.period} · {r.summary}</p>
              <ul className="mt-5 space-y-3">
                {r.bullets.map((b, i) => (
                  <li key={i} className="grid grid-cols-[1rem_1fr] text-[0.98rem] text-ink-soft leading-relaxed">
                    <span aria-hidden="true" className="text-accent font-mono">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                {r.tech.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 border-t border-line pt-10 grid md:grid-cols-[10rem_1fr] gap-4 md:gap-10">
        <p className="font-display text-3xl text-ink leading-none">2017 — 22</p>
        <div>
          <h3 className="text-xl font-semibold text-ink">{isEurope ? 'B.Sc.' : 'B.S.'} Graphic Information Technology, Arizona State University</h3>
          <p className="mt-1 text-sm text-ink-faint">Front-end development and UX · GPA 4.0 · Summa cum laude · Graduated December 2022</p>
          <p className="mt-4 text-[0.98rem] text-ink-soft leading-relaxed max-w-2xl">
            A degree that sits between engineering and design, which is why I care how an interface
            feels as much as how it is built.
          </p>
        </div>
      </div>
    </div>
  </section>
  );
};

export default ExperienceSection;
