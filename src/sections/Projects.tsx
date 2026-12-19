import { projects } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';

export default function Projects() {
  return (
    <>
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        intro="Research, client work and coursework across computer vision, machine learning and data engineering."
      />
      <div className="grid-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </>
  );
}
