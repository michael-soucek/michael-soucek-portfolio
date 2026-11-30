import React from 'react';
import { useIsEurope } from '../utils/useRegion';

const stats = [
  { n: '9,000+', label: 'CVS pharmacies use a scheduling tool I built UI for' },
  { n: 'Millions', label: 'of CVS.com customers book care through flows I work on' },
  { n: '3', label: 'UI frameworks shipped to production: Angular, React, Flutter' },
  { n: '4.0', label: 'GPA, summa cum laude, Arizona State University' },
];

const HeroSection: React.FC = () => {
  const isEurope = useIsEurope();

  const spec: Array<[string, React.ReactNode]> = [
    ['Now', <>Health Records in the CVS Health app <span className="text-ink-faint">· Flutter/Dart</span></>],
    ['Before', <>CVS.com scheduling <span className="text-ink-faint">· Angular, React/Next.js</span></>],
    ['Specialty', 'Accessibility (WCAG 2.1), analytics tagging, tested UI'],
    ['Authorized', isEurope ? 'EU citizen · no sponsorship needed' : 'US citizen · no sponsorship needed'],
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none" />

      <div className="page relative pt-14 sm:pt-24 pb-14 sm:pb-20 grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 lg:items-center">
        <div>
          <p className="kicker-accent mb-6">Software Engineer · CVS Health</p>
          <h1 className="font-display text-[4.2rem] sm:text-[7rem] leading-[0.9] tracking-[-0.02em] text-ink">
            Michael<br />
            <span className="italic text-accent">Soucek</span>
          </h1>
          <p className="mt-8 text-[1.35rem] sm:text-[1.6rem] leading-snug text-ink max-w-xl">
            I build the screens people use to book care at CVS, and I make sure{' '}
            <em className="font-display text-[1.15em] not-italic underline decoration-accent decoration-2 underline-offset-[6px]">everyone</em>{' '}
            can use them.
          </p>
          <p className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed max-w-xl">
            Front-end engineer at CVS Health for 3+ years, across Angular, React and, since September 2026,
            Flutter. Accessibility is my specialty: I have fixed it, reviewed it, and built a tool to check it.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="mailto:michaelsoucek73@gmail.com" className="btn-primary">
              Email me
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Résumé (PDF)
            </a>
            <a href="https://www.linkedin.com/in/michael-soucek/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              LinkedIn
            </a>
            <a href="https://github.com/michael-soucek" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              GitHub
            </a>
          </div>
        </div>

        {/* Spec sheet */}
        <aside aria-label="Profile summary" className="bg-white border border-line rounded-[6px] shadow-[0_1px_0_rgba(21,23,28,0.04),0_18px_40px_-24px_rgba(21,23,28,0.25)]">
          <div className="flex items-center justify-between px-5 py-3 border-b border-line">
            <span className="kicker">Profile</span>
            <span className="font-mono text-[0.7rem] text-ink-faint">Updated Nov 2026</span>
          </div>
          <dl className="divide-y divide-line">
            {spec.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3.5">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint pt-[3px]">{k}</dt>
                <dd className="text-[0.95rem] text-ink leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* Proof strip */}
      <div className="border-y border-line bg-white/70 relative">
        <ul className="page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li
              key={s.n}
              className={`py-7 sm:py-9 pr-4 ${i % 2 === 1 ? 'pl-4 sm:pl-6 border-l border-line' : ''} ${i >= 2 ? 'border-t lg:border-t-0 border-line' : ''} ${i === 2 ? 'lg:pl-6 lg:border-l' : ''}`}
            >
              <p className="font-display text-5xl sm:text-6xl leading-none text-ink">{s.n}</p>
              <p className="mt-3 text-sm text-ink-soft leading-snug max-w-[15rem]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroSection;
