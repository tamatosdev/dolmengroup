import Image from "next/image";
import Link from "next/link";
import groveProjectImage from "../../assets/grove-project-image.jpg";
// Same photo as the Dolmen City Islamabad page hero.
import dolmenIslamabadProject from "../../assets/Dolmen City Islamabad page/web/hero-updated-2.jpg";
import { projectPage } from "./project-pages";
import { SHOW_DOLMEN_CITY_ISLAMABAD } from "./project-visibility";

type ProjectSlide = {
  image: typeof groveProjectImage;
  title: string;
  /** object-position for the photo, when its subject is not in the middle. */
  imagePosition?: string;
  /** A little extra shade, for bright, busy photos behind the white title. */
  shaded?: boolean;
};

const slides: ProjectSlide[] = [
  {
    image: groveProjectImage,
    title: "Grove Residency Karachi",
  },
  ...(SHOW_DOLMEN_CITY_ISLAMABAD
    ? [
        {
          image: dolmenIslamabadProject,
          title: "Dolmen City Islamabad",
          // Left of centre so the client's offices (top left) stay in view on phones;
          // vertically centred so wide screens keep both the offices and the mosque.
          imagePosition: "22% 50%",
          shaded: true,
        } satisfies ProjectSlide,
      ]
    : []),
];

export default function ProjectSlides() {
  return (
    <section className="latest-developments" aria-labelledby="latest-developments-title">
      <h2 className="latest-developments-title" id="latest-developments-title">
        Latest Developments
      </h2>

      <div className="project-slides">
        {slides.map((slide, index) => {
          const href = projectPage(slide.title);

          return (
            <article className={`project-slide${slide.shaded ? " is-shaded" : ""}`} key={slide.title}>
              <Image
                className="project-slide-background"
                src={slide.image}
                alt=""
                fill
                sizes="100vw"
                priority={index === 0}
                style={slide.imagePosition ? { objectPosition: slide.imagePosition } : undefined}
              />
              <h3 className="project-slides-title">{slide.title}</h3>
              {href ? (
                // Covers the whole slide so the image and title both open the project page.
                <Link className="project-slide-link" href={href} aria-label={slide.title} />
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
