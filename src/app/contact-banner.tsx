"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ContactPage } from "../sanity/pages";
import { toLines } from "./heading";

type ContactBannerProps = Pick<ContactPage, "heading" | "text" | "image">;

export default function ContactBanner({ heading, text, image }: ContactBannerProps) {
  const titleLines = toLines(heading);
  const [isVisible, setIsVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const lastLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // As on the project pages: on desktop the text sits right after the last heading
  // line ("Dolmen"), its last line on the heading's baseline, so CSS needs that
  // line's width and the baseline position.
  useEffect(() => {
    const content = contentRef.current;
    const lastLine = lastLineRef.current;
    if (!content || !lastLine) return;

    // Y position of the text baseline at the end of an element (its last line).
    const baselineOf = (element: HTMLElement) => {
      const marker = document.createElement("span");
      marker.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      element.appendChild(marker);
      const y = marker.getBoundingClientRect().top;
      marker.remove();
      return y;
    };

    const firstLine = content.querySelector<HTMLElement>(".contact-banner-line");
    const desktop = window.matchMedia("(min-width: 769px)");

    // Places the text after a heading line of the given width; false if it then
    // runs into the first heading line.
    const placeAfter = (lineWidth: number, text: HTMLElement) => {
      content.style.setProperty("--contact-last-line", `${lineWidth}px`);
      const descent = text.getBoundingClientRect().bottom - baselineOf(text);
      const bottom = content.getBoundingClientRect().bottom - baselineOf(lastLine) - descent;
      content.style.setProperty("--contact-text-bottom", `${bottom}px`);
      if (!firstLine || firstLine === lastLine) return true;
      const textBox = text.getBoundingClientRect();
      const firstBox = firstLine.getBoundingClientRect();
      return textBox.top >= firstBox.bottom || textBox.left >= firstBox.right;
    };

    // Switching layouts changes the block's height, which fires the observer again:
    // only re-measure when a width actually changed, so it can't loop.
    let lastKey = "";
    const measure = () => {
      const key = `${content.offsetWidth}:${lastLine.offsetWidth}:${desktop.matches}`;
      if (key === lastKey) return;
      lastKey = key;
      const text = content.querySelector("p");
      if (!text || !desktop.matches) {
        delete content.dataset.measured;
        return;
      }
      // A data attribute, not a class: React rewrites className when isVisible changes.
      content.dataset.measured = "";
      // Right after "Dolmen" when the text fits beside it; otherwise after the wider
      // first line; if even that collides (narrow windows), keep the default layout.
      if (placeAfter(lastLine.offsetWidth, text)) return;
      if (firstLine && placeAfter(firstLine.offsetWidth, text)) return;
      delete content.dataset.measured;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(lastLine);
    desktop.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section className="contact-banner" aria-labelledby="contact-banner-title">
      <Image
        className="contact-banner-image"
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
      />
      <div ref={contentRef} className={`contact-banner-content${isVisible ? " is-visible" : ""}`}>
        <h1 id="contact-banner-title">
          {titleLines.map((line, index) => {
            const isLast = index === titleLines.length - 1;
            return (
              <span className="contact-banner-line" key={line} ref={isLast ? lastLineRef : undefined}>
                {line}
                {isLast ? null : " "}
              </span>
            );
          })}
        </h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
