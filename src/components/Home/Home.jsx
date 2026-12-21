import React from 'react';
import { HashLink } from 'react-router-hash-link';
import About from '../About/About';
import Contact from '../Contact/Contact';
import FeaturedProjects from '../FeaturedProjects/FeaturedProjects';
import aboutData from '../../data/aboutData';

function Home() {
  const { hero } = aboutData;

  return (
    <>
      <section id="welcome-section" aria-labelledby="hero-heading">
        <div className="welcome-content">
          <div className="hero-grid">
            <div className="hero-text">
              {hero.name && <p className="hero-eyebrow">{hero.name}</p>}
              <h1 id="hero-heading">{hero.headline}</h1>
              <p className="hero-subtitle">{hero.subtitle}</p>

              {hero.tags && hero.tags.length > 0 && (
                <ul className="hero-tags" aria-label="Principais tecnologias">
                  {hero.tags.map((tag, index) => (
                    <li className="hero-tag" key={index}>
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <div className="hero-actions">
                <HashLink smooth to="/projects#" className="btn btn-primary">
                  {hero.primaryCtaLabel || 'Ver Projetos'}
                </HashLink>
                <HashLink smooth to="/#contact" className="btn btn-secondary">
                  {hero.secondaryCtaLabel || 'Contato / LinkedIn'}
                </HashLink>
              </div>
            </div>

            <div className="hero-avatar-wrapper">
              <img
                src="/assets/images/personal/Pedro_Foto_Profissional.jpeg"
                alt="Retrato profissional de Pedro Arthur Rodrigues"
                className="profile-picture"
              />
            </div>
          </div>
        </div>
      </section>
      <About />
      <FeaturedProjects />
      <Contact />
    </>
  );
}

export default Home;
