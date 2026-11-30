import { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../../components/Icons';
import styles from './Contact.module.css';

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function Contact() {
  const { profile } = PORTFOLIO_DATA;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    'bot-field': '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          ...formState,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '', 'bot-field': '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section section-alt" data-accent="pink" data-glow="right" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-title" className="section-title">
            Let&apos;s build something together
          </h2>
          <p className="section-subtitle">
            I am actively seeking an Associate Software Engineer role. Reach out directly or send a message below.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={`reveal ${styles.infoColumn}`}>
            <div className={`card ${styles.infoCard}`}>
              <h3 className={styles.infoTitle}>Direct Contact</h3>
              <ul className={styles.contactList}>
                <li>
                  <a href={`mailto:${profile.email}`} className={styles.contactItem}>
                    <span className={styles.contactIcon}>
                      <MailIcon size={16} />
                    </span>
                    <div>
                      <span className={styles.contactLabel}>Email</span>
                      <span className={styles.contactValue}>{profile.email}</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className={styles.contactItem}>
                    <span className={styles.contactIcon}>
                      <PhoneIcon size={16} />
                    </span>
                    <div>
                      <span className={styles.contactLabel}>Phone</span>
                      <span className={styles.contactValue}>{profile.phone}</span>
                    </div>
                  </a>
                </li>
                <li className={styles.contactItem}>
                  <span className={styles.contactIcon}>
                    <MapPinIcon size={16} />
                  </span>
                  <div>
                    <span className={styles.contactLabel}>Location</span>
                    <span className={styles.contactValue}>{profile.location}</span>
                  </div>
                </li>
              </ul>

              <div className={styles.socialRow}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <LinkedInIcon size={16} />
                  LinkedIn
                  <span className="visually-hidden">(opens in new tab)</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon size={16} />
                  GitHub
                  <span className="visually-hidden">(opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className={`card reveal ${styles.form}`}
            aria-label="Contact form"
          >
            <input type="hidden" name="form-name" value="contact" />

            <p className={styles.honeypot} aria-hidden="true">
              <label>
                Don&apos;t fill this out if you&apos;re human:{' '}
                <input
                  name="bot-field"
                  value={formState['bot-field']}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </p>

            <div className={styles.formRow}>
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-subject" className={styles.label}>
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                required
                value={formState.subject}
                onChange={handleChange}
                placeholder="Associate Software Engineer opportunity"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.label}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about the role, team, or project..."
                className={styles.textarea}
              />
            </div>

            <div className={styles.formActions}>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn btn-primary"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className={styles.feedbackSuccess} role="status">
                  Thanks for reaching out! Your message has been sent.
                </p>
              )}

              {status === 'error' && (
                <p className={styles.feedbackError} role="alert">
                  Something went wrong. Please email me directly at {profile.email}.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
