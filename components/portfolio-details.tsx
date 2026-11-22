import Image from "next/image";
import { profile } from "../content/profile";
import { ProjectShowcase } from "./project-showcase";

export function PortfolioDetails() {
  return (
    <>
      <section id="experience" className="portfolio-shell detail-section experience-section" tabIndex={-1} aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="detail-body">
          {profile.experience.roles.map((role) => (
            <article className="experience-row" key={role.title}>
              <header className="experience-role">
                <div className="institution-identity">
                  <span className="experience-logo">
                    <Image src="/experience/wexa.png" alt="" width={180} height={202} unoptimized />
                  </span>
                  <div>
                    <h3>{role.title}</h3>
                    <p className="experience-company">{profile.experience.company}</p>
                  </div>
                </div>
                <div className="experience-meta">
                  <p className="row-date">
                    <time dateTime={role.start.month}>{role.start.label}</time>
                    {" – "}
                    {role.end ? <time dateTime={role.end.month}>{role.end.label}</time> : "Present"}
                  </p>
                  <p>{profile.experience.location}</p>
                </div>
              </header>
              <ul className="experience-points" role="list">
                {role.highlights.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ProjectShowcase />

      <section id="skills" className="portfolio-shell detail-section" tabIndex={-1} aria-labelledby="skills-title">
        <h2 id="skills-title">Technical Skills</h2>
        <dl className="skill-list detail-body">
          {profile.skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className="portfolio-shell detail-section education" tabIndex={-1} aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <ul className="education-programs" role="list">
          {profile.education.programs.map(({ title, field, startYear, date, month }, index) => (
            <li className="education-entry" key={month}>
              <span className="education-marker" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11v5c3 2.7 9 2.7 12 0v-5m4-2v5" />
                </svg>
              </span>
              <div className="education-school">
                <h3>{index === 0 ? profile.education.school : title}</h3>
                <p className="education-timeline">
                  <span className="education-period">
                    <time dateTime={startYear}>{startYear}</time>
                    {"–"}
                    <time dateTime={month} aria-label={date}>{month.slice(0, 4)}</time>
                  </span>
                  {index === 0 && <span>{title}</span>}
                  {field && <span>{field}</span>}
                </p>
                {index === 0 && (
                  <>
                    <p className="education-location">{profile.education.location}</p>
                    <ul className="education-badges" role="list" aria-label="Technical skills">
                      {profile.skills.flatMap<string>(({ items }) => items).map((skill) => (
                        <li className="education-badge" key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
