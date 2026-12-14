import React, { useState } from 'react';
import { PixelBrandHeart, PixelIcon } from './PixelArt';
import { retroSound } from '../utils/retroSound';

const NAV_LINKS = [
  { href: '#about', label: 'About', code: '01' },
  { href: '#skills', label: 'Skills', code: '02' },
  { href: '#projects', label: 'Projects', code: '03' },
  { href: '#contact', label: 'Contact', code: '04' },
];

export default function Navbar({ activeSection, sfxEnabled, onToggleSfx }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    retroSound.click();
    setMenuOpen(false);
  };

  return (
    <header className="rpg-navbar">
      <div className="container rpg-navbar__inner">
        <a
          href="#top"
          className="rpg-brand"
          onClick={() => retroSound.click()}
          aria-label="Kembali ke atas halaman portofolio Berlyana Avriliyanti"
        >
          <span className="rpg-brand__badge">
            <PixelBrandHeart size={22} />
          </span>
          <span className="rpg-brand__text">
            <span className="rpg-brand__name">BERLYANA.DEV</span>
            <span className="rpg-brand__sub">RPL • WEB &amp; MOBILE</span>
          </span>
        </a>

        <nav className="rpg-nav-desktop" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`rpg-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="nav-caret" aria-hidden="true">
                  ▶
                </span>
                <span>
                  {item.code} {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="rpg-nav-actions">
          <button
            type="button"
            className="sfx-toggle"
            aria-pressed={sfxEnabled}
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'Matikan efek suara retro' : 'Aktifkan efek suara retro'}
          >
            <PixelIcon name={sfxEnabled ? 'sound-on' : 'sound-off'} size={16} />
            <span>
              <span className="sfx-prefix">SFX: </span>
              {sfxEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => {
              retroSound.click();
              setMenuOpen((prev) => !prev);
            }}
          >
            <PixelIcon name="menu" size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-menu" className="rpg-nav-mobile" aria-label="Menu navigasi seluler">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`rpg-nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span className="nav-caret" aria-hidden="true">
                  ▶
                </span>
                <span>
                  {item.code} // {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
