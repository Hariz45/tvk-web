import { motion } from 'framer-motion';
import './Cards.css';

// Shared card used by About (ideology) and Principles pages.
export function IconCard({ icon: Icon, title, desc, index = 0 }) {
  return (
    <motion.div
      className="icon-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.06, duration: 0.4 }}
      whileHover={{ y: -6 }}
    >
      <div className="icon-card__accent" />
      <div className="icon-card__icon"><Icon /></div>
      <h4>{title}</h4>
      <p>{desc}</p>
    </motion.div>
  );
}
