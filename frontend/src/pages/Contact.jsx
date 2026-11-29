import { useState } from 'react';
import SectionHeading from '../components/SectionHeading.jsx';

const initialForm = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
  website: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState({ status: 'idle', message: '' });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setState({ status: 'loading', message: '' });

    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || '/api';
      const response = await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Your enquiry could not be sent. Please try again.');
      }

      setForm(initialForm);
      setState({ status: 'success', message: 'Thank you. Your enquiry has been received. We will be in touch soon.' });
    } catch (error) {
      setState({ status: 'error', message: error.message || 'Something went wrong. Please try again.' });
    }
  }

  return (
    <>
      <section className="page-hero page-hero-contact">
        <div className="container page-hero-content">
          <p className="eyebrow eyebrow-light">CONTACT</p>
          <h1>Let's talk about improving your manufacturing performance.</h1>
          <p>Tell me a little about your operation and the challenge you would like to address.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-copy">
            <SectionHeading eyebrow="START A CONVERSATION" title="A practical next step begins here." text="Use the form to share your requirements. Your enquiry will be saved securely so it can be reviewed and followed up." />
            <div className="contact-info-card">
              <span className="contact-info-label">EMAIL</span>
              <p>bickyrai6@gmail.com</p>
              <span className="contact-info-label">PHONE</span>
              <p>+91 7982398266</p>
              <span className="contact-info-label">CONSULTANCY FOCUS</span>
              <p>Production optimization · Quality · Process improvement · Team coaching</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Book a consultation</h2>
            <p className="form-intro">Fields marked with * are required.</p>
            <div className="form-grid">
              <label>
                Full name *
                <input name="name" value={form.name} onChange={updateField} required minLength="2" maxLength="100" autoComplete="name" placeholder="Your name" />
              </label>
              <label>
                Work email *
                <input name="email" type="email" value={form.email} onChange={updateField} required maxLength="254" autoComplete="email" placeholder="name@company.com" />
              </label>
              <label className="form-field-full">
                Company
                <input name="company" value={form.company} onChange={updateField} maxLength="120" autoComplete="organization" placeholder="Company name" />
              </label>
              <label className="form-field-full">
                How can I help? *
                <select name="service" value={form.service} onChange={updateField} required>
                  <option value="">Select a consultancy area</option>
                  <option>Production rate optimization</option>
                  <option>Quality assurance</option>
                  <option>Process improvement</option>
                  <option>Team leadership & coaching</option>
                  <option>Production planning & operational excellence</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="form-field-full">
                Tell me about your requirement *
                <textarea name="message" value={form.message} onChange={updateField} required minLength="20" maxLength="2000" rows="5" placeholder="Briefly describe your production, quality or operational challenge..." />
                <span className="character-count">{form.message.length}/2000 characters</span>
              </label>
            </div>

            <label className="honeypot" aria-hidden="true">
              Leave this field empty
              <input name="website" value={form.website} onChange={updateField} tabIndex="-1" autoComplete="off" />
            </label>

            <button className="button button-dark submit-button" type="submit" disabled={state.status === 'loading'}>
              {state.status === 'loading' ? 'Sending enquiry…' : 'Send enquiry'} <span aria-hidden="true">↗</span>
            </button>

            {state.message && (
              <p className={`form-feedback ${state.status}`} role="status" aria-live="polite">{state.message}</p>
            )}
            <p className="privacy-note">Your details will only be used to respond to this enquiry.</p>
          </form>
        </div>
      </section>
    </>
  );
}
