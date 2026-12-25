import { ArrowUpRight, Github, Lock } from "lucide-react";
import Reveal from "./Reveal";

export default function ProjectCard({ project, index }) {
  const hasDemo = Boolean(project.links.demo);
  const hasGithub = Boolean(project.links.github);

  return (
    <Reveal delay={index * 0.08}>
      <article className="project-card">
        <a
          className="project-card__visual"
          href={hasDemo ? project.links.demo : `#${project.id}`}
          onClick={!hasDemo ? (event) => event.preventDefault() : undefined}
          target={hasDemo ? "_blank" : undefined}
          rel={hasDemo ? "noreferrer" : undefined}
          aria-label={`${project.title} project preview`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className={project.useWebPreview ? "web-preview-img" : undefined}
          />
          <span className="project-card__open">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>

        <div className="project-card__details">
          <div className="project-card__topline">
            <span className="mono">{project.number} / {project.category}</span>
            <span className="project-status">{project.status}</span>
          </div>
          <div className="project-card__title-row">
            <h3>{project.title}</h3>
            <span className="mono project-year">{project.year}</span>
          </div>
          <p className="project-card__description">{project.description}</p>
          <div className="tag-list">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
          <div className="project-card__links">
            {hasDemo && (
              <a href={project.links.demo} target="_blank" rel="noreferrer">
                Live preview <ArrowUpRight size={14} />
              </a>
            )}
            {hasGithub && (
              <a href={project.links.github} target="_blank" rel="noreferrer">
                <Github size={14} /> Source code <ArrowUpRight size={14} />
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
      </article>
    </Reveal>
  );
}
