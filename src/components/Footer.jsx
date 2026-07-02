import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stripe-rule" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src="/emblem.svg" alt="TVK emblem" className="footer__emblem" />
          <h1
          className="End__title"
         
        >
          தமிழக <span>வெற்றிக்</span> கழகம்
          
        </h1>
          <p>People First. Justice. Equality. Progress.</p>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About TVK</Link></li>
            <li><Link to="/principles">Party Principles</Link></li>
            <li><Link to="/vision">Election Vision</Link></li>
            <li><Link to="/grievance">Grievance Portal</Link></li>
            
          </ul>
        </div>

        <div className="footer__col">
          <h4>Get Involved</h4>
          <ul>
            <li><Link to="/volunteer">Volunteer Registration</Link></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/news">Latest News</Link></li>
            <li><Link to="/contact">Contact Office</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Connect</h4>
          <div className="footer__socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          
          <span>Demo portal — frontend only, no backend integration.</span>
        </div>
      </div>
    </footer>
  );
}
