import React, { useState } from 'react';
import { getFeaturedProjects } from '../../data/projectsData';
import ProjectModal from '../ProjectModal/ProjectModal';
import '../Projects/Projects.css';

function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="featured-projects">
      <h2>Projetos em Destaque</h2>
      <div className="project-grid">
        {featuredProjects.map((project, index) => (
          <article
            className="project-card"
            key={index}
            tabIndex={0}
            role="button"
            aria-label={`Ver detalhes do projeto ${project.title}`}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            {project.imageUrl ? (
              <img src={project.imageUrl} alt={project.title} />
            ) : (
              <div className="project-card-placeholder">
                <span className="project-category-pill">{project.category}</span>
                <span className="project-placeholder-title">{project.title}</span>
              </div>
            )}
            <div className="project-info">
              <h3>{project.title}</h3>
              {project.technologies && project.technologies.length > 0 && (
                <div className="technologies">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
              )}
              <p>{project.description}</p>
              {(project.githubUrl !== '#' || project.liveUrl !== '#') && (
                <div className="project-links" onClick={(e) => e.stopPropagation()}>
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export default FeaturedProjects;
