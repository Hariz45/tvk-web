import { motion } from 'framer-motion';
import { ideologies } from '../data/content';
import { IconCard } from '../components/Cards';
import './About.css';

export default function About() {
  return (
    <div className="about">
      <section className="section container">
        <span className="eyebrow">About TVK</span>
        <h1 className="section-title">Tamilaga Vettri Kazhagam</h1>
        <p className="section-sub" style={{ maxWidth: 760 }}>
          Tamilaga Vettri Kazhagam (TVK) is a regional political movement founded by C. Joseph Vijay,
          built around the everyday concerns of Tamil Nadu's people rather than dynastic politics.
        </p>

        <div className="about__mvp">
          <motion.div className="about__mvp-card card-surface" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3>Mission</h3>
            <p>To build an accountable, corruption-free administration that places the welfare of ordinary Tamil families at the centre of every decision.</p>
          </motion.div>
          <motion.div className="about__mvp-card card-surface" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3>Vision</h3>
            <p>A Tamil Nadu where opportunity is not decided by background — where every village has access to the same quality of governance as the capital.</p>
          </motion.div>
          <motion.div className="about__mvp-card card-surface" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3>Purpose</h3>
            <p>To organise grassroots participation so that citizen grievances travel directly to elected representatives without delay or intermediaries.</p>
          </motion.div>
        </div>
      </section>

      <section className="section about__ideology">
        <div className="container">
          <span className="eyebrow">Core Ideological Principles</span>
          <h2 className="section-title">What TVK stands for</h2>
          <p className="section-sub">Eleven founding principles guide every policy position and campaign the movement undertakes.</p>
          <div className="grid-cards">
            {ideologies.map((item, i) => (
              <IconCard key={item.title} {...item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
