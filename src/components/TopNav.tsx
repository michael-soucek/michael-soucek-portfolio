import React, { useEffect, useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Build', href: '#build' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const TopNav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="page h-16 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 text-ink">
          <span className="font-display text-2xl leading-none">Michael Soucek</span>
          <span className="hidden sm:inline font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-faint">Software Engineer</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-ink-soft hover:text-ink transition-colors">
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-4">
            Résumé
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setMenuOpen((m) => !m)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="md:hidden border-t border-line bg-paper">
          <ul className="page py-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base text-ink border-b border-line last:border-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default TopNav;
