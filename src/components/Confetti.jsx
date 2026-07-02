import { useMemo } from 'react';
import { motion } from 'framer-motion';
import './Confetti.css';

const COLORS = ['#D71920', '#C99A3A', '#2E7D4F', '#17130F'];

// Lightweight CSS/SVG confetti burst — no external dependency needed.
export default function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.3,
        duration: 1.4 + Math.random() * 0.8,
        rotate: Math.random() * 360,
      })),
    []
  );

  return (
    <div className="confetti">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti__piece"
          style={{ left: `${p.left}%`, background: p.color }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: 260, opacity: 0, rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}
