import { useState } from 'react';
import { motion } from 'framer-motion';
import { galleryItems } from '../data/content';
import './Gallery.css';

const TAGS = ['All', ...new Set(galleryItems.map((g) => g.tag))];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const items = filter === 'All' ? galleryItems : galleryItems.filter((g) => g.tag === filter);

  return (
    <section className="section container">
      <span className="eyebrow">Gallery</span>
      <h1 className="section-title">Moments from the movement</h1>
      <p className="section-sub">Political events, public meetings and community programmes across Tamil Nadu.</p>

      <div className="gallery__filters">
        {TAGS.map((t) => (
          <button key={t} className={`gallery__filter ${filter === t ? 'gallery__filter--active' : ''}`} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="gallery__grid">
        {items.map((g, i) => (
          <motion.div
            key={g.id}
            className="gallery__item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 4) * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <div className="gallery__item-media">
              <span>{g.title.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
            </div>
            <div className="gallery__item-body">
              <span className="gallery__item-tag">{g.tag}</span>
              <h4>{g.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
