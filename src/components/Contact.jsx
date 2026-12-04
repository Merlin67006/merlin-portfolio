import { useState } from 'react';
import { Check, Copy, Github, Info, Linkedin, Mail, Send } from 'lucide-react';
import { personalData } from '../data/personalData';
import SectionTitle from './SectionTitle';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formNotice, setFormNotice] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormNotice({
        type: 'warning',
        text: 'Please fill in your name, email, and message before continuing.',
      });
      return;
    }

    // Honest client-side behavior: no fake "message sent" confirmation without a backend
    setFormNotice({
      type: 'info',
      text: 'This portfolio is currently a static frontend site without a configured email backend. Use "Send via Email App" below to compose this message directly, or connect Formspree / EmailJS in Contact.jsx.',
    });
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject || `Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    return `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="11 / Get In Touch"
          title="Contact"
          subtitle="Open to internships, software engineering collaborations, and technical community initiatives."
        />

        <div className="contact-grid">
          <div className="surface-card contact-info-card reveal">
            <h3 className="contact-card-heading">Direct Channels</h3>
            <p className="contact-card-intro">
              Feel free to reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="contact-channel-item">
              <div className="icon-badge">
                <Mail size={19} />
              </div>
              <div className="contact-channel-text">
                <span className="contact-label">Email</span>
                <a href={`mailto:${personalData.email}`} className="contact-value-link">
                  {personalData.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-item contact-channel-link"
            >
              <div className="icon-badge">
                <Linkedin size={19} />
              </div>
              <div className="contact-channel-text">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value-link">Merlin Vanetta Vincent Paul</span>
              </div>
            </a>

            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-item contact-channel-link"
            >
              <div className="icon-badge">
                <Github size={19} />
              </div>
              <div className="contact-channel-text">
                <span className="contact-label">GitHub</span>
                <span className="contact-value-link">github.com/Merlin67006</span>
              </div>
            </a>

            {/*<div className="backend-guide-box">
              <Info size={16} />
              <p>
                <strong>Developer Note:</strong> To enable direct form submissions later, connect a
                service such as <strong>Formspree</strong>, <strong>EmailJS</strong>, or a custom
                REST API endpoint inside <code>src/components/Contact.jsx</code>.
              </p>
            </div>*/}
          </div>

          {/*<form className="surface-card contact-form-card reveal" onSubmit={handleSubmit} noValidate>
            <h3 className="contact-card-heading">Send a Message</h3>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Internship / Collaboration / IEEE"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formState.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
              />
            </div>

            {formNotice && (
              <div className={`form-notice form-notice--${formNotice.type}`} role="status">
                <Info size={16} />
                <span>{formNotice.text}</span>
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Send size={16} /> Validate &amp; Prepare Message
              </button>
              <a href={buildMailtoHref()} className="btn btn-secondary">
                <Mail size={16} /> Send via Email App
              </a>
            </div>
          </form>*/}
        </div>
      </div>
    </section>
  );
}
