import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/content';
import Tag from './Tag';

type Props = { project: Project; compact?: boolean };

export default function ProjectCard({ project, compact = false }: Props) {
  const { title, org, date, summary, points, tags, link } = project;
  return (
    <article className={`card project-card ${compact ? 'is-compact' : ''}`}>
      <div className="project-meta">
        <span>{org}</span>
        <span className="mono">{date}</span>
      </div>
      <h3 className="project-title">
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer">
            {title} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="project-summary">{summary}</p>
      {!compact && (
        <ul className="bullet-list">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      <div className="tag-row">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}
