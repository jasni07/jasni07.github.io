import { ArrowUpRight, FileText, Heart, Mail } from 'lucide-react';
import { hobbies, profile } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';
import { GithubIcon, LinkedinIcon } from '../components/icons/BrandIcons';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={20} aria-hidden="true" /> },
  { label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin, icon: <LinkedinIcon size={20} /> },
  { label: 'GitHub', value: 'github.com/jasni07', href: profile.github, icon: <GithubIcon size={20} /> },
  { label: 'Résumé', value: 'Download PDF', href: profile.resume, icon: <FileText size={20} aria-hidden="true" /> },
];

export default function Contact() {
  return (
    <>
      <SectionHeader
        eyebrow="Contact"
        title="Let's connect"
        intro="Have something in mind? I'm always excited to meet new people, explore opportunities, and build something meaningful."
      />
      <div className="grid-2">
        {links.map((l) => (
          <a
            key={l.label}
            className="card contact-card"
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            <span className="contact-icon">{l.icon}</span>
            <span className="contact-text">
              <span className="contact-label">{l.label}</span>
              <span className="contact-value">{l.value}</span>
            </span>
            <ArrowUpRight size={18} className="contact-arrow" aria-hidden="true" />
          </a>
        ))}
      </div>
      <section className="card offduty">
        <h2 className="card-heading">
          <Heart size={18} aria-hidden="true" className="cherry" /> Off duty
        </h2>
        <div className="tag-row">
          {hobbies.map((h) => (
            <span key={h} className="tag tag-soft">
              {h}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
