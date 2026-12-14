import React, { useEffect, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { PixelMiniAvatar } from './PixelArt';
import { retroSound } from '../utils/retroSound';

export default function Hero() {
  const fullName = PROFILE_DATA.name;
  const fullRole = PROFILE_DATA.role;

  const [typedName, setTypedName] = useState('');
  const [typedRole, setTypedRole] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedName(fullName);
      setTypedRole(fullRole);
      setTypingDone(true);
      return undefined;
    }

    let nameIdx = 0;
    let roleIdx = 0;
    let timerId = null;

    const typeNext = () => {
      if (nameIdx < fullName.length) {
        nameIdx += 1;
        setTypedName(fullName.slice(0, nameIdx));
        timerId = window.setTimeout(typeNext, 42);
        return;
      }

      if (roleIdx < fullRole.length) {
        roleIdx += 1;
        setTypedRole(fullRole.slice(0, roleIdx));
        timerId = window.setTimeout(typeNext, 26);
        return;
      }

      setTypingDone(true);
    };

    timerId = window.setTimeout(typeNext, 180);

    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [fullName, fullRole]);

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-frame">
          <div className="hero-window-bar">
            <div className="hero-window-dots" aria-hidden="true">
              <span className="pixel-dot pixel-dot--rose" />
              <span className="pixel-dot pixel-dot--gold" />
              <span className="pixel-dot pixel-dot--mint" />
            </div>
            <span className="hero-window-title">BERLYANA.DEV</span>
            <span className="hero-status-pill">● RPL PORTFOLIO</span>
          </div>

          <div className="hero-grid">
            <div>
              <p className="hero-greeting">Halo! Saya</p>

              <h1 className="hero-name" aria-label={`${fullName} — ${fullRole}`}>
                <span aria-hidden="true">
                  {typedName}
                  {!typedRole && !typingDone && <span className="typewriter-caret" />}
                </span>
              </h1>

              <div className="hero-role-box" aria-hidden="true">
                <span>&gt;</span>
                <span>
                  {typedRole}
                  {(typedName === fullName || typingDone) && (
                    <span className="typewriter-caret" />
                  )}
                </span>
              </div>

              <p className="hero-tagline">
                Siswi RPL SMK Negeri 6 Kota Tangerang Selatan &amp; intern di PT Radar Teknologi.
              </p>

              <div className="hero-cta-row">
                <a
                  href="#projects"
                  className="pixel-btn pixel-btn--vivid"
                  onClick={() => retroSound.click()}
                >
                  <span>Lihat Proyek</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a
                  href="#contact"
                  className="pixel-btn pixel-btn--primary"
                  onClick={() => retroSound.click()}
                >
                  <span>Hubungi Saya</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ▶
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-scene-card">
              <div className="hero-photo-viewport">
                <img
                  src={PROFILE_DATA.portraitImage}
                  alt={PROFILE_DATA.portraitAlt}
                  className="hero-portrait-img"
                />
                <div className="hero-avatar-float" aria-hidden="true">
                  <PixelMiniAvatar size={36} />
                </div>
              </div>
              <div className="hero-scene-caption">
                <span>BERLYANA AVRILIYANTI</span>
                <span>SMKN 6 TANGSEL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
