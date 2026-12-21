import React, { useMemo, useState } from 'react';
import { projectsData } from '../../data/projectsData';
import coursesData from '../../data/coursesData';
import Courses from '../Courses/Courses';
import Projects from '../Projects/Projects';
import ProjectModal from '../ProjectModal/ProjectModal';
import './ProjectsPage.css';
import Certifications from '../Certifications/Certifications';

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(projectsData.map((project) => project.category)))],
    []
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const filteredProjects =
    activeCategory === 'Todos'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  const filteredCourses =
    activeCategory === 'Todos'
      ? coursesData
      : coursesData.filter(
          (course) => course.categories && course.categories.includes(activeCategory)
        );

  return (
    <div className="portfolio-page">
      <div className="category-tabs" role="tablist" aria-label="Filtrar projetos por área">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => handleCategoryChange(category)}
            className={activeCategory === category ? 'active' : ''}
          >
            {category}
          </button>
        ))}
      </div>
      <div key={activeCategory} className="category-content-transition">
        <Projects projects={filteredProjects} onProjectClick={handleProjectClick} />
        <Certifications />
        <Courses courses={filteredCourses} />
      </div>
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}

export default ProjectsPage;
