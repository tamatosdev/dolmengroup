import type { CSSProperties } from "react";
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
  /**
   * object-position on very wide, short windows (wider than 9:4), where the photo
   * is cropped hard top and bottom; e.g. pin the top edge to keep a subject there.
   */
  wideImagePosition?: string;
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
          // Windows wider than 9:4 can't show both: keep the offices (just below the
          // photo's top edge, ~9% down) fully in view and let the bottom crop.
          // The photo is 1600×899, so its height is 56.19vw; -4.2vw lifts it by ~7.5%.
          wideImagePosition: "22% -4.2vw",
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
            <article
              className={`project-slide${slide.shaded ? " is-shaded" : ""}`}
              key={slide.title}
              style={
                {
                  ...(slide.imagePosition ? { "--slide-image-position": slide.imagePosition } : {}),
                  ...(slide.wideImagePosition ? { "--slide-image-position-wide": slide.wideImagePosition } : {}),
                } as CSSProperties
              }
            >
              <Image
                className="project-slide-background"
                src={slide.image}
                alt=""
                fill
                sizes="100vw"
                priority={index === 0}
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
