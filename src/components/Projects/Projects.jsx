import { useState, useEffect, useRef } from "react";
import "./Projects.css";

const Projects = ({ projects }) => {
  if (!projects) return null;

  const [currentImageIndices, setCurrentImageIndices] = useState({});
  const [isPaused, setIsPaused] = useState({});
  const projectRefs = useRef([]);
  const intervalTime = 3000;

  useEffect(() => {
    projectRefs.current = projectRefs.current.slice(0, projects.length);
    const initialIndices = {};
    const initialPauseStates = {};
    projects.forEach((project) => {
      initialIndices[project.id] = 0;
      initialPauseStates[project.id] = false;
    });
    setCurrentImageIndices(initialIndices);
    setIsPaused(initialPauseStates);
  }, [projects]);

  useEffect(() => {
    const intervals = projects.map((project) => {
      if (project.images && project.images.length > 1) {
        return setInterval(() => {
          if (!isPaused[project.id]) {
            setCurrentImageIndices((prev) => ({
              ...prev,
              [project.id]: (prev[project.id] + 1) % project.images.length,
            }));
          }
        }, intervalTime);
      }
      return null;
    });

    return () => {
      intervals.forEach((interval) => {
        if (interval) clearInterval(interval);
      });
    };
  }, [projects, isPaused]);

  const handleDotClick = (projectId, index) => {
    setCurrentImageIndices((prev) => ({
      ...prev,
      [projectId]: index,
    }));
  };

  const handleMouseEnter = (projectId) => {
    setIsPaused((prev) => ({
      ...prev,
      [projectId]: true,
    }));
  };

  const handleMouseLeave = (projectId) => {
    setIsPaused((prev) => ({
      ...prev,
      [projectId]: false,
    }));
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-card"
              ref={(el) => (projectRefs.current[index] = el)}
            >
              <div className="project-content">
                <span className="project-title project-title-mobile">
                  {project.title}
                </span>

                <div className="project-image-wrapper">
                  {project.images && project.images.length > 0 && (
                    <div
                      className="project-image"
                      onMouseEnter={() => handleMouseEnter(project.id)}
                      onMouseLeave={() => handleMouseLeave(project.id)}
                    >
                      <img
                        src={project.images[currentImageIndices[project.id]]}
                        alt={`${project.title} - Screenshot ${
                          currentImageIndices[project.id] + 1
                        }`}
                        loading="lazy"
                      />

                      {project.images.length > 1 && (
                        <div className="slideshow-dots">
                          {project.images.map((_, dotIndex) => (
                            <button
                              key={dotIndex}
                              className={`dot ${
                                dotIndex === currentImageIndices[project.id]
                                  ? "active"
                                  : ""
                              }`}
                              onClick={() =>
                                handleDotClick(project.id, dotIndex)
                              }
                              aria-label={`Go to image ${dotIndex + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="project-content-container">
                  <div className="project-text">
                    <h3 className="project-title project-title-desktop">
                      {project.title}
                    </h3>
                    <div className="project-description">
                      <p>{project.description}</p>
                    </div>
                  </div>

                  <div className="project-footer">
                    <div className="project-tech-stack">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <i className="fab fa-github" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <i className="fas fa-link" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
