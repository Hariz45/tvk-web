import { motion } from 'framer-motion';
import './Loader.css';

// Full-screen loading screen shown briefly on first app mount.
export default function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.img
        src="/emblem.svg"
        alt="Loading"
        className="loader__emblem"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
      <p>Tamilaga Vettri Kazhagam</p>
    </motion.div>
  );
}
