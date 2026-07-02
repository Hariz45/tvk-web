import { motion } from 'framer-motion';
import { newsItems } from '../data/content';
import './News.css';

export default function News() {
  return (
    <section className="section container">
      <span className="eyebrow">News & Announcements</span>
      <h1 className="section-title">Latest from TVK</h1>
      <p className="section-sub">Announcements, events and upcoming meetings from across the movement.</p>

      <div className="news__grid">
        {newsItems.map((n, i) => (
          <motion.article
            key={n.id}
            className="news__card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.08 }}
          >
            <span className={`news__tag news__tag--${n.category}`}>{n.category}</span>
            <h3>{n.title}</h3>
            <span className="news__date">{new Date(n.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
