import {
  Brush, Camera, Coffee, Gem, Heart, Palette, Plane, Shirt, Sparkles, Ticket, Users, type LucideIcon,
} from 'lucide-react';
import { life } from '../data/content';
import SectionHeader from '../components/ui/SectionHeader';
import Slideshow from '../components/ui/Slideshow';

// Icons a favorite can use when it has no photo. Add more from lucide.dev if you like.
const ICONS: Record<string, LucideIcon> = {
  coffee: Coffee,
  ticket: Ticket,
  shirt: Shirt,
  sparkles: Sparkles,
  palette: Palette,
  gem: Gem,
  brush: Brush,
  heart: Heart,
};

export default function Life() {
  return (
    <>
      <SectionHeader eyebrow="Off-Duty" title="Beyond tech" intro={life.intro} />

      {/* Community: the people first, then the group they come from */}
      <section>
        <h2 className="card-heading">
          <Users size={18} aria-hidden="true" className="cherry" /> My people
        </h2>
        <Slideshow slides={life.friends} label="Photos with friends" />
        {life.community.map((c) => (
          <article key={c.name} className="card community-card">
            <div className="community-head">
              <h3>{c.name}</h3>
              {c.detail && <span className="mono community-detail">{c.detail}</span>}
            </div>
            <div className="tag-row">
              {c.roles.map((r) => (
                <span key={r} className="pill">{r}</span>
              ))}
            </div>
            <ul className="bullet-list">
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Favorites: a photo if you have one, otherwise a soft colored icon */}
      {life.favorites.length > 0 && (
        <section className="block">
          <h2 className="card-heading">
            <Camera size={18} aria-hidden="true" className="cherry" /> Things I love
          </h2>
          <div className="fav-grid">
            {life.favorites.map((f, i) => {
              const Icon = ICONS[f.icon] ?? Heart;
              return (
                <article key={f.title} className="card fav-card">
                  {f.photo ? (
                    <img className="fav-art" src={f.photo} alt={f.title} loading="lazy" />
                  ) : (
                    <div className={`fav-art fav-tint-${i % 4}`} aria-hidden="true">
                      <Icon size={34} strokeWidth={1.6} />
                    </div>
                  )}
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {life.travels.length > 0 && (
        <section className="block">
          <h2 className="card-heading">
            <Plane size={18} aria-hidden="true" className="cherry" /> Travels
          </h2>
          <Slideshow slides={life.travels} label="Travel photos" autoPlay interval={4500} compact />
        </section>
      )}

      {life.facts.length > 0 && (
        <section className="block">
          <h2 className="card-heading">
            <Sparkles size={18} aria-hidden="true" className="cherry" /> Fun facts
          </h2>
          <ul className="card bullet-list fact-list">
            {life.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="life-signoff">
        <Heart size={15} aria-hidden="true" className="cherry" /> Thanks for getting to know me
      </p>
    </>
  );
}
