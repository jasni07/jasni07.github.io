import { projects } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectCard from '../components/ui/ProjectCard';

export default function Projects() {
  return (
    <>
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        intro="Across my academic and professional journey, here's what I've been working on."
      />
      <div className="grid-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </>
  );
}
