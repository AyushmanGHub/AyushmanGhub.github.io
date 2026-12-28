/**
 * Projects section rendering a responsive grid of featured repositories.
 */

import React from "react";
import PropTypes from "prop-types";

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-heading">
        My Key Projects
      </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3 className="project-card-title">{project.title}</h3>
            <p className="project-card-description">{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
};

Projects.propTypes = {
  projects: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Projects;
