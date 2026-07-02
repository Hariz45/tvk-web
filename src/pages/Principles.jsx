import { principles } from '../data/content';
import { IconCard } from '../components/Cards';

export default function Principles() {
  return (
    <section className="section container">
      <span className="eyebrow">Party Principles</span>
      <h1 className="section-title">Eleven commitments to Tamil Nadu</h1>
      <p className="section-sub">Each principle translates directly into the priorities volunteers and representatives work on every day.</p>
      <div className="grid-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {principles.map((item, i) => (
          <IconCard key={item.title} {...item} index={i} />
        ))}
      </div>
    </section>
  );
}
