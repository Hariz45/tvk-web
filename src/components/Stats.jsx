import useCountUp from '../hooks/useCountUp';
import './Stats.css';

const STATS = [
  { label: 'People Served', end: 128400, suffix: '+' },
  { label: 'Complaints Submitted', end: 42650, suffix: '+' },
  { label: 'Villages Covered', end: 3120, suffix: '+' },
  { label: 'Women Benefited', end: 58900, suffix: '+' },
];

function StatCard({ label, end, suffix }) {
  const [ref, value] = useCountUp(end);
  return (
    <div className="stat-card" ref={ref}>
      <span className="stat-card__value">{value.toLocaleString()}{suffix}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <div className="stats-grid">
      {STATS.map((s) => <StatCard key={s.label} {...s} />)}
    </div>
  );
}
