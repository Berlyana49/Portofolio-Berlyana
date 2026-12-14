import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import PixelBotWidget from './components/PixelBotWidget';
import { PROFILE_DATA, PROJECTS } from './data/portfolioData';
import { retroSound } from './utils/retroSound';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      retroSound.setEnabled(next);
      if (next) retroSound.open();
      return next;
    });
  };

  const handleOpenProjectById = (projectId) => {
    const found = PROJECTS.find((item) => item.id === projectId);
    if (found) {
      retroSound.open();
      setActiveProject(found);
    }
  };

  useEffect(() => {
    const sectionIds = ['about', 'skills', 'projects', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        activeSection={activeSection}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
      />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          activeProject={activeProject}
          onSelectProject={setActiveProject}
        />
        <ContactSection />
      </main>

      <footer className="rpg-footer">
        <div className="container rpg-footer__inner">
          <span>
            © 2026 {PROFILE_DATA.name} • SMKN 6 Kota Tangerang Selatan (RPL)
          </span>
          <a
            href="#top"
            className="pixel-btn pixel-btn--secondary"
            style={{ minHeight: '40px', padding: '6px 14px', fontSize: '0.72rem' }}
            onClick={() => retroSound.click()}
          >
            ▲ Back to Start
          </a>
        </div>
      </footer>

      <PixelBotWidget onOpenProjectById={handleOpenProjectById} />
    </>
  );
}
