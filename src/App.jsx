import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import ToastHost from './components/Toast';

import Home from './pages/Home';
import About from './pages/About';
import Principles from './pages/Principles';
import Vision from './pages/Vision';
import Grievance from './pages/Grievance';
import Appointment from './pages/Appointment';

import Volunteer from './pages/Volunteer';
import Gallery from './pages/Gallery';
import News from './pages/News';
import Contact from './pages/Contact';

// Wraps each route in a fade/slide transition and resets scroll on navigation.
function PageTransition({ children }) {
  const location = useLocation();
  useEffect(() => window.scrollTo(0, 0), [location.pathname]);
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      {!loading && (
        <>
          <Navbar />
          <ToastHost />
          <main>
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/principles" element={<Principles />} />
                <Route path="/vision" element={<Vision />} />
                <Route path="/grievance" element={<Grievance />} />
                <Route path="/appointment" element={<Appointment />} />
                
                <Route path="/volunteer" element={<Volunteer />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/news" element={<News />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  );
}
