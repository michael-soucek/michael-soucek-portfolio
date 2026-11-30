import React from 'react';
import { Project } from '../data/projects';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const tech = project.tech ? project.tech.split(',').map((t) => t.trim()) : [];
  return (
    <article className="bg-white border border-line rounded-[6px] p-6 sm:p-8">
      <p className="kicker">{project.timeline} · {project.status === 'Ongoing' ? 'Current' : 'Shipped'}</p>
      <h3 className="mt-2 font-display text-[2.1rem] sm:text-[2.5rem] leading-[1.05] text-ink">{project.title}</h3>
      <p className="mt-3 text-[1.02rem] text-ink-soft leading-relaxed">{project.description}</p>

      <div className="mt-7 grid sm:grid-cols-2 gap-8">
        <div>
          <h4 className="kicker-accent mb-3">What I built</h4>
          <ul className="space-y-2.5">
            {project.highlights.map((h, i) => (
              <li key={i} className="grid grid-cols-[1rem_1fr] text-[0.95rem] text-ink leading-snug">
                <span aria-hidden="true" className="text-accent font-mono">—</span><span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="kicker mb-3">The hard parts</h4>
          <ul className="space-y-2.5">
            {project.challenges.map((c, i) => (
              <li key={i} className="grid grid-cols-[1rem_1fr] text-[0.95rem] text-ink-soft leading-snug">
                <span aria-hidden="true" className="text-ink-faint font-mono">—</span><span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.impact && (
        <p className="mt-8 border-l-2 border-accent pl-4 font-display text-[1.45rem] leading-snug text-ink">
          {project.impact}
        </p>
      )}

      {tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-1.5">
          {tech.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      )}
    </article>
  );
};

export default ProjectCard;
