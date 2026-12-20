import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/content';
import Tag from './Tag';

type Props = { project: Project; compact?: boolean };

export default function ProjectCard({ project, compact = false }: Props) {
  const { title, org, date, summary, points, tags, links } = project;
  return (
    <article className={`card project-card ${compact ? 'is-compact' : ''}`}>
      <div className="project-meta">
        <span>{org}</span>
        <span className="mono">{date}</span>
      </div>
      <h3 className="project-title">{title}</h3>
      <p className="project-summary">{summary}</p>
      {!compact && points.length > 0 && (
        <ul className="bullet-list">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      <div className="project-footer">
        <div className="tag-row">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        {!compact && links && links.length > 0 && (
          <div className="project-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
