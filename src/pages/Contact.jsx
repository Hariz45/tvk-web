import { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import '../styles/forms.css';
import './Contact.css';

export default function Contact() {
  const { pushToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      pushToast('Please fill in all fields', 'error');
      return;
    }
    pushToast('Message sent — our office will get back to you soon');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section container">
      <span className="eyebrow">Contact</span>
      <h1 className="section-title">Reach the TVK office</h1>
      <p className="section-sub">For press, partnerships, or general enquiries, use the details below.</p>

      <div className="contact__layout">
        <div className="contact__info card-surface">
          <div className="contact__row"><FaMapMarkerAlt /><span>No. 45, Anna Salai, Teynampet, Chennai — 600018, Tamil Nadu</span></div>
          <div className="contact__row"><FaEnvelope /><span>contact@tvk-portal-demo.org</span></div>
          <div className="contact__row"><FaPhone /><span>+91 44 1234 5678</span></div>
          <div className="contact__map">Map placeholder</div>
          <div className="contact__socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <form className="form-card contact__form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label htmlFor="cname">Name</label>
              <input id="cname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-field form-field--full">
              <label htmlFor="cemail">Email</label>
              <input id="cemail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-field form-field--full">
              <label htmlFor="cmessage">Message</label>
              <textarea id="cmessage" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
          </div>
          <div className="form-submit">
            <button type="submit" className="btn btn-primary">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}
