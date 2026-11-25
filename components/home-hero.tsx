import { contactEmail, contactLinks } from "../content/profile";
import { HeroMascot } from "./hero-mascot";

export function HomeHero() {
  return (
    <section id="intro" className="home-hero portfolio-shell" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-mascot">
        <div className="hero-mascot-stage">
          <HeroMascot />
          <span className="hero-mascot-caption" aria-hidden="true">
            Hey, want to get<br />to know me?
          </span>
          <div className="hero-mascot-pose mascot-work" aria-hidden="true" />
          <div className="hero-mascot-pose mascot-projects" aria-hidden="true" />
          <div className="hero-mascot-pose mascot-skills" aria-hidden="true" />
          <div className="hero-mascot-pose mascot-writing" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-identity">
        <h1 id="hero-title" className="hero-name">Hi, I’m Manoj Kumar</h1>
        <p className="hero-introduction">
          I build <em className="text-accent-italic">intelligent systems</em> for production with LLM engineering
          and agentic workflows. I connect AI agents to existing tools and build the pipelines that bring in the data they need.
        </p>
        <p className="hero-contact">
          Say hi at <a className="hero-contact-email" href={contactLinks.email}>{contactEmail}</a> or find me on{" "}
          <span className="hero-contact-social"><a href={contactLinks.x}>X</a> and <a href={contactLinks.github}>GitHub</a>.</span>
        </p>
      </div>
    </section>
  );
}
