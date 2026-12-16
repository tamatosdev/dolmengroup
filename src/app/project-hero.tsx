"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PageHero } from "../sanity/pages";
import { toLines } from "./heading";
import { IMAGE_FOCUS } from "./image-focus";

/** Portrait screens get the tall mobile banner. */
const MOBILE_MEDIA = "(max-aspect-ratio: 1/1)";

/** Full-screen hero for the project pages and the career page. */
export default function ProjectHero({
  category,
  heading,
  text,
  image,
  mobileImage,
  imageFocus,
  mobileImageFocus,
  tinted,
  strongShade,
  lightShadeRight,
}: PageHero) {
  const titleLines = toLines(heading);

  // Art direction: one <picture>, so each screen downloads only the banner it shows.
  const common = { alt: "", fill: true, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: desktopProps } = getImageProps({ ...common, src: image });
  const mobileProps = mobileImage ? getImageProps({ ...common, src: mobileImage }).props : null;

  const [isVisible, setIsVisible] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const lastLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // The description sits right after the last title line (not after the widest one),
  // so CSS needs that line's width.
  useEffect(() => {
    const row = rowRef.current;
    const lastLine = lastLineRef.current;
    if (!row || !lastLine) return;

    // Y position of the text baseline at the end of an element (its last line).
    const baselineOf = (element: HTMLElement) => {
      const marker = document.createElement("span");
      marker.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      element.appendChild(marker);
      const y = marker.getBoundingClientRect().top;
      marker.remove();
      return y;
    };

    const measure = () => {
      row.style.setProperty("--hero-last-line", `${lastLine.offsetWidth}px`);
      row.classList.add("is-measured");

      // Put the description's last baseline on the title's last baseline.
      const description = row.querySelector("p");
      if (!description) return;
      const descent = description.getBoundingClientRect().bottom - baselineOf(description);
      const bottom = row.getBoundingClientRect().bottom - baselineOf(lastLine) - descent;
      row.style.setProperty("--hero-desc-bottom", `${bottom}px`);

      // A one-line title can be shorter than the description beside it: make room
      // above so the description never rises into the category label.
      const title = row.querySelector("h1");
      const room = title ? description.offsetHeight + bottom - title.offsetHeight : 0;
      row.style.setProperty("--hero-desc-room", `${Math.max(0, room)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(lastLine);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`project-hero${tinted ? " is-tinted" : ""}${lightShadeRight ? " is-light-right" : ""}${strongShade ? " is-strong-shade" : ""}${isVisible ? " is-visible" : ""}`} aria-labelledby="project-hero-title">
      <picture>
        {mobileProps ? (
          // srcset splits on spaces, and the asset file names contain them: encode the URL.
          <source media={MOBILE_MEDIA} srcSet={mobileProps.srcSet ?? encodeURI(mobileProps.src)} />
        ) : null}
        <img
          {...desktopProps}
          alt=""
          className="project-hero-image"
          aria-hidden="true"
          style={
            {
              ...desktopProps.style,
              ...(imageFocus ? { "--hero-image-focus": IMAGE_FOCUS[imageFocus] } : {}),
              ...(mobileImageFocus ? { "--hero-mobile-image-focus": IMAGE_FOCUS[mobileImageFocus] } : {}),
            } as React.CSSProperties
          }
        />
      </picture>
      <div className={`project-hero-content${isVisible ? " is-visible" : ""}`}>
        <span className="project-hero-category">{category}</span>
        <div className="project-hero-title-row" ref={rowRef}>
          <h1 id="project-hero-title">
            {titleLines.map((line, index) => (
              <span key={line} ref={index === titleLines.length - 1 ? lastLineRef : undefined}>
                {line}
                {index < titleLines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}
