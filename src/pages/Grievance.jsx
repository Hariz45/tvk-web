import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaUpload } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { issueCategories, priorities, districts } from '../data/content';
import Modal from '../components/Modal';
import Confetti from '../components/Confetti';
import '../styles/forms.css';
import './Grievance.css';

const EMPTY = {
  name: '', phone: '', district: '', constituency: '', village: '', ward: '',
  category: '', title: '', description: '', location: '', date: '', priority: 'Medium', confirm: false,
};

export default function Grievance() {
  const { addComplaint, pushToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit phone number';
    if (!form.district) e.district = 'Select a district';
    if (!form.constituency.trim()) e.constituency = 'Constituency is required';
    if (!form.village.trim()) e.village = 'Village is required';
    if (!form.ward.trim()) e.ward = 'Ward is required';
    if (!form.category) e.category = 'Select an issue category';
    if (!form.title.trim()) e.title = 'Complaint title is required';
    if (!form.description.trim() || form.description.trim().length < 10) e.description = 'Please describe the issue (min 10 characters)';
    if (!form.date) e.date = 'Select a date';
    if (!form.confirm) e.confirm = 'Please confirm the information is true';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) {
      pushToast('Please fix the highlighted fields', 'error');
      return;
    }
    const complaint = addComplaint({ ...form, hasImage: !!preview });
    setResult(complaint);
    pushToast('Grievance submitted successfully');
  };

  const resetAndClose = () => {
    setResult(null);
    setForm(EMPTY);
    setPreview(null);
  };

  return (
    <section className="section container">
      <span className="eyebrow">People's Grievance Portal</span>
      <h1 className="section-title">Submit your grievance</h1>
      <p className="section-sub">Fill in the details below. Your complaint is forwarded directly to your local MLA's office for review.</p>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your full name" />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone Number</label>
            <input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="district">District</label>
            <select id="district" value={form.district} onChange={(e) => update('district', e.target.value)}>
              <option value="">Select district</option>
              {districts.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.district && <span className="form-error">{errors.district}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="constituency">Constituency</label>
            <input id="constituency" value={form.constituency} onChange={(e) => update('constituency', e.target.value)} placeholder="Assembly constituency" />
            {errors.constituency && <span className="form-error">{errors.constituency}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="village">Village</label>
            <input id="village" value={form.village} onChange={(e) => update('village', e.target.value)} placeholder="Village / town" />
            {errors.village && <span className="form-error">{errors.village}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="ward">Ward</label>
            <input id="ward" value={form.ward} onChange={(e) => update('ward', e.target.value)} placeholder="Ward number" />
            {errors.ward && <span className="form-error">{errors.ward}</span>}
          </div>

          <div className="form-field form-field--full">
            <label>Issue Category</label>
            <div className="option-pills">
              {issueCategories.map((c) => (
                <button
                  type="button"
                  key={c.value}
                  className={`option-pill ${form.category === c.value ? 'option-pill--active' : ''}`}
                  onClick={() => update('category', c.value)}
                >
                  <c.icon /> {c.label}
                </button>
              ))}
            </div>
            {errors.category && <span className="form-error">{errors.category}</span>}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="title">Complaint Title</label>
            <input id="title" value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="Short summary of the issue" />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="description">Complaint Description</label>
            <textarea id="description" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the issue in detail" />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-field form-field--full">
            <label>Upload Image (Preview Only)</label>
            <div className="upload-box">
              <FaUpload /> <span> Click or drop an image here</span>
              <input type="file" accept="image/*" onChange={handleImage} />
            </div>
            {preview && (
              <div className="upload-preview">
                <img src={preview} alt="Complaint attachment preview" />
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="location">Location</label>
            <input id="location" value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Landmark / address" />
          </div>
          <div className="form-field">
            <label htmlFor="date">Date</label>
            <input id="date" type="date" value={form.date} onChange={(e) => update('date', e.target.value)} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>

          <div className="form-field form-field--full">
            <label>Priority</label>
            <div className="priority-row">
              {priorities.map((p) => (
                <button
                  type="button"
                  key={p}
                  className={`priority-chip priority-${p} ${form.priority === p ? `priority-chip--active priority-${p}` : ''}`}
                  onClick={() => update('priority', p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field form-field--full checkbox-row">
            <input type="checkbox" id="confirm" checked={form.confirm} onChange={(e) => update('confirm', e.target.checked)} />
            <label htmlFor="confirm">I confirm the above information is true.</label>
          </div>
          {errors.confirm && <span className="form-error">{errors.confirm}</span>}
        </div>

        <div className="form-submit">
          <button type="submit" className="btn btn-primary">Submit Grievance</button>
        </div>
      </form>

      <Modal open={!!result} onClose={resetAndClose}>
        {result && (
          <div className="success-modal">
            <Confetti />
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
              <FaCheckCircle className="success-modal__tick" />
            </motion.div>
            <h3>Your grievance has been successfully forwarded to your MLA.</h3>
            <p className="success-modal__tamil">உங்கள் குறை தொடர்புடைய MLA அவர்களுக்கு வெற்றிகரமாக அனுப்பப்பட்டது.</p>
            <div className="success-modal__meta">
              <div><span>Complaint ID</span><strong>{result.id}</strong></div>
              <div><span>Date</span><strong>{new Date(result.createdAt).toLocaleDateString('en-IN')}</strong></div>
              <div><span>Status</span><strong>{result.status}</strong></div>
            </div>
            <div className="success-modal__actions">
              <button className="btn btn-outline" onClick={resetAndClose}>Close</button>
              <button className="btn btn-primary" onClick={() => navigate('/appointment', { state: { complaintId: result.id } })}>
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
