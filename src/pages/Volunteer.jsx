import { useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { districts } from '../data/content';
import Modal from '../components/Modal';
import '../styles/forms.css';

const SKILLS = ['Public Speaking', 'Social Media', 'Event Management', 'Data Entry', 'Translation', 'Design'];
const AVAILABILITY = ['Weekdays', 'Weekends', 'Evenings', 'Full-time'];

const EMPTY = { name: '', age: '', gender: '', district: '', phone: '', occupation: '', skills: [], availability: '' };

export default function Volunteer() {
  const { addVolunteer, pushToast } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleSkill = (skill) =>
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter((s) => s !== skill) : [...f.skills, skill],
    }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.age || form.age < 16 || form.age > 100) e.age = 'Enter a valid age (16+)';
    if (!form.gender) e.gender = 'Select gender';
    if (!form.district) e.district = 'Select a district';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit phone number';
    if (!form.occupation.trim()) e.occupation = 'Occupation is required';
    if (!form.availability) e.availability = 'Select availability';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) {
      pushToast('Please fix the highlighted fields', 'error');
      return;
    }
    const volunteer = addVolunteer(form);
    setResult(volunteer);
    pushToast('Thank you for registering as a volunteer');
    setForm(EMPTY);
  };

  return (
    <section className="section container">
      <span className="eyebrow">Volunteer Registration</span>
      <h1 className="section-title">Join the movement</h1>
      <p className="section-sub">Volunteers form the backbone of every outreach programme. Register your details below.</p>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="age">Age</label>
            <input id="age" type="number" value={form.age} onChange={(e) => update('age', e.target.value)} />
            {errors.age && <span className="form-error">{errors.age}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="gender">Gender</label>
            <select id="gender" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {errors.gender && <span className="form-error">{errors.gender}</span>}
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
            <label htmlFor="phone">Phone</label>
            <input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="occupation">Occupation</label>
            <input id="occupation" value={form.occupation} onChange={(e) => update('occupation', e.target.value)} />
            {errors.occupation && <span className="form-error">{errors.occupation}</span>}
          </div>

          <div className="form-field form-field--full">
            <label>Skills</label>
            <div className="option-pills">
              {SKILLS.map((s) => (
                <button
                  type="button"
                  key={s}
                  className={`option-pill ${form.skills.includes(s) ? 'option-pill--active' : ''}`}
                  onClick={() => toggleSkill(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field form-field--full">
            <label>Availability</label>
            <div className="option-pills">
              {AVAILABILITY.map((a) => (
                <button
                  type="button"
                  key={a}
                  className={`option-pill ${form.availability === a ? 'option-pill--active' : ''}`}
                  onClick={() => update('availability', a)}
                >
                  {a}
                </button>
              ))}
            </div>
            {errors.availability && <span className="form-error">{errors.availability}</span>}
          </div>
        </div>

        <div className="form-submit">
          <button type="submit" className="btn btn-primary">Register as Volunteer</button>
        </div>
      </form>

      <Modal open={!!result} onClose={() => setResult(null)}>
        {result && (
          <div className="success-modal">
            <FaCheckCircle className="success-modal__tick" />
            <h3>Welcome aboard, {result.name.split(' ')[0]}!</h3>
            <p>Your volunteer ID is <strong>{result.id}</strong>. A coordinator will reach out shortly.</p>
            <div className="success-modal__actions">
              <button className="btn btn-primary" onClick={() => setResult(null)}>Close</button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
