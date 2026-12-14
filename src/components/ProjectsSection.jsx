import React, { useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { PixelProjectThumb } from './PixelArt';
import ProjectModal from './ProjectModal';
import { retroSound } from '../utils/retroSound';

const CATEGORIES = ['All', 'Web', 'Mobile'];

export default function ProjectsSection({ activeProject, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const lastOpenerRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleOpenProject = (project, event) => {
    retroSound.open();
    if (event?.currentTarget) {
      lastOpenerRef.current = event.currentTarget;
    }
    onSelectProject(project);
  };

  const handleCloseModal = () => {
    retroSound.click();
    onSelectProject(null);
    if (lastOpenerRef.current && typeof lastOpenerRef.current.focus === 'function') {
      window.requestAnimationFrame(() => {
        lastOpenerRef.current?.focus();
      });
    }
  };

  const handleStepProject = (direction) => {
    if (!activeProject) return;
    const currentIndex = PROJECTS.findIndex((item) => item.id === activeProject.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
    retroSound.click();
    onSelectProject(PROJECTS[nextIndex]);
  };

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header-simple">
          <p className="section-eyebrow">03 // PROJECTS</p>
          <h2 id="projects-heading" className="section-title">
            Karya <span className="section-title-accent">Web &amp; Mobile</span>
          </h2>
          <p className="section-lead">
            Klik kartu proyek untuk melihat ringkasan, fitur utama, teknologi, dan tautan GitHub.
          </p>
        </div>

        <div className="quest-controls">
          <div className="filter-group" role="group" aria-label="Filter kategori proyek">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-btn"
                aria-pressed={activeCategory === category}
                onClick={() => {
                  retroSound.click();
                  setActiveCategory(category);
                }}
              >
                {category === 'All' ? `All (${PROJECTS.length})` : category}
              </button>
            ))}
          </div>

          <span className="quest-count" aria-live="polite">
            Menampilkan {filteredProjects.length} proyek
          </span>
        </div>

        <div className="quest-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="cartridge-card cartridge-card--clickable"
              role="button"
              tabIndex={0}
              aria-label={`Buka detail proyek ${project.title}`}
              onClick={(event) => handleOpenProject(project, event)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleOpenProject(project, event);
                }
              }}
            >
              <div className="cartridge-top-grip">
                <span className="cartridge-code">
                  {project.code} • {project.category.toUpperCase()}
                </span>
                <span className="cartridge-rank">{project.year}</span>
              </div>

              <div className="cartridge-screen-wrap">
                <div className="cartridge-screen">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="cartridge-img"
                      loading="lazy"
                    />
                  ) : (
                    <PixelProjectThumb scene={project.thumbnailScene} />
                  )}
                  <span className="cartridge-category-pill">{project.category.toUpperCase()}</span>
                </div>
              </div>

              <div className="cartridge-body">
                <h3 className="cartridge-title">{project.title}</h3>
                <p className="cartridge-desc">{project.shortDesc}</p>

                <div className="tag-row" aria-label="Teknologi yang digunakan">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="pixel-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="cartridge-footer">
                  <span className="cartridge-year">GITHUB READY</span>
                  <button
                    type="button"
                    className="pixel-btn pixel-btn--primary"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleOpenProject(project, event);
                    }}
                  >
                    <span>Masuk Proyek</span>
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={handleCloseModal}
          onPrev={() => handleStepProject(-1)}
          onNext={() => handleStepProject(1)}
        />
      )}
    </section>
  );
}
