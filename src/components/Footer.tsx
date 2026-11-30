import React from 'react';

const Footer: React.FC = () => (
  <footer className="border-t border-line">
    <div className="page py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-ink-faint">
      <p>
        <span className="font-display text-lg text-ink">Michael Soucek</span>
        <span className="mx-2" aria-hidden="true">·</span>
        Software Engineer
      </p>
      <p>Built with React and Tailwind CSS, and checked with my own accessibility tool.</p>
    </div>
  </footer>
);

export default Footer;
