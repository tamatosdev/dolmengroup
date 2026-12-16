import type { Metadata } from "next";
import { getProject, getProjectSlugs, toMetadata } from "../../sanity/pages";
import ProjectGallery from "../project-gallery";
import ProjectHero from "../project-hero";
import ProjectIntro from "../project-intro";
import ProjectStats from "../project-stats";
import ScrollReveal from "../scroll-reveal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { name, hero, seo } = await getProject((await params).slug);
  return toMetadata(seo, { title: `${name} | Dolmen Group`, description: hero.text });
}

export default async function ProjectPage({ params }: PageProps<"/[slug]">) {
  const { name, hero, intro, stats, gallery } = await getProject((await params).slug);

  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <ProjectHero {...hero} />
      <ProjectIntro {...intro} />
      {stats?.length ? <ProjectStats label={`${name} at a glance`} stats={stats} /> : null}
      {gallery?.slides?.length ? <ProjectGallery {...gallery} /> : null}
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
