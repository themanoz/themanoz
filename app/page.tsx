import { ContactFooter } from "../components/contact-footer";
import { HomeHero } from "../components/home-hero";
import { PageFrame } from "../components/page-frame";
import { PortfolioDetails } from "../components/portfolio-details";
import { SkillsStrip } from "../components/skills-strip";
import { StructuredData } from "../components/structured-data";
import { ThemeToggle } from "../components/theme-toggle";
import { pageMetadata, profileStructuredData, siteDescription, siteOrigin, siteTitle, writingPath } from "../content/site";
import { writing } from "../content/writing";

export const metadata = pageMetadata({ path: "/", title: siteTitle, description: siteDescription });

const homeLinks = [
  { label: "Intro", href: "#intro", reaction: "intro" },
  { label: "Experience", href: "#experience", reaction: "work" },
  { label: "Projects", href: "#projects", reaction: "projects" },
  { label: "Skills", href: "#skills", reaction: "skills" },
  { label: "Writing", href: writingPath(writing[0].slug), reaction: "writing" },
] as const;

export default function Home() {
  return (
    <PageFrame footer={<ContactFooter navigation={[...homeLinks, { label: "Education", href: "#education" }]} />}>
      {siteOrigin && <StructuredData data={profileStructuredData(siteOrigin)} />}
      <div className="portfolio-grid">
        <header className="portfolio-shell home-header">
          <ThemeToggle />
          <nav aria-label="Portfolio">
            <ul role="list">
              {homeLinks.map(({ label, href, reaction }) => (
                <li key={href}><a href={href} data-mascot-reaction={reaction}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </header>
        <HomeHero />
        <SkillsStrip />
        <PortfolioDetails />
      </div>
    </PageFrame>
  );
}
