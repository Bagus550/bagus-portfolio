import { projects } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  return (
    <section className="section section--bordered container" id="work">
      <SectionHeading
        number="02"
        eyebrow="SELECTED WORK"
        title="A few things I've been working on."
        description="A selection of experiments and products. Some are still evolving — the process is part of the work."
      />
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}