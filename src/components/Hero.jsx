import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaFileSignature } from 'react-icons/fa';
import './Hero.css';


export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__flagwave" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <motion.path
            fill="#D71920"
            initial={{ d: 'M0,160 C360,220 1080,100 1440,160 L1440,320 L0,320 Z' }}
            animate={{
              d: [
                'M0,160 C360,220 1080,100 1440,160 L1440,320 L0,320 Z',
                'M0,180 C360,120 1080,220 1440,140 L1440,320 L0,320 Z',
                'M0,160 C360,220 1080,100 1440,160 L1440,320 L0,320 Z',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <div className="container hero__inner">
        <motion.span
          className="eyebrow hero__eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          People's Grievance Portal
        </motion.span>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          தமிழக <span>வெற்றிக்</span> கழகம்
          
        </motion.h1>

        <motion.div
          className="hero__pillars"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          {['People First', 'Justice', 'Equality', 'Progress'].map((p, i) => (
            <span key={p}>
              {p}
              {i < 3 && <i className="hero__dot" />}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/about" className="btn btn-outline">
            Know More <FaArrowRight />
          </Link>
          <Link to="/grievance" className="btn btn-primary">
            <FaFileSignature /> Submit Grievance
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
