import type { Project } from '../data/content';

/**
 * Returns the projects that match the selected filters.
 * primary: 'featured' | 'all' | a category id like 'coursework'
 * sub:     'all' or a subcategory id like 'eecs-281'
 */
export function filterProjects(projects: Project[], primary: string, sub: string): Project[] {
  if (primary === 'featured') return projects.filter((p) => p.featured);
  if (primary === 'all') return projects;

  return projects.filter(
    (p) => p.category === primary && (sub === 'all' || p.subcategory === sub),
  );
}
