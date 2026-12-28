import { ArrowUpRight, Github, Lock } from "lucide-react";
import { motion as Motion, useReducedMotion } from "motion/react";

export default function ProjectCard({ project, index, isDragging }) {
  const hasDemo = Boolean(project.links.demo);
  const hasGithub = Boolean(project.links.github);
  const reduceMotion = useReducedMotion();

  /* Prevent link clicks while dragging */
  function handleLinkClick(e) {
    if (isDragging) e.preventDefault();
  }

  return (
    <Motion.article
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      tabIndex={0}
      aria-label={project.title}
    >
      {/* Top: number + category + status */}
      <div className="project-card__meta">
        <span className="mono">{project.number} / {project.category}</span>
        <span className="project-status">{project.status}</span>
      </div>

      {/* Title row */}
      <div className="project-card__title-row">
        <h3>{project.title}</h3>
        <span className="mono project-year">{project.year}</span>
      </div>

      {/* Description */}
      <p className="project-card__description">{project.description}</p>

      {/* Footer: tags + links */}
      <div className="project-card__footer">
        <div className="tag-list">
          {project.stack.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>

        <div className="project-card__links">
          {hasDemo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              draggable={false}
            >
              Live preview <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {hasGithub && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
              draggable={false}
            >
              <Github size={14} aria-hidden="true" /> Source code <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {project.privateRepo && (
            <span className="project-note project-note--private">
              <Lock size={11} aria-hidden="true" /> Private repository
            </span>
          )}
          {!hasDemo && !hasGithub && !project.privateRepo && (
            <span className="project-note">Links coming soon</span>
          )}
        </div>
      </div>
    </Motion.article>
  );
}
