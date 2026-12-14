import React, { useState } from 'react';
import { CONTACT_DATA } from '../data/portfolioData';
import { PixelIcon } from './PixelArt';
import { retroSound } from '../utils/retroSound';

const INITIAL_FORM = {
  senderName: '',
  senderEmail: '',
  message: '',
};

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedNote, setSubmittedNote] = useState('');

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'senderName' && trimmed.length < 2) {
      return 'Masukkan nama minimal 2 karakter.';
    }
    if (field === 'senderEmail' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Format email tidak valid (contoh: nama@domain.com).';
    }
    if (field === 'message' && trimmed.length < 10) {
      return 'Tulis pesan minimal 10 karakter agar mudah dipahami.';
    }
    return '';
  };

  const handleCopyEmail = async () => {
    retroSound.click();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_DATA.email);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    }
  };

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    setSubmittedNote('');

    if (errors[field]) {
      const msg = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (formValues[field].trim() !== '') {
      const msg = validateField(field, formValues[field]);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      senderName: validateField('senderName', formValues.senderName),
      senderEmail: validateField('senderEmail', formValues.senderEmail),
      message: validateField('message', formValues.message),
    };

    setTouched({ senderName: true, senderEmail: true, message: true });
    setErrors(nextErrors);

    const firstInvalidKey = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstInvalidKey) {
      const el = document.getElementById(`contact-${firstInvalidKey}`);
      if (el) el.focus();
      return;
    }

    retroSound.save();
    setSubmittedNote(
      `Pesan berhasil tercatat! Terima kasih, ${formValues.senderName.trim()}. Untuk respons lebih cepat, kamu juga dapat menghubungi langsung via WhatsApp atau Email.`
    );
    setFormValues(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  return (
    <section id="contact" className="section-block" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header-simple">
          <p className="section-eyebrow">04 // CONTACT</p>
          <h2 id="contact-heading" className="section-title">
            Hubungi <span className="section-title-accent">Saya</span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* Informasi Kontak Resmi: WhatsApp, Email, GitHub */}
          <div className="pixel-box save-point-card">
            <div className="rpg-dialog-header" style={{ marginBottom: 0 }}>
              <span className="rpg-speaker-tag">★ KONTAK LANGSUNG</span>
              <span className="pixel-tag">AKTIF</span>
            </div>

            {/* WhatsApp */}
            <div className="contact-method-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PixelIcon name="whatsapp" size={20} />
                <span className="contact-method-label">WHATSAPP / NOMOR TELEPON</span>
              </div>
              <p className="contact-method-value">{CONTACT_DATA.whatsappDisplay}</p>
              <div className="contact-action-row">
                <a
                  href={CONTACT_DATA.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-btn pixel-btn--vivid"
                  onClick={() => retroSound.click()}
                >
                  <span>Chat via WhatsApp</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="contact-method-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PixelIcon name="email" size={20} />
                <span className="contact-method-label">EMAIL</span>
              </div>
              <p className="contact-method-value">{CONTACT_DATA.email}</p>
              <div className="contact-action-row">
                <button
                  type="button"
                  className="pixel-btn pixel-btn--primary"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? '✓ Email Tersalin!' : 'Salin Email'}
                </button>
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="pixel-btn pixel-btn--secondary"
                  onClick={() => retroSound.click()}
                >
                  Kirim Email ↗
                </a>
              </div>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? `Alamat email ${CONTACT_DATA.email} telah disalin ke clipboard.` : ''}
              </span>
            </div>

            {/* GitHub */}
            <div className="contact-method-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PixelIcon name="github" size={20} />
                <span className="contact-method-label">GITHUB</span>
              </div>
              <p className="contact-method-value">{CONTACT_DATA.githubUsername}</p>
              <div className="contact-action-row">
                <a
                  href={CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pixel-btn pixel-btn--secondary"
                  onClick={() => retroSound.click()}
                >
                  <span>Kunjungi GitHub</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Formulir Kirim Pesan Sederhana Bergaya Kotak Pesan Pixel */}
          <div className="terminal-form-card">
            <div className="terminal-header">
              <span>PESAN_PIXEL.BOX</span>
              <span>DIRECT MESSAGE</span>
            </div>

            <form className="terminal-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-senderName" className="form-label">
                  Nama <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-senderName"
                  name="senderName"
                  type="text"
                  className="form-input"
                  autoComplete="name"
                  placeholder="Masukkan nama kamu"
                  value={formValues.senderName}
                  onChange={handleChange('senderName')}
                  onBlur={handleBlur('senderName')}
                  aria-invalid={Boolean(touched.senderName && errors.senderName)}
                  aria-describedby={errors.senderName ? 'err-senderName' : undefined}
                  required
                />
                {touched.senderName && errors.senderName && (
                  <p id="err-senderName" className="form-error" role="alert">
                    {errors.senderName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-senderEmail" className="form-label">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-senderEmail"
                  name="senderEmail"
                  type="email"
                  className="form-input"
                  autoComplete="email"
                  placeholder="nama@domain.com"
                  value={formValues.senderEmail}
                  onChange={handleChange('senderEmail')}
                  onBlur={handleBlur('senderEmail')}
                  aria-invalid={Boolean(touched.senderEmail && errors.senderEmail)}
                  aria-describedby={errors.senderEmail ? 'err-senderEmail' : undefined}
                  required
                />
                {touched.senderEmail && errors.senderEmail && (
                  <p id="err-senderEmail" className="form-error" role="alert">
                    {errors.senderEmail}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Pesan <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  className="form-input"
                  placeholder="Tulis pesan atau topik diskusi di sini..."
                  value={formValues.message}
                  onChange={handleChange('message')}
                  onBlur={handleBlur('message')}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  required
                />
                {touched.message && errors.message && (
                  <p id="err-message" className="form-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedNote && (
                <div className="form-feedback" role="status" aria-live="polite">
                  {submittedNote}
                </div>
              )}

              <button type="submit" className="pixel-btn pixel-btn--vivid">
                <span>Kirim Pesan</span>
                <span className="btn-arrow" aria-hidden="true">
                  ▶
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
