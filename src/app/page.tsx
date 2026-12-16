import type { Metadata } from "next";
import Image from "next/image";
import arrowRight from "../../assets/arrow-right.svg";
import { getHomePage, toMetadata } from "../sanity/pages";
import AboutStats from "./about-stats";
import ContactSection from "./contact-section";
import ContactTalk from "./contact-talk";
import DolmenHero from "./dolmen-hero";
import FeaturedDevelopments from "./featured-developments";
import { BrushText, toLines } from "./heading";
import LatestUpdates from "./latest-updates";
import ProjectSlides from "./project-slides";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import SmartLink from "./smart-link";

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata((await getHomePage()).seo);
}

export default async function Home() {
  const { hero, about, latestDevelopments, featuredDevelopments, careers, updatesHeading } = await getHomePage();

  return (
    <div className="site-shell" id="top">
      <SiteHeader />

      <DolmenHero {...hero} />

      <section className="about-section" id="about" aria-labelledby="about-title">
        <h2 className="about-title" id="about-title">
          <BrushText heading={about.heading} mark="home" />
        </h2>

        <div className="about-content">
          <p className="about-statement">{about.statement}</p>

          <div className="about-copy">
            {toLines(about.text).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <SmartLink className="about-button" href={about.button.link}>
              {about.button.label}
              <Image src={arrowRight} alt="" aria-hidden="true" />
            </SmartLink>
          </div>
        </div>

        <AboutStats stats={about.stats} />
      </section>

      <ProjectSlides {...latestDevelopments} />

      <FeaturedDevelopments {...featuredDevelopments} />

      <ContactSection {...careers} />

      <LatestUpdates heading={updatesHeading} />

      <ContactTalk />

      <SiteFooter />
    </div>
  );
}
