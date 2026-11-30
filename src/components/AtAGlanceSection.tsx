import React from 'react';
import { useIsEurope, WORK_AUTH } from '../utils/useRegion';

const thread = [
  {
    when: '2023',
    where: 'CVS.com product pages',
    what: 'Fixed WCAG 2.1 issues across product detail pages, served as the squad’s accessibility reviewer, and wrote the review criteria the team adopted.',
  },
  {
    when: '2026',
    where: 'CVS.com scheduling',
    what: 'Resolved dozens of accessibility defects in the booking flows: keyboard navigation, focus management, and component behavior.',
  },
  {
    when: '2026',
    where: 'CVS Health app, in Flutter',
    what: 'Took the same practice into a new framework: accessibility fixes were among my first contributions to Health Records.',
  },
  {
    when: 'Own time',
    where: 'checkaccessibility.org',
    what: 'Built a free WCAG checker for websites and PDFs on my own time, from the scanning server to a browser extension.',
  },
];

const AtAGlanceSection: React.FC = () => {
  const isEurope = useIsEurope();

  return (
    <section id="about" className="py-20 sm:py-28 scroll-mt-16">
      <div className="page grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-20">
        <div>
          <p className="kicker-accent mb-4">About</p>
          <h2 className="section-title">
            The thread through my work: <span className="italic text-accent">accessibility.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-soft leading-relaxed">
            On every team I have joined, accessibility has become part of my job: keyboard navigation,
            focus, screen readers, semantic markup. In healthcare that is not polish. It decides whether
            someone can book a vaccine or read their own records.
          </p>
          <p className="mt-4 text-lg text-ink-soft leading-relaxed">
            I also pick up new stacks fast. I went from Angular and React to shipping Flutter features
            in two months.
          </p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
            <div>
              <dt className="kicker">Work authorization</dt>
              <dd className="mt-2 text-[0.95rem] text-ink leading-snug">{isEurope ? WORK_AUTH.eu : WORK_AUTH.us}</dd>
            </div>
            <div>
              <dt className="kicker">Languages</dt>
              <dd className="mt-2 text-[0.95rem] text-ink leading-snug">English (native), Hungarian and German (conversational)</dd>
            </div>
            <div>
              <dt className="kicker">Domain</dt>
              <dd className="mt-2 text-[0.95rem] text-ink leading-snug">Healthcare: customer-facing apps and internal pharmacy tools</dd>
            </div>
            <div>
              <dt className="kicker">Works with</dt>
              <dd className="mt-2 text-[0.95rem] text-ink leading-snug">Product, UX, backend, QA, accessibility and analytics teams</dd>
            </div>
          </dl>
        </div>

        <ol className="relative border-l border-line ml-2 lg:mt-14">
          {thread.map((t, i) => (
            <li key={i} className="relative pl-8 pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-1.5 w-[13px] h-[13px] rounded-full border-2 ${
                  i === thread.length - 1 ? 'bg-accent border-accent' : 'bg-paper border-accent'
                }`}
              />
              <p className="kicker">{t.when}</p>
              <h3 className="mt-1.5 font-display text-[1.9rem] leading-tight text-ink">{t.where}</h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{t.what}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AtAGlanceSection;
