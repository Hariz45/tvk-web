import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';
import '../styles/forms.css';

const EMPTY = { date: '', time: '', reason: '', mobile: '', email: '' };

export default function Appointment() {
  const { addAppointment, pushToast } = useApp();
  const location = useLocation();
  const complaintId = location.state?.complaintId || '';
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (!form.date) e.date = 'Select a preferred date';
    if (!form.time) e.time = 'Select a preferred time';
    if (!form.reason.trim()) e.reason = 'Reason is required';
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = 'Enter a valid 10-digit mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) {
      pushToast('Please fix the highlighted fields', 'error');
      return;
    }
    const appointment = addAppointment(form, complaintId);
    setResult(appointment);
    pushToast('Appointment request sent successfully');
  };

  return (
    <section className="section container">
      <span className="eyebrow">Appointment Booking</span>
      <h1 className="section-title">Request a meeting with your representative</h1>
      <p className="section-sub">
        {complaintId
          ? `Linked to complaint ${complaintId}. Choose a convenient date and time below.`
          : 'You can request an appointment even without an existing complaint.'}
      </p>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="date">Preferred Date</label>
            <input id="date" type="date" value={form.date} onChange={(e) => update('date', e.target.value)} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="time">Preferred Time</label>
            <input id="time" type="time" value={form.time} onChange={(e) => update('time', e.target.value)} />
            {errors.time && <span className="form-error">{errors.time}</span>}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="reason">Reason</label>
            <textarea id="reason" value={form.reason} onChange={(e) => update('reason', e.target.value)} placeholder="What would you like to discuss?" />
            {errors.reason && <span className="form-error">{errors.reason}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="mobile">Mobile</label>
            <input id="mobile" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" />
            {errors.mobile && <span className="form-error">{errors.mobile}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>
        </div>

        <div className="form-submit">
          <button type="submit" className="btn btn-primary">Submit</button>
        </div>
      </form>

      <Modal open={!!result} onClose={() => setResult(null)}>
        {result && (
          <div className="success-modal">
            <FaCheckCircle className="success-modal__tick" />
            <h3>Appointment Request Sent Successfully</h3>
            <div className="success-modal__meta">
              <div><span>Token Number</span><strong>{result.token}</strong></div>
              <div><span>Status</span><strong>{result.status}</strong></div>
            </div>
            <div className="success-modal__actions">
              <button className="btn btn-primary" onClick={() => setResult(null)}>Done</button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
