import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getCareerPage, toMetadata, type CareerPage as CareerPageContent } from "../../sanity/pages";
import CareerApply from "../career-apply";
import { BrushText, toLines } from "../heading";
import ProjectHero from "../project-hero";
import ScrollReveal from "../scroll-reveal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata((await getCareerPage()).seo);
}

function BuildingIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M8 35V8.5L22 4v31M22 14h10v21M4 35h32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 12h4M13 18h4M13 24h4M26.5 20h1M26.5 26h1M15 35v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="30" height="22" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 11V8.5A2.5 2.5 0 0 1 17.5 6h5A2.5 2.5 0 0 1 25 8.5V11" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="26" cy="24" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M26 22.2v1.8l1.2 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons: Record<CareerPageContent["areas"][number]["icon"], ReactNode> = {
  building: <BuildingIcon />,
  briefcase: <BriefcaseIcon />,
};

export default async function CareerPage() {
  const { hero, discoverHeading, discoverText, areas, locations, positions, formFields, formImage, formMobileImage } =
    await getCareerPage();

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <ProjectHero {...hero} />
      <CareerApply
        locations={locations}
        positions={positions}
        formFields={formFields}
        formImage={formImage}
        formMobileImage={formMobileImage}
      />
      <section className="career-discover" aria-labelledby="career-discover-title">
        <div className="career-discover-intro" data-reveal>
          <h2 id="career-discover-title">
            <BrushText heading={{ text: discoverHeading }} />
          </h2>
          {toLines(discoverText).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="career-discover-areas">
          {areas.map((area) => (
            <article className="career-discover-area" key={area.key} data-reveal>
              <span className="career-discover-icon">{icons[area.icon]}</span>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
