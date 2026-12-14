import React, { useEffect, useRef } from 'react';
import { PixelProjectThumb } from './PixelArt';
import { retroSound } from '../utils/retroSound';

export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="quest-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="quest-modal__header">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span className="pixel-tag">{project.code}</span>
            <span className="cartridge-rank">{project.category.toUpperCase()}</span>
            <span className="cartridge-rank">{project.year}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="quest-modal__close"
            onClick={onClose}
            aria-label="Tutup detail proyek"
          >
            ✕
          </button>
        </div>

        <div className="quest-modal__content">
          <div>
            <h3 id="project-modal-title" className="section-title" style={{ marginBottom: '10px' }}>
              {project.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '1.3rem' }}>
              {project.shortDesc}
            </p>
          </div>

          {/* Pratinjau Proyek */}
          <div className="modal-carousel-box">
            <div className="cartridge-screen" style={{ aspectRatio: '16 / 9' }}>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="cartridge-img"
                />
              ) : (
                <PixelProjectThumb scene={project.thumbnailScene} />
              )}
              <span className="cartridge-category-pill">
                PREVIEW // {project.category.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Ringkasan Masalah & Solusi */}
          <div className="modal-info-cards">
            <div className="modal-block">
              <p className="modal-block__eyebrow">LATAR BELAKANG</p>
              <p style={{ margin: 0 }}>{project.theProblem}</p>
            </div>

            <div className="modal-block">
              <p className="modal-block__eyebrow">SOLUSI &amp; IMPLEMENTASI</p>
              <p style={{ margin: 0 }}>{project.howWeSolveIt}</p>
            </div>
          </div>

          <div className="modal-block">
            <p className="modal-block__eyebrow">FITUR UTAMA</p>
            <ul className="timeline-bullets" style={{ marginBottom: 0 }}>
              {project.keyFeatures.map((feature, idx) => (
                <li key={idx}>
                  <span className="timeline-diamond" aria-hidden="true">
                    ❖
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div className="tag-row" aria-label="Teknologi yang digunakan">
              {project.techStack.map((tech) => (
                <span key={tech} className="pixel-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn--vivid"
                onClick={() => retroSound.click()}
              >
                <span>Buka Repository GitHub</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                href="#contact"
                className="pixel-btn pixel-btn--primary"
                onClick={() => {
                  retroSound.click();
                  onClose();
                }}
              >
                <span>Hubungi Saya</span>
                <span className="btn-arrow" aria-hidden="true">
                  ▶
                </span>
              </a>
            </div>
          </div>

          {(onPrev || onNext) && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '10px',
                paddingTop: '12px',
                borderTop: '2px dashed var(--color-border-soft)',
              }}
            >
              <button
                type="button"
                className="pixel-btn pixel-btn--secondary"
                onClick={onPrev}
              >
                ← Proyek Sebelumnya
              </button>
              <button
                type="button"
                className="pixel-btn pixel-btn--secondary"
                onClick={onNext}
              >
                Proyek Berikutnya →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
