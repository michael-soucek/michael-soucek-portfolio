export type Project = {
  id: string;
  title: string;
  group: string;
  status: 'Ongoing' | 'Completed';
  role: string;
  timeline: string;
  description: string;
  highlights: string[];
  challenges: string[];
  impact: string;
  tech: string;
  link?: string;
};

export type PersonalProject = {
  id: string;
  title: string;
  description: string;
  reason: string;
  tech: string;
  github?: string;
  demo?: string;
};

export type PlatformRow = {
  area: string;
  tools: string;
  impact: string;
};

export const projects: Project[] = [
  {
    id: 'health-records',
    title: 'CVS Health app | Health Records',
    group: 'CVS Health',
    status: 'Ongoing',
    role: 'Software Development Engineer',
    timeline: 'Sep 2026 – Present',
    description:
      'The Health Records experience inside the CVS Health app (Health 100), built in Flutter and Dart for both app and web.',
    highlights: [
      'Developing new Flutter/Dart features, including shared widgets used across the app and web experiences',
      'Fixing accessibility defects in Flutter, carrying WCAG practice over from Angular and React work',
      'Implementing missing Adobe Analytics tagging across multiple Health Records pages with the project’s tagging contact',
    ],
    challenges: [
      'Learning a new framework and codebase while delivering work from the first weeks',
      'Making accessible behavior consistent in UI shared between app and web',
      'Adding analytics coverage to pages that shipped without it',
    ],
    impact:
      'Moved from learning Flutter to shipping features within two months of joining the team.',
    tech: 'Flutter, Dart, Adobe Analytics, WCAG 2.1',
  },
  {
    id: 'cvs-scheduling',
    title: 'CVS.com | Customer-Facing Scheduling',
    group: 'CVS Health',
    status: 'Completed',
    role: 'Software Development Engineer',
    timeline: 'Nov 2025 – Sep 2026',
    description:
      'Customer-facing appointment scheduling on CVS.com, used by millions of customers to book pharmacy services.',
    highlights: [
      'Built pages and business logic for new GLP-1 scheduling flows',
      'Integrated Adobe Experience Manager (AEM) content fragments into Angular-rendered scheduling pages',
      'Fixed functional and accessibility defects: keyboard navigation, focus management, and component behavior',
      'Learned and implemented Adobe Analytics tagging for scheduling pages and workflows',
      'Onboarded and mentored an intern on the codebase and development process',
    ],
    challenges: [
      'Understanding business rules across long, multi-step flows before changing them',
      'Keeping focus and keyboard behavior right as steps appear and disappear',
      'Coordinating changes with product, UX, QA, and backend teams',
    ],
    impact:
      'New GLP-1 scheduling flows shipped on CVS.com, alongside a more accessible booking experience.',
    tech: 'Angular, TypeScript, AEM, Adobe Analytics, REST APIs',
  },
  {
    id: 'health-hub',
    title: 'Health Hub | Service Creation Platform',
    group: 'CVS Health',
    status: 'Completed',
    role: 'Software Development Engineer',
    timeline: 'Aug 2025 – Nov 2025',
    description:
      'React-based internal platform for creating and managing healthcare services across CVS locations.',
    highlights: [
      'Built new-service creation workflows in React with conditional form logic',
      'Worked test-first with Vitest, with high coverage on critical workflows',
      'Built reusable UI components for service configuration flows',
      'Wired backend API data into a dynamic service-management UI',
    ],
    challenges: [
      'Designing a test-first front end with Vitest',
      'Keeping coverage high without slowing delivery',
      'Building flexible, API-driven UI for complex configuration workflows',
    ],
    impact:
      'An internal platform for creating healthcare services, built test-first.',
    tech: 'React, TypeScript, Vitest, REST APIs, Tailwind CSS',
  },
  {
    id: 'iqe',
    title: 'Intelligent Questionnaire Engine (IQE)',
    group: 'CVS Health',
    status: 'Completed',
    role: 'Software Development Engineer',
    timeline: 'Summer – Fall 2025',
    description:
      'React/Next.js tool for conditional, multi-step healthcare questionnaires, where new questionnaire types need no code changes.',
    highlights: [
      'Built conditional branching driven by declarative rule configuration',
      'Managed dynamic form state in React across multi-step flows',
      'Built a decoupled question schema so new questionnaire types need no per-workflow code',
      'Built reusable, API-driven multi-step form components',
    ],
    challenges: [
      'Managing conditional rendering and dynamic questionnaire state',
      'Designing a schema-driven architecture that scales without code changes',
      'Keeping complex multi-step logic readable and maintainable',
    ],
    impact:
      'Data-driven intake workflows across CVS.com: new questionnaire types are added through configuration.',
    tech: 'React, Next.js, TypeScript, REST APIs',
  },
  {
    id: 'amt',
    title: 'Pharmacy Appointment Scheduler',
    group: 'CVS Health',
    status: 'Completed',
    role: 'Software Development Engineer',
    timeline: 'Jan 2024 – Dec 2024',
    description:
      'Internal Angular tool CVS pharmacies use to manage vaccine scheduling, closures, and appointment time slots across 9,000+ locations.',
    highlights: [
      'Built overnight time-slot configuration UI',
      'Built edge-case modal flows and high-volume state management in Angular and RxJS',
      'Built data tables with search, filtering, pagination, and validation',
      'Delivered production features with backend and design teams',
    ],
    challenges: [
      'Handling complex API-driven state across a large Angular application',
      'Building reliable overnight and time-slot logic with edge-case coverage',
      'Keeping component structure clean in an enterprise codebase',
    ],
    impact:
      'Used by 9,000+ CVS pharmacy locations for real scheduling operations.',
    tech: 'Angular, TypeScript, RxJS, REST APIs, Tailwind CSS',
  },
  {
    id: 'cvs-pdp',
    title: 'CVS.com | Product Page Accessibility',
    group: 'CVS Health',
    status: 'Completed',
    role: 'Digital Development Engineer I (designated a11y reviewer)',
    timeline: 'Jun 2023 – Jan 2024',
    description:
      'WCAG 2.1 accessibility remediation across CVS.com product detail pages, and the review standard the team kept using.',
    highlights: [
      'Audited and fixed ARIA roles, semantic HTML, keyboard navigation, and color contrast',
      'Served as the squad’s designated accessibility reviewer',
      'Wrote review criteria the team adopted as its ongoing standard',
    ],
    challenges: [
      'Browser differences in focus and screen-reader behavior',
      'Retrofitting accessibility into a large existing codebase',
      'Making review criteria the whole team could follow',
    ],
    impact:
      'More accessible high-traffic CVS.com pages, and a review standard that outlasted the project.',
    tech: 'React, Next.js, TypeScript, WCAG 2.1, ARIA',
  },
];

