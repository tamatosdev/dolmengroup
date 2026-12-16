import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getImageProps } from "next/image";
import { getOurGroupPage, toMetadata, type OurGroupPage as OurGroupPageContent } from "../../sanity/pages";
import GroupMilestones from "../group-milestones";
import GroupStrip from "../group-strip";
import { BrushText } from "../heading";
import ScrollReveal from "../scroll-reveal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata((await getOurGroupPage()).seo);
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M9 42V9.5L27 5v37M27 17h12v25M5 42h38" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 14h6M15 21h6M15 28h6M32 24h2M32 31h2M18 42v-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="18" cy="16" r="7" stroke="currentColor" strokeWidth="2.2" />
      <path d="M5 40c0-7.2 5.8-13 13-13s13 5.8 13 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M29 9.6a7 7 0 0 1 0 12.8M35 27.8c4.7 1.9 8 6.6 8 12.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="7" y="30" width="7" height="12" rx="3.5" stroke="currentColor" strokeWidth="2.2" />
      <rect x="20.5" y="24" width="7" height="18" rx="3.5" stroke="currentColor" strokeWidth="2.2" />
      <rect x="34" y="18" width="7" height="24" rx="3.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M7 22 19 12l7 5L40 6M32 6h8v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons: Record<OurGroupPageContent["impacts"][number]["icon"], ReactNode> = {
  building: <BuildingIcon />,
  people: <PeopleIcon />,
  growth: <GrowthIcon />,
};

export default async function OurGroupPage() {
  const {
    heroImage,
    heroMobileImage,
    heroTitle,
    statement,
    stripImages,
    milestonesHeading,
    milestones,
    impactHeading,
    impacts,
  } = await getOurGroupPage();
  const heroCommon = { alt: "", fill: true, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: heroDesktop } = getImageProps({ ...heroCommon, src: heroImage });
  const { props: heroMobile } = getImageProps({ ...heroCommon, src: heroMobileImage });

  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <section className="group-hero" aria-label="Dolmen Group">
        {/* Art direction: portrait screens get the tall mobile photo; each screen
            downloads only the one it shows. */}
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={encodeURI(heroMobile.src)} />
          <img {...heroDesktop} alt="" className="group-hero-image" />
        </picture>
        {/* The hero photo already carries the Dolmen logo. */}
        <h1 className="sr-only">{heroTitle}</h1>
      </section>

      <section className="group-statement" aria-labelledby="group-statement-title">
        <h2 className="group-statement-title" id="group-statement-title" data-reveal>
          <BrushText heading={statement} />
        </h2>
        <GroupStrip images={stripImages} />
      </section>

      <GroupMilestones heading={milestonesHeading} milestones={milestones} />

      <section className="group-impact" aria-labelledby="group-impact-title">
        <h2 className="group-impact-title" id="group-impact-title" data-reveal>
          <BrushText heading={impactHeading} mark="color" />
        </h2>
        <div className="group-impact-grid">
          {impacts.map((impact) => (
            <article className="group-impact-card" key={impact.key} data-reveal>
              <span className="group-impact-icon">{icons[impact.icon]}</span>
              <h3>{impact.title}</h3>
              <p>{impact.text}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
