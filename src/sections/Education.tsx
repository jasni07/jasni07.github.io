import { GraduationCap, Users } from 'lucide-react';
import { education } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';

export default function Education() {
  return (
    <>
      <SectionHeader eyebrow="Education" title="Go Blue" />
      <article className="card school-card">
        <span className="school-icon">
          <GraduationCap size={26} aria-hidden="true" />
        </span>
        <div>
          <h2>{education.school}</h2>
          <p className="school-degree">{education.degree}</p>
        </div>
        <span className="mono school-date">{education.date}</span>
      </article>

      <div className="grid-2 education-grid">
        <section className="card">
          <h2 className="card-heading">Relevant coursework</h2>
          <ul className="course-list">
            {education.coursework.map((c) => (
              <li key={c.code}>
                <span className="mono course-code">{c.code}</span>
                <span className="course-name">{c.name}</span>
                {c.current && <span className="pill">Winter 2027</span>}
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2 className="card-heading">
            <Users size={18} aria-hidden="true" /> Organizations
          </h2>
          <ul className="bullet-list">
            {education.organizations.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
