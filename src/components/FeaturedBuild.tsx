import React from 'react';

const parts = [
  { k: 'Scanner', v: 'Loads each page in a real browser (Playwright) and runs axe-core, then maps every finding to its WCAG success criterion and level.' },
  { k: 'Reports', v: 'Shows where each problem is and how to fix it, with a documented score. It never claims a page “conforms”, because automated tools can’t prove that.' },
  { k: 'PDF check', v: 'Checks PDFs entirely in the browser with pdf.js, so documents are never uploaded.' },
  { k: 'Site scans', v: 'Samples up to 10 pages per site using robots.txt and the sitemap, through a fair job queue with crash recovery.' },
  { k: 'Security', v: 'Blocks server-side request forgery on every request, rate-limits scans, and runs behind an egress firewall in Docker.' },
  { k: 'Beyond automation', v: 'A manual checklist for all WCAG success criteria, fix guides for 72 rules, and a Chrome extension that scans the page you are on.' },
];

const FeaturedBuild: React.FC = () => (
  <section id="build" className="py-20 sm:py-28 bg-ink text-white scroll-mt-16">
    <div className="page">
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#9db4f5] mb-4">Built on my own time</p>
          <h2 className="font-display text-[2.6rem] sm:text-6xl leading-[1.02]">
            checkaccessibility<span className="italic text-[#9db4f5]">.org</span>
          </h2>
          <p className="mt-6 text-lg text-white/75 leading-relaxed">
            A free accessibility checker for websites and PDFs. I designed and built all of it, from the
            scanning server and job queue to the reports, the PDF checker, and the browser extension.
          </p>
          <p className="mt-4 text-lg text-white/75 leading-relaxed">
            The goal: be honest about what automated testing can and can’t catch, and be specific about
            how to fix every issue it finds.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://checkaccessibility.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-ink hover:bg-[#e9eefb] text-sm font-semibold px-5 py-3 rounded-[4px] transition-colors"
            >
              Try it on any site
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </a>
          </div>
          <ul aria-label="Technologies" className="mt-8 flex flex-wrap gap-1.5">
            {['Next.js', 'TypeScript', 'Playwright', 'axe-core', 'pdf.js', 'SQLite', 'Docker', 'Caddy', 'Chrome extension'].map((t) => (
              <li key={t} className="font-mono text-[0.72rem] text-white/80 border border-white/20 px-2 py-[3px] rounded-[3px]">{t}</li>
            ))}
          </ul>
        </div>

        <dl className="grid sm:grid-cols-2 gap-px bg-white/15 border border-white/15 rounded-[6px] overflow-hidden self-start">
          {parts.map((p) => (
            <div key={p.k} className="bg-ink p-6">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#9db4f5]">{p.k}</dt>
              <dd className="mt-2 text-[0.95rem] text-white/80 leading-relaxed">{p.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default FeaturedBuild;
