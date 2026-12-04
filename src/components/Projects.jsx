import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  X,
} from 'lucide-react';
import { projectsList } from '../data/projects';
import { useModalBehavior } from '../hooks/usePortfolioHelpers';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

function ProjectDetailModal({ project, onClose }) {
  useModalBehavior(Boolean(project), onClose);
  const [shotIndex, setShotIndex] = useState(0);

  useEffect(() => {
    setShotIndex(0);
  }, [project]);

  if (!project) return null;

  const screenshots =
    project.screenshots?.length > 0 ? project.screenshots : project.image ? [project.image] : [];

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-info">
            <span className="tag-pill tag-pill--accent">{project.category}</span>
            <h3 className="modal-title">{project.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-media-stage">
          <div className="modal-image-wrapper">
            <SmartImage
              src={screenshots[shotIndex] || ''}
              alt={`${project.title} screenshot`}
              placeholderTitle={`${project.title} Preview`}
              placeholderHint={
                screenshots[shotIndex]
                  ? `Upload screenshot at public${screenshots[shotIndex]}`
                  : 'Add screenshot path in src/data/projects.js'
              }
              icon={FolderGit2}
              className="modal-smart-image"
            />
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-btn--prev"
                  onClick={() =>
                    setShotIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                  }
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-btn--next"
                  onClick={() => setShotIndex((prev) => (prev + 1) % screenshots.length)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={20} />
                </button>
                <span className="gallery-counter">
                  {shotIndex + 1} / {screenshots.length}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="modal-details-body">
          <p className="modal-description">{project.fullDescription || project.shortDescription}</p>

          {project.highlights?.length > 0 && (
            <div className="modal-subsection">
              <h4>Key Highlights</h4>
              <ul className="clean-bullet-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-subsection">
            <h4>Technologies Used</h4>
            <div className="tech-tags-row">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer-actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Github size={16} /> GitHub Repository
            </a>
          ) : (
            <span className="link-pending-note">
              GitHub link not yet added in <code>src/data/projects.js</code>
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : (
            <span className="link-pending-note">Live demo link optional</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="05 / Selected Work"
          title="Projects"
          subtitle="Practical software applications engineered for usability, clarity, and real-world impact."
        />

        <div className="projects-grid">
          {projectsList.map((project) => (
            <article key={project.id} className="surface-card project-card reveal">
              <div className="project-thumb-wrap">
                <SmartImage
                  src={project.image}
                  alt={project.title}
                  placeholderTitle={project.title}
                  placeholderHint={`Add screenshot at public${project.image}`}
                  icon={FolderGit2}
                  aspectRatio="16 / 10"
                  onClick={() => setSelectedProject(project)}
                />
                <span className="project-category-badge">{project.category}</span>
              </div>

              <div className="project-card-body">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.shortDescription}</p>

                <div className="tech-tags-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={15} /> View Details
                  </button>

                  <div className="project-icon-links">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-link-btn"
                        aria-label={`${project.title} GitHub repository`}
                        title="GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                    ) : (
                      <span
                        className="icon-link-btn is-muted"
                        title="Add GitHub URL in src/data/projects.js"
                        aria-label="GitHub link pending"
                      >
                        <Github size={16} />
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-link-btn"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    ) : (
                      <span
                        className="icon-link-btn is-muted"
                        title="Add Live Demo URL in src/data/projects.js"
                        aria-label="Live demo link pending"
                      >
                        <ExternalLink size={16} />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
