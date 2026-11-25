import Image from "next/image";
import Link from "next/link";
import { projects } from "../content/projects";
import { writingPath } from "../content/site";
import { writing } from "../content/writing";

export function ProjectShowcase() {
  return (
    <section id="projects" className="portfolio-shell detail-section" tabIndex={-1} aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="project-grid" role="list">
        {projects.map((project) => {
          const relatedEntry = "writingSlug" in project && writing.find(({ slug }) => slug === project.writingSlug);

          return (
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
              {"writingSlug" in project && <p>{project.contribution}</p>}
              {relatedEntry && <Link className="project-log text-link" href={writingPath(relatedEntry.slug)}>Read the GitTrek build log</Link>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
