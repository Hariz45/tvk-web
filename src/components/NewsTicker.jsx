import { newsItems } from '../data/content';
import './NewsTicker.css';

// Continuous horizontal scroll of headlines — duplicated once for a seamless loop.
export default function NewsTicker() {
  const items = [...newsItems, ...newsItems];
  return (
    <div className="ticker">
      <span className="ticker__label">Latest</span>
      <div className="ticker__track">
        <div className="ticker__content">
          {items.map((n, i) => (
            <span className="ticker__item" key={`${n.id}-${i}`}>{n.title}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
