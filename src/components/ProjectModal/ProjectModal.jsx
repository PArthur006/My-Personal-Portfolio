import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './ProjectModal.css';

function ProjectModal({ project, onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (!project) {
      setIsOpen(false);
      return;
    }

    setImageIndex(0);
    const timer = setTimeout(() => setIsOpen(true), 10);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const images =
    project.carouselImages && project.carouselImages.length > 0
      ? project.carouselImages
      : project.imageUrl
        ? [project.imageUrl]
        : [];

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Fechar detalhes do projeto"
        >
          ✕
        </button>
        <h2 id="modal-project-title">{project.title}</h2>

        {images.length > 0 ? (
          <div className="modal-gallery">
            <div className="carousel-image-wrapper">
              <img
                src={images[imageIndex]}
                alt={`${project.title} — captura ${imageIndex + 1}`}
                className="carousel-image"
              />
            </div>
            {images.length > 1 && (
              <div className="modal-gallery-controls">
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Imagem anterior"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <span className="modal-gallery-counter">
                  {imageIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Próxima imagem"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="project-card-placeholder modal-placeholder">
            <span className="project-category-pill">{project.category}</span>
            <span className="project-placeholder-title">{project.title}</span>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="technologies modal-technologies">
            {project.technologies.map((tech, i) => (
              <span key={i} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        )}

        <p>{project.description}</p>

        {(project.githubUrl !== '#' || project.liveUrl !== '#') && (
          <div className="project-links">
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
    </div>
  );
}

export default ProjectModal;
