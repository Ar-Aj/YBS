'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CONTACT_RECIPIENT, sendContactInquiry } from '@/lib/contact-email';
import { Button } from '@/components/ui/Button';
import styles from './ContactForm.module.css';

type FormData = {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  honeypot: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

export function ContactForm() {
  const submitting = useRef(false);
  const [data, setData] = useState<FormData>({
    name: '', email: '', phone: '', countryCode: '+1', honeypot: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function validate(data: FormData): boolean {
    const errs: Errors = {};
    if (!data.name.trim()) errs.name = 'Full name is required.';
    if (!data.email.trim()) errs.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!/^\+[1-9]\d{0,2}$/.test(data.countryCode.trim())) errs.countryCode = 'Enter a country calling code, for example +1.';
    const digits = data.phone.replace(/\D/g, '');
    if (!digits) errs.phone = 'Phone number is required.';
    else if (data.countryCode.trim() === '+1' && digits.length !== 10) errs.phone = 'Enter a 10-digit phone number for +1.';
    else if (digits.length < 4 || digits.length + data.countryCode.replace(/\D/g, '').length > 15) errs.phone = 'Please enter a valid phone number.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting.current) return;
    // Read the form itself so browser autofill is included even without a React change event.
    const fields = new window.FormData(e.currentTarget as HTMLFormElement);
    const submitted: FormData = {
      name: String(fields.get('name') ?? '').trim(),
      email: String(fields.get('email') ?? '').trim(),
      countryCode: String(fields.get('countryCode') ?? '').trim(),
      phone: String(fields.get('phone') ?? '').trim(),
      honeypot: String(fields.get('ybs_ref') ?? ''),
    };
    setData(submitted);
    if (!validate(submitted)) return;

    // Honeypot check
    if (submitted.honeypot) { setStatus('error'); return; }

    submitting.current = true;
    setStatus('sending');
    try {
      await sendContactInquiry(submitted);
      setStatus('success');
      setData({ name: '', email: '', phone: '', countryCode: '+1', honeypot: '' });
    } catch {
      // Keep the inquiry intact so the visitor can retry after a failure.
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  function update(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  if (status === 'success') {
    return (
      <div className={styles.success} role="alert">
        <div className={styles.successIcon}>✓</div>
        <h3>Request Sent</h3>
        <p>Thank you for requesting the detailed explainer video. We will be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form} aria-busy={status === 'sending'}>
      {/* Honeypot */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <input
          type="text"
          name="ybs_ref"
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other"
          value={data.honeypot}
          onChange={(e) => update('honeypot', e.target.value)}
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="contact-name" className={styles.srOnly}>Full Name</label>
          <div className={styles.fieldControl}>
        <input
          id="contact-name"
          name="name"
          required
          type="text"
          className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          placeholder=" "
          value={data.name}
          onChange={(e) => update('name', e.target.value)}
          autoComplete="name"
          aria-describedby={errors.name ? 'name-error' : undefined}
          aria-invalid={!!errors.name}
        />
          <span className={styles.placeholder} aria-hidden="true">Full name <span className={styles.required}>*</span></span>
          </div>
        {errors.name && <p id="name-error" role="alert" className={styles.error}>{errors.name}</p>}
      </div>

      <div className={styles.group}>
        <label htmlFor="contact-email" className={styles.srOnly}>Email Address</label>
          <div className={styles.fieldControl}>
        <input
          id="contact-email"
          name="email"
          required
          type="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          placeholder=" "
          value={data.email}
          onChange={(e) => update('email', e.target.value)}
          autoComplete="email"
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={!!errors.email}
        />
          <span className={styles.placeholder} aria-hidden="true">Email address <span className={styles.required}>*</span></span>
          </div>
        {errors.email && <p id="email-error" role="alert" className={styles.error}>{errors.email}</p>}
      </div>

      <div className={styles.phoneRow}>
        <div className={styles.group}>
          <label htmlFor="contact-country" className={styles.srOnly}>Country Code</label>
          <div className={styles.fieldControl}>
          <input id="contact-country" name="countryCode" type="tel" autoComplete="tel-country-code" required
            className={`${styles.input} ${errors.countryCode ? styles.inputError : ''}`}
            placeholder=" " value={data.countryCode}
            onChange={e => update('countryCode', e.target.value.replace(/[^+0-9]/g, ''))}
            onBlur={() => { const digits = data.countryCode.replace(/\D/g, ''); if (digits) update('countryCode', `+${digits}`); }}
            aria-invalid={!!errors.countryCode} aria-describedby={errors.countryCode ? 'country-error' : undefined} />
          <span className={styles.placeholder} aria-hidden="true">Code (+1) <span className={styles.required}>*</span></span>
          </div>
          {errors.countryCode && <p id="country-error" role="alert" className={styles.error}>{errors.countryCode}</p>}
        </div>
        <div className={styles.group}>
          <label htmlFor="contact-phone" className={styles.srOnly}>Phone Number</label>
          <div className={styles.fieldControl}>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" required
            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
            placeholder=" " value={data.phone}
            onChange={e => update('phone', e.target.value.replace(/[^0-9 ()-]/g, ''))}
            onBlur={() => { if (data.countryCode.trim() === '+1') { const digits = data.phone.replace(/\D/g, ''); if (digits.length === 10) update('phone', `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`); } }}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} />
          <span className={styles.placeholder} aria-hidden="true">Phone number <span className={styles.required}>*</span></span>
          </div>
          {errors.phone && <p id="phone-error" role="alert" className={styles.error}>{errors.phone}</p>}
        </div>
      </div>

      {/* Add a Privacy Policy link here once the client supplies the policy page. */}
      <p className={styles.privacy}>
        All inquiries are treated with the utmost confidentiality.
      </p>

      {status === 'error' && (
        <p className={styles.error} role="alert">
          We couldn&apos;t send your inquiry. Please try again, email{' '}
          <a href={`mailto:${CONTACT_RECIPIENT}`}>{CONTACT_RECIPIENT}</a>, or call{' '}
          <a href="tel:+19543838000">954-383-8000</a>.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        fullWidth
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending...' : 'Request Detailed Explainer Video'}
      </Button>
    </form>
  );
}
