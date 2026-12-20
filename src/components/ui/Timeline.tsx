import type { Experience } from '../../data/content';

export default function Timeline({ items }: { items: Experience[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li
          key={item.role + item.org}
          className={`timeline-item ${item.upcoming ? 'is-upcoming' : ''} ${item.current ? 'is-current' : ''}`}
        >
          <span className="timeline-dot" aria-hidden="true" />
          <div className="card timeline-card">
            <div className="timeline-head">
              <h3>{item.role}</h3>
              <span className="mono timeline-date">
                {item.upcoming && <span className="pill">Upcoming</span>}
                {item.current && <span className="pill pill-green">Current</span>}
                {item.date}
              </span>
            </div>
            <p className="timeline-org">{item.org}</p>
            <ul className="bullet-list">
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