// ── Personal Projects ──────────────────────────────────────────────────────────
// TODO: Add your personal projects below. Each entry needs:
//   - title: project name
//   - description: one sentence — what it does
//   - reason: one sentence — why you built it
//   - tech: comma-separated stack tags
//   - github: link to the repo (optional)
//   - demo: live demo URL (optional)
export const personalProjects: PersonalProject[] = [
  {
    id: 'personal-placeholder-1',
    title: 'Personal Project — Coming Soon',
    description: 'TODO: Add a one-sentence description of what this project does.',
    reason: 'TODO: Add a one-sentence explanation of why you built it.',
    tech: 'React, TypeScript',
    github: 'https://github.com/michael-soucek',
  },
  {
    id: 'personal-placeholder-2',
    title: 'Personal Project — Coming Soon',
    description: 'TODO: Add a one-sentence description of what this project does.',
    reason: 'TODO: Add a one-sentence explanation of why you built it.',
    tech: 'Next.js, TypeScript',
    github: 'https://github.com/michael-soucek',
  },
];

export const platformRows: PlatformRow[] = [
  {
    area: 'Security',
    tools: 'Snyk, GitLeaks',
    impact: 'Remediating vulnerabilities and managing secret rotation at enterprise scale.',
  },
  {
    area: 'Testing',
    tools: 'Jest, Vitest',
    impact: 'Maintaining high coverage and debugging complex coverage report discrepancies.',
  },
  {
    area: 'DevOps',
    tools: 'Docker, Harness, CircleCI',
    impact: 'Ensuring production-ready deployments across stage and prod environments.',
  },
];
