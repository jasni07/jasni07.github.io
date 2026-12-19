type Props = { eyebrow: string; title: string; intro?: string };

export default function SectionHeader({ eyebrow, title, intro }: Props) {
  return (
    <header className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="section-title">{title}</h1>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}
