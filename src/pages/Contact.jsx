/**
 * Contact.jsx — Fixed
 *
 * FIX #2: EmailJS credentials moved to environment variables.
 *         No credentials in source code or git history.
 *         Run: cp .env.example .env  and fill in your values.
 */

import React, { useState, useRef, useEffect } from 'react';
import PageIntro from '../components/ui/PageIntro';
import emailjs from '@emailjs/browser';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import './Contact.css';

/* ── Environment variable validation ── */
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

const emailjsConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
const CONTACT_EMAIL = 'kaustubhvdeshmukh2001@gmail.com';

/* ── Animated input field ── */
const MagneticField = ({ label, children, required, fieldId, error }) => {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <label
        htmlFor={fieldId}
        style={{
          display: 'block',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: focused ? 'var(--accent)' : 'var(--text-3)',
          marginBottom: '0.6rem',
          transition: 'color 0.3s ease',
        }}
      >
        {label}
        {required && <span style={{ color: 'var(--accent)', marginLeft: '2px' }} aria-hidden="true">*</span>}
      </label>
      <div
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
        style={{
          position: 'relative',
          borderRadius: '10px',
          border: `1px solid ${error ? 'var(--color-state-danger-border)' : focused ? 'var(--color-border-focus)' : 'var(--border)'}`,
          background: focused ? 'var(--color-surface-hover)' : 'var(--bg-1)',
          transition: 'border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
          boxShadow: focused ? 'var(--state-focus-ring)' : 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: -1,
            left: 0,
            height: '2px',
            width: '100%',
            background: 'var(--accent)',
            borderRadius: '0 0 10px 10px',
            transform: focused ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
          }}
        />
        {children}
      </div>
      {error && <span id={`${fieldId}-error`} role="alert" style={{ display: 'block', marginTop: '0.45rem', color: 'var(--color-state-danger)', fontSize: '0.78rem' }}>{error}</span>}
    </div>
  );
};

