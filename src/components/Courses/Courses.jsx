import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import './Courses.css';

function Courses({ courses }) {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <section id="courses">
      <h2>Formação & Cursos Relevantes</h2>
      <div className="courses-container">
        <div className="cert-list">
          {courses.map((course, index) => (
            <article className="cert-card" key={index}>
              <h4>
                <FaGraduationCap aria-hidden="true" className="course-icon" />
                {course.institution}
              </h4>
              <ul>
                {course.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
