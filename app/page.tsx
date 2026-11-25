import { ContactFooter } from "../components/contact-footer";
import { HomeHero } from "../components/home-hero";
import { HomeNavigation } from "../components/home-navigation";
import { PageFrame } from "../components/page-frame";
import { PortfolioDetails } from "../components/portfolio-details";
import { SkillsStrip } from "../components/skills-strip";
import { StructuredData } from "../components/structured-data";
import { pageMetadata, profileStructuredData, siteDescription, siteOrigin, siteTitle, writingPath } from "../content/site";
import { writing } from "../content/writing";

export const metadata = pageMetadata({ path: "/", title: siteTitle, description: siteDescription });

const sectionLinks = [
  { label: "Intro", href: "#intro", reaction: "intro" },
  { label: "Experience", href: "#experience", reaction: "work" },
  { label: "Projects", href: "#projects", reaction: "projects" },
  { label: "Skills", href: "#skills", reaction: "skills" },
] as const;

const latestWriting = writing.at(0);
const homeLinks = latestWriting
  ? [...sectionLinks, { label: "Writing", href: writingPath(latestWriting.slug), reaction: "writing" }]
  : sectionLinks;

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