/* ── Send button with ripple ── */
const SendButton = ({ isSubmitting }) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <Motion.button
      className="ui-button ui-button--primary"
      type="submit"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        position: 'relative',
        width: '100%',
        padding: '1rem',
        borderRadius: '12px',
        border: 'none',
        background: isSubmitting
          ? 'var(--bg-2)'
          : 'linear-gradient(135deg, var(--accent), #6366f1)',
        color: 'var(--text-1)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        cursor: isSubmitting ? 'not-allowed' : 'pointer',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
        boxShadow: isSubmitting ? 'none' : '0 4px 24px rgba(129,140,248,0.3)',
      }}
    >
      {isSubmitting ? (
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
          <span
            style={{
              width: '14px', height: '14px', borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: 'var(--text-1)',
              animation: prefersReducedMotion ? 'none' : 'spin 0.8s linear infinite',
            }}
          />
          Sending…
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </span>
      ) : (
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
          Send Message
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </span>
      )}
    </Motion.button>
  );
};

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '', email: '', organization: '', inquiry: '', message: '',
  });
  const [isSubmitting,  setIsSubmitting]  = useState(false);
  const [submitStatus,  setSubmitStatus]  = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const submitLockRef = useRef(false);

  useEffect(() => {
    if (emailjsConfigured) {
      try {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      } catch (error) {
        console.warn('EmailJS init failed:', error);
      }
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setSubmitStatus(null);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Enter your name.';
    if (!formData.email.trim()) errors.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errors.email = 'Enter a valid email address.';
    if (!formData.inquiry) errors.inquiry = 'Choose an inquiry type.';
    if (!formData.message.trim()) errors.message = 'Enter a message.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      const firstInvalid = ['name', 'email', 'inquiry', 'message'].find((field) => errors[field]);
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (submitLockRef.current || !validateForm()) return;

    /* Guard: env vars not configured */
    if (!emailjsConfigured) {
      setSubmitStatus('error');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus(null);

    const templateParams = {
      name:         formData.name,
      email:        formData.email.trim(),
      organization: formData.organization,
      inquiry:      formData.inquiry,
      message:      formData.message,
      subject:      `[${formData.inquiry || 'General'}] Message from ${formData.name}`,
      reply_to:     formData.email.trim(),
      time:         new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSubmitStatus('success');
      setFormData({ name: '', email: '', organization: '', inquiry: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setSubmitStatus('error');
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell" data-tour="contact">
      <div className="page-container">
        <PageIntro eyebrow="Get in Touch" title={<>LET'S<br /><span className="page-intro__accent">CONNECT</span></>} description="For academic collaboration, technical work, or mentorship aligned with teaching, project coordination, or production engineering." />

        {/* Dev warning when env vars missing */}
        {!emailjsConfigured && (
          <div
            role="alert"
            style={{
              marginBottom: '2rem',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              background: 'rgba(251,191,36,0.08)',
              border: '1px solid rgba(251,191,36,0.3)',
            }}
          >
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#fbbf24' }}>
              ⚠️ EmailJS environment variables not configured.
              Copy <code>.env.example</code> to <code>.env</code> and fill in your credentials.
            </p>
          </div>
        )}

        {/* Grid */}
        <div className="ui-content-grid" style={{ alignItems: 'start' }}>
          {/* Left — Form */}
          <div className="contact-console">
            <div className="contact-console__topbar" aria-hidden="true"><span><i /><i /><i /></span><b>CONTACT / DIRECT MESSAGE</b><code>FORM 01</code></div>
            <AnimatePresence>
              {submitStatus === 'success' && (
                <Motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  role="status"
                  style={{
                    marginBottom: '1.5rem', padding: '1rem 1.25rem', borderRadius: '12px',
                    background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.25)',
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                  }}
                >
                  <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>✓</span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#34d399' }}>
                    Message sent. I'll respond within 24–48 hours.
                  </p>
                </Motion.div>
              )}
              {submitStatus === 'error' && (
                <Motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  style={{
                    marginBottom: '1.5rem', padding: '1rem 1.25rem', borderRadius: '12px',
                    background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)',
                  }}
                >
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#f87171' }}>
                    Failed to send. Email directly:{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      style={{ color: 'var(--accent)', textDecoration: 'none' }}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </Motion.div>
              )}
            </AnimatePresence>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-label="Contact form"
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              noValidate
            >
              <div className="ui-form-grid ui-form-grid--two">
              <MagneticField label="Name" required fieldId="contact-name" error={fieldErrors.name}>
                  <input
                    type="text"
                    name="name"
                    id="contact-name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    autoComplete="name"
                    className="ui-field__control ui-field__control--bare"
                  />
                </MagneticField>
              <MagneticField label="Email" required fieldId="contact-email" error={fieldErrors.email}>
                  <input
                    type="email"
                    name="email"
                    id="contact-email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    autoComplete="email"
                    className="ui-field__control ui-field__control--bare"
                  />
                </MagneticField>
              </div>

              <MagneticField label="Organization" fieldId="contact-org">
                <input
                  type="text"
                  name="organization"
                  id="contact-org"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Institution or company"
                  autoComplete="organization"
                  className="ui-field__control ui-field__control--bare"
                />
              </MagneticField>

              <MagneticField label="Inquiry Type" required fieldId="contact-inquiry" error={fieldErrors.inquiry}>
                <select
                  name="inquiry"
                  id="contact-inquiry"
                  value={formData.inquiry}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(fieldErrors.inquiry)}
                  aria-describedby={fieldErrors.inquiry ? 'contact-inquiry-error' : undefined}
                  className="ui-field__control ui-field__control--bare"
                  style={{ appearance: 'none', cursor: 'pointer' }}
                >
                  <option value="" style={{ background: 'var(--bg-1)' }}>Select type</option>
                  <option value="academic"  style={{ background: 'var(--bg-1)' }}>Academic Collaboration</option>
                  <option value="technical" style={{ background: 'var(--bg-1)' }}>Technical Work</option>
                  <option value="student"   style={{ background: 'var(--bg-1)' }}>Student Mentorship</option>
                  <option value="guidance"  style={{ background: 'var(--bg-1)' }}>Professional Guidance</option>
                  <option value="other"     style={{ background: 'var(--bg-1)' }}>Other</option>
                </select>
              </MagneticField>

              <MagneticField label="Message" required fieldId="contact-message" error={fieldErrors.message}>
                <textarea
                  name="message"
                  id="contact-message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your inquiry…"
                  rows={5}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className="ui-field__control ui-field__control--bare"
                />
              </MagneticField>

              <SendButton isSubmitting={isSubmitting} />
            </form>
          </div>

          {/* Right — Info panels (unchanged from original) */}
          <div className="contact-aside" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{ background: 'var(--bg-1)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.75rem' }}
            >
              <div className="label" style={{ marginBottom: '1.25rem' }}>Direct Contact</div>
              {[
                { label: 'Email', value: CONTACT_EMAIL, link: `mailto:${CONTACT_EMAIL}` },
                { label: 'Institution', value: 'R.H. Sapat College, Nashik', link: null },
                { label: 'Location', value: 'Nashik, Maharashtra, India', link: null },
              ].map(({ label, value, link }) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '0.25rem' }}>{label}</div>
                    {link ? (
                      <a href={link} style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-2)', textDecoration: 'none', wordBreak: 'break-all' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-2)')}
                      >{value}</a>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-2)' }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ padding: '1.25rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(129,140,248,0.2)', background: 'rgba(129,140,248,0.04)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
            >
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', marginTop: '6px', flexShrink: 0, boxShadow: '0 0 8px var(--accent)' }} />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-3)', lineHeight: 1.6 }}>
                Typical response within <span style={{ color: 'var(--text-1)' }}>24–48 hours</span>.
                For urgent academic matters, mention the timeline in your message.
              </p>
            </Motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
