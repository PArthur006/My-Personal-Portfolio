import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './About.css';

import skillsData from '../../data/skillsData';
import aboutData from '../../data/aboutData';

function About() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const totalSkillCategories = skillsData.length;
  const activeCategory = skillsData[activeSkillIndex];

  const handlePrevSkills = () => {
    setActiveSkillIndex((prev) => (prev - 1 + totalSkillCategories) % totalSkillCategories);
  };

  const handleNextSkills = () => {
    setActiveSkillIndex((prev) => (prev + 1) % totalSkillCategories);
  };

  return (
    <section id="about">
      <div className="about-container">
        <h2>Sobre Mim</h2>

        {/* Resumo Profissional enxuto */}
        <div className="about-summary-block">
          <p>{aboutData.summary}</p>
        </div>

        {/* Timeline de Experiência Profissional */}
        <div className="about-subsection">
          <h3 className="about-subsection-title">Experiência Profissional</h3>
          <div className="timeline-list">
            {aboutData.experiences.map((exp, idx) => (
              <article className="timeline-item" key={idx}>
                <div className="experience-header">
                  <div>
                    <h4>{exp.role}</h4>
                    <span className="experience-company">{exp.company}</span>
                  </div>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <ul>
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Carrossel de Habilidades Técnicas com navegação aprimorada e centralizada */}
        <div className="skills-section">
          <h3 className="about-subsection-title">Habilidades Técnicas</h3>

          <div className="skills-tabs" role="tablist" aria-label="Categorias de habilidades técnicas">
            {skillsData.map((category, idx) => (
              <button
                key={category.category}
                type="button"
                role="tab"
                aria-selected={idx === activeSkillIndex}
                className={`skills-tab-btn ${idx === activeSkillIndex ? 'active' : ''}`}
                onClick={() => setActiveSkillIndex(idx)}
              >
                {category.category}
              </button>
            ))}
          </div>

          <div className="skills-carousel-stage">
            <button
              type="button"
              className="skills-nav-btn"
              onClick={handlePrevSkills}
              aria-label="Categoria anterior de habilidades"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            <div className="skills-slide-viewport" key={activeSkillIndex} role="tabpanel">
              <div className="skills-cards-centered">
                {activeCategory.skills.map((skill, index) => (
                  <div className="skill-item" key={index}>
                    {skill.IconComponent ? (
                      <skill.IconComponent size={22} className="skill-icon" aria-hidden="true" />
                    ) : (
                      <span className="skill-text-icon">{skill.textIcon}</span>
                    )}
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="skills-nav-btn"
              onClick={handleNextSkills}
              aria-label="Próxima categoria de habilidades"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>

          <div className="skills-dots" aria-hidden="true">
            {skillsData.map((category, idx) => (
              <button
                key={category.category}
                type="button"
                tabIndex={-1}
                className={`skills-dot ${idx === activeSkillIndex ? 'active' : ''}`}
                onClick={() => setActiveSkillIndex(idx)}
              />
            ))}
          </div>
        </div>

        {/* Formação Acadêmica & Idiomas abaixo das Habilidades Técnicas */}
        <div className="about-credentials-grid">
          <div className="credentials-card">
            <h3>Formação Acadêmica</h3>
            <ul className="education-list">
              {aboutData.education.map((edu, idx) => (
                <li key={idx}>
                  <span className="education-course">{edu.course}</span>
                  <span className="education-meta">
                    {edu.institution} · {edu.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="credentials-card">
            <h3>Idiomas</h3>
            <ul className="languages-list">
              {aboutData.languages.map((lang, idx) => (
                <li key={idx} className="language-item">
                  <span className="language-name">{lang.name}</span>
                  <span className="language-level">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
