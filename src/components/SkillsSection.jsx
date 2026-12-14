import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { PixelSkillIcon } from './PixelArt';
import { retroSound } from '../utils/retroSound';

const totalSkills = SKILL_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

const SKILL_FILTERS = [
  { id: 'all', label: `Semua (${totalSkills})` },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'backend', label: 'Backend & Database' },
  { id: 'tools', label: 'Design, Docs & Workflow' },
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header-simple">
          <p className="section-eyebrow">02 // SKILLS</p>
          <h2 id="skills-heading" className="section-title">
            Keahlian <span className="section-title-accent">Teknis</span>
          </h2>
        </div>

        <div className="skill-tabs" role="group" aria-label="Filter kategori keahlian">
          {SKILL_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="skill-tab-btn"
              aria-pressed={selectedCategory === tab.id}
              onClick={() => {
                retroSound.click();
                setSelectedCategory(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="skill-categories-stack">
          {visibleCategories.map((category) => (
            <div key={category.id} className="skill-category-panel">
              <div className="skill-category-head">
                <h3 className="skill-category-title">{category.title}</h3>
                <span className="pixel-tag">{category.items.length} SKILL</span>
              </div>

              <div className="inventory-grid">
                {category.items.map((skill) => (
                  <article key={skill.id} className="inventory-slot">
                    <div className="inventory-slot__header">
                      <span className="inventory-icon-frame">
                        <PixelSkillIcon type={skill.icon} size={26} />
                      </span>
                      <div className="inventory-slot__info">
                        <h4 className="inventory-slot__name">{skill.name}</h4>
                        <span className="inventory-slot__badge">{skill.levelText}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
