import { experience, skills } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';
import Timeline from '../components/ui/Timeline';
import Tag from '../components/ui/Tag';

export default function Experience() {
  return (
    <>
      <SectionHeader
        eyebrow="Experience"
        title="Roles I've taken on"
        intro="A look at the teams I've been part of, the roles I've taken on, and the experiences that have shaped my growth."
      />
      <div className="split">
        <Timeline items={experience} />
        <aside className="card skills-card">
          <h2>Skills</h2>
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="skill-group">
              <h3>{group}</h3>
              <div className="tag-row">
                {list.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
