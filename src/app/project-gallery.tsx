"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectGallery as ProjectGalleryContent } from "../sanity/pages";
import { BrushText } from "./heading";

/** Frame and photo position on phones, for a subject a little off the middle of the photo. */
const PHONE_CROPS = {
  left: { aspect: "4 / 3", position: "38% 50%" },
  right: { aspect: "4 / 3", position: "62% 50%" },
};

/** Project inner page gallery: one large image with its title, every image as a thumbnail. */
export default function ProjectGallery({ heading, slides, hideCaption, phoneFocus }: ProjectGalleryContent) {
  const mobileCrop = phoneFocus && phoneFocus !== "center" ? PHONE_CROPS[phoneFocus] : undefined;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  return (
    <section className="project-gallery" aria-labelledby="project-gallery-title">
      <h2 className="project-gallery-title" id="project-gallery-title" data-reveal>
        <BrushText heading={heading} />
      </h2>

      {/* Frame: on desktop the thumbnails overlay the stage; on phones they sit below it. */}
      <div className="project-gallery-frame" data-reveal="scale">
        <div
          className={`project-gallery-stage${slides.length === 1 ? " is-single" : ""}`}
          style={
            mobileCrop
              ? ({
                  "--gallery-mobile-aspect": mobileCrop.aspect,
                  "--gallery-mobile-position": mobileCrop.position,
                } as React.CSSProperties)
              : undefined
          }
        >
          {slides.map((slide, index) => (
            <Image
              className={`project-gallery-image${index === activeIndex ? " is-active" : ""}`}
              src={slide.image}
              alt={slide.title}
              fill
              sizes="100vw"
              key={slide.key}
              aria-hidden={index !== activeIndex}
            />
          ))}
          {hideCaption ? null : (
            <>
              <span className="project-gallery-shade" aria-hidden="true" />
              <p className="project-gallery-caption" aria-live="polite">
                {activeSlide.title}
              </p>
            </>
          )}
        </div>

        {slides.length > 1 ? (
          <div className="project-gallery-thumbs">
            {slides.map((slide, index) => (
              <button
                className={`project-gallery-thumb${index === activeIndex ? " is-active" : ""}`}
                type="button"
                key={slide.key}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.title}`}
                aria-pressed={index === activeIndex}
              >
                <Image src={slide.image} alt="" fill sizes="(max-width: 640px) 28vw, 12vw" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
