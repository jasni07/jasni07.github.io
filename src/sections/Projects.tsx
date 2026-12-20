import { useState } from 'react';
import { SearchX } from 'lucide-react';
import { projectFilters, projects } from '../data/content';
import { filterProjects } from '../lib/filterProjects';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';
import FilterBar from '../components/ui/FilterBar';

export default function Projects() {
  const [primary, setPrimary] = useState('featured');
  const [sub, setSub] = useState('all');

  const activeCategory = projectFilters.find((f) => f.id === primary);
  const subOptions = activeCategory?.subfilters
    ? [{ id: 'all', label: 'All' }, ...activeCategory.subfilters]
    : null;

  const visible = filterProjects(projects, primary, sub);

  const choosePrimary = (id: string) => {
    setPrimary(id);
    setSub('all'); // switching categories resets the second row
  };

  return (
    <>
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        intro="Across my academic and professional journey, here's what I've been working on."
      />

      <div className="filters">
        <FilterBar label="Project category" options={projectFilters} value={primary} onChange={choosePrimary} />
        {subOptions && (
          <FilterBar
            label={`${activeCategory?.label} filter`}
            options={subOptions}
            value={sub}
            onChange={setSub}
            variant="secondary"
          />
        )}
        <p className="filter-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="grid-2">
          {visible.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      ) : (
        <div className="card empty-state">
          <SearchX size={28} aria-hidden="true" />
          <p className="empty-title">Nothing here yet</p>
          <p>Projects in this category are on the way. Try another filter.</p>
        </div>
      )}
    </>
  );
}
