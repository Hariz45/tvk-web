import { motion } from 'framer-motion';
import './Timeline.css';

// Vertical "campaign route" timeline. Accepts either plain step objects
// {title, desc} for the Vision page, or richer status entries with `at`
// timestamps for the complaint tracker (pass `variant="status"`).
export default function Timeline({ steps, variant = 'plain', activeIndex = -1 }) {
  return (
    <div className={`timeline timeline--${variant}`}>
      {steps.map((step, i) => (
        <motion.div
          className={`timeline__row ${i <= activeIndex ? 'timeline__row--done' : ''}`}
          key={step.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="timeline__marker">
            <span>{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div className="timeline__content">
            <h4>{step.title}</h4>
            {step.desc && <p>{step.desc}</p>}
            {step.at && <span className="timeline__time">{new Date(step.at).toLocaleString()}</span>}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
