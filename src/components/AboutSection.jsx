import React from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { PixelMiniAvatar } from './PixelArt';

export default function AboutSection() {
  return (
    <section id="about" className="section-block" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-simple">
          <p className="section-eyebrow">01 // ABOUT ME</p>
          <h2 id="about-heading" className="section-title">
            Tentang <span className="section-title-accent">Berlyana</span>
          </h2>
        </div>

        <div className="about-grid">
          {/* Panel Profil Sederhana & Rapi */}
          <article className="pixel-box rpg-dialog-panel">
            <div className="rpg-dialog-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="rpg-brand__badge" style={{ width: '34px', height: '34px' }}>
                  <PixelMiniAvatar size={24} />
                </span>
                <span className="rpg-speaker-tag">PROFIL SINGKAT</span>
              </div>
              <span className="pixel-tag">{PROFILE_DATA.handle}</span>
            </div>

            <p className="rpg-dialog-text">{PROFILE_DATA.bio}</p>

            <div className="quick-info-grid">
              {PROFILE_DATA.quickInfo.map((info) => (
                <div key={info.id} className="quick-info-card">
                  <div className="quick-info-card__top">
                    <span className="quick-info-card__label">{info.label}</span>
                    <span className="quick-info-card__badge">{info.badge}</span>
                  </div>
                  <p className="quick-info-card__value">{info.value}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Atribut Keahlian: Tampilan Kartu Badge Pixel (Tanpa Bar) */}
          <aside className="pixel-box-blush status-panel" aria-label="Atribut keahlian Berlyana">
            <h3 className="status-panel__title">ATRIBUT KEAHLIAN</h3>

            <div className="attr-badge-grid">
              {PROFILE_DATA.attributes.map((attr) => (
                <div key={attr.id} className="attr-chip-card">
                  <div className="attr-chip-card__left">
                    <span className="attr-chip-card__icon" aria-hidden="true">
                      {attr.symbol}
                    </span>
                    <span className="attr-chip-card__name">{attr.label}</span>
                  </div>

                  <div className="attr-chip-card__meta">
                    <span className="attr-chip-card__tag">{attr.tag}</span>
                    <span className="attr-chip-card__pct">{attr.percent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
