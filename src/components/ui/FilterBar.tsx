import type { FilterOption } from '../../data/content';

type Props = {
  label: string; // read by screen readers, e.g. "Project category"
  options: FilterOption[];
  value: string;
  onChange: (id: string) => void;
  variant?: 'primary' | 'secondary';
};

/** A row of toggle buttons. Real <button>s, so Tab + Enter/Space work. */
export default function FilterBar({ label, options, value, onChange, variant = 'primary' }: Props) {
  return (
    <div className={`filter-bar filter-bar-${variant}`} role="group" aria-label={label}>
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            className={`filter-btn ${active ? 'is-active' : ''}`}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
