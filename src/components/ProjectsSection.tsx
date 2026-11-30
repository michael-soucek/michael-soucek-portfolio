import React, { useRef, useState } from 'react';
import { projects, platformRows } from '../data/projects';
import ProjectCard from './ProjectCard';

const ProjectsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const move = (i: number) => {
    const next = (i + projects.length) % projects.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="projects" className="py-20 sm:py-28 scroll-mt-16">
      <div className="page">
        <div className="max-w-2xl mb-12">
          <p className="kicker-accent mb-4">Work at CVS Health</p>
          <h2 className="section-title">Six products, one company</h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            From a pharmacy tool used in 9,000+ stores to the Health Records screens in the CVS Health app.
          </p>
        </div>

        <div className="grid lg:grid-cols-[19rem_1fr] gap-6 lg:gap-10 items-start">
          <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible -mx-4 px-4 lg:mx-0 lg:px-0 pb-2 lg:pb-0">
            {projects.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={i === active}
                aria-controls="project-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); move(i + 1); }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); move(i - 1); }
                  if (e.key === 'Home') { e.preventDefault(); move(0); }
                  if (e.key === 'End') { e.preventDefault(); move(projects.length - 1); }
                }}
                className={`shrink-0 w-64 lg:w-full text-left px-4 py-3.5 rounded-[4px] border transition-colors ${
                  i === active ? 'bg-white border-ink/20 shadow-sm' : 'border-transparent hover:bg-white/70 hover:border-line'
                }`}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className={`font-semibold text-[0.95rem] ${i === active ? 'text-accent' : 'text-ink'}`}>{p.title}</span>
                </span>
                <span className="block mt-0.5 font-mono text-[0.7rem] text-ink-faint">
                  {p.timeline}{p.status === 'Ongoing' ? ' · current' : ''}
                </span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="project-panel" aria-labelledby={`tab-${projects[active].id}`}>
            <ProjectCard project={projects[active]} />
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-display text-[2rem] text-ink">Under the hood</h3>
          <p className="text-ink-soft mt-1 mb-6">The platform work that runs underneath every feature.</p>
          <div className="grid md:grid-cols-3 gap-px bg-line border border-line rounded-[6px] overflow-hidden">
            {platformRows.map((row) => (
              <div key={row.area} className="bg-white p-6">
                <p className="kicker-accent">{row.area}</p>
                <p className="mt-2 font-mono text-sm text-ink">{row.tools}</p>
                <p className="mt-3 text-[0.95rem] text-ink-soft leading-relaxed">{row.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
