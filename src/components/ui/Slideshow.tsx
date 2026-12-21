import { useEffect, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export type Slide = {
  photo: string; // e.g. './friends-1.jpg' in /public
  title: string; // main caption
  caption?: string; // optional second line
  meta?: string; // small label in the corner, e.g. a date
};

type Props = {
  slides: Slide[];
  label: string; // read by screen readers, e.g. "Photos with friends"
  autoPlay?: boolean;
  interval?: number; // milliseconds between slides
  compact?: boolean; // a shorter slideshow
};

// True when the visitor has asked their device for less motion.
function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export default function Slideshow({ slides, label, autoPlay = false, interval = 5000, compact = false }: Props) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [stopped, setStopped] = useState(false); // the pause button
  const reducedMotion = usePrefersReducedMotion();

  const count = slides.length;
  const go = (n: number) => setIndex((n + count) % count); // wraps around
  const playing = autoPlay && !stopped && !hovering && !reducedMotion && count > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [playing, interval, count]);

  if (count === 0) return null;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(index - 1);
    if (e.key === 'ArrowRight') go(index + 1);
  };

  return (
    <div
      className={`slideshow ${compact ? 'slideshow-compact' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="slides" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((s, i) => (
          <figure
            key={s.photo + i}
            className={`slide ${i === index ? 'is-active' : ''}`}
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <img src={s.photo} alt={s.title} loading={i === 0 ? 'eager' : 'lazy'} />
            <figcaption className="slide-caption">
              <span className="slide-title">{s.title}</span>
              {s.caption && <span className="slide-text">{s.caption}</span>}
            </figcaption>
            {s.meta && <span className="slide-meta mono">{s.meta}</span>}
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="slide-controls">
          <button type="button" className="slide-btn" onClick={() => go(index - 1)} aria-label="Previous photo">
            <ChevronLeft size={18} />
          </button>
          <div className="slide-dots">
            {slides.map((s, i) => (
              <button
                key={s.photo + i}
                type="button"
                className={`slide-dot ${i === index ? 'is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <button type="button" className="slide-btn" onClick={() => go(index + 1)} aria-label="Next photo">
            <ChevronRight size={18} />
          </button>
          {autoPlay && !reducedMotion && (
            <button
              type="button"
              className="slide-btn"
              onClick={() => setStopped((s) => !s)}
              aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
            >
              {stopped ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
