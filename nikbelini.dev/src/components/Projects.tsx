
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <span className="eyebrow">SELECTED WORK</span>
        <h2>Featured Projects</h2>
        <p>
          Engineering intelligent systems and exploring
          applied artificial intelligence.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className="project-number">
              PROJECT / 0{index + 1}
            </div>

            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.tags?.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name}`}
            >
              Explore project <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
