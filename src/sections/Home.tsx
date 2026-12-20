import { ArrowRight, Brain, ChartBar, FileText, MapPin, Microscope, Sparkles, User } from 'lucide-react';
import { interests, profile, projects } from '../data/content';
import type { SectionId } from '../data/sections';
import ProjectCard from '../components/ui/ProjectCard';

const interestIcons = [Microscope, Brain, ChartBar];

export default function Home({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 className="hero-name">
            Hi, I&rsquo;m <span className="hero-highlight">Jasmine Ni</span>!
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-location">
            <MapPin size={15} aria-hidden="true" /> {profile.location}
          </p>
          <div className="button-row">
            <button className="btn btn-primary" onClick={() => onNavigate('projects')}>
              View projects <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a className="btn btn-secondary" href={profile.resume} target="_blank" rel="noopener noreferrer">
              <FileText size={16} aria-hidden="true" /> Résumé
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          {profile.portrait ? (
            <img className="portrait" src={profile.portrait} alt="Portrait of Jasmine Ni" />
          ) : (
            <div className="portrait portrait-placeholder" role="img" aria-label="Portrait placeholder">
              <User size={56} strokeWidth={1.5} aria-hidden="true" />
              <span className="mono">portrait.jpg</span>
            </div>
          )}
          <span className="portrait-sparkle" aria-hidden="true">
            <Sparkles size={18} />
          </span>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Featured projects</h2>
          <button className="text-link" onClick={() => onNavigate('projects')}>
            See all <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="grid-3">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} compact />
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>What I&rsquo;m interested in</h2>
        </div>
        <div className="grid-3">
          {interests.map((it, i) => {
            const Icon = interestIcons[i % interestIcons.length];
            return (
              <div key={it.title} className="card interest-card">
                <span className="interest-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
