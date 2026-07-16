import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required.';
    if (!formData.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Please enter a valid email.';
    if (!formData.message.trim()) nextErrors.message = 'Please enter a message.';
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    if (!formspreeEndpoint) {
      setSubmitted(false);
      setSubmitError('The contact form is not configured yet. Add your Formspree endpoint in Vercel environment variables.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Unable to send message.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitted(false);
      setSubmitError('Your message could not be sent right now. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page contact-page">
      <section className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Reach out with ideas, feedback, or collaboration requests.</h1>
      </section>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label>
          Message
          <textarea name="message" rows="6" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
          {errors.message && <span className="error">{errors.message}</span>}
        </label>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
        {submitted && <p className="success">Thanks! Your message has been received.</p>}
        {submitError && <p className="error">{submitError}</p>}
      </form>
    </div>
  );
}

export default Contact;
