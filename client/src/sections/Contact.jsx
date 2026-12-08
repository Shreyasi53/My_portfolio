import { useState } from 'react';
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPaperPlane,
} from 'react-icons/fa6';
import { sendContactMessage } from '../lib/api';
import { SectionShell } from '../components/SectionShell';
import { Reveal } from '../components/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field, value) {
  const trimmed = value.trim();
  if (field === 'name') {
    if (trimmed.length < 2) return 'Please enter at least 2 characters.';
    if (trimmed.length > 80) return 'Name must be 80 characters or fewer.';
  }
  if (field === 'email') {
    if (!EMAIL_RE.test(trimmed)) return 'Please enter a valid email address.';
  }
  if (field === 'subject') {
    if (trimmed.length > 120) return 'Subject must be 120 characters or fewer.';
  }
  if (field === 'message') {
    if (trimmed.length < 10) return 'Message must be at least 10 characters.';
    if (trimmed.length > 3000) return 'Message must be 3000 characters or fewer.';
  }
  return '';
}

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverFeedback, setServerFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      subject: validateField('subject', form.subject),
      message: validateField('message', form.message),
    };

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) {
      setErrors(nextErrors);
      return;
    }

    setStatus('sending');
    setServerFeedback('');

    try {
      const result = await sendContactMessage(form);
      setStatus('success');
      setServerFeedback(result.message || "Got it. I'll reply within a couple of days.");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus('error');
      if (err.fieldErrors) {
        setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      }
      setServerFeedback(
        err.message || 'Something went wrong sending your message. You can email me directly.'
      );
    }
  };

  return (
    <SectionShell id="contact" title="Contact">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left info card */}
          <div className="lg:col-span-5 border border-rule bg-surface/35 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <img
                src="/profile.jpg"
                alt="Shreyasi Dutta"
                width={80}
                height={80}
                loading="lazy"
                className="h-20 w-20 rounded-full object-cover object-center border border-rule"
              />

              <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-ink">
                Let&apos;s Connect
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Open to software engineering internships, hackathon teams, and interesting
                technical conversations.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://mail.google.com/mail/?view=cm&to=shreyasidutta53@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 group"
              >
                <span className="h-10 w-10 shrink-0 border border-rule bg-paper/70 flex items-center justify-center text-muted group-hover:border-accent group-hover:text-accent transition-colors">
                  <FaEnvelope aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    Email
                  </span>
                  <span className="text-sm text-ink group-hover:text-accent transition-colors">
                    shreyasidutta53@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <span className="h-10 w-10 shrink-0 border border-rule bg-paper/70 flex items-center justify-center text-muted">
                  <FaLocationDot aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    Location
                  </span>
                  <span className="text-sm text-ink">Siliguri, West Bengal, India</span>
                </div>
              </div>

              <div className="pt-4 border-t border-rule flex items-center gap-5">
                <a
                  href="https://github.com/Shreyasi53"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <FaGithub aria-hidden="true" className="h-[18px] w-[18px]" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shreyasi-duttaaa/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <FaLinkedin aria-hidden="true" className="h-[18px] w-[18px]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right form card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 border border-rule bg-surface/35 p-6 sm:p-8 space-y-5"
          >
            {/* Hidden honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  placeholder="Your name"
                  className="w-full border border-rule bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.name ? (
                  <p id="error-name" className="mt-1 font-mono text-[11px] text-accent">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@example.com"
                  className="w-full border border-rule bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.email ? (
                  <p id="error-email" className="mt-1 font-mono text-[11px] text-accent">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                placeholder="Internship / Collaboration / Hello"
                className="w-full border border-rule bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              {errors.subject ? (
                <p id="error-subject" className="mt-1 font-mono text-[11px] text-accent">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1.5"
              >
                Your Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Write a short note..."
                className="w-full border border-rule bg-paper/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none resize-y"
              />
              {errors.message ? (
                <p id="error-message" className="mt-1 font-mono text-[11px] text-accent">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-accent transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <FaPaperPlane aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>

              {status === 'success' ? (
                <p role="status" className="font-mono text-xs text-ink">
                  {serverFeedback}
                </p>
              ) : null}

              {status === 'error' ? (
                <p role="alert" className="font-mono text-xs text-accent">
                  {serverFeedback}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </Reveal>
    </SectionShell>
  );
}
