import type { CSSProperties } from "react";
import Image from "next/image";
import type { DevelopmentSlide } from "../sanity/pages";
import SmartLink from "./smart-link";

/**
 * object-position for photos whose subject is in an upper corner. `wide` is for
 * windows wider than 9:4, which crop a 16:9 photo hard top and bottom: it keeps
 * the area just below the photo's top edge in view.
 */
const CORNER_FOCUS = {
  upperLeft: { normal: "22% 50%", wide: "22% -4.2vw" },
  upperRight: { normal: "78% 50%", wide: "78% -4.2vw" },
};

type ProjectSlidesProps = { heading: string; slides: DevelopmentSlide[] };

export default function ProjectSlides({ heading, slides }: ProjectSlidesProps) {
  return (
    <section className="latest-developments" aria-labelledby="latest-developments-title">
      <h2 className="latest-developments-title" id="latest-developments-title">
        {heading}
      </h2>

      <div className="project-slides">
        {slides.map((slide, index) => {
          const focus =
            slide.imageFocus && slide.imageFocus !== "center" ? CORNER_FOCUS[slide.imageFocus] : undefined;

          return (
            <article
              className={`project-slide${slide.shaded ? " is-shaded" : ""}`}
              key={slide.key}
              style={
                focus &&
                ({
                  "--slide-image-position": focus.normal,
                  "--slide-image-position-wide": focus.wide,
                } as CSSProperties)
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
              {slide.link ? (
                // Covers the whole slide so the image and title both open the link.
                <SmartLink className="project-slide-link" href={slide.link} aria-label={slide.title} />
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
