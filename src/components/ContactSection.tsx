import React, { useState } from 'react';
import { useIsEurope, WORK_AUTH } from '../utils/useRegion';

const ContactSection: React.FC = () => {
  const isEurope = useIsEurope();
  const [copied, setCopied] = useState(false);

  const summary =
    `Michael Soucek: Software Engineer at CVS Health (3+ years). Front-end in Angular, React/Next.js, TypeScript, and Flutter/Dart. ` +
    `Specialty: accessibility (WCAG 2.1); built checkaccessibility.org. ` +
    `${isEurope ? 'Hungarian (EU) citizen, no sponsorship needed in the EU/EEA.' : 'US citizen, no sponsorship needed.'} ` +
    `michaelsoucek73@gmail.com · michael-soucek-portfolio.vercel.app`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard blocked: the text is visible and selectable anyway */
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-paper-deep border-t border-line scroll-mt-16">
      <div className="page grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
        <div>
          <p className="kicker-accent mb-4">Contact</p>
          <h2 className="font-display text-[3.2rem] sm:text-[5.5rem] leading-[0.95] text-ink">
            Let’s <span className="italic text-accent">talk.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-lg">
            {isEurope ? WORK_AUTH.eu : WORK_AUTH.us}
          </p>
          <a
            href="mailto:michaelsoucek73@gmail.com"
            className="mt-8 inline-block font-display text-[1.7rem] sm:text-[2.3rem] text-ink link-u break-all sm:break-normal"
          >
            michaelsoucek73@gmail.com
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">Résumé (PDF)</a>
            <a href="https://www.linkedin.com/in/michael-soucek/" target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn</a>
            <a href="https://github.com/michael-soucek" target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub</a>
          </div>
        </div>

        <figure className="bg-white border border-line rounded-[6px] p-6 sm:p-7">
          <figcaption className="flex items-center justify-between gap-4">
            <span className="kicker">For your notes</span>
            <button type="button" onClick={copy} className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent hover:text-accent-deep">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </figcaption>
          <p className="mt-4 text-[1rem] text-ink leading-relaxed">{summary}</p>
          <p className="sr-only" aria-live="polite">{copied ? 'Summary copied to clipboard' : ''}</p>
        </figure>
      </div>
    </section>
  );
};

export default ContactSection;
