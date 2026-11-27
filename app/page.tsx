import { ContactFooter } from "../components/contact-footer";
import { HomeHero } from "../components/home-hero";
import { HomeNavigation } from "../components/home-navigation";
import { PageFrame } from "../components/page-frame";
import { PortfolioDetails } from "../components/portfolio-details";
import { SkillsStrip } from "../components/skills-strip";
import { StructuredData } from "../components/structured-data";
import { pageMetadata, profileStructuredData, siteDescription, siteOrigin, siteTitle } from "../content/site";

export const metadata = pageMetadata({ path: "/", title: siteTitle, description: siteDescription });

const homeLinks = [
  { label: "Intro", href: "#intro", reaction: "intro" },
  { label: "Experience", href: "#experience", reaction: "work" },
  { label: "Projects", href: "#projects", reaction: "projects" },
  { label: "Skills", href: "#skills", reaction: "skills" },
  { label: "Writing", href: "/writing/", reaction: "writing" },
] as const;

export default function Home() {
  return (
    <PageFrame
      contentClassName="portfolio-grid"
      header={<HomeNavigation links={homeLinks} />}
      footer={<ContactFooter navigation={[...homeLinks, { label: "Education", href: "#education" }]} />}
    >
      {siteOrigin && <StructuredData data={profileStructuredData(siteOrigin)} />}
      <HomeHero />
      <SkillsStrip />
      <PortfolioDetails />
    </PageFrame>
  );
}
