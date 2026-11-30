import React from 'react';

const groups = [
  { label: 'Every day', note: 'What I ship production code in', skills: ['TypeScript', 'Angular', 'RxJS', 'React', 'Next.js', 'Flutter', 'Dart', 'HTML', 'CSS / Sass', 'Tailwind CSS'] },
  { label: 'Accessibility', note: 'My specialty', skills: ['WCAG 2.1 / 2.2', 'ARIA patterns', 'Semantic HTML', 'Keyboard and focus management', 'Screen-reader testing', 'axe-core'] },
  { label: 'Quality', note: 'Tests alongside every change', skills: ['Vitest', 'Jest', 'React Testing Library', 'Playwright'] },
  { label: 'Platform', note: 'What the features plug into', skills: ['Adobe Experience Manager', 'Adobe Analytics', 'REST APIs', 'OAuth / SSO', 'LaunchDarkly'] },
  { label: 'Delivery', note: 'From commit to production', skills: ['Git / GitHub', 'Docker', 'CircleCI', 'Harness', 'Snyk', 'Vite'] },
  { label: 'Also', note: 'Comfortable, not my focus yet', skills: ['Node.js', 'Express', 'PostgreSQL', 'SQLite', 'Figma'] },
];

const SkillsSection: React.FC = () => (
  <section id="skills" className="py-20 sm:py-28 scroll-mt-16">
    <div className="page">
      <div className="max-w-2xl mb-12">
        <p className="kicker-accent mb-4">Skills</p>
        <h2 className="section-title">The toolkit</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
        {groups.map((g) => (
          <div key={g.label} className="border-r border-b border-line p-6 sm:p-7 bg-white/50">
            <h3 className="font-display text-[1.75rem] leading-none text-ink">{g.label}</h3>
            <p className="mt-2 text-sm text-ink-faint">{g.note}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {g.skills.map((s) => <li key={s} className="tag">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
