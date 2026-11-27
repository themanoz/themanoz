import Image from "next/image";
import { projects } from "../content/projects";

export function ProjectShowcase() {
  return (
    <section id="projects" className="portfolio-shell detail-section" tabIndex={-1} aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="project-grid" role="list">
        {projects.map((project) => (
          <li className="project-card" key={project.id}>
            <a className="project-preview" href={project.href}>
              <picture>
                <source
                  srcSet={`${project.preview.compact} 360w, ${project.preview.full} 720w`}
                  sizes="(max-width: 31rem) calc(100vw - 3.625rem), (max-width: 40rem) 45vw, 17.625rem"
                />
                <Image src={project.preview.full} alt="" width={720} height={project.preview.height} unoptimized />
              </picture>
              <span className="project-preview-label">View demo<span className="sr-only"> for {project.name}</span></span>
            </a>
            <h3>{project.name.toLowerCase()}</h3>
            <p>{project.summary}</p>
            {project.id === "gittrek" && <p>{project.contribution}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
