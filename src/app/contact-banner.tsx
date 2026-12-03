"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import contactBanner from "../../assets/contact-banner2.jpg";

export default function ContactBanner() {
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

    const measure = () => {
      content.style.setProperty("--contact-last-line", `${lastLine.offsetWidth}px`);
      // A data attribute, not a class: React rewrites className when isVisible changes.
      content.dataset.measured = "";
      const text = content.querySelector("p");
      if (!text) return;
      const descent = text.getBoundingClientRect().bottom - baselineOf(text);
      const bottom = content.getBoundingClientRect().bottom - baselineOf(lastLine) - descent;
      content.style.setProperty("--contact-text-bottom", `${bottom}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(lastLine);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="contact-banner" aria-labelledby="contact-banner-title">
      <Image
        className="contact-banner-image"
        src={contactBanner}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
      />
      <div ref={contentRef} className={`contact-banner-content${isVisible ? " is-visible" : ""}`}>
        <h1 id="contact-banner-title">
          <span className="contact-banner-line">Connect with </span>
          <span className="contact-banner-line" ref={lastLineRef}>
            Dolmen
          </span>
        </h1>
        <p>
          From landmark developments to everyday experiences, we create spaces that bring people,
          businesses and communities together.
        </p>
      </div>
    </section>
  );
}
