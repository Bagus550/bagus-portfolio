import { ArrowUpRight, Github } from "lucide-react";
import { useState, useEffect } from "react";
import Reveal from "./Reveal";

function WebPreviewImage({ url, alt }) {
  const [imgSrc, setImgSrc] = useState(null);   // null = fetching, string = ready, false = error
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const apiUrl = `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false`;
    fetch(apiUrl)
      .then((r) => r.json())
      .then((json) => {
        const src = json?.data?.screenshot?.url;
        setImgSrc(src || false);
      })
      .catch(() => setImgSrc(false));
  }, [url]);

  return (
    <span className="web-preview-wrapper">
      {!imgLoaded && imgSrc !== false && (
        <span className="web-preview-skeleton" aria-hidden="true" />
      )}
      {imgSrc && (
        <img
          src={imgSrc}
          alt={alt}
          width="1280"
          height="800"
          className={`web-preview-img${imgLoaded ? " web-preview-img--visible" : ""}`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgSrc(false)}
        />
      )}
      {imgSrc === false && (
        <span className="web-preview-error" aria-label="Preview unavailable">
          <span aria-hidden="true">↗</span> {url.replace(/^https?:\/\//, "")}
        </span>
      )}
    </span>
  );
}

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
          {project.useWebPreview && hasDemo ? (
            <WebPreviewImage url={project.links.demo} alt={project.imageAlt} />
          ) : (
            <img src={project.image} alt={project.imageAlt} loading="lazy" />
          )}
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
            {!hasDemo && !hasGithub && <span className="project-note">Links coming soon</span>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
