import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SegmentedControl } from '../components/SegmentedControl';
import './ContactPage.css';

const AUDIENCE_OPTIONS = [
  { id: 'school', label: 'An institution' },
  { id: 'educator', label: 'A nurse educator' },
];

const SCHOOL_ROLES = [
  'Dean of Nursing',
  'Associate Dean',
  'Program Chair / Director',
  'Nursing faculty',
  'Interim leader',
];

const EDUCATOR_INTERESTS = [
  'Dean / Associate Dean roles',
  'Chair or Director roles',
  'Faculty roles',
  'Interim assignments',
  'Career guidance',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  institution: '',
  roleToFill: SCHOOL_ROLES[0],
  currentTitle: '',
  interestedIn: EDUCATOR_INTERESTS[0],
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact screen with quick actions, office details, and validated inquiry form.
 */
export function ContactPage() {
  const [who, setWho] = useState('school');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSent(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSent(false);
  };

  return (
    <div>
      <div className="contact-intro">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Questions? We’re here to help."
        />
      </div>

      <div className="contact-quick">
        <a
          href="tel:716-491-2237"
          className="contact-quick__btn contact-quick__btn--primary"
        >
          <Phone size={24} strokeWidth={1.9} color="#F2B544" aria-hidden="true" />
          Call
        </a>
        <a
          href="mailto:brooks@stockmonsearch.com"
          className="contact-quick__btn"
        >
          <Mail size={24} strokeWidth={1.9} aria-hidden="true" />
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/brooksstockmon"
          target="_blank"
          rel="noreferrer"
          className="contact-quick__btn"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
          </svg>
          LinkedIn
        </a>
      </div>

      <div className="contact-details-wrap">
        <div className="contact-details">
          <div className="contact-details__row">
            <span
              className="contact-details__icon"
              style={{ backgroundColor: 'var(--blue-tint)', color: 'var(--navy)' }}
            >
              <Phone size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="contact-details__meta">
              <span className="contact-details__label">Phone</span>
              <span className="contact-details__value">(716) 491-2237</span>
            </span>
          </div>

          <div className="contact-details__row">
            <span
              className="contact-details__icon"
              style={{
                backgroundColor: 'var(--amber-tint)',
                color: 'var(--amber-dark)',
              }}
            >
              <Mail size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="contact-details__meta">
              <span className="contact-details__label">Email</span>
              <span className="contact-details__value">
                brooks@stockmonsearch.com
              </span>
            </span>
          </div>

          <div className="contact-details__row">
            <span
              className="contact-details__icon"
              style={{ backgroundColor: 'var(--green-tint)', color: 'var(--green)' }}
            >
              <MapPin size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="contact-details__meta">
              <span className="contact-details__label">Location</span>
              <span className="contact-details__value">
                Huntersville, NC 28078
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="contact-form-wrap">
        {!sent ? (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-form-card"
          >
            <SectionHeading as="h2" title="Send an inquiry" />

            <SegmentedControl
              options={AUDIENCE_OPTIONS}
              value={who}
              onChange={setWho}
              ariaLabel="I am"
              mode="radio"
              variant="muted"
            />

            <label className="contact-field">
              Full name
              <input
                type="text"
                value={form.name}
                onChange={updateField('name')}
                placeholder="Jane Doe"
                aria-invalid={Boolean(errors.name)}
                className={`contact-input${errors.name ? ' contact-input--error' : ''}`}
              />
              {errors.name && (
                <span role="alert" className="contact-error">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="contact-field">
              Email
              <input
                type="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="you@example.edu"
                aria-invalid={Boolean(errors.email)}
                className={`contact-input${errors.email ? ' contact-input--error' : ''}`}
              />
              {errors.email && (
                <span role="alert" className="contact-error">
                  {errors.email}
                </span>
              )}
            </label>

            {who === 'school' ? (
              <>
                <label className="contact-field">
                  Institution
                  <input
                    type="text"
                    value={form.institution}
                    onChange={updateField('institution')}
                    placeholder="College or university"
                    className="contact-input"
                  />
                </label>
                <label className="contact-field">
                  Role to fill
                  <select
                    value={form.roleToFill}
                    onChange={updateField('roleToFill')}
                    className="contact-input"
                  >
                    {SCHOOL_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <>
                <label className="contact-field">
                  Current title
                  <input
                    type="text"
                    value={form.currentTitle}
                    onChange={updateField('currentTitle')}
                    placeholder="e.g. Associate Professor of Nursing"
                    className="contact-input"
                  />
                </label>
                <label className="contact-field">
                  Interested in
                  <select
                    value={form.interestedIn}
                    onChange={updateField('interestedIn')}
                    className="contact-input"
                  >
                    {EDUCATOR_INTERESTS.map((interest) => (
                      <option key={interest} value={interest}>
                        {interest}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}

            <label className="contact-field">
              Message
              <textarea
                value={form.message}
                onChange={updateField('message')}
                placeholder="Tell us a little about what you need"
                className="contact-input contact-textarea"
              />
            </label>

            <button type="submit" className="contact-submit">
              Send inquiry
              <Send size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <span className="contact-note">
              Your inquiry goes straight to Brooks and stays confidential.
            </span>
          </form>
        ) : (
          <div className="contact-thanks">
            <div className="contact-thanks__outer">
              <div className="contact-thanks__inner">
                <Check size={28} strokeWidth={2.6} aria-hidden="true" />
              </div>
            </div>
            <h2 className="contact-thanks__title">Thank you!</h2>
            <p className="contact-thanks__body">
              Your inquiry is on its way to Brooks. For anything urgent, call
              (716) 491-2237.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="contact-thanks__reset"
            >
              Send another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
