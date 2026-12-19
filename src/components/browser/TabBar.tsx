import { SECTIONS, type SectionId } from '../../data/sections';

type Props = { current: SectionId; onNavigate: (id: SectionId) => void };

export default function TabBar({ current, onNavigate }: Props) {
  return (
    <div className="tabbar">
      <div className="window-dots" aria-hidden="true">
        <span className="dot dot-cherry" />
        <span className="dot dot-cream" />
        <span className="dot dot-sky" />
      </div>
      <nav className="tabs" role="tablist" aria-label="Portfolio sections">
        {SECTIONS.map(({ id, title, label, icon: Icon }) => {
          const active = id === current;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              aria-controls="page-content"
              className={`tab ${active ? 'is-active' : ''}`}
              onClick={() => onNavigate(id)}
              title={title}
            >
              <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
              <span className="tab-title tab-title-long">{title}</span>
              <span className="tab-title tab-title-short">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
