import Image from "next/image";
import { projects } from "../content/projects";

export function ProjectShowcase() {
  return (
    <section id="projects" className="portfolio-shell detail-section" tabIndex={-1} aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="project-grid" role="list">
        {projects.map((project) => (
          <li className="project-card" key={project.id}>
            <a className="project-preview" href={project.href} aria-label={`Open ${project.name}`}>
              <Image src={project.image} alt={project.imageAlt} width={project.width} height={project.height} unoptimized />
            </a>
            <h3>{project.name.toLowerCase()}</h3>
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
