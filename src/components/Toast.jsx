import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import './Toast.css';

// Renders the toast queue held in AppContext. Toasts auto-dismiss themselves.
export default function ToastHost() {
  const { toasts } = useApp();
  return (
    <div className="toast-host">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            className={`toast toast--${t.type}`}
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
          >
            {t.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
