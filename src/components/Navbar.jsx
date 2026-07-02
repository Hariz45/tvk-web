import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/principles', label: 'Principles' },
  { to: '/vision', label: 'Vision' },
  { to: '/grievance', label: 'Grievance' },
  { to: '/appointment', label: 'Appointment' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [window.location?.pathname]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__stripe" />
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          
          <span>
            <strong className="hero__title">தமிழக <span>வெற்றிக்</span> கழகம்</strong>
          </span>
        </NavLink>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/grievance" className="btn btn-primary navbar__cta" onClick={() => setOpen(false)}>
            Submit Grievance
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <button className="navbar__icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          <button className="navbar__icon-btn navbar__burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}
