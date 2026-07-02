import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import NewsTicker from '../components/NewsTicker';
import { newsItems } from '../data/content';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <NewsTicker />

      <section className="section container">
        <span className="eyebrow">Impact So Far</span>
        <h2 className="section-title">Numbers behind the movement</h2>
        <p className="section-sub">Every figure below reflects grievances logged and resolved through this very portal.</p>
        <Stats />
      </section>

      <section className="section home__announce">
        <div className="container home__announce-grid">
          <div>
            <span className="eyebrow">Latest Announcements</span>
            <h2 className="section-title">What's happening across Tamil Nadu</h2>
            <p className="section-sub">Stay updated with programmes, camps and public meetings organised by TVK volunteers.</p>
            <Link to="/news" className="btn btn-outline">View all news <FaArrowRight /></Link>
          </div>
          <div className="home__announce-list">
            {newsItems.slice(0, 3).map((n, i) => (
              <motion.div
                key={n.id}
                className="home__announce-item card-surface"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="home__announce-tag">{n.category}</span>
                <h4>{n.title}</h4>
                <span className="home__announce-date">{new Date(n.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container home__cta">
        <div className="home__cta-box">
          <div>
            <h2 className="section-title" style={{ color: '#fff' }}>Have a grievance? We're listening.</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)' }}>Submit your complaint and it will be forwarded directly to your MLA for review.</p>
          </div>
          <Link to="/grievance" className="btn btn-gold">Submit Grievance <FaArrowRight /></Link>
        </div>
      </section>
    </div>
  );
}
